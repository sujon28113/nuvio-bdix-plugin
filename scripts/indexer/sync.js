const fs = require("fs");
const path = require("path");
const { ROOT_DIR, loadHosts, loadServerRoots, loadTmdbKey } = require("./config");
const { ensureDir, readJsonFile, readIndexedPaths, writeJsonAtomic, writeMeta, writeShards } = require("./store");
const { CatalogQueue } = require("./queue");
const { Crawler } = require("./crawler");
const { preparePublish, publishCatalog, lockCatalog } = require("./publish");

async function syncCatalog({
  mode = "incremental", publish = false, sample = false, overridesOnly = false,
  moviesOnly = false, tvOnly = false, isCancelled = () => false,
  onProgress = () => {}, log = console.log
} = {}) {
  if (sample && publish) throw new Error("Sample catalogs cannot be published.");
  if (moviesOnly && tvOnly) throw new Error("Choose either movies or TV, or omit both filters.");

  const localCache = path.join(ROOT_DIR, ".cache");
  ensureDir(localCache);
  const root = sample ? fs.mkdtempSync(path.join(localCache, "sample-")) : ROOT_DIR;
  if (sample) log("Sample output: " + root);
  const cacheDir = path.join(root, ".cache");
  const indexDir = path.join(root, "index");
  ensureDir(cacheDir);
  const unlock = lockCatalog(path.join(cacheDir, "sync.lock"));
  let timer;

  try {
    const remote = publish ? preparePublish(root) : null;
    const hosts = loadHosts();
    const serverRoots = loadServerRoots(hosts.length);
    const apiKey = overridesOnly ? "" : loadTmdbKey();
    if (!overridesOnly && !apiKey) throw new Error("Set TMDB_API_KEY before running the catalog crawler.");

    const existing = readJsonFile(path.join(indexDir, "meta.json"));
    if (existing?.hosts?.length && JSON.stringify(existing.hosts) !== JSON.stringify(hosts)) {
      throw new Error("BDIX_HOSTS differs from the existing catalog. Use a separate BDIX_RUNNER_ROOT for custom hosts.");
    }
    const queue = new CatalogQueue({
      pendingFile: path.join(cacheDir, "indexer-pending.json"),
      unresolvedFile: path.join(indexDir, "unresolved.json"),
      overridesFile: path.join(ROOT_DIR, "index", "overrides.json")
    }).load();
    const indexed = readIndexedPaths(indexDir);
    const cacheFile = path.join(cacheDir, "indexer-cache.json");
    const cacheData = readJsonFile(cacheFile, {}) || {};
    const overrides = queue.applyOverridesToPending();
    if (overrides.applied || overrides.rejected) {
      writeShards(indexDir, overrides);
      writeMeta(indexDir, hosts);
      queue.save();
      log(`Overrides applied: ${overrides.applied}. Rejected: ${overrides.rejected}.`);
    }
    let checkpointError;
    const crawler = new Crawler({
      hosts, serverRoots, apiKey, cacheData, queue, indexed,
      mode, isSample: sample, moviesOnly, tvOnly, onProgress,
      isCancelled: () => isCancelled() || !!checkpointError
    });

    function checkpoint() {
      // Keep retryable state behind durable catalog writes.
      writeShards(indexDir, crawler);
      writeMeta(indexDir, hosts);
      queue.save();
      writeJsonAtomic(cacheFile, cacheData);
      crawler.movies.clear();
      crawler.tv.clear();
    }

    let stats = crawler.stats;
    let probeResults = [];
    let unseenLinks = 0;
    if (!overridesOnly) {
      timer = setInterval(() => {
        if (crawler.stats.scannedFolders <= hosts.length || checkpointError || isCancelled()) return;
        try {
          checkpoint();
          log(`Checkpoint: ${crawler.stats.scannedFolders} folders read, ${crawler.stats.skippedFolders} skipped, ${crawler.stats.processedFiles} files seen.`);
        } catch (err) {
          checkpointError = err;
        }
      }, 45000);
      ({ stats, probeResults, unseenLinks } = await crawler.run());
      if (checkpointError) throw checkpointError;
      if (isCancelled()) return { cancelled: true };
      if (crawler.tmdb.authError) throw crawler.tmdb.authError;
      const reachable = probeResults.filter((probe) => probe.ok).length;
      if (!reachable) throw new Error("No BDIX catalog hosts responded.");
      if (stats.scannedFolders <= reachable) throw new Error("No BDIX category listings could be read.");
    }

    checkpoint();
    const meta = readJsonFile(path.join(indexDir, "meta.json"));
    const pending = queue.pendingCount();
    log(`Catalog: ${meta.totalMovies} movies, ${meta.totalTvShows} shows, ${meta.totalTvEpisodes} episodes. Unresolved: ${pending}.`);
    if (!overridesOnly) {
      log(`Crawl: ${stats.scannedFolders} folders read, ${stats.skippedFolders} skipped, ${stats.knownFiles} existing links seen.`);
      if (unseenLinks) log(`Review: ${unseenLinks} previously indexed links were absent from completed server listings.`);
      if (stats.directoryErrors || stats.metadataErrors) {
        log(`Retryable errors: ${stats.directoryErrors} directory listings, ${stats.metadataErrors} title lookups.`);
      }
    }
    const publication = publish ? publishCatalog(root, remote, meta, log) : { pushed: false, skipped: true, reason: "disabled" };
    return { meta, stats, pending, probeResults, unseenLinks, publication, root };
  } finally {
    clearInterval(timer);
    unlock();
  }
}

module.exports = { syncCatalog };
