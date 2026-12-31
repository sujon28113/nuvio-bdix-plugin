/**
 * DhakaFlix Nuvio Provider Constants
 * Reverse-engineered from CloudStream BdixDhakaFlix extension
 */

// Debug logging flag (disabled by default for production performance)
export const DEBUG = false;

// TMDB API Key: single source of truth for the provider and the indexer.
// NOTE: any key shipped in a public bundle is effectively public. Set
// TMDB_API_KEY in the environment to override it for local/indexer runs.
export const TMDB_API_KEY = "e80ea2a38c45dc7aaccf08b1babcd3a7";

// Fallback key used automatically when TMDB_API_KEY is empty or a placeholder.
export const FALLBACK_TMDB_KEY = "e6333b32409e02a4a6eba6fb7ff866bb";

// Standard HTTP Headers for DhakaFlix BDIX Servers
export const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

export const DEFAULT_HEADERS = {
  "User-Agent": USER_AGENT,
  "Accept": "*/*"
};

// The live lookup also has an overall budget across requests.
export const REQUEST_TIMEOUT_MS = 2500;
export const TMDB_TIMEOUT_MS = 2500;

// All known DhakaFlix BDIX Cluster Servers
export const SERVERS = [
  {
    id: "14",
    name: "DhakaFlix 14",
    mainUrl: "http://172.16.50.14",
    serverName: "DHAKA-FLIX-14",
    mediaTypes: ["movie", "tv"],
    categories: ["english_movie", "hindi_movie", "south_movie", "animation_movie", "korean_tv"],
    tvKeywords: [
      "KOREAN TV & WEB Series",
      "KOREAN%20TV%20%26%20WEB%20Series",
      "TV-WEB-Series"
    ],
    description: "Main Movies & Korean / Web Series"
  },
  {
    id: "12",
    name: "DhakaFlix 12",
    mainUrl: "http://172.16.50.12",
    serverName: "DHAKA-FLIX-12",
    mediaTypes: ["tv"],
    categories: ["western_tv", "all_tv"],
    tvKeywords: ["TV-WEB-Series"],
    description: "Dedicated TV & Web Series Server (0-9, A-L, M-R, S-Z)"
  },
  {
    id: "7",
    name: "DhakaFlix 7",
    mainUrl: "http://172.16.50.7",
    serverName: "DHAKA-FLIX-7",
    mediaTypes: ["movie"],
    categories: ["english_movie", "foreign_movie", "bangla_movie", "3d_movie"],
    tvKeywords: [],
    description: "English & Foreign Language Movies (3D, Japanese, Korean, Bangla, etc.)"
  },
  {
    id: "9",
    name: "DhakaFlix 9",
    mainUrl: "http://172.16.50.9",
    serverName: "DHAKA-FLIX-9",
    mediaTypes: ["movie", "tv"],
    categories: ["anime_tv", "korean_tv", "doc", "wwe"],
    tvKeywords: ["Awards", "WWE", "KOREAN", "Documentary", "Anime"],
    description: "Anime, Cartoons, Documentaries, WWE & Awards"
  }
];

// Video file extensions supported by Nuvio / BDIX servers
export const VIDEO_EXTENSIONS = [".mkv", ".mp4", ".m4v", ".avi", ".webm", ".ts"];
