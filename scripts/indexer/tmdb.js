/**
 * TMDB matcher for the catalog indexer.
 *
 * - Concurrency-safe rate limiting (serialized queue, not a racy timestamp)
 * - Transient failures (network / 429 / 5xx) are never cached
 * - Returns ranked candidates so unresolved titles can be handed to AI/search
 */

const { sleep } = require("./util");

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
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), this.timeoutMs) : null;
      try {
        this.stats.requests++;
        const res = await this.fetchImpl(url, controller ? { signal: controller.signal } : {});
        if (timer) clearTimeout(timer);

        if (res.status === 429) {
          const retryAfter = parseInt((res.headers && res.headers.get && res.headers.get("Retry-After")) || "2", 10);
          await sleep(Math.min((isNaN(retryAfter) ? 2 : retryAfter) + 1, 15) * 1000);
          continue;
        }
        if (!res.ok) {
          lastError = new Error(`TMDB HTTP ${res.status}`);
          if (res.status >= 500) {
            await sleep(250 * (attempt + 1));
            continue;
          }
          // 4xx other than 429: likely invalid key or bad query; treat as transient
          // so a misconfigured key never poisons the match cache.
          const err = new Error(lastError.message);
          err.transient = true;
          throw err;
        }
        return await res.json();
      } catch (err) {
        if (timer) clearTimeout(timer);
        lastError = err;
        if (attempt < this.maxRetries) {
          await sleep(250 * (attempt + 1));
          continue;
        }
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
    return data && Array.isArray(data.results) ? data.results : [];
  }

  scoreResults(results, targetTitle, targetYear, type) {
    const ranked = [];
    for (const item of results) {
      if (!item || item.id == null) continue;
      const resultTitle = type === "movie" ? item.title : item.name;
      const releaseDate = type === "movie" ? item.release_date : item.first_air_date;
      const resultYear = releaseDate ? String(releaseDate).split("-")[0] : null;
      const titleSim = this.computeSimilarity(targetTitle, resultTitle);

      let yearBonus = 0;
      if (targetYear && resultYear) {
        const diff = Math.abs(parseInt(targetYear, 10) - parseInt(resultYear, 10));
        if (diff === 0) yearBonus = 0.3;
        else if (diff === 1) yearBonus = 0.1;
        else yearBonus = -0.4;
      }

      ranked.push({
        id: item.id,
        title: resultTitle,
        year: resultYear,
        titleSim,
        totalScore: titleSim + yearBonus
      });
    }
    ranked.sort((a, b) => b.totalScore - a.totalScore || b.titleSim - a.titleSim);
    return ranked;
  }

  /** Turns ranked candidates into a decision + unresolved reason. */
  decide(ranked, targetYear) {
    const candidates = ranked
      .filter((c) => c.titleSim >= 0.35)
      .slice(0, 5)
      .map((c) => ({
        id: c.id,
        title: c.title,
        year: c.year,
        score: Math.round(c.totalScore * 1000) / 1000
      }));

    const top = ranked[0];
    if (!top) return { match: null, reason: "no_results", candidates: [] };

    if (top.titleSim < 0.5) return { match: null, reason: "low_similarity", candidates };

    if (targetYear && top.year) {
      const diff = Math.abs(parseInt(targetYear, 10) - parseInt(top.year, 10));
      if (diff > 1) return { match: null, reason: "year_mismatch", candidates };
    }

    const second = ranked[1];
    if (
      second &&
      second.id !== top.id &&
      top.titleSim >= 0.9 &&
      second.titleSim >= 0.9 &&
      Math.abs(top.totalScore - second.totalScore) <= 0.01
    ) {
      return { match: null, reason: "ambiguous", candidates };
    }

    return {
      match: { id: top.id, title: top.title, year: top.year },
      reason: "matched",
      candidates
    };
  }

  cacheKey(type, title, year) {
    return `${type}:${String(title).toLowerCase().trim()}:${year || ""}`;
  }

  readCache(key) {
    if (!Object.prototype.hasOwnProperty.call(this.cache, key)) return undefined;
    const value = this.cache[key];
    // Backwards compatibility with the old cache format (match object or null).
    if (value == null) return { match: null, reason: "no_results", candidates: [] };
    if (typeof value === "object" && value.id != null) {
      return {
        match: { id: value.id, title: value.title, year: value.year || null },
        reason: "matched",
        candidates: []
      };
    }
    return value;
  }

  async matchDetailed(title, year, type = "movie") {
    if (!title || !title.trim()) {
      return { match: null, reason: "no_title", candidates: [], transient: true };
    }
    const cleanYear = year && /^\d{4}$/.test(String(year)) ? String(year) : null;
    const key = this.cacheKey(type, title, cleanYear);
    const cached = this.readCache(key);
    if (cached !== undefined) {
      this.stats.cacheHits++;
      return { ...cached, cached: true };
    }

    let transient = false;
    let results = [];
    let usedFallback = false;
    try {
      await this.rateLimit();
      results = await this.searchRaw(title, cleanYear, type);
      if (results.length === 0 && cleanYear) {
        usedFallback = true;
        await this.rateLimit();
        results = await this.searchRaw(title, null, type);
      }
    } catch (err) {
      transient = true;
      this.stats.transientErrors++;
      if (this.logger && this.logger.warn) {
        this.logger.warn(`[TMDB] Transient failure for "${title}": ${err.message}`);
      }
    }

    if (transient) {
      return {
        match: null,
        reason: "tmdb_error",
        candidates: [],
        transient: true
      };
    }

    if (results.length === 0) {
      const outcome = {
        match: null,
        reason: "no_results",
        candidates: [],
        usedFallback
      };
      this.cache[key] = outcome;
      return outcome;
    }

    const ranked = this.scoreResults(results, title, cleanYear, type);
    const outcome = this.decide(ranked, cleanYear);
    if (usedFallback) outcome.usedFallback = true;

    // Only cache definitive decisions. Never cache transient failures.
    this.cache[key] = {
      match: outcome.match,
      reason: outcome.reason,
      candidates: outcome.candidates
    };
    return outcome;
  }

  async match(title, year, type = "movie") {
    const outcome = await this.matchDetailed(title, year, type);
    return outcome.match;
  }
}

module.exports = { TmdbMatcher, DEFAULT_MIN_INTERVAL_MS };
