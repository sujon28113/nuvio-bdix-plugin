// The build includes a bounded snapshot. Source-only consumers and shards
// beyond the build budget use the original GitHub and CDN endpoints.
import { USER_AGENT, DEBUG, SERVERS } from "./constants.js";
import { normalizeStreamUrl, fetchData, isVideoFile } from "./utils.js";
import { parseMediaMetadata, formatStreamTitle, sortStreams } from "./parser.js";
import { BoundedCache } from "./cache.js";

// =============================================================================
// REPO CONFIGURATION & ENDPOINTS
// Auto-derived from sujon28113/nuvio-bdix-plugin (main branch)
// =============================================================================

const GITHUB_OWNER = "sujon28113";
const GITHUB_REPO = "nuvio-bdix-plugin";
const GITHUB_BRANCH = "main";

export const PRIMARY_INDEX_BASE = `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/${GITHUB_BRANCH}/index`;
export const CDN_INDEX_BASE = `https://cdn.jsdelivr.net/gh/${GITHUB_OWNER}/${GITHUB_REPO}@${GITHUB_BRANCH}/index`;

// Known DhakaFlix server hosts mapping to hostIndex [0, 1, 2, 3]
export const DEFAULT_HOSTS = SERVERS.map(server => server.mainUrl);
const SERVER_NAMES = new Map(SERVERS.map(server => [server.mainUrl, server.name]));

// =============================================================================
// IN-MEMORY LRU CACHING (Hermes-safe, bounded)
// =============================================================================

// Shard cache: holds up to 15 shards with 30-minute TTL
const catalog = typeof __BDIX_CATALOG__ === "undefined" ? null : __BDIX_CATALOG__;
const localTitles = {};
const shardCache = new BoundedCache(15, 30 * 60 * 1000);
const INDEX_PRIMARY_MS = 1250;
const INDEX_BACKUP_MS = 850;

// Meta cache: single item, 30-minute TTL
let cachedMeta = null;
let metaExpiry = 0;

/**
 * Calculates two-digit shard key from numeric TMDB ID:
 * e.g. "872585" -> "85", "1396" -> "96", "77236" -> "36"
 *
 * @param {string|number} tmdbId
 * @returns {string}
 */
export function getShardKey(tmdbId) {
  const num = parseInt(tmdbId, 10);
  if (isNaN(num)) return "00";
  return String(Math.abs(num) % 100).padStart(2, "0");
}

/**
 * Lightweight fetch helper with timeout
 */
async function fetchIndexJson(url, timeoutMs, lookup) {
  try {
    return await fetchData(url, { headers: { Accept: "application/json" } }, timeoutMs, "json", lookup);
  } catch {
    return null;
  }
}

/**
 * Fetches index/meta.json with CDN fallback and in-memory caching
 */
export async function getIndexMeta(lookup) {
  if (catalog) return catalog;
  const now = Date.now();
  if (cachedMeta && now < metaExpiry) {
    return cachedMeta;
  }

  // 1. Try primary GitHub raw URL
  let meta = await fetchIndexJson(`${PRIMARY_INDEX_BASE}/meta.json`, INDEX_PRIMARY_MS, lookup);

  // 2. Try CDN fallback
  if (!meta) {
    meta = await fetchIndexJson(`${CDN_INDEX_BASE}/meta.json`, INDEX_BACKUP_MS, lookup);
  }

  if (meta && Array.isArray(meta.hosts)) {
    cachedMeta = meta;
    metaExpiry = now + 30 * 60 * 1000;
    return meta;
  }

  // Return fallback default meta if offline/unreachable
  return {
    version: 1,
    hosts: DEFAULT_HOSTS
  };
}

/**
 * Fetches a single shard file (e.g. index/m/85.json or index/t/96.json)
 *
 * @param {"m"|"t"} subDir - "m" for movies, "t" for TV
 * @param {string} shardKey - "00" through "99"
 * @returns {Promise<object|null>}
 */
export async function fetchShard(subDir, shardKey, lookup) {
  const cacheKey = `shard_${subDir}_${shardKey}`;
  const cached = shardCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const shardPath = `${subDir}/${shardKey}.json`;
  if (catalog) {
    const bundled = catalog.shards[shardPath];
    if (!bundled) return null;
    if (typeof bundled === "string") {
      const parsed = JSON.parse(bundled);
      shardCache.set(cacheKey, parsed);
      return parsed;
    }
  }

  // 1. Primary raw GitHub fetch
  let data = await fetchIndexJson(`${PRIMARY_INDEX_BASE}/${shardPath}`, INDEX_PRIMARY_MS, lookup);

  // 2. Secondary jsDelivr CDN fetch
  if (!data) {
    data = await fetchIndexJson(`${CDN_INDEX_BASE}/${shardPath}`, INDEX_BACKUP_MS, lookup);
  }

  if (data && typeof data === "object") {
    shardCache.set(cacheKey, data);
    return data;
  }

  return null;
}

/**
 * Fast-path static index lookup.
 *
 * @param {string} tmdbId - TMDB ID string (e.g. "872585")
 * @param {"movie"|"tv"} mediaType - "movie" or "tv"
 * @param {number|null} [season=null]
 * @param {number|null} [episode=null]
 * @returns {Promise<Array<object>>} Nuvio stream objects or empty array on miss
 */
export async function lookupStaticIndex(tmdbId, mediaType = "movie", season = null, episode = null, lookup) {
  if (!tmdbId) return [];

  const type = mediaType === "tv" || mediaType === "series" ? "tv" : "movie";
  const shardKey = getShardKey(tmdbId);
  const subDir = type === "movie" ? "m" : "t";

  try {
    const id = String(tmdbId);
    const episodeKey = `${season}-${episode}`;
    const entriesFor = titles => type === "movie" ? titles?.[id] : titles?.[id]?.[episodeKey];
    if (catalog?.local?.[subDir] && !localTitles[subDir]) {
      localTitles[subDir] = JSON.parse(catalog.local[subDir]);
    }
    let entries = entriesFor(localTitles[subDir]);
    let directories;
    if (!entries?.length) {
      const shard = await fetchShard(subDir, shardKey, lookup);
      entries = entriesFor(shard);
      directories = shard?.directories;
    }

    if (!entries || !Array.isArray(entries) || entries.length === 0) {
      if (DEBUG) console.log(`[DhakaFlix Index] Miss: ${type} ${tmdbId} not found in shard ${shardKey}.`);
      return [];
    }

    // Get hosts mapping
    const meta = await getIndexMeta(lookup);
    const hosts = (meta && meta.hosts) || DEFAULT_HOSTS;

    const streams = [];
    const seen = new Set();

    for (const entry of entries) {
      if (!Array.isArray(entry)) continue;
      const [hostIndex, path, quality, size] = entry;
      const relativePath = Array.isArray(path) && directories?.[path[0]] ? directories[path[0]] + path[1] : path;
      const host = hosts[hostIndex];
      if (!host || typeof relativePath !== "string" || !relativePath.startsWith("/") || !isVideoFile(relativePath)) continue;
      const serverName = SERVER_NAMES.get(host) || "DhakaFlix";
      const directUrl = normalizeStreamUrl(host, relativePath);
      if (seen.has(directUrl)) continue;
      seen.add(directUrl);

      // Parse rich release metadata dynamically from relativePath and shard size
      const meta = parseMediaMetadata(relativePath, size, quality);

      const streamObj = {
        name: "DhakaFlix ⚡",
        provider: serverName,
        title: formatStreamTitle(meta, serverName),
        url: directUrl,
        quality: meta.resolution,
        headers: {
          "User-Agent": USER_AGENT,
          "Referer": `${host}/`
        },
        behaviorHints: {
          filename: meta.filename
        },
        _meta: meta
      };

      if (meta.formattedSize) {
        streamObj.size = meta.formattedSize;
      }
      if (meta.sizeBytes) {
        streamObj.behaviorHints.videoSize = meta.sizeBytes;
      }

      streams.push(streamObj);
    }

    if (DEBUG) {
      console.log(`[DhakaFlix Index] ⚡ HIT! Discovered ${streams.length} stream(s) for ${type} ${tmdbId}.`);
    }

    return sortStreams(streams);
  } catch (err) {
    if (DEBUG) console.log(`[DhakaFlix Index] Lookup error: ${err.message}`);
    return [];
  }
}
