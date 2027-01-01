/**
 * Smart Server Routing Engine
 * Maps TMDB mediaType, language, and genre metadata to specific DhakaFlix servers,
 * avoiding wasted HTTP requests and dead-server delays.
 */

import { SERVERS } from "./constants.js";

const FOREIGN_FOLDERS = {
  cn: "Chinese Language", zh: "Chinese Language", da: "Danish Language", de: "German Language",
  es: "Spanish Language", fa: "Iranian Movies", fr: "French Language", id: "Indonesian Language",
  it: "Italian Movie", ja: "Japanese Language", ko: "Korean Language", nl: "Dutch Language",
  no: "Norwegian Language", pl: "Polish Language", pt: "Brazilian Movie", ru: "Russian Language",
  sv: "Swedish Language", th: "Thai Language", tr: "Turkish Language", ur: "Pakistani Movie"
};
const SOUTH_INDIAN = ["ta", "te", "ml", "kn"];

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
      primaryIds = ["14", "7"];
      fallbackIds = ["9"];
    } else if (genres.includes(99)) {
      // Documentaries have a dedicated collection on server 9.
      primaryIds = ["9", "14"];
      fallbackIds = ["7"];
    } else if (lang === "bn") {
      // Server 7 carries Bangla films. Order matters on blocking TV bridges.
      primaryIds = ["7", "14"];
    } else if (lang === "en" || lang === "hi" || SOUTH_INDIAN.includes(lang)) {
      primaryIds = ["14", "7"];
    } else if (Object.prototype.hasOwnProperty.call(FOREIGN_FOLDERS, lang)) {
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

    if (lang === "ko") {
      // Korean Drama / Web Series
      primaryIds = ["14"];
      fallbackIds = ["12", "9"];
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
  const lang = (meta.original_language || "").toLowerCase();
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
    if (year && lang === "en") return root + "English Movies (1080p)/" + (year <= 1995 ? "(1995) 1080p & Before" : "(" + year + ") 1080p") + "/";
    if (year && lang === "hi") return root + "Hindi Movies/" + (year <= 1995 ? "(1995) & Before" : "(" + year + ")") + "/";
    if (year && SOUTH_INDIAN.includes(lang)) {
      return root + "SOUTH INDIAN MOVIES/South Movies/" + (year <= 2000 ? "2000 & Before" : year) + "/";
    }
  }
  if (server.id === "7") {
    if (year && lang === "bn") {
      const bucket = year <= 1999 ? "(1999) & Before/" : "(" + year + ")/";
      return root + "Kolkata Bangla Movies/" + bucket;
    }
    if (year && lang === "en") return root + "English Movies/" + (year <= 1994 ? "(1960-1994)" : "(" + year + ")") + "/";
    if (Object.prototype.hasOwnProperty.call(FOREIGN_FOLDERS, lang)) {
      return root + "Foreign Language Movies/" + FOREIGN_FOLDERS[lang] + "/";
    }
  }
  if (server.id === "9" && genres.includes(99)) return root + "Documentary/";
  return root;
}

export function alternateMovieCollection(server, meta) {
  if (server.id !== "14") return null;
  const root = "/" + server.serverName + "/";
  const genres = meta.genre_ids || [];
  if (genres.includes(16)) return root + "Animation Movies/";
  if (!/^\d{4}$/.test(meta.year) || !SOUTH_INDIAN.includes(meta.original_language)) return null;
  const year = meta.year <= 2009 ? "(2009) & Before" : "(" + meta.year + ")";
  return root + "SOUTH INDIAN MOVIES/Hindi Dubbed/" + year + "/";
}
