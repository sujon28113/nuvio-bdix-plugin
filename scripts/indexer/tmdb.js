/**
 * TMDB matcher for the catalog indexer.
 *
 * - Concurrency-safe rate limiting (serialized queue, not a racy timestamp)
 * - Transient failures (network / 429 / 5xx) are never cached
 * - Returns ranked candidates so unresolved titles can be handed to AI/search
 */

const { normalizeKeyTitle, sleep } = require("./util");

const DEFAULT_MIN_INTERVAL_MS = 45;

class TmdbMatcher {
  constructor(options = {}) {
    this.apiKey = options.apiKey || "";
    this.baseUrl = (options.baseUrl || "https://api.themoviedb.org/3").replace(/\/+$/, "");
    this.cache = options.cache || {};
    this.minIntervalMs = options.minIntervalMs == null ? DEFAULT_MIN_INTERVAL_MS : options.minIntervalMs;
    this.timeoutMs = options.timeoutMs == null ? 6000 : options.timeoutMs;
    this.maxRetries = options.maxRetries == null ? 2 : options.maxRetries;
    this.fetchImpl = options.fetchImpl || ((...args) => fetch(...args));
    this.logger = options.logger || console;
    this._nextAt = 0;
    this._queue = Promise.resolve();
    this.inFlight = new Map();
    this.resolving = new Map();
    this.seasons = new Map();
    this.authError = null;
    this.stats = { requests: 0, cacheHits: 0, transientErrors: 0 };
  }

  /** Serializes callers so concurrent workers keep minIntervalMs spacing. */
  rateLimit() {
    const run = this._queue.then(async () => {
      const wait = this._nextAt - Date.now();
      if (wait > 0) await sleep(wait);
      this._nextAt = Date.now() + this.minIntervalMs;
    });
    this._queue = run.catch(() => {});
    return run;
  }

  normalizeTokens(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .split(/\s+/)
      .filter((t) => t.length > 0 && !["the", "a", "an", "and", "of", "in"].includes(t));
  }

  computeSimilarity(str1, str2) {
    const t1 = this.normalizeTokens(str1);
    const t2 = this.normalizeTokens(str2);
    if (t1.length === 0 || t2.length === 0) return 0;
    const set1 = new Set(t1);
    const set2 = new Set(t2);
    let intersection = 0;
    for (const t of set1) {
      if (set2.has(t)) intersection++;
    }
    return (2 * intersection) / (set1.size + set2.size);
  }

  async fetchJson(url) {
    let lastError = null;
    for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
      await this.rateLimit();
      if (this.authError) throw this.authError;
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), this.timeoutMs) : null;
      try {
        this.stats.requests++;
        const res = await this.fetchImpl(url, controller ? { signal: controller.signal } : {});

        if (res.status === 429) {
          const retryAfter = parseInt((res.headers && res.headers.get && res.headers.get("Retry-After")) || "2", 10);
          await sleep(Math.min((isNaN(retryAfter) ? 2 : retryAfter) + 1, 15) * 1000);
          continue;
        }
        if (!res.ok) {
          lastError = new Error(`TMDB HTTP ${res.status}`);
          if (res.status === 401 || res.status === 403) {
            this.authError = lastError;
            throw lastError;
          }
          if (res.status >= 500) {
            await sleep(250 * (attempt + 1));
            continue;
          }
          // 4xx other than 429: likely invalid key or bad query; treat as transient
          // so a misconfigured key never poisons the match cache.
          lastError.noRetry = true;
          throw lastError;
        }
        return await res.json();
      } catch (err) {
        lastError = err;
        if (this.authError || err.noRetry) throw err;
        if (attempt < this.maxRetries) {
          await sleep(250 * (attempt + 1));
          continue;
        }
      } finally {
        if (timer) clearTimeout(timer);
      }
    }
    const err = new Error(lastError ? lastError.message : "TMDB request failed");
    err.transient = true;
    throw err;
  }

  async searchRaw(title, year, type) {
    const encoded = encodeURIComponent(title);
    let url;
    if (type === "movie") {
      url = `${this.baseUrl}/search/movie?api_key=${this.apiKey}&query=${encoded}`;
      if (year) url += `&year=${year}`;
    } else {
      url = `${this.baseUrl}/search/tv?api_key=${this.apiKey}&query=${encoded}`;
      if (year) url += `&first_air_date_year=${year}`;
    }
    const data = await this.fetchJson(url);
    if (!Array.isArray(data?.results)) throw new Error("Invalid TMDB search response");
    return data.results;
  }

  async searchAliases(results, title, year, type, language) {
    const shortList = this.scoreResults(results, title, year, type, language)
      .filter((candidate) => candidate.year === year && candidate.titleSim >= 0.25)
      .slice(0, 2);
    if (!shortList.length) return null;
    const withAliases = await Promise.all(shortList.map(async ({ id }) => {
      const url = `${this.baseUrl}/${type}/${id}/alternative_titles?api_key=${this.apiKey}`;
      const response = await this.fetchJson(url);
      const aliases = (response.titles || response.results || []).map((item) => item.title);
      return { ...results.find((item) => item.id === id), aliases };
    }));
    const ranked = this.scoreResults(withAliases, title, year, type, language);
    if (!ranked.some((item) => item.exact)) return null;
    return this.decide(ranked, year);
  }

  scoreResults(results, targetTitle, targetYear, type, language = "") {
    const ranked = [];
    for (const item of results) {
      if (!item || item.id == null) continue;
      const resultTitle = type === "movie" ? item.title : item.name;
      const releaseDate = type === "movie" ? item.release_date : item.first_air_date;
      const resultYear = releaseDate ? String(releaseDate).split("-")[0] : null;
      const originalTitle = type === "movie" ? item.original_title : item.original_name;
      const names = [resultTitle, originalTitle, ...(item.aliases || [])].filter(Boolean);
      const exact = names.some((name) => normalizeKeyTitle(targetTitle) === normalizeKeyTitle(name));
      const titleSim = exact ? 1 : Math.max(0, ...names.map((name) => this.computeSimilarity(targetTitle, name)));

      let yearBonus = 0;
      if (targetYear && resultYear) {
        const diff = Math.abs(parseInt(targetYear, 10) - parseInt(resultYear, 10));
        if (diff === 0) yearBonus = 0.3;
        else if (diff === 1) yearBonus = 0.1;
        else yearBonus = -0.4;
      }

      const exactBonus = exact ? 0.15 : 0;
      const languageMatches = language === item.original_language || (language === "zh" && item.original_language === "cn");
      const languageBonus = language && languageMatches ? 0.15 : 0;
      ranked.push({
        id: item.id,
        title: resultTitle,
        year: resultYear,
        exact,
        titleSim,
        totalScore: titleSim + yearBonus + exactBonus + languageBonus
      });
    }
    ranked.sort((a, b) => b.totalScore - a.totalScore || b.titleSim - a.titleSim);
    return ranked;
  }

  /** Turns ranked candidates into a decision + unresolved reason. */
  decide(ranked, targetYear) {
    const candidates = ranked
      .slice(0, 5)
      .map((c) => ({
        id: c.id,
        title: c.title,
        year: c.year,
        score: Math.round(c.totalScore * 1000) / 1000
      }));

    const top = ranked[0];
    if (!top) return { match: null, reason: "no_results", candidates: [] };

    const nearYear = !!(targetYear && top.year && Math.abs(Number(targetYear) - Number(top.year)) <= 1);
    if (!top.exact && (!nearYear || top.titleSim < 0.8)) {
      return { match: null, reason: "low_similarity", candidates };
    }

    if (targetYear && top.year) {
      const diff = Math.abs(parseInt(targetYear, 10) - parseInt(top.year, 10));
      if (diff > 1) return { match: null, reason: "year_mismatch", candidates };
    }

    const second = ranked[1];
    if (
      second &&
      second.id !== top.id &&
      second.titleSim >= 0.75 &&
      top.totalScore - second.totalScore < 0.12
    ) {
      return { match: null, reason: "ambiguous", candidates };
    }

    return {
      match: { id: top.id, title: top.title, year: top.year },
      reason: "matched",
      candidates
    };
  }

  cacheKey(type, title, year, language) {
    return `v3:${type}:${String(title).toLowerCase().trim()}:${year || ""}:${language}`;
  }

  readCache(key) {
    const value = this.cache[key];
    if (value?.checked && (value.match || Date.now() - value.checked < 24 * 60 * 60 * 1000)) return value;
  }

  async matchDetailed(title, year, type = "movie", language = "") {
    if (!title || !title.trim()) return { match: null, reason: "no_title", candidates: [] };
    const cleanYear = year && /^\d{4}$/.test(String(year)) ? String(year) : null;
    const key = this.cacheKey(type, title, cleanYear, language);
    const cached = this.readCache(key);
    if (cached !== undefined) {
      this.stats.cacheHits++;
      return { ...cached, cached: true };
    }

    if (!this.inFlight.has(key)) {
      const task = this.search(title, cleanYear, type, language).then((outcome) => {
        if (!outcome.transient) this.cache[key] = { ...outcome, checked: Date.now() };
        return outcome;
      }).finally(() => this.inFlight.delete(key));
      this.inFlight.set(key, task);
    }
    return this.inFlight.get(key);
  }

  async search(title, year, type, language) {
    try {
      if (this.authError) throw this.authError;
      let results = await this.searchRaw(title, year, type);
      let outcome = this.decide(this.scoreResults(results, title, year, type, language), year);
      if (!outcome.match && year) {
        const broader = await this.searchRaw(title, null, type);
        results = [...new Map([...results, ...broader].map((item) => [item.id, item])).values()];
        outcome = this.decide(this.scoreResults(results, title, year, type, language), year);
        if (outcome.reason === "low_similarity") {
          const alternative = await this.searchAliases(results, title, year, type, language);
          if (alternative?.match) outcome = alternative;
        }
      }
      return outcome;
    } catch (err) {
      this.stats.transientErrors++;
      if (this.stats.transientErrors <= 3) this.logger.warn?.(`[TMDB] ${err.message}`);
      return { match: null, reason: "tmdb_error", candidates: [], transient: true };
    }
  }

  resolve(primary, alternatives, type, language = "", feature = false) {
    const year = primary.year || alternatives.find((candidate) => candidate.year)?.year || null;
    const seen = new Set();
    const originals = [primary, ...alternatives].map(({ title }) => title);
    const variants = originals.flatMap((title) => [
      title?.match(/\bthe movie\s*[:–—-]\s*(.+)$/i)?.[1],
      title?.replace(/\s*[-–—:]\s*/g, " "), title?.replace(/\s+\([^)]*\)\s*$/, "")
    ]);
    const titles = [...originals, ...variants].filter((title) => {
      const key = title?.toLowerCase().trim();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 3);
    const key = JSON.stringify([type, year, language, feature, titles]);
    if (!this.resolving.has(key)) {
      const task = this.searchVariants(titles, year, type, language, feature).finally(() => this.resolving.delete(key));
      this.resolving.set(key, task);
    }
    return this.resolving.get(key);
  }

  async searchVariants(titles, year, type, language, feature) {
    const first = await this.matchDetailed(titles[0], year, type, language);
    if (first.match || first.transient) return first;
    const outcomes = await Promise.all(titles.slice(1).map((title) => this.matchDetailed(title, year, type, language)));
    const matches = new Map(outcomes.filter((outcome) => outcome.match).map((outcome) => [outcome.match.id, outcome]));
    const candidates = [...new Map([first, ...outcomes].flatMap((outcome) => outcome.candidates)
      .sort((a, b) => a.score - b.score).map((candidate) => [candidate.id, candidate])).values()]
      .sort((a, b) => b.score - a.score).slice(0, 5);
    if (outcomes.some((outcome) => outcome.transient)) return { ...first, candidates, transient: true };
    if (matches.size === 1 && first.reason !== "ambiguous") return matches.values().next().value;
    if (type === "movie" && feature && year && first.reason === "ambiguous") {
      const featureMatch = await this.resolveMovieRuntime(first.candidates, titles[0], year);
      if (featureMatch) return { ...first, match: featureMatch, reason: "matched" };
    }
    return { ...first, reason: matches.size > 1 ? "ambiguous" : first.reason, candidates };
  }

  async resolveMovieRuntime(candidates, title, year) {
    const exactCandidates = candidates.filter((candidate) => candidate.year === year &&
      normalizeKeyTitle(candidate.title) === normalizeKeyTitle(title));
    if (exactCandidates.length < 2 || exactCandidates.length === 5) return null;
    const key = "feature:" + exactCandidates.map((candidate) => candidate.id).join(",");
    if (this.cache[key]?.match) return this.cache[key].match;
    try {
      const details = await Promise.all(exactCandidates.map(({ id }) => (
        this.fetchJson(`${this.baseUrl}/movie/${id}?api_key=${this.apiKey}`)
      )));
      const features = details.filter((item) => item.runtime >= 60);
      const shorts = details.filter((item) => item.runtime > 0 && item.runtime <= 40);
      if (features.length !== 1 || shorts.length + 1 !== details.length) return null;
      const match = exactCandidates.find((candidate) => candidate.id === features[0].id);
      if (match) this.cache[key] = { match, checked: Date.now() };
      return match;
    } catch {
      return null;
    }
  }

  async seasonEpisodes(id, season) {
    const key = id + "-" + season;
    if (!this.seasons.has(key)) {
      const url = `${this.baseUrl}/tv/${id}/season/${season}?api_key=${this.apiKey}`;
      const request = this.fetchJson(url).then((data) => data.episodes || []).catch(() => {
        this.seasons.delete(key);
        return [];
      });
      this.seasons.set(key, request);
    }
    return this.seasons.get(key);
  }

  async match(title, year, type = "movie") {
    const outcome = await this.matchDetailed(title, year, type);
    return outcome.match;
  }
}

module.exports = { TmdbMatcher, DEFAULT_MIN_INTERVAL_MS };
