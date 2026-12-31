const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");

const temp = fs.mkdtempSync(path.join(os.tmpdir(), "bdix-index-test-"));
const mount = "/DHAKA-FLIX-14/";
const movies = mount + "English Movies/";
const year = movies + "(2024) 1080p/";
const dune = year + "Dune Part Two (2024)/";
const tv = mount + "TV Series/";
const show = tv + "Untranslated Name/";
const season = show + "Season 1/";
const specials = show + "Season 0/";
const tree = new Map();
const folder = (href, time = 100) => ({ href, time, size: null });
const video = (parent, name) => ({ href: parent + encodeURIComponent(name), size: 1_000_000 });
const fileSizes = [video(dune, "Dune Part Two (2024) 1080p.mkv"), video(dune, "Dune Part Two (2024) 720p.mkv")];
let failSeason = true;
const reads = [];
const set = (href, children) => tree.set(href, children);
set(mount, [folder(movies), folder(tv)]);
set(movies, [folder(year)]);
const feature = { ...video(year, "Sample Film (2024) 1080p.mkv"), size: 850_000_000 };
const regional = video(year, "Regional Film (2024) 720p [Dual Audio][Hindi 2.0+Tamil 2.0].mkv");
set(year, [folder(dune), video(year, "12th Fail (2023) 1080p.mkv"), feature, regional]);
set(dune, fileSizes);
set(tv, [folder(show)]);
set(show, [folder(season), folder(specials)]);
set(season, [
  video(season, "Known Series S01E01 1080p.mkv"),
  video(season, "The Long Road.mkv"),
  video(season, "Different file without a number.mkv")
]);
set(specials, [video(specials, "Known Series S00E02 720p.mkv")]);

const metadata = {
  "dune part two": { id: 872585, title: "Dune: Part Two", release_date: "2024-03-01" },
  "12th fail": { id: 1163258, title: "12th Fail", release_date: "2023-10-27" },
  "known series": { id: 8888, name: "Known Series", first_air_date: "2024-01-01" },
  "new film": { id: 9999, title: "New Film", release_date: "2024-01-01" },
  "sample film": [
    { id: 5551, title: "Sample Film", release_date: "2024-02-01" },
    { id: 5552, title: "Sample Film", release_date: "2024-06-01" }
  ],
  "regional film": [
    { id: 5561, title: "Regional Film", release_date: "2024-04-01", original_language: "ta" },
    { id: 5562, title: "Regional Film", release_date: "2024-04-01", original_language: "ml" }
  ]
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  res.setHeader("content-type", "application/json");
  if (url.pathname.startsWith("/3/search/")) {
    const query = url.searchParams.get("query").toLowerCase();
    const result = metadata[query];
    res.end(JSON.stringify({ results: result ? [result].flat() : [] }));
    return;
  }
  if (url.pathname.startsWith("/3/movie/")) {
    const id = Number(url.pathname.split("/").at(-1));
    res.end(JSON.stringify({ id, runtime: id === 5551 ? 100 : 12 }));
    return;
  }
  if (url.pathname === "/3/tv/8888/season/1") {
    res.end(JSON.stringify({ episodes: [{ name: "The Long Road", episode_number: 3 }] }));
    return;
  }
  let raw = "";
  for await (const chunk of req) raw += chunk;
  const href = decodeURIComponent(JSON.parse(raw).items.href);
  assert.equal(req.method, "POST");
  assert.equal(url.pathname, mount);
  reads.push(href);
  if (href === season && failSeason) res.writeHead(503);
  res.end(JSON.stringify({ items: tree.get(href) || [] }));
});

const read = (file) => JSON.parse(fs.readFileSync(path.join(temp, "index", file), "utf8"));
const shard = (type, id) => read(type + "/" + String(id % 100).padStart(2, "0") + ".json")[id];

async function main() {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  process.env.BDIX_RUNNER_ROOT = temp;
  process.env.BDIX_HOSTS = base;
  process.env.TMDB_API_BASE = base + "/3";
  process.env.TMDB_API_KEY = "test";
  const { syncCatalog } = require("../sync");

  const run = (options = {}) => syncCatalog({ log() {}, ...options });
  const full = await run({ mode: "full" });
  assert.equal(full.meta.totalMovies, 4);
  assert.ok(shard("m", 5551), "feature runtime distinguished the movie from a short");
  assert.ok(shard("m", 5561), "the retained original audio identified the Tamil release");
  assert.equal(full.stats.directoryErrors, 1);
  assert.deepEqual(shard("m", 872585).map((entry) => entry[2]), ["1080p", "720p"]);
  assert.ok(shard("t", 8888)["0-2"]);
  assert.equal(shard("t", 8888)["1-1"], undefined);

  failSeason = false;
  set(year, [...tree.get(year), video(year, "New Film (2024).mkv")]);
  set(tv, [folder(show), folder(tv + "Rival Series/")]);
  set(tv + "Rival Series/", [video(tv + "Rival Series/", "Rival Series S01E04.mkv")]);
  reads.length = 0;
  const quick = await run();
  assert.ok(!reads.includes(dune), "unchanged leaf was skipped");
  assert.ok(reads.includes(season), "failed listing was retried");
  assert.ok(shard("m", 9999));
  assert.ok(shard("t", 8888)["1-1"]);
  assert.ok(shard("t", 8888)["1-3"], "episode was recovered by searching its title");
  assert.equal(shard("t", 8888)["1-2"], undefined, "no guessed episode number");
  const unknown = read("unresolved.json");
  assert.ok(unknown.items.some((item) => item.reason === "unknown_episode"));
  assert.ok(unknown.items.some((item) => item.title === "Rival Series"));

  reads.length = 0;
  const unchanged = await run();
  assert.ok(!reads.includes(season));
  assert.equal(unchanged.meta.generatedAt, quick.meta.generatedAt);
  assert.equal(read("unresolved.json").generatedAt, unknown.generatedAt);

  const lateFile = video(season, "Known Series S01E04.mkv");
  set(season, [...tree.get(season), lateFile]);
  set(show, [folder(season, 200), folder(specials)]);
  reads.length = 0;
  await run();
  assert.ok(reads.includes(season), "changed season discovered under an unchanged show");
  assert.ok(shard("t", 8888)["1-4"]);
  assert.ok(!reads.includes(dune));

  fs.writeFileSync(path.join(temp, "index", "overrides.json"), JSON.stringify({
    entries: {
      "tv:rival series:": { tmdbId: 7777 },
      "tv:untranslated name:": {
        tmdbId: 8888, episodes: { "Different file without a number.mkv": "1-5" }
      }
    }
  }));
  await run({ overridesOnly: true });
  assert.ok(shard("t", 7777)["1-4"], "pending series override retained its episode links");
  assert.ok(shard("t", 8888)["1-5"], "episode override indexed its saved file");
  assert.equal(read("unresolved.json").count, 0);

  reads.length = 0;
  set(dune, [fileSizes[0]]);
  const audit = await run({ mode: "full" });
  assert.ok(reads.includes(dune), "master walk revisited an unchanged leaf");
  assert.equal(audit.unseenLinks, 1, "master reported a link missing from the listing");
  assert.equal(shard("m", 872585).length, 2);
  console.log("Indexer regression tests passed.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => {
  server.close();
  fs.rmSync(temp, { force: true, recursive: true });
});
