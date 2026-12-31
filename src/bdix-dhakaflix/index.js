/**
 * DhakaFlix Nuvio Native Provider
 * Ported from CloudStream Kotlin BdixDhakaFlix extension
 *
 * Highly optimized for QuickJS / Hermes on Android TV:
 * - Smart Server Routing by language & genre (cuts unnecessary server requests)
 * - Dead-host circuit breaker (skips offline servers in 0ms)
 * - LRU in-memory caching for TMDB, search, and directory listings
 * - Parallel execution across queries and directories
 * - Direct episode file extraction from search results
 */

// =============================================================================
// TMDB API KEY CONFIGURATION
// Configured with personal TMDB v3 API key.
// =============================================================================
const TMDB_API_KEY = "e80ea2a38c45dc7aaccf08b1babcd3a7";

// Optional community fallback key (from reference CloudStream extension)
const FALLBACK_TMDB_KEY = "e6333b32409e02a4a6eba6fb7ff866bb";

import { USER_AGENT, DEBUG } from "./constants.js";
import { lookupStaticIndex } from "./indexClient.js";
import { getTmdbMetadata } from "./tmdb.js";
import { BoundedCache } from "./cache.js";
import { routeServers } from "./routing.js";
import { parseMediaMetadata, formatStreamTitle, sortStreams } from "./parser.js";
import {
  generateSearchQueries,
  nameFromUrl,
  normalizeStreamUrl,
  isVideoFile
} from "./utils.js";
import {
  searchServer,
  fetchDirectoryEntries,
  isTitleMatch,
  scoreMatch,
  hasSeasonNumber,
  hasEpisodeNumber,
  matchesSeasonFolder,
  matchesEpisodeFile
} from "./h5ai.js";

/**
 * Main Nuvio Entry Point
 *
 * @param {string} tmdbId - Numeric TMDB ID string (e.g. "872585")
 * @param {string} [mediaType="movie"] - "movie" or "tv"
 * @param {number|string|null} [season=null] - Season number (for TV shows)
 * @param {number|string|null} [episode=null] - Episode number (for TV shows)
 * @returns {Promise<Array<object>>} Array of Nuvio stream objects
 */
async function getStreams(tmdbId, mediaType = "movie", season = null, episode = null) {
  try {
    if (DEBUG) {
      console.log(
        `[DhakaFlix] Request: ${mediaType} TMDB:${tmdbId}${
          mediaType === "tv" ? ` S:${season} E:${episode}` : ""
        }`
      );
    }

    if (!tmdbId) {
      console.error("[DhakaFlix] Error: Missing tmdbId parameter");
      return [];
    }

    const type = mediaType === "tv" || mediaType === "series" ? "tv" : "movie";

    // 2. Validate TV parameters
    let targetSeason = null;
    let targetEpisode = null;
    if (type === "tv") {
      targetSeason = parseInt(season, 10);
      targetEpisode = parseInt(episode, 10);
      if (isNaN(targetSeason) || isNaN(targetEpisode)) {
        console.error(
          `[DhakaFlix] Invalid or missing season/episode for TV show (season=${season}, episode=${episode})`
        );
        return [];
      }
    }

    // =========================================================================
    // Check the bundled catalog before making any live requests.
    // =========================================================================
    try {
      const staticStreams = await lookupStaticIndex(
        tmdbId,
        type,
        targetSeason,
        targetEpisode
      );
      if (staticStreams && staticStreams.length > 0) {
        if (DEBUG) {
          console.log(
            `[DhakaFlix] ⚡ Fast-path hit! Returning ${staticStreams.length} stream(s) instantly`
          );
        }
        return staticStreams;
      }
    } catch (indexErr) {
      if (DEBUG) {
        console.log(`[DhakaFlix] Static index fast-path error: ${indexErr.message}`);
      }
    }

    // =========================================================================
    // FALLBACK: Live BDIX Scraper
    // =========================================================================
    if (DEBUG) {
      console.log(`[DhakaFlix] Fallback: Executing live BDIX scraper for ${type} ${tmdbId}...`);
    }

    // 3. Validate TMDB API Key for live search
    let apiKey = TMDB_API_KEY;
    if (!apiKey || apiKey === "YOUR_TMDB_API_KEY_HERE") {
      if (FALLBACK_TMDB_KEY) {
        apiKey = FALLBACK_TMDB_KEY;
      } else {
        console.error(
          "[DhakaFlix] ERROR: TMDB_API_KEY is not configured! Please set a valid TMDB v3 API key."
        );
        return [];
      }
    }

    // 4. Resolve TMDB ID to Title, Year, Language, and Genres (cached)
    const meta = await getTmdbMetadata(tmdbId, type, apiKey);
    if (!meta || !meta.title) {
      console.error(`[DhakaFlix] Failed to resolve TMDB metadata for ${type} ${tmdbId}`);
      return [];
    }

    // Prefer the host that last supplied an episode for this series.
    const searchQueries = generateSearchQueries(meta.title, meta.original_title);
    const preferred = type === "tv" ? showHosts.get(String(tmdbId)) : null;

    const { primary, fallback } = routeServers(type, meta);

    if (preferred) {
      const group = primary.includes(preferred) ? primary : fallback;
      const index = group.indexOf(preferred);
      if (index >= 0) primary.unshift(group.splice(index, 1)[0]);
    }
    return await searchGroup(primary, fallback, searchQueries, type, meta,
      targetSeason, targetEpisode, String(tmdbId));
  } catch (error) {
    console.error(`[DhakaFlix] Unexpected error in getStreams: ${error.message}`);
    return [];
  }
}

// Once a playable match exists, allow nearby quality variants to arrive
// without holding the result for a slow host's entire network timeout.
const EXTRA_RESULTS_MS = 250;

// Start backups if primary servers are still silent, or immediately on a miss.
const BACKUP_DELAY_MS = 450;
const showHosts = new BoundedCache(24, 10 * 60 * 1000);

async function searchGroup(primary, fallback, queries, type, meta, season, episode, id) {
  const streams = new Map();
  const canSchedule = typeof setTimeout === "function" && typeof clearTimeout === "function";
  let timer;
  let finish;
  let closed = false;
  const isClosed = () => closed;
  const grace = new Promise(resolve => { finish = resolve; });

  function collect(server, results) {
    if (closed || !results.length) return;
    if (type === "tv" && !streams.size) showHosts.set(id, server);
    for (const stream of results) {
      if (stream.url && !streams.has(stream.url)) streams.set(stream.url, stream);
    }
    if (streams.size && canSchedule && timer === undefined) {
      timer = setTimeout(finish, EXTRA_RESULTS_MS);
    }
  }

  async function search(server, query, seen) {
    const items = await searchServer(server, query, meta.title, isClosed);
    if (closed || !items.length) return;
    const emit = results => collect(server, results);
    const candidates = seen ? items.filter(item => {
      if (!item || !item.href || seen.has(item.href)) return false;
      seen.add(item.href);
      return true;
    }) : items;
    if (type === "movie") {
      await processMovieItems(server, candidates, meta, emit, canSchedule);
    } else {
      await processTvItems(server, candidates, meta, season, episode, emit, isClosed);
    }
  }

  async function run(servers) {
    const tasks = [];
    for (const server of servers) {
      const seen = queries.length > 1 ? new Set() : null;
      for (const query of queries) {
        const task = search(server, query, seen).catch(error => {
          if (DEBUG) console.log(`[DhakaFlix] ${server.name}: ${error.message}`);
        });
        if (canSchedule) {
          tasks.push(task);
        } else {
          await task;
          if (streams.size) return;
        }
      }
    }
    await Promise.all(tasks);
  }

  let backupTimer;
  try {
    const main = run(primary);
    if (fallback.length && canSchedule) {
      const delay = new Promise(resolve => {
        backupTimer = setTimeout(resolve, BACKUP_DELAY_MS);
      });
      await Promise.race([main, delay, grace]);
    } else if (!canSchedule) {
      await main;
    }
    const pending = [main];
    if (!streams.size && fallback.length) pending.push(run(fallback));
    await Promise.race([Promise.all(pending), grace]);
    return sortStreams(Array.from(streams.values()));
  } finally {
    closed = true;
    if (timer !== undefined) clearTimeout(timer);
    if (backupTimer !== undefined) clearTimeout(backupTimer);
  }
}

async function processMovieItems(server, items, meta, collect, canSchedule) {
  const streams = [];
  const candidateFolders = [];

  for (const item of items) {
    if (!item || !item.href) continue;
    const rawName = nameFromUrl(item.href);

    // Case A: Direct video file returned by h5ai search
    if (isVideoFile(item.href)) {
      if (isTitleMatch(rawName, meta.title, meta.year, "movie")) {
        addStreamResult(server, streams, rawName, item.href, item.size);
      }
      continue;
    }

    // Case B: Directory returned by search
    const isFolder = item.size == null || item.href.endsWith("/");
    if (isFolder && isTitleMatch(rawName, meta.title, meta.year, "movie")) {
      candidateFolders.push({
        href: item.href,
        name: rawName,
        score: scoreMatch(rawName, meta.title, meta.year)
      });
    }
  }

  if (streams.length) {
    collect(streams);
    if (!canSchedule) return;
  }

  // Rank candidate folders and only crawl top 3 to prevent over-fetching
  const topFolders = candidateFolders
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  await Promise.allSettled(topFolders.map(async folder => {
    const { files } = await fetchDirectoryEntries(server, folder.href);
    const matches = [];
    for (const file of files) {
      if (isVideoFile(file.href)) {
        addStreamResult(server, matches, file.name, file.href, file.size);
      }
    }
    collect(matches);
  }));
}

// A season directory may be named simply "Season 2". Check its parent
// against the show title instead of tokenizing the entire server path.
function parentPath(href) {
  const end = href.endsWith("/") ? href.length - 1 : href.length;
  return href.slice(0, href.lastIndexOf("/", end - 1) + 1);
}

async function processTvItems(server, items, meta, targetSeason, targetEpisode, collect, closed) {
  const streams = [];
  const matchingSeasonFolders = [];
  const candidateShowFolders = [];
  const matchesShow = name => isTitleMatch(name, meta.title, null, "tv");
  // Adjacent files usually share the same encoded season path.
  let lastParent;
  let verifiedParent;

  for (const item of items) {
    if (!item || !item.href) continue;
    const rawName = nameFromUrl(item.href);
    if (isVideoFile(item.href)) {
      // Files named "Episode 3" are safe to use when the path confirms
      // both the season and show. Reject conflicting explicit numbering.
      const parent = parentPath(item.href);
      if (parent !== lastParent) {
        lastParent = parent;
        const folder = nameFromUrl(parent);
        const inSeason = matchesSeasonFolder(folder, targetSeason);
        verifiedParent = inSeason && (matchesShow(folder) || matchesShow(nameFromUrl(parentPath(parent))));
      }
      if (!matchesEpisodeFile(rawName, targetSeason, targetEpisode, verifiedParent)) continue;
      if (verifiedParent || matchesShow(rawName)) {
        addStreamResult(server, streams, rawName, item.href, item.size);
      }
      continue;
    }
    if (streams.length || (item.size != null && !item.href.endsWith("/"))) continue;

    if (matchesSeasonFolder(rawName, targetSeason) &&
        (matchesShow(rawName) || matchesShow(nameFromUrl(parentPath(item.href))))) {
      matchingSeasonFolders.push(item);
    } else if (!hasSeasonNumber(rawName) && matchesShow(rawName)) {
      candidateShowFolders.push({
        href: item.href,
        score: scoreMatch(rawName, meta.title, meta.year)
      });
    }
  }

  if (streams.length) {
    collect(streams);
    return;
  }

  // Follow each show to its season as soon as that directory arrives.
  // A slow sibling should not delay an already matched episode.
  const direct = matchingSeasonFolders.length > 0;
  const folders = direct
    ? matchingSeasonFolders
    : candidateShowFolders.sort((a, b) => b.score - a.score);

  await Promise.allSettled(folders.slice(0, 2).map(async folder => {
    let listing = await fetchDirectoryEntries(server, folder.href);
    if (closed()) return;
    let inSeason = direct;
    if (!direct && listing.folders.length) {
      let season = listing.folders.find(f => matchesSeasonFolder(f.name, targetSeason));
      if (!season && !listing.folders.some(f => hasSeasonNumber(f.name))) {
        season = listing.folders.slice().sort((a, b) =>
          a.name.localeCompare(b.name, undefined, { numeric: true })
        )[targetSeason - 1];
      }
      if (!season) return;
      listing = await fetchDirectoryEntries(server, season.href);
      inSeason = true;
    }
    if (closed()) return;
    const matches = [];
    matchAndAddEpisode(server, matches, listing.files, targetSeason, targetEpisode, inSeason);
    collect(matches);
  }));
}

/**
 * Searches list of video files for the episode and adds stream
 */
function matchAndAddEpisode(
  server,
  streams,
  files,
  targetSeason,
  targetEpisode,
  isInSeasonFolder
) {
  // 1. Explicit regex matching
  for (const file of files) {
    if (matchesEpisodeFile(file.name, targetSeason, targetEpisode, isInSeasonFolder)) {
      addStreamResult(server, streams, file.name, file.href, file.size);
    }
  }

  // Ordinal fallback is only safe for unnumbered listings. E01, E03
  // must never produce E03 when the caller asks for missing E02.
  if (!streams.length && isInSeasonFolder && files.length >= targetEpisode &&
      !files.some(file => hasEpisodeNumber(file.name))) {
    const sortedFiles = files.slice().sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { numeric: true })
    );
    const file = sortedFiles[targetEpisode - 1];
    if (file) {
      addStreamResult(server, streams, file.name, file.href, file.size);
    }
  }
}

/**
 * Formats and pushes a stream object into results array.
 */
function addStreamResult(server, streams, fileName, fileHref, sizeInput = null) {
  const meta = parseMediaMetadata(fileHref, sizeInput);
  const directUrl = normalizeStreamUrl(server.mainUrl, fileHref);

  const streamObj = {
    name: "DhakaFlix",
    title: formatStreamTitle(meta, server.name),
    url: directUrl,
    quality: meta.resolution,
    headers: {
      "User-Agent": USER_AGENT,
      "Referer": `${server.mainUrl}/`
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

module.exports = { getStreams };
