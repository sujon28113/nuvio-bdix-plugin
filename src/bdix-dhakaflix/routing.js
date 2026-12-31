/**
 * Smart Server Routing Engine
 * Maps TMDB mediaType, language, and genre metadata to specific DhakaFlix servers,
 * avoiding wasted HTTP requests and dead-server delays.
 */

import { SERVERS } from "./constants.js";

/**
 * Returns an ordered array of server objects to query based on mediaType,
 * TMDB original_language, and genre_ids.
 *
 * @param {string} mediaType - "movie" | "tv"
 * @param {object} meta - { original_language, genre_ids, title }
 * @returns {{ primary: Array<object>, fallback: Array<object> }}
 */
export function routeServers(mediaType, meta) {
  const lang = (meta.original_language || "").toLowerCase();
  const genres = Array.isArray(meta.genre_ids) ? meta.genre_ids : [];
  const isAnimation = genres.includes(16);

  const allMatchingType = SERVERS.filter((s) => s.mediaTypes.includes(mediaType));

  let primaryIds = [];
  let fallbackIds = [];

  if (mediaType === "movie") {
    // DhakaFlix Movie Servers:
    // Server 14: English (1080p), Hindi, South Indian, Animation
    // Server 7: English (1080p), 3D, Foreign Language (Japanese, Korean, Bangla, Pakistani, Chinese)
    // Server 9: Anime Movies & Documentaries

    if (isAnimation) {
      // Animation / Anime movie
      primaryIds = ["14", "9"];
      fallbackIds = ["7"];
    } else if (genres.includes(99)) {
      // Documentaries have a dedicated collection on server 9.
      primaryIds = ["9", "14"];
      fallbackIds = ["7"];
    } else if (lang === "bn") {
      // Server 7 carries Bangla films. Order matters on blocking TV bridges.
      primaryIds = ["7", "14"];
    } else if (["en", "hi", "ta", "te", "ml", "kn"].includes(lang)) {
      primaryIds = ["14", "7"];
    } else if (["ja", "ko", "zh"].includes(lang)) {
      // Foreign language
      primaryIds = ["7", "14"];
      fallbackIds = ["9"];
    } else {
      primaryIds = ["14", "7"];
      fallbackIds = ["9"];
    }
  } else {
    // DhakaFlix TV Series Servers:
    // Server 12: Dedicated Western & Global TV/WEB-Series (0-9, A-L, M-R, S-Z)
    // Server 14: Korean TV & WEB Series
    // Server 9: Anime & Cartoon TV Series, Korean TV, WWE & TV Specials

    if (lang === "ko" || /korean/i.test(meta.title || "")) {
      // Korean Drama / Web Series
      primaryIds = ["14", "9"];
      fallbackIds = ["12"];
    } else if (isAnimation || lang === "ja") {
      // Anime & Cartoon series
      primaryIds = ["9", "12"];
      fallbackIds = ["14"];
    } else {
      // General TV-WEB-Series (English, HBO, Netflix, AMC, BBC, etc.)
      // Server 12 holds the complete catalog
      primaryIds = ["12"];
      fallbackIds = ["14", "9"];
    }
  }

  // The documentary server also has occasional general movie releases.
  if (mediaType === "movie" && meta.year && !primaryIds.includes("9") && !fallbackIds.includes("9")) {
    fallbackIds.push("9");
  }

  const primary = primaryIds
    .map((id) => allMatchingType.find((s) => s.id === id))
    .filter(Boolean);

  const fallback = fallbackIds
    .map((id) => allMatchingType.find((s) => s.id === id))
    .filter(Boolean);

  return { primary, fallback };
}

// Start with the most specific known collection. Root searches still cover
// dubbed copies and older directories without a burst of speculative POSTs.
export function collectionPath(server, type, meta) {
  const lang = meta.original_language;
  const year = /^\d{4}$/.test(meta.year) ? meta.year : null;
  const root = "/" + server.serverName + "/";
  const genres = meta.genre_ids || [];
  if (type === "tv") {
    if (lang === "ko" && (server.id === "14" || server.id === "9")) {
      return root + "KOREAN TV & WEB Series/";
    }
    if (server.id === "9" && (lang === "ja" || genres.includes(16))) {
      return root + "Anime & Cartoon TV Series/";
    }
    if (server.id === "9" && genres.includes(99)) return root + "Documentary/";
    return root;
  }
  if (server.id === "14") {
    if (genres.includes(16)) return root + "Animation Movies (1080p)/";
    if (year && lang === "en") return root + "English Movies (1080p)/(" + year + ") 1080p/";
    if (year && lang === "hi") return root + "Hindi Movies/(" + year + ")/";
    if (year && ["ta", "te", "ml", "kn"].includes(lang)) {
      return root + "SOUTH INDIAN MOVIES/South Movies/" + year + "/";
    }
  }
  if (server.id === "7") {
    if (year && lang === "bn") return root + "Kolkata Bangla Movies/(" + year + ")/";
    if (year && lang === "en") return root + "English Movies/(" + year + ")/";
    const folders = { ko: "Korean Language", ja: "Japanese Language", zh: "Chinese Language", ur: "Pakistani Movie" };
    if (folders[lang]) return root + "Foreign Language Movies/" + folders[lang] + "/";
  }
  if (server.id === "9" && genres.includes(99)) return root + "Documentary/";
  return root;
}
