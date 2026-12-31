/**
 * Reads h5ai listings and produces catalog updates without downloading video.
 * Collection folders are discovered on every run. Incremental runs can skip
 * previously completed leaf directories whose server timestamp is unchanged.
 */

const { loadServerRoots, loadTmdbBaseUrl, SERVER_IDS, USER_AGENT } = require("./config");
const {
  sleep, nameFromUrl, isVideoFile, formatBytes, parseQuality, extractTitleAndYear,
  extractSeasonEpisode, extractSeasonFromFolder, isTvCategoryName, isBucketName,
  isIgnoredFolderName, isGenericFolderName, safeDecode, itemKey, normalizeKeyTitle, sourceLanguage
} = require("./util");
const { TmdbMatcher } = require("./tmdb");
const { entryKey } = require("./store");

const DAY_MS = 24 * 60 * 60 * 1000;
const LEAF_REFRESH_MS = 7 * DAY_MS;

async function mapConcurrent(items, concurrency, fn) {
  let next = 0;
  const results = new Array(items.length);
  async function worker() {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
  return results;
}

class Crawler {
  constructor(options = {}) {
    this.hosts = options.hosts || [];
    this.serverRoots = options.serverRoots || loadServerRoots(this.hosts.length);
    this.cache = options.cacheData || {};
    this.cache.folders ||= {};
    this.cache.tmdbMatches ||= {};
    this.queue = options.queue;
    this.logger = options.logger || console;
    this.fetchImpl = options.fetchImpl || globalThis.fetch;
    this.tmdb = options.tmdbMatcher || new TmdbMatcher({
      apiKey: options.apiKey,
      baseUrl: loadTmdbBaseUrl(),
      cache: this.cache.tmdbMatches,
      fetchImpl: this.fetchImpl,
      logger: this.logger
    });
    this.mode = options.mode || "incremental";
    this.isSample = !!options.isSample;
    this.moviesOnly = !!options.moviesOnly;
    this.tvOnly = !!options.tvOnly;
    this.concurrency = options.concurrency || 10;
    this.timeoutMs = options.timeoutMs || 7000;
    this.onProgress = options.onProgress || (() => {});
    this.isCancelled = () => options.isCancelled?.() || !!this.tmdb.authError;
    this.indexed = options.indexed || { movie: new Set(), tv: new Set() };
    this.audit = this.mode === "full" && !this.isSample ? {
      movie: new Set(this.indexed.movie), tv: new Set(this.indexed.tv)
    } : null;
    this.failedHosts = new Set();
    this.movies = new Map();
    this.tv = new Map();
    this.matchedMovies = new Set();
    this.matchedShows = new Set();
    this.loggedErrors = new Set();
    this.doneSteps = 0;
    this.totalSteps = 0;
    this.stats = {
      scannedFolders: 0, skippedFolders: 0, processedFiles: 0, knownFiles: 0,
      matchedMovies: 0, matchedTvShows: 0, matchedTvEpisodes: 0,
      unresolvedItems: 0, overriddenItems: 0, directoryErrors: 0, metadataErrors: 0
    };
  }

  report(phase, details = {}) {
    this.onProgress({
      phase, stats: { ...this.stats },
      progress: this.totalSteps ? Math.floor(this.doneSteps / this.totalSteps * 100) : 0,
      stepsDone: this.doneSteps, stepsTotal: this.totalSteps, ...details
    });
  }

  async fetchDirectory(hostIndex, href, probe = false) {
    const host = this.hosts[hostIndex];
    const mount = this.serverRoots[hostIndex];
    let detail;
    for (let attempt = 0; attempt < (probe ? 1 : 2); attempt++) {
      if (this.isCancelled()) return { ok: false, detail: "cancelled", folders: [], files: [] };
      try {
        const res = await this.fetchImpl(host + mount, {
          method: "POST",
          headers: { "Content-Type": "application/json", Referer: host + mount, "User-Agent": USER_AGENT },
          body: JSON.stringify({ action: "get", items: { href, what: 1 } }),
          signal: AbortSignal.timeout(this.timeoutMs)
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const { items } = await res.json();
        if (!Array.isArray(items)) throw new Error("invalid h5ai directory response");
        const parent = safeDecode(href).replace(/\/+$/, "") + "/";
        const folders = [];
        const files = [];
        for (const item of items) {
          if (typeof item?.href !== "string") continue;
          const decoded = safeDecode(item.href).replace(/\/+$/, "");
          const child = decoded.startsWith(parent) ? decoded.slice(parent.length) : "";
          if (!child || child === "." || child === ".." || child.includes("/")) continue;
          const name = nameFromUrl(item.href);
          if (isIgnoredFolderName(name)) continue;
          const time = Number(item.time) || 0;
          if (item.size == null || item.href.endsWith("/")) {
            folders.push({ name, href: item.href.replace(/\/?$/, "/"), time });
          } else if (isVideoFile(item.href)) {
            files.push({ name, href: item.href, size: item.size });
          }
        }
        this.stats.scannedFolders++;
        return { ok: true, detail: "HTTP " + res.status, folders, files };
      } catch (err) {
        detail = err.cause?.code || err.message;
        if (!probe && attempt === 0) await sleep(150);
      }
    }
    if (!probe) {
      this.stats.directoryErrors++;
      this.failedHosts.add(hostIndex);
      const key = host + "|" + detail;
      if (!this.loggedErrors.has(key)) {
        this.loggedErrors.add(key);
        this.report("crawling_error", { url: host + href, reason: detail });
      }
    }
    return { ok: false, detail, folders: [], files: [] };
  }

  folderKey(hostIndex, href) {
    return this.hosts[hostIndex] + "|" + safeDecode(href);
  }

  shouldSkip(hostIndex, folder) {
    if (this.mode === "full" || this.isSample || !folder.time) return false;
    const cached = this.cache.folders[this.folderKey(hostIndex, folder.href)];
    if (cached?.leaf && cached.time === folder.time && Date.now() - cached.checked < cached.maxAge) {
      this.stats.skippedFolders++;
      return true;
    }
    return false;
  }

  markLeaf(hostIndex, folder, listing, maxAge) {
    const key = this.folderKey(hostIndex, folder.href);
    if (!listing.ok || listing.folders.length || this.isCancelled() || this.isSample || !maxAge) {
      delete this.cache.folders[key];
      return;
    }
    this.cache.folders[key] = { leaf: true, time: folder.time, checked: Date.now(), maxAge };
  }

  select(items, limit = 3) {
    if (!this.isSample) return items;
    return [...items].sort((a, b) => (b.time || 0) - (a.time || 0)).slice(0, limit);
  }

  async resolve(type, primary, alternatives, href, feature) {
    const override = this.queue?.getOverrideDecision(type, primary.title, primary.year);
    if (override?.kind === "reject") return { rejected: true };
    if (override?.kind === "accept") {
      this.stats.overriddenItems++;
      return { match: override };
    }
    const outcome = await this.tmdb.resolve(primary, alternatives, type, sourceLanguage(href), feature);
    if (outcome.transient) this.stats.metadataErrors++;
    return outcome;
  }

  async processMovie(hostIndex, file, folderName) {
    this.stats.processedFiles++;
    const entry = [hostIndex, file.href, parseQuality(file.name), formatBytes(file.size)];
    const key = entryKey(entry);
    if (this.indexed.movie.has(key)) {
      this.stats.knownFiles++;
      this.audit?.movie.delete(key);
      return LEAF_REFRESH_MS;
    }
    const fromFile = extractTitleAndYear(file.name);
    const fromFolder = extractTitleAndYear(folderName);
    const primary = folderName && !isGenericFolderName(folderName) && fromFolder.title ? fromFolder : fromFile;
    const feature = file.size >= 500_000_000 && !/\b(?:short|trailer|teaser)\b/i.test(file.name + " " + folderName);
    const outcome = await this.resolve("movie", primary, [fromFile, fromFolder], file.href, feature);
    const pendingKey = itemKey("movie", primary.title, primary.year);
    if (outcome.rejected) return LEAF_REFRESH_MS;
    if (outcome.match) {
      const id = String(outcome.match.id);
      if (entry[2] === "HD") entry[2] = parseQuality(folderName);
      if (!this.movies.has(id)) this.movies.set(id, []);
      this.movies.get(id).push(entry);
      this.indexed.movie.add(key);
      this.queue?.removeMovieEntries(pendingKey, [entry]);
      this.matchedMovies.add(id);
      this.stats.matchedMovies = this.matchedMovies.size;
      return LEAF_REFRESH_MS;
    }
    if (outcome.transient) return 0;
    this.queue?.recordMovie(pendingKey, { ...primary, ...outcome, sampleFiles: [file.name], items: [entry] });
    this.stats.unresolvedItems++;
    return DAY_MS;
  }

  async walkMovies(hostIndex, category, listing) {
    let level = [{ ...category, listing, titleFolder: "" }];
    while (level.length && !this.isCancelled()) {
      const children = await mapConcurrent(level, this.concurrency, async (folder) => {
        if (this.isCancelled() || (!folder.listing && this.shouldSkip(hostIndex, folder))) return [];
        const contents = folder.listing || await this.fetchDirectory(hostIndex, folder.href);
        if (!contents.ok) return [];
        const titleFolder = folder.titleFolder || (!contents.folders.length && folder.href !== category.href ? folder.name : "");
        let maxAge = LEAF_REFRESH_MS;
        for (const file of this.select(contents.files, 5)) {
          if (this.isCancelled()) return [];
          maxAge = Math.min(maxAge, await this.processMovie(hostIndex, file, titleFolder));
        }
        this.markLeaf(hostIndex, folder, contents, maxAge);
        return this.select(contents.folders).map((child) => ({
          ...child,
          titleFolder: titleFolder || (extractTitleAndYear(folder.name).year && !isBucketName(folder.name) ? folder.name : "")
        }));
      });
      level = children.flat();
    }
  }

  async collectEpisodes(hostIndex, folder, season, files, watch, listing) {
    if (this.isCancelled() || this.shouldSkip(hostIndex, folder)) return;
    const contents = listing || await this.fetchDirectory(hostIndex, folder.href);
    if (!contents.ok) {
      watch.failed = true;
      return;
    }
    const selected = this.select(contents.files, 6);
    for (const file of selected) files.push({ ...file, season });
    if (!contents.folders.length) watch.leaves.push({ folder, contents });
    for (const child of this.select(contents.folders, 2)) {
      await this.collectEpisodes(hostIndex, child, extractSeasonFromFolder(child.name) ?? season, files, watch);
    }
  }

  async resolveEpisodeNames(match, showTitle, files, episodes) {
    const prefixes = [showTitle, match.title].map(normalizeKeyTitle).filter(Boolean);
    const remaining = [];
    for (const [entry, name, season] of files) {
      const title = normalizeKeyTitle(extractTitleAndYear(name).title);
      if (!title || prefixes.includes(title)) {
        remaining.push([entry, name, season]);
        continue;
      }
      const prefix = prefixes.find((candidate) => title.startsWith(candidate + " "));
      const suffix = prefix ? title.slice(prefix.length + 1) : title;
      const seasonEpisodes = await this.tmdb.seasonEpisodes(match.id, season);
      const matches = seasonEpisodes.filter((episode) => normalizeKeyTitle(episode.name) === suffix);
      if (matches.length === 1 && Number.isInteger(matches[0].episode_number)) {
        (episodes[season + "-" + matches[0].episode_number] ||= []).push(entry);
      } else {
        remaining.push([entry, name, season]);
      }
    }
    return remaining;
  }

  async processShow(hostIndex, folder, listing) {
    const files = [];
    const watch = { leaves: [], failed: false };
    await this.collectEpisodes(hostIndex, folder, extractSeasonFromFolder(folder.name) ?? 1, files, watch, listing);
    if (this.isCancelled()) return;
    const episodes = {};
    let unknownFiles = [];
    const primary = extractTitleAndYear(folder.name);
    for (const file of files) {
      this.stats.processedFiles++;
      const entry = [hostIndex, file.href, parseQuality(file.name), formatBytes(file.size)];
      if (entry[2] === "HD") entry[2] = parseQuality(folder.name);
      if (this.indexed.tv.has(entryKey(entry))) {
        this.stats.knownFiles++;
        this.audit?.tv.delete(entryKey(entry));
        continue;
      }
      const number = extractSeasonEpisode(file.name);
      if (!number) {
        unknownFiles.push([entry, file.name, file.season]);
        continue;
      }
      const episode = (number.season ?? file.season) + "-" + number.episode;
      (episodes[episode] ||= []).push(entry);
    }
    let maxAge = LEAF_REFRESH_MS;
    if (Object.keys(episodes).length || unknownFiles.length) {
      const alternatives = files.slice(0, 5).map((file) => extractTitleAndYear(file.name));
      const outcome = await this.resolve("tv", primary, alternatives, files[0].href);
      const pendingKey = itemKey("tv", primary.title, primary.year);
      const episodePendingKey = pendingKey + ":episodes";
      if (outcome.rejected) {
        this.queue?.removePending(pendingKey);
        this.queue?.removePending(episodePendingKey);
      } else if (outcome.match) {
        const allUnknown = unknownFiles;
        if (unknownFiles.length) unknownFiles = await this.resolveEpisodeNames(outcome.match, primary.title, unknownFiles, episodes);
        const remainingKeys = new Set(unknownFiles.map(([entry]) => entryKey(entry)));
        this.queue?.removeUnknownEntries(episodePendingKey, allUnknown.filter(([entry]) => !remainingKeys.has(entryKey(entry))));
        const id = String(outcome.match.id);
        if (Object.keys(episodes).length) {
          if (!this.tv.has(id)) this.tv.set(id, new Map());
          this.matchedShows.add(id);
          this.stats.matchedTvShows = this.matchedShows.size;
          const show = this.tv.get(id);
          for (const [episode, entries] of Object.entries(episodes)) {
            if (!show.has(episode)) show.set(episode, []);
            for (const entry of entries) {
              const key = entryKey(entry);
              if (this.indexed.tv.has(key)) continue;
              this.indexed.tv.add(key);
              show.get(episode).push(entry);
              this.stats.matchedTvEpisodes++;
            }
          }
          this.queue?.removeTvEntries(pendingKey, episodes);
        }
      } else if (!outcome.transient && Object.keys(episodes).length) {
        this.queue?.recordTv(pendingKey, { ...primary, ...outcome, sampleFiles: files.map((f) => f.name), episodes });
        this.stats.unresolvedItems++;
        maxAge = DAY_MS;
      } else if (outcome.transient) {
        maxAge = 0;
      }
      if (unknownFiles.length && !outcome.rejected && !outcome.transient) {
        this.queue?.recordTv(episodePendingKey, {
          ...primary, reason: "unknown_episode", candidates: outcome.candidates,
          sampleFiles: unknownFiles.map(([, name]) => name), unknownFiles
        });
        this.stats.unresolvedItems += unknownFiles.length;
        maxAge = DAY_MS;
      }
    }
    for (const { folder: leaf, contents } of watch.leaves) {
      this.markLeaf(hostIndex, leaf, contents, watch.failed ? 0 : maxAge);
    }
  }

  async walkTv(hostIndex, category, listing) {
    const partition = /^tv series\s*[★♥♦]/i;
    const groups = [listing];
    for (const folder of listing.folders.filter((child) => partition.test(child.name))) {
      const group = await this.fetchDirectory(hostIndex, folder.href);
      if (group.ok) groups.push(group);
    }
    for (const group of groups) {
      if (group.files.length) {
        // A TV collection can contain flat episodes from different shows.
        const flatShows = new Map();
        for (const file of this.select(group.files, 8)) {
          const { title } = extractTitleAndYear(file.name);
          if (!flatShows.has(title)) flatShows.set(title, []);
          flatShows.get(title).push(file);
        }
        for (const [name, files] of flatShows) {
          await this.processShow(hostIndex, { ...category, name, time: 0 }, { ok: true, folders: [], files });
        }
      }
      const folders = group.folders.filter((child) => !partition.test(child.name));
      await mapConcurrent(this.select(folders, 3), this.concurrency, (folder) => this.processShow(hostIndex, folder));
    }
  }

  async run() {
    this.report("probing");
    const listings = await Promise.all(this.hosts.map((_, i) => this.fetchDirectory(i, this.serverRoots[i], true)));
    const probeResults = listings.map(({ ok, detail }, i) => ({
      host: this.hosts[i], mount: this.serverRoots[i], ok, detail
    }));
    const reachableCount = probeResults.filter((probe) => probe.ok).length;
    this.report("probe_complete", { probeResults, reachableCount });

    const categories = listings.map((listing, hostIndex) => listing.folders
      .map((folder) => ({
        ...folder,
        type: isTvCategoryName(folder.name) || /\b(?:anime|cartoons?)\b/i.test(folder.name) ? "tv" : "movie"
      }))
      .filter(({ type }) => (type !== "tv" || !this.moviesOnly) && (type !== "movie" || !this.tvOnly)));
    this.totalSteps = categories.reduce((sum, folders) => sum + folders.length, 0);
    if (reachableCount && !this.totalSteps && !this.isCancelled()) {
      throw new Error("Reachable BDIX mounts returned no supported catalog categories.");
    }

    await Promise.all(categories.map(async (folders, hostIndex) => {
      for (const category of folders) {
        if (this.isCancelled()) return;
        this.report("crawling", { server: SERVER_IDS[hostIndex] || String(hostIndex + 1), category: category.href });
        const listing = await this.fetchDirectory(hostIndex, category.href);
        if (listing.ok) {
          const crawl = category.type === "tv" ? this.walkTv : this.walkMovies;
          await crawl.call(this, hostIndex, category, listing);
        }
        this.doneSteps++;
        this.report("category_complete");
      }
    }));
    this.report("completed", { progress: 100 });
    const completeHosts = new Set(probeResults.flatMap((probe, index) => (
      probe.ok && categories[index].length && !this.failedHosts.has(index) ? [String(index)] : []
    )));
    let unseenLinks = 0;
    if (this.audit && !this.isCancelled()) {
      for (const key of this.tvOnly ? [] : this.audit.movie) {
        if (completeHosts.has(key.slice(0, key.indexOf("|")))) unseenLinks++;
      }
      for (const key of this.moviesOnly ? [] : this.audit.tv) {
        if (completeHosts.has(key.slice(0, key.indexOf("|")))) unseenLinks++;
      }
    }
    return { movies: this.movies, tv: this.tv, stats: { ...this.stats }, probeResults, unseenLinks };
  }
}

module.exports = { Crawler };
