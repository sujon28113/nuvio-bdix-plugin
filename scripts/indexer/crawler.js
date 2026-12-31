/**
 * BDIX h5ai crawler module.
 *
 * Walks DhakaFlix servers (14, 12, 7, 9) over HTTP JSON/HTML endpoints,
 * respects per-host concurrency limits, emits progress events, and is fully
 * resumable via a processed-folders checkpoint.
 */

const {
  sleep,
  nameFromUrl,
  isVideoFile,
  formatBytes,
  parseQuality,
  extractTitleAndYear,
  extractSeasonEpisode,
  looksEpisodic,
  extractSeasonFromFolder,
  isSeasonFolderName,
  isTvCategoryName,
  isGenericFolderName,
  isIgnoredFolderName,
  safeDecode,
  itemKey
} = require("./util");
const { TmdbMatcher } = require("./tmdb");

/** Concurrency worker helper. */
async function mapConcurrent(items, concurrency, fn) {
  const results = new Array(items.length);
  let currentIndex = 0;
  async function worker() {
    while (currentIndex < items.length) {
      const idx = currentIndex++;
      results[idx] = await fn(items[idx], idx);
    }
  }
  const workers = Array.from(
    { length: Math.min(concurrency, items.length) },
    () => worker()
  );
  await Promise.all(workers);
  return results;
}

class Crawler {
  constructor(options = {}) {
    this.hosts = options.hosts || [];
    this.serverRoots = options.serverRoots || [];
    this.outDir = options.outDir;
    this.tmdbKey = options.apiKey || "";
    this.cacheData = options.cacheData || { processedFolders: {}, fileSizes: {}, tmdbMatches: {} };
    this.logger = options.logger || console;
    this.fetchImpl = options.fetchImpl || ((...args) => fetch(...args));
    this.tmdbMatcher =
      options.tmdbMatcher ||
      new TmdbMatcher({
        apiKey: this.tmdbKey,
        cache: this.cacheData.tmdbMatches,
        fetchImpl: this.fetchImpl,
        logger: this.logger
      });
    this.queue = options.queue; // CatalogQueue instance
    this.isSample = !!options.isSample;
    this.moviesOnly = !!options.moviesOnly;
    this.tvOnly = !!options.tvOnly;
    this.concurrency = options.concurrency || 6;
    this.timeoutMs = options.timeoutMs || 4500;
    this.fetchImpl = options.fetchImpl || ((...args) => fetch(...args));
    this.onProgress = options.onProgress || (() => {});
    this.isCancelled = options.isCancelled || (() => false);
    this.totalSteps = 17; // 6 (server 14) + 4 (server 12) + 3 (server 7) + 4 (server 9)
    this.doneSteps = 0;

    // Accumulated results:
    // movies: Map<tmdbId, Array<[hostIndex, relativePath, quality, size]>>
    // tv: Map<tmdbId, Map<seasonEpisodeKey, Array<[hostIndex, relativePath, quality, size]>>>
    this.catalogMovies = new Map();
    this.catalogTv = new Map();

    this.stats = {
      scannedFolders: 0,
      processedFiles: 0,
      matchedMovies: 0,
      matchedTvShows: 0,
      matchedTvEpisodes: 0,
      unresolvedItems: 0,
      overriddenItems: 0
    };
  }

  async fetchH5aiDirectory(host, folderHref) {
    if (this.isCancelled()) return { folders: [], files: [] };
    const cleanHref = folderHref.endsWith("/") ? folderHref : `${folderHref}/`;
    // h5ai expects the POST on the server's mounted folder (e.g.
    // http://172.16.50.14/DHAKA-FLIX-14/), not on the bare origin.
    const firstSegment = cleanHref.split("/").filter(Boolean)[0];
    const mountPath = firstSegment ? `/${firstSegment}/` : "/";
    const postUrl = `${host.replace(/\/+$/, "")}${mountPath}`;

    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), this.timeoutMs) : null;

    try {
      const res = await this.fetchImpl(postUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Referer": postUrl,
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
        },
        body: JSON.stringify({
          action: "get",
          items: { href: cleanHref, what: 1 }
        }),
        signal: controller ? controller.signal : undefined
      });
      if (timer) clearTimeout(timer);

      if (!res || !res.ok) {
        this.logFetchError(postUrl, `HTTP ${res ? res.status : "no-response"}`);
        return { folders: [], files: [] };
      }
      let data;
      try {
        data = await res.json();
      } catch (parseErr) {
        this.logFetchError(postUrl, "invalid JSON response");
        return { folders: [], files: [] };
      }
      if (!data || !Array.isArray(data.items)) {
        this.logFetchError(postUrl, "unexpected response shape");
        return { folders: [], files: [] };
      }

      const normalizedTarget = safeDecode(cleanHref).replace(/\/+$/, "");
      const folders = [];
      const files = [];

      for (const item of data.items) {
        if (!item || !item.href) continue;
        const decodedHref = safeDecode(item.href).replace(/\/+$/, "");
        if (decodedHref === normalizedTarget) continue;
        if (!decodedHref.startsWith(normalizedTarget + "/")) continue;

        const relative = decodedHref.substring(normalizedTarget.length + 1);
        if (relative.includes("/")) continue;

        const name = nameFromUrl(item.href);
        if (isIgnoredFolderName(name)) continue;

        const isFolder = item.size == null || item.href.endsWith("/");
        if (isFolder) {
          folders.push({ name, href: item.href });
        } else if (isVideoFile(item.href)) {
          files.push({ name, href: item.href, size: item.size });
        }
      }
      return { folders, files };
    } catch (err) {
      if (timer) clearTimeout(timer);
      return { folders: [], files: [] };
    }
  }

  async getOrFetchFileSize(hostIndex, fileHref) {
    if (!fileHref) return null;
    if (this.cacheData.fileSizes[fileHref] !== undefined) {
      return this.cacheData.fileSizes[fileHref];
    }
    const host = this.hosts[hostIndex];
    if (!host) return null;

    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 3000) : null;
    try {
      const url = `${host.replace(/\/+$/, "")}${fileHref.startsWith("/") ? "" : "/"}${fileHref}`;
      const res = await this.fetchImpl(url, {
        method: "HEAD",
        headers: { "User-Agent": "Mozilla/5.0" },
        signal: controller ? controller.signal : undefined
      });
      if (timer) clearTimeout(timer);
      const cl = res.headers && res.headers.get ? res.headers.get("Content-Length") : null;
      if (cl) {
        const bytes = parseInt(cl, 10);
        if (!isNaN(bytes) && bytes > 0) {
          this.cacheData.fileSizes[fileHref] = bytes;
          return bytes;
        }
      }
    } catch (e) {
      if (timer) clearTimeout(timer);
    }
    this.cacheData.fileSizes[fileHref] = null;
    return null;
  }

  isFolderProcessed(hostIndex, folderHref) {
    const key = `${hostIndex}:${folderHref}`;
    return !!this.cacheData.processedFolders[key];
  }

  markFolderProcessed(hostIndex, folderHref) {
    const key = `${hostIndex}:${folderHref}`;
    this.cacheData.processedFolders[key] = Date.now();
  }

  report(phase, details = {}) {
    this.onProgress({
      phase,
      stats: { ...this.stats },
      progress: Math.min(100, Math.round((this.doneSteps / this.totalSteps) * 100)),
      stepsDone: this.doneSteps,
      stepsTotal: this.totalSteps,
      ...details
    });
  }

  tickStep() {
    this.doneSteps = Math.min(this.totalSteps, this.doneSteps + 1);
  }

  /** Logs a fetch problem at most once per URL so the dashboard shows real errors. */
  logFetchError(url, reason) {
    if (!this._fetchErrors) this._fetchErrors = new Set();
    const key = `${url}|${reason}`;
    if (this._fetchErrors.has(key)) return;
    this._fetchErrors.add(key);
    console.warn(`[crawler] ${url} -> ${reason}`);
    this.report("crawling_error", { url, reason });
  }

  /**
   * Quick reachability probe for every host. Returns the hosts that answered.
   * Uses HEAD on the server's mount path with a short timeout.
   */
  async probeHosts(roots) {
    const mounts = roots || [
      "/DHAKA-FLIX-14/",
      "/DHAKA-FLIX-12/",
      "/DHAKA-FLIX-7/",
      "/DHAKA-FLIX-9/"
    ];
    const results = [];
    for (let i = 0; i < this.hosts.length; i++) {
      if (this.isCancelled()) break;
      const host = this.hosts[i];
      const mount = mounts[i] || mounts[i % mounts.length] || "/";
      const url = `${host.replace(/\/+$/, "")}${mount}`;
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), 1500) : null;
      let ok = false;
      let detail = "";
      try {
        const res = await this.fetchImpl(url, {
          method: "HEAD",
          headers: { "User-Agent": "Mozilla/5.0" },
          signal: controller ? controller.signal : undefined
        });
        if (timer) clearTimeout(timer);
        ok = !!(res && res.ok);
        detail = res ? `HTTP ${res.status}` : "no response";
      } catch (err) {
        if (timer) clearTimeout(timer);
        detail = err && err.name === "AbortError" ? "timeout" : err.message || "error";
      }
      results.push({ host, mount, ok, detail });
    }
    return results;
  }

  // ---------------------------------------------------------------------------
  // MOVIE INDEXING
  // ---------------------------------------------------------------------------
  async processMovieFile(hostIndex, rawFolderName, fileHref, rawSize) {
    if (this.isCancelled()) return;
    this.stats.processedFiles++;

    const { title, year } = extractTitleAndYear(rawFolderName || nameFromUrl(fileHref));
    if (!title || title.length < 2) return;

    const key = itemKey("movie", title, year);
    const override = this.queue ? this.queue.getOverrideDecision("movie", title, year) : null;

    let tmdbId = null;
    let tmdbTitle = title;
    let tmdbYear = year;

    if (override) {
      if (override.kind === "reject") return;
      tmdbId = String(override.id);
      tmdbTitle = override.title;
      tmdbYear = override.year;
      this.stats.overriddenItems++;
    } else {
      const outcome = await this.tmdbMatcher.matchDetailed(title, year, "movie");
      if (outcome.match) {
        tmdbId = String(outcome.match.id);
        tmdbTitle = outcome.match.title;
        tmdbYear = outcome.match.year;
      } else if (!outcome.transient && this.queue) {
        let sizeBytes = rawSize;
        if (sizeBytes == null) sizeBytes = await this.getOrFetchFileSize(hostIndex, fileHref);
        const humanSize = formatBytes(sizeBytes);
        this.queue.recordMovie(key, {
          title,
          year,
          reason: outcome.reason,
          candidates: outcome.candidates || [],
          sampleFiles: [nameFromUrl(fileHref)],
          items: [[hostIndex, fileHref, parseQuality(fileHref), humanSize]]
        });
        this.stats.unresolvedItems++;
        return;
      } else {
        return;
      }
    }

    if (!tmdbId) return;

    let sizeBytes = rawSize;
    if (sizeBytes == null) sizeBytes = await this.getOrFetchFileSize(hostIndex, fileHref);
    const humanSize = formatBytes(sizeBytes);
    const quality = parseQuality(rawFolderName || nameFromUrl(fileHref));

    if (!this.catalogMovies.has(tmdbId)) {
      this.catalogMovies.set(tmdbId, []);
      this.stats.matchedMovies++;
    }

    const existing = this.catalogMovies.get(tmdbId);
    if (!existing.some((e) => e[1] === fileHref)) {
      existing.push([hostIndex, fileHref, quality, humanSize]);
    }
  }

  // ---------------------------------------------------------------------------
  // TV INDEXING
  // ---------------------------------------------------------------------------
  async processTvShowFolder(hostIndex, showFolder) {
    if (this.isCancelled()) return;
    const sHost = this.hosts[hostIndex];
    if (!sHost) return;

    const { title, year } = extractTitleAndYear(showFolder.name);
    if (!title || title.length < 2) return;

    const key = itemKey("tv", title, year);
    const override = this.queue ? this.queue.getOverrideDecision("tv", title, year) : null;

    let tmdbId = null;
    let tmdbTitle = title;
    let tmdbYear = year;

    if (override) {
      if (override.kind === "reject") return;
      tmdbId = String(override.id);
      tmdbTitle = override.title;
      tmdbYear = override.year;
      this.stats.overriddenItems++;
    } else {
      const outcome = await this.tmdbMatcher.matchDetailed(title, year, "tv");
      if (outcome.match) {
        tmdbId = String(outcome.match.id);
        tmdbTitle = outcome.match.title;
        tmdbYear = outcome.match.year;
      } else if (!outcome.transient && this.queue) {
        // Collect files to present sample context to AI
        const showListing = await this.fetchH5aiDirectory(sHost, showFolder.href);
        const sampleFiles = showListing.files.map((f) => f.name).slice(0, 3);
        if (showListing.folders.length && sampleFiles.length < 3) {
          const s1 = await this.fetchH5aiDirectory(sHost, showListing.folders[0].href);
          for (const f of s1.files) {
            if (sampleFiles.length < 3) sampleFiles.push(f.name);
          }
        }
        this.queue.recordTv(key, {
          title,
          year,
          reason: outcome.reason,
          candidates: outcome.candidates || [],
          sampleFiles,
          episodes: {}
        });
        this.stats.unresolvedItems++;
        return;
      } else {
        return;
      }
    }

    if (!tmdbId) return;

    if (!this.catalogTv.has(tmdbId)) {
      this.catalogTv.set(tmdbId, new Map());
      this.stats.matchedTvShows++;
    }
    const showMap = this.catalogTv.get(tmdbId);

    const showListing = await this.fetchH5aiDirectory(sHost, showFolder.href);
    this.stats.scannedFolders++;

    async function processFiles(files, defaultSeason) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const se = extractSeasonEpisode(file.name);
        const s = (se && se.season) || defaultSeason || 1;
        const e = (se && se.episode) || i + 1;
        const epKey = `${s}-${e}`;

        let sizeBytes = file.size;
        if (sizeBytes == null) sizeBytes = await this.getOrFetchFileSize(hostIndex, file.href);
        const humanSize = formatBytes(sizeBytes);

        if (!showMap.has(epKey)) showMap.set(epKey, []);
        const existing = showMap.get(epKey);
        if (!existing.some((item) => item[1] === file.href)) {
          existing.push([hostIndex, file.href, parseQuality(file.name), humanSize]);
          this.stats.matchedTvEpisodes++;
        }
      }
    }

    if (showListing.folders.length > 0) {
      for (const sFolder of showListing.folders) {
        if (this.isCancelled()) return;
        const seasonNum = extractSeasonFromFolder(sFolder.name) || 1;
        const seasonListing = await this.fetchH5aiDirectory(sHost, sFolder.href);
        this.stats.scannedFolders++;
        await processFiles.call(this, seasonListing.files, seasonNum);
      }
    }

    if (showListing.files.length > 0) {
      await processFiles.call(this, showListing.files, 1);
    }

    this.markFolderProcessed(hostIndex, showFolder.href);
  }

  // ---------------------------------------------------------------------------
  // SERVER CRAWL SPECIFICATIONS
  // ---------------------------------------------------------------------------
  async crawlServer14() {
    const hostIndex = 0;
    const host = this.hosts[hostIndex];
    if (!host) return;
    if (this.unreachableHosts && this.unreachableHosts.has(host)) {
      this.report("skipping_host", { server: "14", host });
      return;
    }

    const categories = [
      "/DHAKA-FLIX-14/English Movies (1080p)/",
      "/DHAKA-FLIX-14/Hindi Movies/",
      "/DHAKA-FLIX-14/SOUTH INDIAN MOVIES/",
      "/DHAKA-FLIX-14/Animation Movies (1080p)/",
      "/DHAKA-FLIX-14/IMDb Top-250 Movies/"
    ];
    if (!this.moviesOnly) {
      categories.push("/DHAKA-FLIX-14/KOREAN TV & WEB Series/");
    }

    for (const catHref of categories) {
      if (this.isCancelled()) return;
      this.report("crawling", { server: "14", category: catHref });
      const catListing = await this.fetchH5aiDirectory(host, catHref);
      this.stats.scannedFolders++;

      // --- TV branch: Korean category folders are show folders themselves ---
      if (catHref.includes("KOREAN") && !this.moviesOnly) {
        let showFolders = catListing.folders;
        if (this.isSample) showFolders = showFolders.slice(0, 5);
        for (const showFolder of showFolders) {
          if (this.isCancelled()) return;
          if (this.isFolderProcessed(hostIndex, showFolder.href)) continue;
          await this.processTvShowFolder(hostIndex, showFolder);
        }
        this.tickStep();
        if (this.isSample) break;
        continue;
      }

      // --- Movie branch ---
      let movieFoldersToProcess = [];

      if (catListing.folders.length > 0) {
        const foldersToInspect = this.isSample
          ? catListing.folders.filter((f) => f.name.includes("2024") || f.name.includes("2023")).slice(0, 1)
          : catListing.folders;

        for (const subFolder of foldersToInspect) {
          if (this.isCancelled()) return;
          const subListing = await this.fetchH5aiDirectory(host, subFolder.href);
          this.stats.scannedFolders++;

          if (subListing.folders.length > 0) movieFoldersToProcess.push(...subListing.folders);
          if (subListing.files.length > 0 && !this.tvOnly) {
            for (const f of subListing.files) {
              await this.processMovieFile(hostIndex, f.name, f.href, f.size);
            }
          }
        }
      }

      if (catListing.files.length > 0 && !this.tvOnly) {
        for (const f of catListing.files) {
          await this.processMovieFile(hostIndex, f.name, f.href, f.size);
        }
      }

      if (this.isSample) {
        movieFoldersToProcess = movieFoldersToProcess.slice(0, 30);
      }

      await mapConcurrent(movieFoldersToProcess, this.concurrency, async (folder) => {
        if (this.isCancelled()) return;
        if (this.isFolderProcessed(hostIndex, folder.href)) return;
        const dirListing = await this.fetchH5aiDirectory(host, folder.href);
        this.stats.scannedFolders++;
        for (const file of dirListing.files) {
          await this.processMovieFile(hostIndex, file.name, file.href, file.size);
        }
        this.markFolderProcessed(hostIndex, folder.href);
      });

      this.tickStep();
      if (this.isSample) break;
    }
  }

  async crawlServer12() {
    if (this.moviesOnly) return;
    const hostIndex = 1;
    const host = this.hosts[hostIndex];
    if (!host) return;
    if (this.unreachableHosts && this.unreachableHosts.has(host)) {
      this.report("skipping_host", { server: "12", host });
      return;
    }

    const partitions = [
      "/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♥  A  —  L/",
      "/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♦  M  —  R/",
      "/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♦  S  —  Z/",
      "/DHAKA-FLIX-12/TV-WEB-Series/TV Series ★  0  —  9/"
    ];

    for (const partHref of partitions) {
      if (this.isCancelled()) return;
      this.report("crawling", { server: "12", category: partHref });
      const partListing = await this.fetchH5aiDirectory(host, partHref);
      this.stats.scannedFolders++;

      let showFolders = partListing.folders;
      if (this.isSample) showFolders = showFolders.slice(0, 8);

      for (const showFolder of showFolders) {
        if (this.isCancelled()) return;
        if (this.isFolderProcessed(hostIndex, showFolder.href)) continue;
        await this.processTvShowFolder(hostIndex, showFolder);
      }

      this.tickStep();
      if (this.isSample) break;
    }
  }

  async crawlServer7() {
    if (this.tvOnly) return;
    const hostIndex = 2;
    const host = this.hosts[hostIndex];
    if (!host) return;
    if (this.unreachableHosts && this.unreachableHosts.has(host)) {
      this.report("skipping_host", { server: "7", host });
      return;
    }

    const categories = [
      "/DHAKA-FLIX-7/English Movies/",
      "/DHAKA-FLIX-7/Foreign Language Movies/",
      "/DHAKA-FLIX-7/Kolkata Bangla Movies/"
    ];

    for (const catHref of categories) {
      if (this.isCancelled()) return;
      this.report("crawling", { server: "7", category: catHref });
      const catListing = await this.fetchH5aiDirectory(host, catHref);
      this.stats.scannedFolders++;

      let folders = catListing.folders;
      if (this.isSample) folders = folders.slice(0, 10);

      // Direct video files in the category folder itself
      if (!this.tvOnly) {
        for (const f of catListing.files) {
          await this.processMovieFile(hostIndex, f.name, f.href, f.size);
        }
      }

      await mapConcurrent(folders, this.concurrency, async (folder) => {
        if (this.isCancelled()) return;
        if (this.isFolderProcessed(hostIndex, folder.href)) return;
        const dirListing = await this.fetchH5aiDirectory(host, folder.href);
        this.stats.scannedFolders++;
        for (const file of dirListing.files) {
          await this.processMovieFile(hostIndex, file.name, file.href, file.size);
        }
        this.markFolderProcessed(hostIndex, folder.href);
      });

      this.tickStep();
      if (this.isSample) break;
    }
  }

  async crawlServer9() {
    const hostIndex = 3;
    const host = this.hosts[hostIndex];
    if (!host) return;
    if (this.unreachableHosts && this.unreachableHosts.has(host)) {
      this.report("skipping_host", { server: "9", host });
      return;
    }

    const categories = [
      "/DHAKA-FLIX-9/Awards & TV Shows/",
      "/DHAKA-FLIX-9/Cartoons & Animations/",
      "/DHAKA-FLIX-9/Documentary/",
      "/DHAKA-FLIX-9/WWE Shows/"
    ];

    for (const catHref of categories) {
      if (this.isCancelled()) return;
      this.report("crawling", { server: "9", category: catHref });
      const catListing = await this.fetchH5aiDirectory(host, catHref);
      this.stats.scannedFolders++;

      let folders = catListing.folders;
      if (this.isSample) folders = folders.slice(0, 5);

      for (const folder of folders) {
        if (this.isCancelled()) return;
        if (this.isFolderProcessed(hostIndex, folder.href)) continue;

        const isTv = isTvCategoryName(catHref) || looksEpisodic(folder.name);
        if (isTv && !this.moviesOnly) {
          await this.processTvShowFolder(hostIndex, folder);
        } else if (!this.tvOnly) {
          const dirListing = await this.fetchH5aiDirectory(host, folder.href);
          this.stats.scannedFolders++;
          for (const file of dirListing.files) {
            await this.processMovieFile(hostIndex, folder.name, file.href, file.size);
          }
          this.markFolderProcessed(hostIndex, folder.href);
        }
      }

      this.tickStep();
      if (this.isSample) break;
    }
  }

  async run() {
    this.report("probing");
    const probeResults = await this.probeHosts(this.serverRoots);
    const reachable = probeResults.filter((p) => p.ok);
    this.unreachableHosts = new Set(probeResults.filter((p) => !p.ok).map((p) => p.host));
    this.report("probe_complete", { probeResults, reachableCount: reachable.length });

    this.report("starting");
    await this.crawlServer14();
    await this.crawlServer12();
    await this.crawlServer7();
    await this.crawlServer9();
    this.report("completed", { progress: 100 });
    return {
      movies: this.catalogMovies,
      tv: this.catalogTv,
      stats: { ...this.stats },
      probeResults
    };
  }
}

module.exports = { Crawler };
