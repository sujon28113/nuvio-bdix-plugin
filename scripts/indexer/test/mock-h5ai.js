/**
 * Mock DhakaFlix h5ai BDIX servers for testing the indexer without BDIX access.
 * Serves directory listings over plain HTTP JSON POST (action=get) at ports 17201-17204.
 *
 * Structure:
 *   http://localhost:17201/DHAKA-FLIX-14/English Movies (1080p)/
 *     -> (2024) 1080p/
 *         -> Dune Part Two 2024 1080p.mkv (18.4 GB)
 *           Dune Part Two 2024 720p WEB-DL.mkv (4.2 GB)      <-- 720p inside 1080p bucket
 *           Oppenheimer 2023.mkv
 *   http://localhost:17202/DHAKA-FLIX-12/TV-WEB-Series/...
 *     -> Breaking Bad (TV Series 2008-2013) 1080p [Dual Audio]/
 *       -> Season 1/
 *         -> Breaking Bad S01E01 1080p BluRay.mkv
 *   http://localhost:17203/DHAKA-FLIX-7/English Movies/
 *     -> The Dark Knight 2008 720p.mkv
 *   http://localhost:17204/DHAKA-FLIX-9/...
 *     -> Anime, Awards...
 */

const http = require("http");
const { nameFromUrl, safeDecode } = require("../util");

// Directory tree: rootHref -> { folders: [{name, href}], files: [{name, href, size}] }
const tree = {};

function add(dir, children) {
  tree[dir] = children;
}

function normalize(href) {
  return href.endsWith("/") ? href : href + "/";
}

// --- Build a small catalog ---
const mov14 = "/DHAKA-FLIX-14/English Movies (1080p)/";
add(mov14, {
  folders: [
    { name: "(2024) 1080p/", href: normalize(mov14 + "(2024) 1080p/") }
  ],
  files: []
});
const yf = normalize(mov14 + "(2024) 1080p/");
add(yf, {
  folders: [],
  files: [
    { name: "Dune Part Two 2024 1080p.mkv", href: normalize(yf) + "Dune%20Part%20Two%202024%201080p.mkv", size: 18400000000 },
    { name: "Dune Part Two 2024 720p WEB-DL.mkv", href: normalize(yf) + "Dune%20Part%20Two%202024%20720p%20WEB-DL.mkv", size: 4200000000 },
    { name: "Oppenheimer 2023.mkv", href: normalize(yf) + "Oppenheimer%202023.mkv", size: 8300000000 },
    { name: "Movie 100% (2024) Title.mkv", href: normalize(yf) + "Movie%20100%25%20(2024)%20Title.mkv", size: 2000000000 } // literal % in name
  ]
});

const hindi14 = "/DHAKA-FLIX-14/Hindi Movies/";
add(hindi14, {
  folders: [],
  files: [
    { name: "Animal 2023 1080p Hindi Multi Audio.mkv", href: normalize(hindi14) + "Animal%202023%201080p%20Hindi%20Multi%20Audio.mkv", size: 2800000000 }
  ]
});

const kor14 = "/DHAKA-FLIX-14/KOREAN TV & WEB Series/";
add(kor14, {
  folders: [
    { name: "Squid Game S01/", href: normalize(kor14) + "Squid%20Game%20S01/" }
  ],
  files: []
});
const ksf = normalize(kor14 + "Squid Game S01/");
add(ksf, {
  folders: [],
  files: [
    { name: "Squid Game S01E01 1080p.mkv", href: normalize(ksf) + "Squid%20Game%20S01E01%201080p.mkv", size: 1100000000 }
  ]
});

// Server 12 TV partitions
const tv12 = "/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♥  A  —  L/";
add(tv12, {
  folders: [
    { name: "Breaking Bad (TV Series 2008–2013) 1080p [Dual Audio]/", href: normalize(tv12 + "Breaking Bad (TV Series 2008–2013) 1080p [Dual Audio]/") },
    { name: "The Office (US) S01-S09/", href: normalize(tv12 + "The Office (US) S01-S09/") }
  ],
  files: []
});
const bbRoot = normalize(tv12 + "Breaking Bad (TV Series 2008–2013) 1080p [Dual Audio]/");
add(bbRoot, {
  folders: [
    { name: "Season 1/", href: normalize(bbRoot + "Season 1/") }
  ],
  files: []
});
const bbS1 = normalize(bbRoot + "Season 1/");
add(bbS1, {
  folders: [],
  files: [
    { name: "Breaking Bad S01E01 1080p BluRay.mkv", href: normalize(bbS1) + "Breaking%20Bad%20S01E01%201080p%20BluRay.mkv", size: 1033000000 },
    { name: "Breaking Bad S01E02 1080p BluRay.mkv", href: normalize(bbS1) + "Breaking%20Bad%20S01E02%201080p%20BluRay.mkv", size: 869000000 }
  ]
});

const dark12 = "/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♦  M  —  R/";
add(dark12, {
  folders: [
    { name: "Dark (TV Series 2017–2020) 1080p/", href: normalize(dark12 + "Dark (TV Series 2017–2020) 1080p/") }
  ],
  files: []
});
const darkRoot = normalize(dark12 + "Dark (TV Series 2017–2020) 1080p/");
add(darkRoot, {
  folders: [
    { name: "Season 1/", href: normalize(darkRoot + "Season 1/") }
  ],
  files: []
});
const darkS1 = normalize(darkRoot + "Season 1/");
add(darkS1, {
  folders: [],
  files: [
    { name: "Dark S01E01 720p.mkv", href: normalize(darkS1) + "Dark%20S01E01%20720p.mkv", size: 500000000 }
  ]
});

// Server 7 movies
const eng7 = "/DHAKA-FLIX-7/English Movies/";
add(eng7, {
  folders: [],
  files: [
    { name: "The Dark Knight 2008 720p.mkv", href: normalize(eng7) + "The%20Dark%20Knight%202008%20720p.mkv", size: 3500000000 },
    { name: "Spider-Man.mkv", href: normalize(eng7) + "Spider-Man.mkv", size: 2000000000 }
  ]
});

// Server 9 anime
const anime9 = "/DHAKA-FLIX-9/Anime/";
add(anime9, {
  folders: [],
  files: [
    { name: "Death Note S01E01 1080p.mkv", href: normalize(anime9) + "Death%20Note%20S01E01%201080p.mkv", size: 200000000 }
  ]
});

// Publish the same mount and parent directories that the real crawler discovers.
for (const dir of Object.keys(tree)) {
  let child = dir;
  while (child.split("/").filter(Boolean).length > 1) {
    const parent = child.slice(0, child.lastIndexOf("/", child.length - 2) + 1);
    tree[parent] ||= { folders: [], files: [] };
    if (!tree[parent].folders.some((entry) => safeDecode(entry.href) === child)) {
      tree[parent].folders.push({ name: nameFromUrl(child) + "/", href: child });
    }
    child = parent;
  }
}

function entryToH5ai(entry) {
  const isFolder = entry.name.endsWith("/");
  return {
    href: entry.href,
    size: isFolder ? null : entry.size,
    time: 100
  };
}

function handleReq(body) {
  if (!body || !body.items || !body.items.href) return { items: [] };
  const target = body.items.href.endsWith("/") ? body.items.href : body.items.href + "/";
  const children = tree[safeDecode(target).replace(/\/+$/, "/")] || { folders: [], files: [] };
  return {
    items: [
      ...children.folders.map(entryToH5ai),
      ...children.files.map(entryToH5ai)
    ]
  };
}

const PORT = parseInt(process.env.MOCK_PORT || "17201");

const server = http.createServer((req, res) => {
  let raw = "";
  req.on("data", (chunk) => { raw += chunk; });
  req.on("end", () => {
    const body = raw ? JSON.parse(raw || "{}") : {};
    const result = handleReq(body);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(result));
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Mock BDIX server listening on port ${PORT} (PID ${process.pid})`);
});
