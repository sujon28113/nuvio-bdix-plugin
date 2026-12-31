/**
 * Shard storage for the static catalog.
 *
 * Shards are plain JSON objects written atomically:
 *   index/m/<tmdbId % 100>.json -> { "<tmdbId>": [ [hostIndex, path, quality, size], ... ] }
 *   index/t/<tmdbId % 100>.json -> { "<tmdbId>": { "season-episode": [ ...entries ] } }
 * index/meta.json is always recomputed from the merged shard files on disk,
 * so counts and shard lists can never drift from reality.
 */

const fs = require("fs");
const path = require("path");
const { safeDecode } = require("./util");

function readJsonFile(file, fallback = null) {
  try {
    if (!fs.existsSync(file)) return fallback;
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    return fallback;
  }
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

/** Atomic JSON write (temp file in the same directory + rename). */
function writeJsonAtomic(file, value, pretty = false) {
  ensureDir(path.dirname(file));
  const tmp = `${file}.tmp-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const text = pretty ? JSON.stringify(value, null, 2) : JSON.stringify(value);
  try {
    fs.writeFileSync(tmp, text);
    fs.renameSync(tmp, file);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

function shardKeyOf(tmdbId) {
  const num = Number(tmdbId);
  return String(Math.abs(isNaN(num) ? 0 : Math.trunc(num)) % 100).padStart(2, "0");
}

function entryKey(entry) {
  return `${entry[0]}|${safeDecode(entry[1])}`;
}

function mergeEntryLists(existing, incoming) {
  const out = [];
  const seen = new Set();
  for (const list of [existing || [], incoming || []]) {
    for (const entry of list) {
      if (!Array.isArray(entry) || entry.length < 2) continue;
      const key = entryKey(entry);
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(entry);
    }
  }
  return out;
}

function mergeMovieShard(existing, updates) {
  const merged = existing && typeof existing === "object" ? { ...existing } : {};
  for (const [tmdbId, entries] of Object.entries(updates)) {
    merged[tmdbId] = mergeEntryLists(merged[tmdbId], entries);
  }
  return merged;
}

function mergeTvShard(existing, updates) {
  const merged = existing && typeof existing === "object" ? { ...existing } : {};
  delete merged.directories; // runtime dir table is produced by build.js only
  for (const [tmdbId, show] of Object.entries(updates)) {
    const outShow = { ...(merged[tmdbId] || {}) };
    for (const [epKey, entries] of Object.entries(show)) {
      outShow[epKey] = mergeEntryLists(outShow[epKey], entries);
    }
    merged[tmdbId] = outShow;
  }
  return merged;
}

/**
 * Merges catalog updates into the shard files under outDir.
 *
 * @param {string} outDir
 * @param {{ movies: Map<string, Array>, tv: Map<string, Map<string, Array>> }} catalog
 * @param {string} [log]
 * @returns {{ movieShards: number, tvShards: number }}
 */
function writeShards(outDir, catalog, log = () => {}) {
  const moviesDir = path.join(outDir, "m");
  const tvDir = path.join(outDir, "t");
  ensureDir(moviesDir);
  ensureDir(tvDir);

  const movieShards = new Map();
  for (const [tmdbId, entries] of catalog.movies.entries()) {
    if (!entries || !entries.length) continue;
    const key = shardKeyOf(tmdbId);
    if (!movieShards.has(key)) movieShards.set(key, {});
    movieShards.get(key)[String(tmdbId)] = entries;
  }

  const tvShards = new Map();
  for (const [tmdbId, showMap] of catalog.tv.entries()) {
    const show = {};
    for (const [epKey, entries] of showMap.entries()) {
      if (entries && entries.length) show[epKey] = entries;
    }
    if (!Object.keys(show).length) continue;
    const key = shardKeyOf(tmdbId);
    if (!tvShards.has(key)) tvShards.set(key, {});
    tvShards.get(key)[String(tmdbId)] = show;
  }

  for (const [key, updates] of movieShards.entries()) {
    const file = path.join(moviesDir, `${key}.json`);
    const existing = readJsonFile(file, {}) || {};
    const merged = mergeMovieShard(existing, updates);
    if (JSON.stringify(merged) !== JSON.stringify(existing)) writeJsonAtomic(file, merged);
  }
  for (const [key, updates] of tvShards.entries()) {
    const file = path.join(tvDir, `${key}.json`);
    const existing = readJsonFile(file, {}) || {};
    const merged = mergeTvShard(existing, updates);
    if (JSON.stringify(merged) !== JSON.stringify(existing)) writeJsonAtomic(file, merged);
  }
  if (movieShards.size || tvShards.size) {
    log(`Wrote ${movieShards.size} movie shard(s) and ${tvShards.size} TV shard(s) to ${outDir}`);
  }
  return { movieShards: movieShards.size, tvShards: tvShards.size };
}

/**
 * Recomputes meta.json purely from the shard files that exist on disk.
 */
function computeMeta(outDir, hosts) {
  const moviesDir = path.join(outDir, "m");
  const tvDir = path.join(outDir, "t");
  const movieShards = [];
  const tvShards = [];
  let totalMovies = 0;
  let totalTvShows = 0;
  let totalTvEpisodes = 0;
  let totalTvStreams = 0;
  let totalMovieStreams = 0;

  if (fs.existsSync(moviesDir)) {
    for (const file of fs.readdirSync(moviesDir).sort()) {
      if (!/^\d{2}\.json$/.test(file)) continue;
      const data = readJsonFile(path.join(moviesDir, file), {});
      if (!data || typeof data !== "object") continue;
      const ids = Object.keys(data);
      if (!ids.length) continue;
      movieShards.push(file.slice(0, 2));
      for (const id of ids) {
        totalMovies++;
        if (Array.isArray(data[id])) totalMovieStreams += data[id].length;
      }
    }
  }

  if (fs.existsSync(tvDir)) {
    for (const file of fs.readdirSync(tvDir).sort()) {
      if (!/^\d{2}\.json$/.test(file)) continue;
      const data = readJsonFile(path.join(tvDir, file), {});
      if (!data || typeof data !== "object") continue;
      const ids = Object.keys(data).filter((id) => id !== "directories");
      if (!ids.length) continue;
      tvShards.push(file.slice(0, 2));
      for (const id of ids) {
        totalTvShows++;
        const show = data[id] || {};
        for (const epKey of Object.keys(show)) {
          if (!Array.isArray(show[epKey])) continue;
          totalTvEpisodes++;
          totalTvStreams += show[epKey].length;
        }
      }
    }
  }

  return {
    version: 1,
    generatedAt: new Date().toISOString(),
    hosts: hosts && hosts.length ? hosts.slice() : [],
    totalMovies,
    totalMovieStreams,
    totalTvShows,
    totalTvEpisodes,
    totalTvStreams,
    shards: {
      movies: movieShards.sort(),
      tv: tvShards.sort()
    }
  };
}

function writeMeta(outDir, hosts) {
  const meta = computeMeta(outDir, hosts);
  const file = path.join(outDir, "meta.json");
  const existing = readJsonFile(file, {}) || {};
  const same = Object.keys(meta).filter((key) => key !== "generatedAt")
    .every((key) => JSON.stringify(meta[key]) === JSON.stringify(existing[key]));
  if (same) return existing;
  writeJsonAtomic(file, meta, true);
  return meta;
}

function readIndexedPaths(outDir) {
  const indexed = { movie: new Set(), tv: new Set() };
  for (const [type, dir] of [["movie", "m"], ["tv", "t"]]) {
    const shardDir = path.join(outDir, dir);
    if (!fs.existsSync(shardDir)) continue;
    for (const file of fs.readdirSync(shardDir).filter((name) => /^\d\d\.json$/.test(name))) {
      const shard = JSON.parse(fs.readFileSync(path.join(shardDir, file), "utf8"));
      for (const [id, value] of Object.entries(shard)) {
        if (id === "directories") continue;
        const lists = type === "movie" ? [value] : Object.values(value);
        for (const entries of lists) {
          for (const entry of entries) indexed[type].add(entryKey(entry));
        }
      }
    }
  }
  return indexed;
}

module.exports = {
  readJsonFile,
  writeJsonAtomic,
  ensureDir,
  entryKey,
  mergeEntryLists,
  readIndexedPaths,
  shardKeyOf,
  mergeMovieShard,
  mergeTvShard,
  writeShards,
  computeMeta,
  writeMeta
};
