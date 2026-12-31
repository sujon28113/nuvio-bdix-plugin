#!/usr/bin/env node

/**
 * DhakaFlix Catalog Indexer CLI
 *
 * This is a thin wrapper around the modular indexer core.
 * Usage:
 *   node scripts/index-catalog.js --sample          # Fast sample run
 *   node scripts/index-catalog.js --resume          # Full crawl, resuming from cache
 *   node scripts/index-catalog.js --apply-overrides  # Apply decisions from overrides.json
 */

const path = require("path");
const fs = require("fs");

const {
  loadHosts,
  loadTmdbKey,
  ROOT_DIR
} = require("./indexer/config");
const { readJsonFile, writeJsonAtomic, writeShards, writeMeta, ensureDir } = require("./indexer/store");
const { Crawler } = require("./indexer/crawler");
const { CatalogQueue } = require("./indexer/queue");

const CACHE_DIR = path.join(ROOT_DIR, ".cache");
const CACHE_FILE = path.join(CACHE_DIR, "indexer-cache.json");
const PENDING_FILE = path.join(CACHE_DIR, "indexer-pending.json");
const INDEX_DIR = path.join(ROOT_DIR, "index");

const args = process.argv.slice(2);
const IS_SAMPLE = args.includes("--sample");
const MOVIES_ONLY = args.includes("--movies-only");
const TV_ONLY = args.includes("--tv-only");
const FORCE = args.includes("--force");
const RESUME = args.includes("--resume") || !FORCE;
const APPLY_OVERRIDES = args.includes("--apply-overrides");

async function main() {
  console.log("=================================================");
  console.log("⚡ DhakaFlix Static Catalog Indexer");
  console.log("=================================================");

  const hosts = loadHosts();
  const tmdbKey = loadTmdbKey();

  if (!tmdbKey) {
    console.error("❌ Error: TMDB_API_KEY is required in src/bdix-dhakaflix/constants.js or environment.");
    process.exit(1);
  }

  ensureDir(CACHE_DIR);
  ensureDir(INDEX_DIR);

  const queue = new CatalogQueue({
    pendingFile: PENDING_FILE,
    unresolvedFile: path.join(INDEX_DIR, "unresolved.json"),
    overridesFile: path.join(INDEX_DIR, "overrides.json")
  }).load();

  if (APPLY_OVERRIDES) {
    console.log("🛠️  Applying overrides to pending queue...");
    const { movies, tv, applied, rejected } = queue.applyOverridesToPending();
    if (applied > 0) {
      log(`Applied ${applied} override(s).`);
    }
    if (rejected > 0) {
      log(`Rejected ${rejected} item(s) (no override found).`);
    }

    // Re-write the pending queue after applying overrides.
    queue.save();

    // Regenerate unresolved.json
    const doc = queue.buildUnresolvedDoc();
    doc.generatedAt = new Date().toISOString();
    writeJsonAtomic(path.join(INDEX_DIR, "unresolved.json"), doc, true);

    // Rewrite shards meta.json only if we had changes
    if (applied > 0 || rejected > 0) {
      writeShards(INDEX_DIR, {
        movies: queue.pending.entries ? {} : {}, // empty because pending items are removed
        tv: {}
      });
    }
    // Even with just overrides, ensure shard integrity and recompute meta.
    writeMeta(INDEX_DIR, hosts);
    console.log("✅ Override application complete.");
    return;
  }

  const cacheData = (RESUME && !FORCE)
    ? readJsonFile(CACHE_FILE, { tmdbMatches: {}, processedFolders: {}, fileSizes: {} })
    : { tmdbMatches: {}, processedFolders: {}, fileSizes: {} };

  const queue = new CatalogQueue({
    pendingFile: PENDING_FILE,
    unresolvedFile: path.join(INDEX_DIR, "unresolved.json"),
    overridesFile: path.join(INDEX_DIR, "overrides.json")
  }).load();

  // Apply overrides first if present
  if (Object.keys(queue.overrides.entries || {}).length) {
    console.log("🛠️  Found existing overrides; applying them before crawl...");
    const { movies, tv, applied, rejected } = queue.applyOverridesToPending();
    if (applied > 0) {
      log(`Applied ${applied} override(s) from overrides.json.`);
    }
    queue.save();
  }

  const cacheData2 = readJsonFile(CACHE_FILE, cacheData);

  const crawler = new Crawler({
    hosts,
    apiKey: tmdbKey,
    cacheData: cacheData2,
    queue,
    isSample: IS_SAMPLE,
    moviesOnly: MOVIES_ONLY,
    tvOnly: TV_ONLY,
    onProgress: (evt) => {
      if (evt.phase === "crawling") {
        process.stdout.write(`\r  [${evt.server}] ${evt.category.slice(0, 40).padEnd(40)} | M:${evt.stats.matchedMovies} T:${evt.stats.matchedTvShows} E:${evt.stats.matchedTvEpisodes} U:${evt.stats.unresolvedItems}   `);
      }
    }
  });

  const results = await crawler.run();
  console.log("\n\n💾 Finalizing shards and meta...");

  writeShards(INDEX_DIR, results, (msg) => console.log(`  ${msg}`));
  const meta = writeMeta(INDEX_DIR, hosts);

  queue.save();
  writeJsonAtomic(CACHE_FILE, cacheData2);

  console.log(`\n🎉 Indexing Complete!`);
  console.log(`   - Movies: ${meta.totalMovies}`);
  console.log(`   - TV Shows: ${meta.totalTvShows} (${meta.totalTvEpisodes} episodes)`);
  console.log(`   - Unresolved: ${queue.pendingCount()}`);
  console.log(`   - Shards: index/m/ (${meta.shards.movies.length}) index/t/ (${meta.shards.tv.length})\n`);
}

function log(msg) { console.log(msg); }

main().catch((err) => {
  console.error("\n❌ Fatal error:", err);
  process.exit(1);
});
