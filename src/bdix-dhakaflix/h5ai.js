/**
 * DhakaFlix h5ai Server Interface & HTML Table Parser
 * Optimized for QuickJS / Hermes on Android TV:
 * - Dead-host circuit breaker
 * - LRU in-memory caching
 * - Fast linear regex parsing without DOM
 * - Relevance ranking to avoid over-crawling
 * - Partitioned search for TV Server 12
 */

import {
  nameFromUrl,
  isVideoFile,
  normalizeStreamUrl,
  fetchData
} from "./utils.js";
import { parseSizeToBytes, formatBytes } from "./parser.js";
import { USER_AGENT, REQUEST_TIMEOUT_MS, SERVERS } from "./constants.js";
import { memoryCache } from "./cache.js";
import { isHostDead, markHostDead, markHostAlive, needsProbe, recordProbe } from "./circuitBreaker.js";

/**
 * Returns the optimal search href root.
 * On Server 12, partitions by first letter for a 4x search speedup.
 *
 * @param {object} server
 * @param {string} title
 * @returns {string}
 */
export function getServerSearchHref(server, title) {
  if (server.id === "12" && title) {
    let clean = title.trim();
    if (/^the\s+/i.test(clean)) clean = clean.substring(4).trim();
    else if (/^a\s+/i.test(clean)) clean = clean.substring(2).trim();
    else if (/^an\s+/i.test(clean)) clean = clean.substring(3).trim();

    const firstChar = clean.charAt(0).toUpperCase();
    if (/[0-9]/.test(firstChar)) {
      return `/DHAKA-FLIX-12/TV-WEB-Series/TV Series ★  0  —  9/`;
    }
    if (/[A-L]/.test(firstChar)) {
      return `/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♥  A  —  L/`;
    }
    if (/[M-R]/.test(firstChar)) {
      return `/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♦  M  —  R/`;
    }
    if (/[S-Z]/.test(firstChar)) {
      return `/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♦  S  —  Z/`;
    }
    return `/DHAKA-FLIX-12/TV-WEB-Series/`;
  }
  return `/${server.serverName}/`;
}

// Probe only hosts coming out of cooldown. The lookup never waits for HEAD.
export function probeRecoveringHosts(type, lookup) {
  if (!lookup.canSchedule) return;
  for (const server of SERVERS) {
    if (!server.mediaTypes.includes(type) || !needsProbe(server.mainUrl)) continue;
    const started = Date.now();
    const url = server.mainUrl + "/" + server.serverName + "/";
    fetchData(url, { method: "HEAD" }, 1200, "status", lookup)
      .catch(() => 0)
      .then(status => {
        if (lookup.closed()) return;
        recordProbe(server.mainUrl, status);
        lookup.stats.probes[server.id] = {
          ms: Date.now() - started, ok: status >= 200 && status < 400, status
        };
      });
  }
}

/**
 * Executes raw h5ai POST search request
 */
async function executeSearchRequest(server, href, query, lookup, stats) {
  const searchUrl = `${server.mainUrl}/${server.serverName}/`;
  const bodyPayload = JSON.stringify({
    action: "get",
    search: {
      href: href,
      pattern: query,
      ignorecase: true
    }
  });

  try {
    const data = await fetchData(
      searchUrl,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Referer": searchUrl,
          "User-Agent": USER_AGENT
        },
        body: bodyPayload
      },
      REQUEST_TIMEOUT_MS, "json", lookup
    );

    if (!data || !Array.isArray(data.search)) return null;

    markHostAlive(server.mainUrl);
    return data.search;
  } catch (error) {
    if (isTimeout(error)) stats.status = "timeout";
    else if (!lookup.closed()) markHostDead(server.mainUrl);
    return null;
  }
}

// A slow directory scan does not mean the host is offline.
function isTimeout(error) {
  return /timeout|timed out|aborted/i.test(error.message || String(error));
}

// Cache each path separately. An empty partition must not hide a root match.
export async function searchServer(server, query, searchHref, lookup, stats) {
  if (!query || lookup.closed()) return [];
  const cacheKey = `search_${server.id}_${searchHref}_${query.toLowerCase().trim()}`;
  const cached = memoryCache.get(cacheKey);
  if (cached) {
    stats.cacheHits++;
    return cached;
  }
  if (isHostDead(server.mainUrl)) {
    stats.status = "cooldown";
    return [];
  }

  stats.requests++;
  const results = await executeSearchRequest(server, searchHref, query, lookup, stats);
  if (lookup.closed()) return [];
  if (!results) {
    if (stats.status !== "timeout") stats.status = "error";
    return [];
  }
  if (results.length <= 500) {
    memoryCache.set(cacheKey, results, results.length ? 5 * 60 * 1000 : 30000);
  }
  return results;
}

/**
 * Fetches and parses an h5ai directory listing HTML page.
 * Uses in-memory caching and pure regex parser.
 *
 * @param {object} server
 * @param {string} folderHref
 * @returns {Promise<{ folders: Array<{ name: string, href: string }>, files: Array<{ name: string, href: string }> }>}
 */
export async function fetchDirectoryEntries(server, folderHref, lookup) {
  if (!server || !folderHref || isHostDead(server.mainUrl)) return { folders: [], files: [] };

  const targetUrl = normalizeStreamUrl(server.mainUrl, folderHref);
  const cacheKey = "dir_" + targetUrl;
  const cached = memoryCache.get(cacheKey);
  if (cached) return cached;

  try {
    const html = await fetchData(
      targetUrl,
      {
        method: "GET",
        headers: {
          "Referer": `${server.mainUrl}/`,
          "User-Agent": USER_AGENT
        }
      },
      REQUEST_TIMEOUT_MS,
      "text", lookup
    );

    if (html == null) {
      return { folders: [], files: [] };
    }

    const start = Date.now();
    const result = parseDirectoryHtml(html, folderHref);
    if (lookup) lookup.stats.parseMs += Date.now() - start;

    markHostAlive(server.mainUrl);
    const count = result.files.length + result.folders.length;
    if (count && count <= 500) memoryCache.set(cacheKey, result);
    return result;
  } catch (error) {
    if (!isTimeout(error) && (!lookup || !lookup.closed())) markHostDead(server.mainUrl);
    return { folders: [], files: [] };
  }
}

/**
 * Parses h5ai HTML table entries via fast linear regex without DOM / Cheerio.
 *
 * @param {string} html
 * @param {string} baseHref
 * @returns {{ folders: Array<{ name: string, href: string }>, files: Array<{ name: string, href: string }> }}
 */
export function parseDirectoryHtml(html, baseHref) {
  const folders = [];
  const files = [];

  const trRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  let trMatch;
  let foundAnyTr = false;

  while ((trMatch = trRegex.exec(html)) !== null) {
    const trContent = trMatch[1];
    foundAnyTr = true;

    const isFolder =
      /alt=["']folder["']/i.test(trContent) ||
      /class=["'][^"']*folder[^"']*["']/i.test(trContent);

    const aMatch = trContent.match(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);
    if (!aMatch) continue;

    const rawHref = aMatch[1];
    const rawText = aMatch[2].replace(/<[^>]+>/g, "").trim();

    if (
      rawText === ".." ||
      rawText === "../" ||
      rawText.toLowerCase() === "parent directory" ||
      rawHref === "../" ||
      rawHref.endsWith("/../") ||
      rawHref === baseHref
    ) {
      continue;
    }

    const resolvedHref = resolveRelativeHref(baseHref, rawHref);

    if (isFolder || resolvedHref.endsWith("/")) {
      folders.push({
        name: rawText || nameFromUrl(resolvedHref),
        href: resolvedHref
      });
    } else if (isVideoFile(resolvedHref)) {
      // Extract size from table cell (<td class="fb-s">2818704 KB</td>)
      const sizeMatch = trContent.match(/<td[^>]*class=["'][^"']*fb-s[^"']*["'][^>]*>([\s\S]*?)<\/td>/i);
      const rawSize = sizeMatch ? sizeMatch[1].replace(/<[^>]+>/g, "").trim() : null;
      const sizeBytes = parseSizeToBytes(rawSize);
      const formattedSize = sizeBytes ? formatBytes(sizeBytes) : (rawSize || null);

      files.push({
        name: rawText || nameFromUrl(resolvedHref),
        href: resolvedHref,
        size: formattedSize,
        sizeBytes: sizeBytes
      });
    }
  }

  // Fallback for minimal non-table listings
  if (!foundAnyTr || (folders.length === 0 && files.length === 0)) {
    const aRegex = /<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
    let aMatch;
    while ((aMatch = aRegex.exec(html)) !== null) {
      const rawHref = aMatch[1];
      const rawText = aMatch[2].replace(/<[^>]+>/g, "").trim();

      if (
        rawText === ".." ||
        rawText === "../" ||
        rawText.toLowerCase() === "parent directory" ||
        rawHref === "../" ||
        rawHref.endsWith("/../")
      ) {
        continue;
      }

      const resolvedHref = resolveRelativeHref(baseHref, rawHref);

      if (isVideoFile(resolvedHref)) {
        files.push({
          name: rawText || nameFromUrl(resolvedHref),
          href: resolvedHref
        });
      } else if (
        resolvedHref.endsWith("/") &&
        !resolvedHref.includes("?C=") &&
        !resolvedHref.includes("?N=")
      ) {
        folders.push({
          name: rawText || nameFromUrl(resolvedHref),
          href: resolvedHref
        });
      }
    }
  }

  return { folders, files };
}

function resolveRelativeHref(baseHref, relHref) {
  if (relHref.startsWith("/")) return relHref;
  if (relHref.startsWith("http://") || relHref.startsWith("https://")) {
    const match = relHref.match(/^https?:\/\/[^\/]+(\/.*)$/);
    return match ? match[1] : relHref;
  }
  const cleanBase = baseHref.endsWith("/") ? baseHref : baseHref + "/";
  return cleanBase + relHref;
}

const KNOWN_MEDIA_TAGS = new Set([
  "tv", "series", "show", "shows", "movie", "movies",
  "1080p", "720p", "2160p", "4k", "uhd", "fhd", "hd", "sd", "480p",
  "bluray", "bdrip", "brrip", "webrip", "web", "webdl", "dl", "hdtv", "dvdrip",
  "cam", "hdcam", "telesync", "tc", "hevc", "x264", "x265", "h264", "h265",
  "10bit", "hdr", "hdr10", "dts", "aac", "ac3", "ddp5", "atmos", "sub",
  "korean", "japanese", "esub", "dub", "dubbed", "dual", "audio", "multi", "hindi", "eng", "english",
  "bengali", "bangla", "tamil", "telugu", "pack", "complete", "repack", "proper",
  "extended", "remastered", "unrated", "directors", "cut", "season", "ep", "episode",
  "imax", "remux", "criterion", "mkv", "mp4", "avi", "m4v", "webm", "ts"
]);

const STOP_WORDS = new Set(["the", "a", "an", "of", "and", "in", "to", "for", "with", "by", "part", "vol"]);

/**
 * Validates if candidate name matches target media title.
 * Prevents false positives while accurately matching TV shows and movies.
 *
 * @param {string} candidateName
 * @param {string} targetTitle
 * @param {string} [targetYear]
 * @param {string} [mediaType="movie"]
 * @returns {boolean}
 */
export function isTitleMatch(candidateName, targetTitle, targetYear, mediaType = "movie") {
  if (!candidateName || !targetTitle) return false;

  if (mediaType === "movie" && (FULL_EPISODE.test(candidateName) || CROSS_EPISODE.test(candidateName))) return false;

  // Clean trailing release group at end (e.g. -MsMod, -mkvC)
  const cleanCand = candidateName.replace(/^\d{1,3}\.\s+/, "").replace(/-[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)?$/, "");

  let candTokens = cleanCand
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u0dff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  const targetTokens = targetTitle
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u0dff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  if (!targetTokens.length) return false;

  // Release groups and episode names after a date, quality or episode marker
  // are not part of the title. Keep numbers when they belong to the title.
  const boundary = candTokens.findIndex((token, i) => i > 0 &&
    /^(?:19\d{2}|20\d{2}|s\d+e\d+|\d+x\d+|2160p|1080p|720p|480p|4k|bluray|webdl|webrip)$/.test(token) &&
    !targetTokens.includes(token));
  if (boundary > 0) candTokens = candTokens.slice(0, boundary);

  const sigTarget = targetTokens.filter((t) => !STOP_WORDS.has(t));
  const reqTarget = sigTarget.length > 0 ? sigTarget : targetTokens;

  // All significant target tokens must appear in candidate
  for (const token of reqTarget) {
    if (!candTokens.includes(token)) {
      return false;
    }
  }

  // For movies: Check year if both candidate and target specify a 4-digit year
  if (mediaType === "movie" && targetYear) {
    const yearMatches = candidateName.match(/\b(19\d{2}|20\d{2})\b/g);
    if (yearMatches && yearMatches.length > 0) {
      const tgtYear = parseInt(targetYear, 10);
      const hasCloseYear = yearMatches.some((y) => Math.abs(parseInt(y, 10) - tgtYear) <= 1);
      if (!hasCloseYear) return false;
    }
  }

  // Remove target tokens from candidate
  let remaining = candTokens.slice();
  for (const t of targetTokens) {
    const idx = remaining.indexOf(t);
    if (idx !== -1) remaining.splice(idx, 1);
  }

  const foreignTokens = remaining.filter((t) => {
    if (STOP_WORDS.has(t)) return false;
    if (KNOWN_MEDIA_TAGS.has(t)) return false;
    if (/^(19\d{2}|20\d{2})$/.test(t)) return false;
    if (/^s\d+(e\d+)?$/i.test(t)) return false;
    if (/^e\d+$/i.test(t)) return false;
    if (/^\d+x\d+$/i.test(t)) return false;
    if (/^\d{1,2}$/.test(t) && (mediaType === "tv" || candTokens[0] === t)) return false;
    return true;
  });

  return foreignTokens.length === 0;
}

/**
 * Calculates a match score to rank candidate folders (higher is better).
 *
 * @param {string} candidateName
 * @param {string} targetTitle
 * @param {string} targetYear
 * @returns {number}
 */
export function scoreMatch(candidateName, targetTitle, targetYear) {
  let score = 0;
  const lowerName = candidateName.toLowerCase();
  const lowerTitle = targetTitle.toLowerCase();

  // Match title words
  if (lowerName.includes(lowerTitle)) score += 50;

  // Match year
  if (targetYear && lowerName.includes(targetYear)) score += 30;

  // Prefer 1080p / 4K / BluRay
  if (lowerName.includes("2160p") || lowerName.includes("4k")) score += 15;
  else if (lowerName.includes("1080p")) score += 10;
  if (lowerName.includes("bluray")) score += 5;
  if (lowerName.includes("hevc") || lowerName.includes("x265")) score += 5;

  return score;
}

const SEASON = /(?:^|[^a-z0-9])(?:season|series|s)[.\s_-]*(\d{1,3})(?!\d|e\d)/i;
const NUMERIC_SEASON = /^\s*(\d{1,3})\s*$/;
const FULL_EPISODE = /s(?:eason)?[.\s_-]*(\d+)[.\s_-]*e(?:pisode|p)?[.\s_-]*(\d+)/i;
const CROSS_EPISODE = /(?:^|[^a-z0-9])(\d{1,2})x(\d{1,3})(?![a-z0-9])/i;
const EPISODE = /(?:^|[^a-z0-9])(?:episode|ep|e)[.\s_-]*(\d+)(?![a-z0-9])/i;
const NUMBER = /(?:^|[\s._\-\[])0*(\d{1,3})(?:[\s._\-\]]|$)/;

export function hasSeasonNumber(name) {
  return SEASON.test(name) || NUMERIC_SEASON.test(name);
}

export function matchesSeasonFolder(name, season) {
  if (!name) return false;
  const match = SEASON.exec(name) || NUMERIC_SEASON.exec(name);
  return !!match && Number(match[1]) === season;
}

export function hasEpisodeNumber(name) {
  return FULL_EPISODE.test(name) || CROSS_EPISODE.test(name) || EPISODE.test(name) || NUMBER.test(name);
}

export function matchesEpisodeFile(name, season, episode, inSeason = false) {
  if (!name) return false;
  const full = FULL_EPISODE.exec(name) || CROSS_EPISODE.exec(name);
  if (full) return Number(full[1]) === season && Number(full[2]) === episode;
  if (!inSeason) return false;
  const relative = EPISODE.exec(name) || NUMBER.exec(name);
  return !!relative && Number(relative[1]) === episode;
}
