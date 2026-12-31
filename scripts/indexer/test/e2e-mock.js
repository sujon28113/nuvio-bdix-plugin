/**
 * Mock DhakaFlix h5ai BDIX servers — single port, Host-based routing.
 * All 4 mock "servers" listen on 17201; the crawler uses different host strings
 * but the mock routes purely by the request path (same tree for all).
 *
 * Structure served:
 *   /DHAKA-FLIX-14/English Movies (1080p)/   -> (2024) 1080p/ bucket
 *       -> Dune Part Two 2024 1080p.mkv (18.4 GB)
 *       -> Dune Part Two 2024 720p WEB-DL.mkv (4.2 GB)   [720p inside 1080p bucket]
 *       -> Oppenheimer 2023.mkv
 *       -> Movie 100% (2024) Title.mkv   [literal % in name]
 *   /DHAKA-FLIX-14/Hindi Movies/   -> Animal 2023 1080p Hindi Multi Audio.mkv
 *   /DHAKA-FLIX-14/KOREAN TV & WEB Series/   -> Squid Game S01/ -> S01E01 1080p.mkv
 *   /DHAKA-FLIX-12/TV-WEB-Series/TV Series ♥  A  —  L/   -> Breaking Bad / Season 1 -> S01E01, S01E02
 *   /DHAKA-FLIX-12/TV-WEB-Series/TV Series ♦  M  —  R/   -> Dark / Season 1 -> S01E01
 *   /DHAKA-FLIX-7/English Movies/   -> The Dark Knight 2008 720p.mkv, Spider-Man.mkv
 *   /DHAKA-FLIX-9/Anime/   -> Death Note S01E01 1080p.mkv
 */

const http = require("http");

const tree = {};
function add(dir, children) {
  tree[dir.endsWith("/") ? dir : dir + "/"] = children;
}

add("/DHAKA-FLIX-14/English Movies (1080p)/", {
  folders: [{ name: "(2024) 1080p/", href: "/DHAKA-FLIX-14/English Movies (1080p)/(2024) 1080p/" }],
  files: []
});
add("/DHAKA-FLIX-14/English Movies (1080p)/(2024) 1080p/", {
  folders: [],
  files: [
    { name: "Dune Part Two 2024 1080p.mkv", href: "/DHAKA-FLIX-14/English Movies (1080p)/(2024) 1080p/Dune%20Part%20Two%202024%201080p.mkv", size: 18400000000 },
    { name: "Dune Part Two 2024 720p WEB-DL.mkv", href: "/DHAKA-FLIX-14/English Movies (1080p)/(2024) 1080p/Dune%20Part%20Two%202024%20720p%20WEB-DL.mkv", size: 4200000000 },
    { name: "Oppenheimer 2023.mkv", href: "/DHAKA-FLIX-14/English Movies (1080p)/(2024) 1080p/Oppenheimer%202023.mkv", size: 8300000000 },
    { name: "Movie 100% (2024) Title.mkv", href: "/DHAKA-FLIX-14/English Movies (1080p)/(2024) 1080p/Movie%20100%25%20(2024)%20Title.mkv", size: 2000000000 }
  ]
});

add("/DHAKA-FLIX-14/Hindi Movies/", {
  folders: [],
  files: [{ name: "Animal 2023 1080p Hindi Multi Audio.mkv", href: "/DHAKA-FLIX-14/Hindi Movies/Animal%202023%201080p%20Hindi%20Multi%20Audio.mkv", size: 2800000000 }]
});

add("/DHAKA-FLIX-14/KOREAN TV & WEB Series/", {
  folders: [{ name: "Squid Game S01/", href: "/DHAKA-FLIX-14/KOREAN TV & WEB Series/Squid Game S01/" }],
  files: []
});
add("/DHAKA-FLIX-14/KOREAN TV & WEB Series/Squid Game S01/", {
  folders: [],
  files: [{ name: "Squid Game S01E01 1080p.mkv", href: "/DHAKA-FLIX-14/KOREAN TV & WEB Series/Squid Game S01/Squid%20Game%20S01E01%201080p.mkv", size: 1100000000 }]
});

add("/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♥  A  —  L/", {
  folders: [{ name: "Breaking Bad (TV Series 2008–2013) 1080p [Dual Audio]/", href: "/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♥  A  —  L/Breaking Bad (TV Series 2008–2013) 1080p [Dual Audio]/" }],
  files: []
});
add("/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♥  A  —  L/Breaking Bad (TV Series 2008–2013) 1080p [Dual Audio]/", {
  folders: [{ name: "Season 1/", href: "/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♥  A  —  L/Breaking Bad (TV Series 2008–2013) 1080p [Dual Audio]/Season 1/" }],
  files: []
});
add("/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♥  A  —  L/Breaking Bad (TV Series 2008–2013) 1080p [Dual Audio]/Season 1/", {
  folders: [],
  files: [
    { name: "Breaking Bad S01E01 1080p BluRay.mkv", href: "/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♥  A  —  L/Breaking Bad (TV Series 2008–2013) 1080p [Dual Audio]/Season 1/Breaking%20Bad%20S01E01%201080p%20BluRay.mkv", size: 1033000000 },
    { name: "Breaking Bad S01E02 1080p BluRay.mkv", href: "/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♥  A  —  L/Breaking Bad (TV Series 2008–2013) 1080p [Dual Audio]/Season 1/Breaking%20Bad%20S01E02%201080p%20BluRay.mkv", size: 869000000 }
  ]
});

add("/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♦  M  —  R/", {
  folders: [{ name: "Dark (TV Series 2017–2020) 1080p/", href: "/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♦  M  —  R/Dark (TV Series 2017–2020) 1080p/" }],
  files: []
});
add("/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♦  M  —  R/Dark (TV Series 2017–2020) 1080p/", {
  folders: [{ name: "Season 1/", href: "/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♦  M  —  R/Dark (TV Series 2017–2020) 1080p/Season 1/" }],
  files: []
});
add("/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♦  M  —  R/Dark (TV Series 2017–2020) 1080p/Season 1/", {
  folders: [],
  files: [{ name: "Dark S01E01 720p.mkv", href: "/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♦  M  —  R/Dark (TV Series 2017–2020) 1080p/Season 1/Dark%20S01E01%20720p.mkv", size: 500000000 }]
});

add("/DHAKA-FLIX-7/English Movies/", {
  folders: [],
  files: [
    { name: "The Dark Knight 2008 720p.mkv", href: "/DHAKA-FLIX-7/English Movies/The%20Dark%20Knight%202008%20720p.mkv", size: 3500000000 },
    { name: "Spider-Man.mkv", href: "/DHAKA-FLIX-7/English Movies/Spider-Man.mkv", size: 2000000000 }
  ]
});

add("/DHAKA-FLIX-9/Anime/", {
  folders: [],
  files: [{ name: "Death Note S01E01 1080p.mkv", href: "/DHAKA-FLIX-9/Anime/Death%20Note%20S01E01%201080p.mkv", size: 200000000 }]
});

const tmdbResults = {
  "dune part two": { id: 872585, title: "Dune: Part Two", year: "2024" },
  "oppenheimer": { id: 967816, title: "Oppenheimer", year: "2023" },
  "movie 100%": { id: 123456, title: "Movie 100%", year: "2024" },
  "animal": { id: 111111, title: "Animal", year: "2023" },
  "breaking bad": { id: 1396, title: "Breaking Bad", year: "2008" },
  "dark": { id: 70523, title: "Dark", year: "2017" },
  "the dark knight": { id: 155, title: "The Dark Knight", year: "2008" },
  "spider-man": { id: 646889, title: "Spider-Man", year: "2002" },
  "squid game": { id: 213017, title: "Squid Game", year: "2021" },
  "death note": { id: 62518, title: "Death Note", year: "2006" }
};

function mockFetchImpl(input, options) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const url = input.toString();
      if (url.includes("api.themoviedb.org")) {
        const qm = url.match(/[?&]query=([^&]*)/);
        const type = url.includes("/search/tv") ? "tv" : "movie";
        const q = qm ? decodeURIComponent(qm[1]).toLowerCase() : "";
        const keys = Object.keys(tmdbResults).sort((a, b) => b.length - a.length);
        const matchKey = keys.find((k) => q.includes(k));
        const result = matchKey ? tmdbResults[matchKey] : null;
        if (type === "movie") {
          resolve({ ok: true, status: 200, json: async () => ({ results: result ? [{ id: result.id, title: result.title, release_date: result.year + "-01-01", genre_ids: [] }] : [] }), headers: { get: () => null } });
        } else {
          resolve({ ok: true, status: 200, json: async () => ({ results: result ? [{ id: result.id, name: result.title, first_air_date: result.year + "-01-01", genres: [] }] : [] }), headers: { get: () => null } });
        }
        return;
      }
      if (options && options.method === "HEAD") {
        resolve({ ok: true, status: 200, headers: { get: () => null } });
        return;
      }
      // h5ai POST — echo back matching items from the tree
      let bodyObj = {};
      try { if (options && options.body) bodyObj = JSON.parse(options.body); } catch (e) {}
      const target = (bodyObj && bodyObj.items && bodyObj.items.href) || url;
      const clean = target.endsWith("/") ? target : target + "/";
      const children = tree[clean] || { folders: [], files: [] };
      resolve({
        ok: true, status: 200,
        json: async () => ({ items: [...children.folders.map(f => ({ href: f.href, size: null })), ...children.files.map(f => ({ href: f.href, size: f.size }))] }),
        headers: { get: () => null }
      });
    }, 5);
  });
}

const PORT = 17201;
const server = http.createServer((req, res) => {
  let raw = "";
  req.on("data", (chunk) => { raw += chunk; });
  req.on("end", () => {
    const body = raw ? JSON.parse(raw || "{}") : {};
    const target = body.items && body.items.href ? body.items.href : "/";
    const clean = target.endsWith("/") ? target : target + "/";
    const children = tree[clean] || { folders: [], files: [] };
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ items: [...children.folders.map(f => ({ href: f.href, size: null })), ...children.files.map(f => ({ href: f.href, size: f.size }))] }));
  });
});

server.listen(PORT, () => console.log(`Mock BDIX server listening on port ${PORT}`));

const { Crawler } = require("../crawler.js");
const { CatalogQueue } = require("../queue.js");
const { loadServerRoots } = require("../config.js");

const fs = require("fs");
const path = require("path");
const os = require("os");

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bdix-test-"));
fs.mkdirSync(path.join(tmpDir, "index"), { recursive: true });
fs.mkdirSync(path.join(tmpDir, ".cache"), { recursive: true });

const hosts = [17201, 17201, 17201, 17201].map(p => `http://localhost:${p}`);
const roots = ["/DHAKA-FLIX-14/", "/DHAKA-FLIX-12/", "/DHAKA-FLIX-7/", "/DHAKA-FLIX-9/"];

async function runTest() {
  const queue = new CatalogQueue({
    pendingFile: path.join(tmpDir, ".cache", "pending.json"),
    unresolvedFile: path.join(tmpDir, "index", "unresolved.json"),
    overridesFile: path.join(tmpDir, "index", "overrides.json")
  }).load();

  let logs = [];
  const crawler = new Crawler({
    hosts,
    apiKey: "mock-tmdb-key",
    cacheData: { processedFolders: {}, fileSizes: {}, tmdbMatches: {} },
    queue,
    fetchImpl: mockFetchImpl,
    isCancelled: () => false,
    onProgress: (evt) => {
      if (evt.phase === "crawling") {
        logs.push(`${evt.server} ${evt.category} | M:${evt.stats.matchedMovies} T:${evt.stats.matchedTvShows} U:${evt.stats.unresolvedItems}`);
      }
    }
  });

  const results = await crawler.run();

  console.log("=== Movies Indexed ===");
  for (const [tmdbId, entries] of results.movies.entries()) {
    console.log(`  TMDB ${tmdbId}: ${entries.length} entries`);
    for (const e of entries) console.log(`    ${e[2]} | ${e[1]}`);
  }

  console.log("\n=== TV Indexed ===");
  for (const [tmdbId, showMap] of results.tv.entries()) {
    console.log(`  TMDB ${tmdbId}: ${showMap.size} episode keys`);
  }

  console.log("\n=== Stats ===");
  console.log(JSON.stringify(crawler.stats, null, 2));

  console.log("\n=== Queue Pending ===");
  console.log(JSON.stringify(queue.buildUnresolvedDoc(), null, 2));

  const passed = [];
  const failed = [];
  function assert(cond, msg) { if (cond) passed.push(msg); else failed.push(msg); }

  assert(results.movies.size >= 3, "At least 3 unique movies indexed");
  assert(results.movies.has("872585"), "Dune: Part Two indexed");
  assert(results.movies.has("967816"), "Oppenheimer indexed");
  assert(results.movies.has("111111"), "Animal indexed");
  assert(results.movies.has("155"), "The Dark Knight indexed");
  assert(results.movies.has("646889"), "Spider-Man indexed (hyphenated title)");
  assert(results.movies.has("123456"), "Movie with literal % in name indexed (no crash)");

  const duneEntries = results.movies.get("872585");
  assert(duneEntries.find((e) => e[1].includes("720p") && e[2] === "720p"), "720p Dune file labelled 720p (not path-biased)");
  assert(duneEntries.find((e) => e[1].includes("1080p") && e[2] === "1080p"), "1080p Dune file labelled 1080p");

  assert(results.tv.has("1396"), "Breaking Bad indexed");
  const bb = results.tv.get("1396");
  assert(bb.has("1-1"), "Breaking Bad S01E01 indexed");
  assert(bb.has("1-2"), "Breaking Bad S01E02 indexed");

  assert(results.tv.has("70523"), "Dark indexed");

  assert(results.tv.has("213017"), "Squid Game indexed (Korean TV server 14)");
  const sg = results.tv.get("213017");
  assert(sg.has("1-1"), "Squid Game S01E01 indexed");

  // Quality parse
  const { parseQuality } = require("../util.js");
  assert(parseQuality("Movie.mkv") === "HD", "parseQuality default HD");
  assert(parseQuality("Movie.720p.mkv") === "720p", "parseQuality 720p");
  assert(parseQuality("Movie.2160p.mkv") === "4K", "parseQuality 4K");
  assert(parseQuality("Movie.480p.mkv") === "480p", "parseQuality 480p");

  server.close();
  fs.rmSync(tmpDir, { recursive: true, force: true });

  console.log(`\n${passed.length} PASSED / ${failed.length} FAILED`);
  for (const f of failed) console.log(`  ❌ ${f}`);
  process.exit(failed.length > 0 ? 1 : 0);
}

runTest().catch((err) => {
  console.error("Test fatal:", err);
  server.close();
  process.exit(1);
});
