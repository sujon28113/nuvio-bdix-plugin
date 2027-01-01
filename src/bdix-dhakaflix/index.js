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

import { USER_AGENT, DEBUG, TMDB_API_KEY, FALLBACK_TMDB_KEY } from "./constants.js";
import { lookupStaticIndex } from "./indexClient.js";
import { getTmdbMetadata } from "./tmdb.js";
import { BoundedCache } from "./cache.js";
import { Lookup, getLastTimings } from "./lookup.js";
import { routeServers, collectionPath, alternateMovieCollection } from "./routing.js";
import { parseMediaMetadata, formatStreamTitle, sortStreams } from "./parser.js";
import {
  generateSearchQueries,
  nameFromUrl,
  normalizeStreamUrl,
  isVideoFile
} from "./utils.js";
import {
  probeRecoveringHosts,
  getServerSearchHref,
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
  const lookup = new Lookup();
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

    return await resolveStreams(tmdbId, type, targetSeason, targetEpisode, lookup);
  } catch (error) {
    console.error(`[DhakaFlix] Unexpected error in getStreams: ${error.message}`);
    return [];
  } finally {
    lookup.finish();
  }
}

// Give the bundled/remote catalog a head start. A slow index and a live
// search can finish independently on bridges with working timers.
const INDEX_HEAD_START_MS = 500;

async function resolveStreams(tmdbId, type, season, episode, lookup) {
  const started = Date.now();
  const indexed = lookupStaticIndex(tmdbId, type, season, episode, lookup).then(streams => {
    lookup.stats.indexMs = Date.now() - started;
    return streams;
  });
  let timer;
  let initial;
  try {
    initial = lookup.canSchedule ? await Promise.race([
      indexed, new Promise(resolve => { timer = setTimeout(resolve, INDEX_HEAD_START_MS); })
    ]) : await indexed;
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
  if (initial?.length) {
    lookup.stats.indexed = true;
    return initial;
  }
  const live = searchLive(tmdbId, type, season, episode, lookup).catch(error => {
    if (DEBUG) console.log(`[DhakaFlix] Live search error: ${error.message}`);
    return [];
  });
  if (initial) return live;

  const winner = await Promise.race([
    indexed.then(streams => ({ streams, indexed: true })),
    live.then(streams => ({ streams, indexed: false }))
  ]);
  if (winner.streams.length) {
    lookup.stats.indexed = winner.indexed;
    return winner.streams;
  }
  const streams = await (winner.indexed ? live : indexed);
  lookup.stats.indexed = !winner.indexed && streams.length > 0;
  return streams;
}

async function searchLive(tmdbId, type, targetSeason, targetEpisode, lookup) {
  const apiKey = TMDB_API_KEY && TMDB_API_KEY !== "YOUR_TMDB_API_KEY_HERE" ? TMDB_API_KEY : FALLBACK_TMDB_KEY;
  if (!apiKey) {
    console.error("[DhakaFlix] A TMDB v3 API key is required for live search.");
    return [];
  }

  lookup.startLive();
  probeRecoveringHosts(type, lookup);
  const start = Date.now();
  const meta = await getTmdbMetadata(tmdbId, type, apiKey, lookup);
  lookup.stats.tmdbMs = Date.now() - start;
  if (lookup.closed()) return [];
  if (!meta || !meta.title) {
    console.error(`[DhakaFlix] Failed to resolve TMDB metadata for ${type} ${tmdbId}`);
    return [];
  }

  // Prefer the host that last supplied an episode for this series.
  const searchQueries = generateSearchQueries(meta.title, meta.original_title, type === "movie" ? meta.year : null);
  if (!searchQueries.length) return [];
  const preferred = type === "tv" ? showHosts.get(String(tmdbId)) : null;

  const { primary, fallback } = routeServers(type, meta);

  // A failed recovery probe deprioritizes a host, but cannot exclude it.
  for (const server of primary.slice()) {
    const probe = lookup.stats.probes[server.id];
    if (primary.length > 1 && probe && (!probe.status || probe.status >= 500)) {
      fallback.push(primary.splice(primary.indexOf(server), 1)[0]);
    }
  }
  if (preferred) {
    const group = primary.includes(preferred) ? primary : fallback;
    const index = group.indexOf(preferred);
    if (index >= 0) primary.unshift(group.splice(index, 1)[0]);
  }
  return searchGroup(primary, fallback, searchQueries, type, meta,
    targetSeason, targetEpisode, String(tmdbId), lookup);
}

// Once a playable match exists, allow nearby quality variants to arrive
// without holding the result for a slow host's entire network timeout.
const EXTRA_RESULTS_MS = 250;

// Start backups if primary servers are still silent, or immediately on a miss.
const BACKUP_DELAY_MS = 450;
const showHosts = new BoundedCache(24, 10 * 60 * 1000);

async function searchGroup(primary, fallback, queries, type, meta, season, episode, id, lookup) {
  const streams = new Map();
  const { canSchedule } = lookup;
  let timer;
  let backupTimer;

  function collect(server, results) {
    if (lookup.closed() || !results.length) return;
    if (type === "tv" && !streams.size) showHosts.set(id, server);
    for (const stream of results) {
      if (stream.url && !streams.has(stream.url)) {
        streams.set(stream.url, stream);
        lookup.stats.servers[server.id].streams++;
      }
    }
    if (streams.size && canSchedule && timer === undefined) {
      timer = setTimeout(() => lookup.stop("grace"), EXTRA_RESULTS_MS);
    }
  }

  async function search(server) {
    const start = Date.now();
    const root = server.id === "12" ? "/DHAKA-FLIX-12/TV-WEB-Series/" : "/" + server.serverName + "/";
    const path = server.id === "12" ? getServerSearchHref(server, meta.title) : collectionPath(server, type, meta);
    const stats = lookup.stats.servers[server.id] = {
      requests: 0, cacheHits: 0, items: 0, streams: 0, narrowedPaths: Number(path !== root),
      usedRootFallback: false, status: "pending"
    };
    const seen = new Set();
    const emit = results => collect(server, results);

    async function attempt(query, href) {
      const items = await searchServer(server, query, href, lookup, stats);
      if (lookup.closed() || !items.length) return;
      const candidates = items.filter(item => {
        if (!item || !item.href || seen.has(item.href)) return false;
        seen.add(item.href);
        return true;
      });
      stats.items += candidates.length;
      if (type === "movie") {
        await processMovieItems(server, candidates, meta, emit, lookup);
      } else {
        await processTvItems(server, candidates, meta, season, episode, emit, lookup);
      }
    }

    try {
      await attempt(queries[0], path);
      if (type === "movie" && !streams.size && !lookup.closed() && stats.status === "pending") {
        const alternate = alternateMovieCollection(server, meta);
        if (alternate) {
          stats.narrowedPaths++;
          await attempt(queries[0], alternate);
        }
      }
      // Adjacent years cover differing festival and theatrical release dates.
      // Only spend the extra round after a quick miss on an async bridge.
      if (canSchedule && !streams.size && !lookup.closed() && type === "movie" &&
          /^(19|20)\d{2}$/.test(meta.year) && path.includes(meta.year) &&
          !/(?:Before|-\d{4}\))\/$/.test(path)) {
        if (stats.status === "pending" && Date.now() - start < BACKUP_DELAY_MS &&
            lookup.deadline - Date.now() > 1000) {
          stats.narrowedPaths += 2;
          await Promise.all([-1, 1].map(offset =>
            attempt(queries[0], path.replace(meta.year, String(Number(meta.year) + offset)))));
        }
      }
      if (stats.status === "timeout") return;
      // A nonempty search can still contain only unrelated titles or episodes.
      if (!streams.size && !lookup.closed() && path !== root) {
        stats.usedRootFallback = true;
        await attempt(queries[0], root);
        if (stats.status === "timeout") return;
      }
      if (!streams.size && !lookup.closed()) {
        const alternatives = queries.slice(1);
        if (canSchedule) {
          await Promise.all(alternatives.map(query => attempt(query, root)));
        } else {
          for (const query of alternatives) {
            if (streams.size || lookup.closed()) break;
            await attempt(query, root);
          }
        }
      }
    } catch (error) {
      stats.status = "error";
      if (DEBUG) console.log(`[DhakaFlix] ${server.name}: ${error.message}`);
    } finally {
      stats.ms = Date.now() - start;
      stats.cached = stats.requests === 0 && stats.cacheHits > 0;
      if (stats.streams) stats.status = "ok";
      else if (stats.status === "pending") stats.status = lookup.done ? "cancelled" : "empty";
    }
  }

  async function run(servers) {
    if (canSchedule) return Promise.all(servers.map(search));
    for (const server of servers) {
      if (streams.size || lookup.closed()) break;
      await search(server);
    }
  }

  try {
    const main = run(primary);
    if (fallback.length && canSchedule) {
      const delay = new Promise(resolve => {
        backupTimer = setTimeout(resolve, BACKUP_DELAY_MS);
      });
      await Promise.race([main, delay, lookup.stopped]);
    } else if (!canSchedule) {
      await main;
    }
    const pending = [main];
    if (!streams.size && fallback.length && !lookup.closed()) pending.push(run(fallback));
    await Promise.all(pending);
    return sortStreams(Array.from(streams.values()));
  } finally {
    if (timer !== undefined) clearTimeout(timer);
    if (backupTimer !== undefined) clearTimeout(backupTimer);
  }
}

// Older TV bridges can lack Promise.allSettled. One failed folder should
// never discard a playable stream found by its sibling.
function visitFolders(folders, visit) {
  return Promise.all(folders.map(folder => visit(folder).catch(error => {
    if (DEBUG) console.log(`[DhakaFlix] Folder error: ${error.message}`);
  })));
}

function matchesTitle(name, meta, type) {
  const year = type === "movie" ? meta.year : null;
  return isTitleMatch(name, meta.title, year, type) ||
    (meta.original_title && meta.original_title !== meta.title &&
     isTitleMatch(name, meta.original_title, year, type));
}

function isMovieExtra(name, meta) {
  const extra = /(?:^|[. _-])(?:sample|trailer|teaser)(?:[. _-]*\d{1,2})?$/i;
  const stem = name.replace(/\.[a-z0-9]{2,4}$/i, "");
  return extra.test(stem) && !extra.test(meta.title) && !extra.test(meta.original_title || "");
}

async function processMovieItems(server, items, meta, collect, lookup) {
  const streams = [];
  const candidateFolders = [];

  for (const item of items) {
    if (!item || !item.href) continue;
    const rawName = nameFromUrl(item.href);

    // Case A: Direct video file returned by h5ai search
    if (isVideoFile(item.href)) {
      if (!isMovieExtra(rawName, meta) && matchesTitle(rawName, meta, "movie")) {
        addStreamResult(server, streams, rawName, item.href, item.size);
      }
      continue;
    }

    // Case B: Directory returned by search
    const isFolder = item.size == null || item.href.endsWith("/");
    if (isFolder && matchesTitle(rawName, meta, "movie")) {
      candidateFolders.push({
        href: item.href,
        name: rawName,
        score: scoreMatch(rawName, meta.title, meta.year)
      });
    }
  }

  if (streams.length) {
    collect(streams);
    return;
  }

  // Rank candidate folders and only crawl top 3 to prevent over-fetching
  const topFolders = candidateFolders
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  await visitFolders(topFolders, async folder => {
    const { files } = await fetchDirectoryEntries(server, folder.href, lookup);
    const matches = [];
    for (const file of files) {
      if (isVideoFile(file.href) && !isMovieExtra(file.name, meta)) {
        addStreamResult(server, matches, file.name, file.href, file.size);
      }
    }
    collect(matches);
  });
}

// A season directory may be named simply "Season 2". Check its parent
// against the show title instead of tokenizing the entire server path.
function parentPath(href) {
  const end = href.endsWith("/") ? href.length - 1 : href.length;
  return href.slice(0, href.lastIndexOf("/", end - 1) + 1);
}

async function processTvItems(server, items, meta, targetSeason, targetEpisode, collect, lookup) {
  const streams = [];
  const matchingSeasonFolders = [];
  const candidateShowFolders = [];
  const matchesShow = name => matchesTitle(name, meta, "tv");
  // Adjacent files usually share the same encoded season path.
  let lastParent;
  let verifiedParent;
  let showParent;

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
        showParent = matchesShow(folder) && (!hasSeasonNumber(folder) || inSeason);
        verifiedParent = inSeason && (showParent || matchesShow(nameFromUrl(parentPath(parent))));
      }
      if (!matchesEpisodeFile(rawName, targetSeason, targetEpisode, verifiedParent)) continue;
      if (verifiedParent || showParent || matchesShow(rawName)) {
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

  if (folders.length) lookup.extendForSeries();
  await visitFolders(folders.slice(0, 2), async folder => {
    let listing = await fetchDirectoryEntries(server, folder.href, lookup);
    if (lookup.closed()) return;
    let inSeason = direct;
    if (!direct && listing.folders.length) {
      let season = listing.folders.find(f => matchesSeasonFolder(f.name, targetSeason));
      if (!season && !listing.folders.some(f => hasSeasonNumber(f.name))) {
        season = listing.folders.slice().sort((a, b) =>
          a.name.localeCompare(b.name, undefined, { numeric: true })
        )[targetSeason - 1];
      }
      if (!season) return;
      listing = await fetchDirectoryEntries(server, season.href, lookup);
      inSeason = true;
    }
    if (lookup.closed()) return;
    const matches = [];
    matchAndAddEpisode(server, matches, listing.files, targetSeason, targetEpisode, inSeason);
    collect(matches);
  });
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
    provider: server.name,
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

module.exports = { getStreams, getLastTimings };
