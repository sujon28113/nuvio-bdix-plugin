/**
 * Configuration for the DhakaFlix catalog indexer / runner.
 * Defaults match the provider constants; env vars allow local overrides
 * (used by the test-suite mock servers and power users).
 */

const fs = require("fs");
const path = require("path");

const DEFAULT_ROOT = path.resolve(__dirname, "..", "..");
const ROOT_DIR = process.env.BDIX_RUNNER_ROOT
  ? path.resolve(process.env.BDIX_RUNNER_ROOT)
  : DEFAULT_ROOT;

const SERVER_IDS = ["14", "12", "7", "9"];
const DEFAULT_HOSTS = [
  "http://172.16.50.14", // 0: Server 14
  "http://172.16.50.12", // 1: Server 12
  "http://172.16.50.7",  // 2: Server 7
  "http://172.16.50.9"   // 3: Server 9
];
const DEFAULT_SERVER_ROOTS = [
  "/DHAKA-FLIX-14/",
  "/DHAKA-FLIX-12/",
  "/DHAKA-FLIX-7/",
  "/DHAKA-FLIX-9/"
];

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

function loadHosts() {
  const raw = process.env.BDIX_HOSTS;
  if (raw && raw.trim()) {
    const list = raw.split(",").map((s) => s.trim().replace(/\/+$/, "")).filter(Boolean);
    if (list.length) return list;
  }
  return DEFAULT_HOSTS.slice();
}

function loadServerRoots(count) {
  const raw = process.env.BDIX_SERVER_ROOTS;
  let roots = DEFAULT_SERVER_ROOTS.slice();
  if (raw && raw.trim()) {
    roots = raw.split(",").map((s) => s.trim()).filter(Boolean);
  }
  if (count && count !== roots.length) {
    // Custom host list (e.g. mock servers): reuse the 4 standard roots mod count.
    roots = Array.from({ length: count }, (_, i) => roots[i % roots.length]);
  }
  return roots;
}

/**
 * Reads the TMDB key from env first, then from the provider's single source
 * of truth (src/bdix-dhakaflix/constants.js) so there is only one place to
 * edit it.
 */
function loadTmdbKey() {
  if (process.env.TMDB_API_KEY) return process.env.TMDB_API_KEY;
  try {
    const constantsFile = path.join(DEFAULT_ROOT, "src", "bdix-dhakaflix", "constants.js");
    const source = fs.readFileSync(constantsFile, "utf8");
    const match = source.match(/export\s+const\s+TMDB_API_KEY\s*=\s*["']([^"']+)["']/);
    if (match && match[1] && match[1] !== "YOUR_TMDB_API_KEY_HERE") return match[1];
  } catch (e) {
    // ignore and fall through
  }
  return "";
}

function loadTmdbBaseUrl() {
  return (process.env.TMDB_API_BASE || "https://api.themoviedb.org/3").replace(/\/+$/, "");
}

module.exports = {
  DEFAULT_ROOT,
  ROOT_DIR,
  SERVER_IDS,
  DEFAULT_HOSTS,
  DEFAULT_SERVER_ROOTS,
  USER_AGENT,
  loadHosts,
  loadServerRoots,
  loadTmdbKey,
  loadTmdbBaseUrl
};
