/**
 * Shared helpers for the DhakaFlix catalog indexer.
 * Zero dependencies, Node 18+ (global fetch), CommonJS.
 */

const VIDEO_EXTENSIONS = [".mkv", ".mp4", ".m4v", ".avi", ".webm", ".ts"];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** decodeURIComponent that never throws on malformed "%" sequences. */
function safeDecode(value) {
  if (typeof value !== "string") return "";
  if (value.indexOf("%") === -1) return value;
  try {
    return decodeURIComponent(value);
  } catch (e) {
    // Decode valid %XX runs and leave malformed ones untouched.
    return value.replace(/%[0-9a-fA-F]{2}/g, (seq) => {
      try {
        return decodeURIComponent(seq);
      } catch (err) {
        return seq;
      }
    });
  }
}

function safeEncodeUriSegment(segment) {
  if (!segment) return "";
  const decoded = safeDecode(segment);
  return encodeURIComponent(decoded).replace(
    /[!'()*]/g,
    (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase()
  );
}

function normalizeStreamUrl(baseUrl, rawPath) {
  if (!rawPath) return "";
  const fullUrl =
    rawPath.startsWith("http://") || rawPath.startsWith("https://")
      ? rawPath
      : `${baseUrl.replace(/\/+$/, "")}/${rawPath.replace(/^\/+/, "")}`;
  const sanitizedUrl = fullUrl.replace(/#/g, "%23");
  const match = sanitizedUrl.match(/^(https?:\/\/[^\/]+)(\/[^?]*)?(\?.*)?$/);
  if (!match) return sanitizedUrl;
  const origin = match[1];
  const pathname = match[2] || "/";
  const search = match[3] || "";
  const encodedPath = pathname.split("/").map(safeEncodeUriSegment).join("/");
  return `${origin}${encodedPath}${search}`;
}

/** Returns the last path segment, safely decoded. */
function nameFromUrl(href) {
  if (!href) return "";
  let end = href.length;
  while (end && (href[end - 1] === "/" || href[end - 1] === "\\")) end--;
  const slash = Math.max(href.lastIndexOf("/", end - 1), href.lastIndexOf("\\", end - 1));
  return safeDecode(href.slice(slash + 1, end));
}

function isVideoFile(filePath) {
  if (!filePath) return false;
  const clean = filePath.split("?")[0].split("#")[0].toLowerCase();
  return VIDEO_EXTENSIONS.some((ext) => clean.endsWith(ext));
}

function formatBytes(bytes) {
  if (typeof bytes !== "number" || isNaN(bytes) || bytes <= 0) return null;
  const gb = bytes / (1024 * 1024 * 1024);
  if (gb >= 1) {
    const formatted = gb >= 10 ? gb.toFixed(1) : gb.toFixed(2);
    return `${parseFloat(formatted)} GB`;
  }
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${Math.round(mb)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

/** Same quality ladder the runtime provider uses. */
function parseQuality(name) {
  if (!name) return "HD";
  const upper = String(name).toUpperCase();
  if (/\b(?:2160P|4K|UHD)\b/.test(upper)) return "4K";
  if (upper.includes("1080P") || upper.includes("FHD")) return "1080p";
  if (upper.includes("720P")) return "720p";
  if (/\b(?:480P|576P|SD)\b/.test(upper)) return "480p";
  if (upper.includes("CAM") || upper.includes("HDCAM") || upper.includes("TELESYNC") || /\bTC\b/.test(upper)) return "CAM";
  return "HD";
}

const QUALITY_TOKEN_RE = /\b(2160p|1080p|1080i|720p|480p|576p|4k|uhd|fhd|bluray|blu-ray|bdrip|brrip|web-dl|webdl|webrip|web|hdrip|hdtv|dvdrip|remux|amzn|nf|dsnp|hmax|hevc|x264|x265|h264|h265|10bit|hdr|hdr10|dts|aac|ac3|ddp|atmos|esub|dual|multi|imax)\b/i;
const LANGUAGES = {
  bangla: "bn", bengali: "bn", chinese: "zh", english: "en", french: "fr", german: "de",
  hindi: "hi", japanese: "ja", kannada: "kn", korean: "ko", malayalam: "ml",
  marathi: "mr", oriya: "or", odia: "or", punjabi: "pa", spanish: "es",
  tamil: "ta", telugu: "te", urdu: "ur"
};

function sourceLanguage(href) {
  const segments = href.split("/").filter(Boolean).map(safeDecode);
  // A language collection identifies the source more reliably than audio tracks.
  for (const segment of segments.slice(1, -1)) {
    const match = segment.match(/^([A-Za-z]+)\s+(?:Language|TV\s+&\s+WEB\s+Series)$/i);
    if (match && Object.hasOwn(LANGUAGES, match[1].toLowerCase())) return LANGUAGES[match[1].toLowerCase()];
  }
  const filename = segments.at(-1) || "";
  const match = filename.match(/\b(?:19|20)\d{2}[)\]]?[.\s]+([A-Za-z]+)(?=[.\s]+(?:\d{3,4}p|uncut|ds4k)\b)/i);
  if (match && Object.hasOwn(LANGUAGES, match[1].toLowerCase())) return LANGUAGES[match[1].toLowerCase()];
  if (/\bdual audio\b/i.test(filename)) {
    for (const [, tag] of filename.matchAll(/\[([^\]]+)\]/g)) {
      const languages = [...new Set((tag.toLowerCase().match(/[a-z]+/g) || [])
        .filter((word) => Object.hasOwn(LANGUAGES, word)).map((word) => LANGUAGES[word]))];
      // Hindi dubs often retain one other audio track.
      if (languages.length === 2 && languages.includes("hi")) return languages.find((language) => language !== "hi");
    }
  }
  return "";
}

/**
 * Extracts a clean title and release year from a folder or file name.
 */
function extractTitleAndYear(rawName) {
  const name = safeDecode(rawName || "").replace(/\/+$/, "").trim()
    .replace(/\.(?:mkv|mp4|m4v|avi|webm|ts)$/i, "")
    .replace(/^\d{1,3}\.\s+/, "");
  const clean = name.replace(/[._]+/g, " ");
  const taggedYear = clean.match(/[([]\s*(?:TV\s+(?:Mini\s+)?Series\s+)?((?:19|20)\d{2})(?:\s*[–—-][^\])]*?)?\s*[\])]/i);
  const releaseTag = clean.match(/\b(?:[sS]\d{1,2}(?:[eE]\d{1,3})?|\d{1,2}x\d{1,3}|season\s+\d{1,2})\b|\b(?:episode|ep)\s+\d{1,3}\b/i);
  const quality = clean.match(QUALITY_TOKEN_RE);
  const metadataStart = Math.min(...[releaseTag, quality].filter((tag) => tag?.index > 0).map((tag) => tag.index), clean.length);
  const untaggedYear = [...clean.slice(0, metadataStart).matchAll(/\b((?:19|20)\d{2})\b/g)]
    .filter((match) => match.index > 0 && !/[\p{L}\p{N}]\s*[-:]\s*$/u.test(clean.slice(0, match.index)))
    .at(-1);
  const yearMatch = taggedYear?.index > 0 ? taggedYear : untaggedYear;
  const year = yearMatch?.[1] || null;
  const title = clean.slice(0, Math.min(yearMatch?.index ?? clean.length, metadataStart))
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/[._]+/g, " ")
    .replace(/[\s([–—-]+$/, "")
    .replace(/\s+/g, " ")
    .trim();

  return { title, year };
}

/** SxxExx / NxNN / Episode N / E05 style detection. */
function extractSeasonEpisode(fileName) {
  const name = safeDecode(fileName || "");

  const se = name.match(/\bs(\d{1,2})\s*e(\d{1,3})\b/i);
  if (se) return { season: parseInt(se[1], 10), episode: parseInt(se[2], 10) };

  const x = name.match(/\b(\d{1,2})x(\d{1,3})\b/i);
  if (x) return { season: parseInt(x[1], 10), episode: parseInt(x[2], 10) };

  const ep = name.match(/(?:^|[^a-z])(?:episode|ep)[._\s-]*(\d{1,3})(?![0-9a-z])/i);
  if (ep) return { season: null, episode: parseInt(ep[1], 10) };

  const eOnly = name.match(/(?:^|[^a-z0-9])e(\d{2,3})(?![a-z0-9])/i);
  if (eOnly) return { season: null, episode: parseInt(eOnly[1], 10) };

  const numbered = name.match(/^(\d{1,3})(?=\.\s+|\.(?:mkv|mp4|m4v|avi|webm|ts)$|\s*[-–—]\s+|[.\s]+(?:2160p|1080p|720p|480p)\b)/i);
  if (numbered) return { season: null, episode: parseInt(numbered[1], 10) };

  return null;
}

/** True when a file name carries an explicit episode marker. */
function looksEpisodic(fileName) {
  const name = safeDecode(fileName || "");
  if (/\bs\d{1,2}\s*e\d{1,3}\b/i.test(name)) return true;
  if (/\b\d{1,2}x\d{1,3}\b/i.test(name)) return true;
  if (/(?:^|[^a-z])(?:episode|ep)[._\s-]*\d{1,3}(?![0-9a-z])/i.test(name)) return true;
  if (/(?:^|[^a-z0-9])e\d{2,3}(?![a-z0-9])/i.test(name)) return true;
  return false;
}

/** Extracts a season number from a folder name. Returns null if absent. */
function extractSeasonFromFolder(folderName) {
  const name = safeDecode(folderName || "").trim();
  const numeric = name.match(/^(\d{1,2})$/);
  if (numeric) return parseInt(numeric[1], 10);
  const match = name.match(/(?:^|[^a-z0-9])(?:season|series|s)[._\s-]*(\d{1,2})(?!\d|e\d)/i);
  if (match) return parseInt(match[1], 10);
  return null;
}

function isSeasonFolderName(folderName) {
  return extractSeasonFromFolder(folderName) !== null;
}

const TV_CATEGORY_RE = /(?:^|[^a-z])(tv|series|shows?)(?:[^a-z]|$)/i;

function isTvCategoryName(name) {
  return TV_CATEGORY_RE.test(name || "");
}

/** Folder names that describe a grouping (category, year or quality bucket). */
function isBucketName(name) {
  const clean = safeDecode(name || "").trim();
  if (!clean) return true;
  if (/^\(\s*(?:19|20)\d{2}(?:\s*[-–—]\s*(?:19|20)\d{2})?\s*\)(?:\s+\d{3,4}p)?(?:\s*&?\s*(?:before|after))?$/i.test(clean)) return true;
  if (/^(?:19|20)\d{2}(?:\s+\d{3,4}p)?$/i.test(clean)) return true;
  const withoutQuality = clean.replace(QUALITY_TOKEN_RE, " ").replace(/[\[\]()._\-–—]/g, " ").trim();
  if (withoutQuality.length === 0) return true;
  if (/^(?:19|20)\d{2}$/.test(withoutQuality)) return true;
  return false;
}

function isGenericFolderName(name) {
  const clean = safeDecode(name || "").trim();
  if (!clean) return true;
  if (isBucketName(clean)) return true;
  if (/\b(?:19|20)\d{2}\b/.test(clean)) return false;
  return /\b(movies?|films?|series|shows?|top\s*\d+|collection|cartoons?|anime|documentar(?:y|ies)|wwe|awards?)\b/i.test(clean);
}

function isIgnoredFolderName(name) {
  const clean = safeDecode(name || "").trim();
  if (!clean) return true;
  if (clean.startsWith(".") || clean.startsWith("@") || clean.startsWith("#recycle") || clean.startsWith("$")) return true;
  return /^(?:subs?|subtitles?|samples?|extras?|trailers?|screens?|screenshots?|posters?|artwork|nfo|featurettes?|behind the scenes|deleted scenes)$/i.test(clean);
}

/** Normalized lowercase title used to build stable override keys. */
function normalizeKeyTitle(title) {
  return String(title || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/** Stable key shared by unresolved.json, overrides.json and pending entries. */
function itemKey(type, title, year) {
  return `${type}:${normalizeKeyTitle(title)}:${year || ""}`;
}

module.exports = {
  VIDEO_EXTENSIONS,
  sleep,
  safeDecode,
  safeEncodeUriSegment,
  normalizeStreamUrl,
  nameFromUrl,
  isVideoFile,
  formatBytes,
  parseQuality,
  sourceLanguage,
  extractTitleAndYear,
  extractSeasonEpisode,
  looksEpisodic,
  extractSeasonFromFolder,
  isSeasonFolderName,
  isTvCategoryName,
  isBucketName,
  isGenericFolderName,
  isIgnoredFolderName,
  normalizeKeyTitle,
  itemKey
};
