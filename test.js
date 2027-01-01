/**
 * Test Suite for DhakaFlix Nuvio Provider
 * Verifies contract conformity, URL encoding rules, HTML parsing,
 * season/episode resolution, circuit breaker, caching, and stream schema compliance.
 */

const assert = require("assert");

// Test bundled / transpiled provider
const provider = require("./providers/bdix-dhakaflix.js");

// Test source utilities
const {
  cleanTitle,
  nameFromUrl,
  normalizeStreamUrl,
  parseQuality,
  extractMediaTags,
  cleanFileName,
  generateSearchQueries
} = require("./src/bdix-dhakaflix/utils.js");

const {
  parseDirectoryHtml,
  isTitleMatch,
  matchesSeasonFolder,
  matchesEpisodeFile
} = require("./src/bdix-dhakaflix/h5ai.js");

const { BoundedCache } = require("./src/bdix-dhakaflix/cache.js");
const { isHostDead, markHostDead, markHostAlive } = require("./src/bdix-dhakaflix/circuitBreaker.js");
const { routeServers } = require("./src/bdix-dhakaflix/routing.js");
const { getShardKey, lookupStaticIndex, DEFAULT_HOSTS } = require("./src/bdix-dhakaflix/indexClient.js");
const {
  parseMediaMetadata,
  formatStreamTitle,
  sortStreams,
  parseSizeToBytes,
  formatBytes
} = require("./src/bdix-dhakaflix/parser.js");

let passedTests = 0;
let failedTests = 0;

function it(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passedTests++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failedTests++;
  }
}

async function itAsync(name, fn) {
  try {
    await fn();
    console.log(`  ✅ PASS: ${name}`);
    passedTests++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failedTests++;
  }
}

async function runAllTests() {
  console.log("=================================================");
  console.log("🚀 Running DhakaFlix Nuvio Provider Test Suite");
  console.log("=================================================\n");

  // ---------------------------------------------------------------------------
  // 1. Contract & Interface Tests
  // ---------------------------------------------------------------------------
  console.log("📋 Group 1: Contract & Interface Conformance");

  it("Exports getStreams function", () => {
    assert.strictEqual(typeof provider.getStreams, "function");
  });

  await itAsync(
    "Calling getStreams with missing tmdbId returns empty array without throwing",
    async () => {
      const result = await provider.getStreams("", "movie");
      assert.ok(Array.isArray(result));
      assert.strictEqual(result.length, 0);
    }
  );

  await itAsync(
    "Calling getStreams with missing TV season/episode returns empty array without throwing",
    async () => {
      const result = await provider.getStreams("1399", "tv", null, null);
      assert.ok(Array.isArray(result));
      assert.strictEqual(result.length, 0);
    }
  );

  // ---------------------------------------------------------------------------
  // 2. URL Normalization & Safe Encoding (BDIX FTP Constraints)
  // ---------------------------------------------------------------------------
  console.log("\n🔗 Group 2: URL Normalization & Safe Encoding");

  it("Encodes spaces into %20 without breaking domain or protocol", () => {
    const url = normalizeStreamUrl(
      "http://172.16.50.14",
      "/DHAKA-FLIX-14/English Movies (1080p)/(2024) 1080p/Movie.mkv"
    );
    assert.ok(!url.includes(" "));
    assert.ok(url.includes("English%20Movies"));
    assert.ok(url.startsWith("http://172.16.50.14/DHAKA-FLIX-14/"));
  });

  it("Encodes brackets and parentheses to prevent player crashes", () => {
    const url = normalizeStreamUrl(
      "http://172.16.50.14",
      "/DHAKA-FLIX-14/Movie [1080p] (2024)/Movie.mkv"
    );
    assert.ok(url.includes("%5B1080p%5D"));
    assert.ok(url.includes("%282024%29"));
  });

  it("Prevents double-encoding of already-encoded URL paths", () => {
    const input =
      "/DHAKA-FLIX-14/English%20Movies%20%281080p%29/Movie%20%5B1080p%5D.mkv";
    const url1 = normalizeStreamUrl("http://172.16.50.14", input);
    const url2 = normalizeStreamUrl("http://172.16.50.14", url1);
    assert.strictEqual(url1, url2);
    assert.ok(!url1.includes("%2520"));
  });

  it("Encodes hash symbol (#) into %23 so client does not treat it as URL fragment", () => {
    const url = normalizeStreamUrl(
      "http://172.16.50.9",
      "/DHAKA-FLIX-9/Awards & TV Shows/# TV SHOWS/show.mp4"
    );
    assert.ok(url.includes("/%23%20TV%20SHOWS/"));
    assert.ok(!url.includes("#"));
  });

  // ---------------------------------------------------------------------------
  // 3. Kotlin Reverse-Engineered Title & Name Parsers
  // ---------------------------------------------------------------------------
  console.log("\n🧹 Group 3: Kotlin Cleaners & Name Parsing");

  it("cleanTitle strips numeric numbering and year brackets", () => {
    const title1 = cleanTitle("01. The Matrix (1999) 1080p");
    assert.strictEqual(title1, "The Matrix");

    const title2 = cleanTitle("12. Breaking Bad (2008-2013)");
    assert.strictEqual(title2, "Breaking Bad");
  });

  it("nameFromUrl extracts decoded folder/file name from URL", () => {
    const name1 = nameFromUrl(
      "/DHAKA-FLIX-14/English%20Movies%20(1080p)/Deadpool%20and%20Wolverine%202024%201080p/"
    );
    assert.strictEqual(name1, "Deadpool and Wolverine 2024 1080p");

    const name2 = nameFromUrl(
      "/DHAKA-FLIX-12/TV-WEB-Series/Breaking%20Bad/Season%2001/Breaking.Bad.S01E01.mkv"
    );
    assert.strictEqual(name2, "Breaking.Bad.S01E01.mkv");
  });

  it("generateSearchQueries creates smart title variants", () => {
    const queries = generateSearchQueries(
      "Spider-Man: Across the Spider-Verse",
      "Spider-Man: Across the Spider-Verse"
    );
    assert.ok(queries.length >= 2);
    assert.ok(queries.some((q) => q.includes("Spider-Man")));
  });

  // ---------------------------------------------------------------------------
  // 4. Quality & Media Tag Detection
  // ---------------------------------------------------------------------------
  console.log("\n📺 Group 4: Quality & Media Tag Detection");

  it("parseQuality correctly detects resolutions", () => {
    assert.strictEqual(parseQuality("Movie.2024.2160p.UHD.mkv"), "4K");
    assert.strictEqual(parseQuality("Movie.2024.1080p.FHD.mkv"), "1080p");
    assert.strictEqual(parseQuality("Movie.2024.720p.HD.mkv"), "720p");
    assert.strictEqual(parseQuality("Movie.2024.480p.SD.mkv"), "480p");
    assert.strictEqual(parseQuality("Movie.2024.HDCAM.mkv"), "CAM");
    assert.strictEqual(parseQuality("Movie.2024.mkv"), "HD");
  });

  it("extractMediaTags detects audio and subtitle indicators", () => {
    const tags = extractMediaTags("Movie.2024.1080p.Dual.Audio.HEVC.10bit.ESub.mkv");
    assert.ok(tags.includes("Dual Audio"));
    assert.ok(tags.includes("HEVC"));
    assert.ok(tags.includes("10bit"));
    assert.ok(tags.includes("ESub"));
  });

  // ---------------------------------------------------------------------------
  // 5. Title Matching & False Positive Rejection
  // ---------------------------------------------------------------------------
  console.log("\n🎯 Group 5: Title Matching & False Positive Rejection");

  it("isTitleMatch matches genuine movie and rejects different titles", () => {
    assert.ok(
      isTitleMatch("Dune Part Two 2024 1080p", "Dune: Part Two", "2024", "movie")
    );
    assert.ok(
      isTitleMatch("The Matrix 1999 1080p BluRay", "The Matrix", "1999", "movie")
    );
    assert.ok(
      !isTitleMatch("The Dark Knight 2008", "Dark", "2017", "tv"),
      "Should not match 'Dark' to 'The Dark Knight'"
    );
    assert.ok(
      !isTitleMatch("Gladiator 2000 1080p", "Gladiator II", "2024", "movie"),
      "Should not match 'Gladiator (2000)' to 'Gladiator II (2024)'"
    );
    assert.ok(
      isTitleMatch(
        "Breaking Bad (TV Series 2008–2013) 1080p [Dual Audio]",
        "Breaking Bad",
        "2008",
        "tv"
      )
    );
    assert.ok(
      isTitleMatch(
        "Breaking Bad S01E01  1080p BluRay x265 HEVC ESub [Dual Audio][Hindi 2.0+English 5.1] -MsMod.mkv",
        "Breaking Bad",
        "2008",
        "tv"
      )
    );
  });

  it("Keeps hyphenated movie names and matches Latin names with or without accents", () => {
    assert(isTitleMatch("Spider-Man.mkv", "Spider-Man", "2002"));
    assert(isTitleMatch("Amelie.2001.720p.mkv", "Amélie", "2001"));
  });

  // ---------------------------------------------------------------------------
  // 6. Season and Episode Matching
  // ---------------------------------------------------------------------------
  console.log("\n🎬 Group 6: Season and Episode Matching");

  it("matchesSeasonFolder matches various season directory naming conventions", () => {
    assert.ok(matchesSeasonFolder("Season 01", 1));
    assert.ok(matchesSeasonFolder("Season 1", 1));
    assert.ok(matchesSeasonFolder("S02", 2));
    assert.ok(matchesSeasonFolder("Series 03", 3));
    assert.ok(!matchesSeasonFolder("Season 02", 1));
  });

  it("matchesEpisodeFile matches standard SxxExx and 1x05 patterns", () => {
    assert.ok(matchesEpisodeFile("Breaking.Bad.S01E03.1080p.mkv", 1, 3, false));
    assert.ok(matchesEpisodeFile("Breaking.Bad.1x03.720p.mkv", 1, 3, false));
    assert.ok(!matchesEpisodeFile("Breaking.Bad.S01E04.mkv", 1, 3, false));
    assert.ok(!matchesEpisodeFile("Breaking.Bad.S02E03.mkv", 1, 3, false));
  });

  it("matchesEpisodeFile matches relative episode inside verified season folder", () => {
    assert.ok(matchesEpisodeFile("Episode 05.mkv", 1, 5, true));
    assert.ok(matchesEpisodeFile("EP05.mkv", 1, 5, true));
    assert.ok(matchesEpisodeFile("05.mkv", 1, 5, true));
  });

  // ---------------------------------------------------------------------------
  // 7. h5ai HTML Directory Parsing
  // ---------------------------------------------------------------------------
  console.log("\n📄 Group 7: h5ai HTML Directory Parsing");

  it("parseDirectoryHtml extracts folders and video files accurately from h5ai table markup", () => {
    const sampleHtml = `
      <!DOCTYPE html>
      <html>
      <body>
      <table id="fallback">
        <tbody>
          <tr><th>Name</th></tr>
          <tr><td class="fb-i"><img alt="parent" src="/_h5ai/icons/parent.png"></td><td class="fb-n"><a href="../">Parent Directory</a></td></tr>
          <tr>
            <td class="fb-i"><img alt="folder" src="/_h5ai/icons/folder.png"></td>
            <td class="fb-n"><a href="/DHAKA-FLIX-12/TV/Show/Season%2001/">Season 01/</a></td>
          </tr>
          <tr>
            <td class="fb-i"><img alt="file" src="/_h5ai/icons/file.png"></td>
            <td class="fb-n"><a href="/DHAKA-FLIX-12/TV/Show/poster.jpg">poster.jpg</a></td>
          </tr>
          <tr>
            <td class="fb-i"><img alt="file" src="/_h5ai/icons/video.png"></td>
            <td class="fb-n"><a href="/DHAKA-FLIX-12/TV/Show/Episode01.1080p.mkv">Episode01.1080p.mkv</a></td>
          </tr>
        </tbody>
      </table>
      </body>
      </html>
    `;

    const parsed = parseDirectoryHtml(sampleHtml, "/DHAKA-FLIX-12/TV/Show/");
    assert.strictEqual(parsed.folders.length, 1);
    assert.strictEqual(parsed.folders[0].name, "Season 01/");
    assert.strictEqual(parsed.files.length, 1);
    assert.strictEqual(parsed.files[0].name, "Episode01.1080p.mkv");
  });

  // ---------------------------------------------------------------------------
  // 8. Bounded LRU Cache & Circuit Breaker Tests
  // ---------------------------------------------------------------------------
  console.log("\n⚡ Group 8: Cache & Circuit Breaker Verification");

  it("BoundedCache evicts oldest item when maxEntries is reached", () => {
    const cache = new BoundedCache(2, 60000);
    cache.set("a", 1);
    cache.set("b", 2);
    assert.strictEqual(cache.get("a"), 1);
    cache.set("c", 3); // Should evict "b" because "a" was refreshed by get
    assert.strictEqual(cache.get("a"), 1);
    assert.strictEqual(cache.get("b"), null);
    assert.strictEqual(cache.get("c"), 3);
  });

  it("Circuit breaker marks dead and skips host", () => {
    const testHost = "http://172.16.50.999";
    assert.strictEqual(isHostDead(testHost), false);
    markHostDead(testHost);
    assert.strictEqual(isHostDead(testHost), true);
    markHostAlive(testHost);
    assert.strictEqual(isHostDead(testHost), false);
  });

  it("Smart routing prioritizes servers by language and genre", () => {
    // English movie -> Servers 14, 7
    const movieRoute = routeServers("movie", { original_language: "en", genre_ids: [18] });
    assert.ok(movieRoute.primary.some((s) => s.id === "14"));
    assert.ok(movieRoute.primary.some((s) => s.id === "7"));
    assert.ok(!movieRoute.primary.some((s) => s.id === "9")); // Server 9 excluded from primary

    // English TV show -> Server 12 primary
    const tvRoute = routeServers("tv", { original_language: "en", genre_ids: [18] });
    assert.strictEqual(tvRoute.primary.length, 1);
    assert.strictEqual(tvRoute.primary[0].id, "12");
  });

  // ---------------------------------------------------------------------------
  // 9. End-to-End Simulation with Mocked Fetch (Cold & Cached)
  // ---------------------------------------------------------------------------
  console.log("\n🌐 Group 9: End-to-End Mock Simulation (Movie & TV Caching)");

  await itAsync(
    "getStreams executes resolution and caches TV episodes for instant subsequent retrieval",
    async () => {
      const originalFetch = global.fetch;

      try {
        let tmdbCalls = 0;
        let dhakaFlixSearchCalls = 0;

        global.fetch = async (url, options = {}) => {
          const urlStr = url.toString();

          // Mock TMDB
          if (urlStr.includes("api.themoviedb.org")) {
            tmdbCalls++;
            return {
              ok: true,
              status: 200,
              json: async () => ({
                id: 1396,
                name: "Breaking Bad",
                original_name: "Breaking Bad",
                first_air_date: "2008-01-20",
                original_language: "en",
                genres: [{ id: 18, name: "Drama" }]
              })
            };
          }

          // Mock DhakaFlix Server 12 Search POST
          if (
            urlStr.includes("172.16.50.12/DHAKA-FLIX-12/") &&
            options.method === "POST"
          ) {
            dhakaFlixSearchCalls++;
            return {
              ok: true,
              status: 200,
              json: async () => ({
                search: [
                  {
                    href: "/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Breaking%20Bad/Season%201/Breaking%20Bad%20S01E01%201080p.mkv",
                    size: 1000000000
                  },
                  {
                    href: "/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Breaking%20Bad/Season%201/Breaking%20Bad%20S01E02%201080p.mkv",
                    size: 1000000000
                  }
                ]
              })
            };
          }

          return {
            ok: false,
            status: 404,
            json: async () => ({ search: [] }),
            text: async () => ""
          };
        };

        // Episode 1 (Cold)
        const ep1Streams = await provider.getStreams("990000", "tv", 1, 1);
        assert.strictEqual(ep1Streams.length, 1);
        assert.ok(ep1Streams[0].title.includes("S01E01"));
        assert.strictEqual(tmdbCalls, 1);
        assert.strictEqual(dhakaFlixSearchCalls, 1);

        // Episode 2 (Cached TMDB & Search)
        const ep2Streams = await provider.getStreams("990000", "tv", 1, 2);
        assert.strictEqual(ep2Streams.length, 1);
        assert.ok(ep2Streams[0].title.includes("S01E02"));
        // Confirm cache prevented duplicate network requests
        assert.strictEqual(tmdbCalls, 1);
        assert.strictEqual(dhakaFlixSearchCalls, 1);
      } finally {
        global.fetch = originalFetch;
      }
    }
  );

  // ---------------------------------------------------------------------------
  // 10. Media Release Metadata Parser (Unit Checks)
  // ---------------------------------------------------------------------------
  console.log("\n📦 Group 10: Media Release Metadata & Size Parser");

  it("parseSizeToBytes and formatBytes correctly parse and format file sizes", () => {
    assert.strictEqual(parseSizeToBytes(2818704212), 2818704212);
    assert.strictEqual(parseSizeToBytes("2818704 KB"), 2886352896);
    assert.strictEqual(parseSizeToBytes("869 MB"), 911212544);
    assert.strictEqual(parseSizeToBytes("4.2 GB"), 4509715661);
    assert.strictEqual(parseSizeToBytes(null), null);
    assert.strictEqual(parseSizeToBytes(""), null);

    assert.strictEqual(formatBytes(2818704212), "2.63 GB");
    assert.strictEqual(formatBytes(911069242), "869 MB");
    assert.strictEqual(formatBytes(4509715661), "4.2 GB");
    assert.strictEqual(formatBytes(null), null);
  });

  it("parseMediaMetadata extracts 4K HDR10+ DV x265 DDP 5.1 Atmos accurately", () => {
    const meta = parseMediaMetadata(
      "/DHAKA-FLIX-14/English Movies (1080p)/(2024) 1080p/Dune Part Two 2024 2160p UHD HDR10+ DV WEB-DL DDP 5.1 Atmos x265-FLUX.mkv",
      "18.4 GB"
    );
    assert.strictEqual(meta.resolution, "4K");
    assert.strictEqual(meta.source, "WEB-DL");
    assert.strictEqual(meta.videoCodec, "HEVC (x265)");
    assert.strictEqual(meta.hdr, "DV HDR10+");
    assert.strictEqual(meta.audio, "DDP 5.1 Atmos");
    assert.strictEqual(meta.formattedSize, "18.4 GB");
    assert.ok(meta.sizeBytes > 0);

    const title = formatStreamTitle(meta, "DhakaFlix 14");
    assert.ok(title.includes("[DhakaFlix 14] 4K WEB-DL • HEVC (x265) DV HDR10+"));
    assert.ok(title.includes("🔊 DDP 5.1 Atmos"));
    assert.ok(title.includes("💾 18.4 GB"));
  });

  it("parseMediaMetadata extracts 1080p BluRay x265 Dual Audio (Hindi, English)", () => {
    const meta = parseMediaMetadata(
      "/DHAKA-FLIX-12/TV-WEB-Series/TV Series ♥  A  —  L/Breaking Bad (TV Series 2008–2013) 1080p [Dual Audio]/Season 1/Breaking Bad S01E01  1080p BluRay x265 HEVC ESub [Dual Audio][Hindi 2.0+English 5.1] -MsMod.mkv",
      "1083306 KB"
    );
    assert.strictEqual(meta.resolution, "1080p");
    assert.strictEqual(meta.source, "BluRay");
    assert.strictEqual(meta.videoCodec, "HEVC (x265)");
    assert.strictEqual(meta.languages, "Dual Audio (Hindi, English)");
    assert.strictEqual(meta.formattedSize, "1.03 GB");

    const title = formatStreamTitle(meta, "DhakaFlix 12");
    assert.ok(title.includes("[DhakaFlix 12] 1080p BluRay • HEVC (x265)"));
    assert.ok(title.includes("Dual Audio (Hindi, English)"));
    assert.ok(title.includes("💾 1.03 GB"));
  });

  it("parseMediaMetadata extracts 1080p WEB-DL x265 10bit AAC 5.1", () => {
    const meta = parseMediaMetadata(
      "/DHAKA-FLIX-14/English Movies (1080p)/(2024) 1080p/A Complete Unknown (2024) 1080p AMZN/A Complete Unknown (2024) 1080p AMZN-WEB x265 HEVC 10bit AAC 5.1 ESub-PSA.mkv",
      "2818704 KB"
    );
    assert.strictEqual(meta.resolution, "1080p");
    assert.strictEqual(meta.source, "WEB-DL");
    assert.strictEqual(meta.videoCodec, "HEVC (x265)");
    assert.strictEqual(meta.bitDepth, "10bit");
    assert.strictEqual(meta.audio, "AAC 5.1");
    assert.strictEqual(meta.formattedSize, "2.69 GB");
  });

  it("parseMediaMetadata extracts 1080p REMUX AVC DTS-HD MA / TrueHD Atmos", () => {
    const meta = parseMediaMetadata(
      "/DHAKA-FLIX-14/Spider-Man No Way Home 2021 1080p REMUX AVC DTS-HD MA 7.1 TrueHD 7.1 Atmos-FraMeSToR.mkv",
      "32.5 GB"
    );
    assert.strictEqual(meta.resolution, "1080p");
    assert.strictEqual(meta.source, "REMUX");
    assert.strictEqual(meta.videoCodec, "H.264 (x264)");
    assert.ok(meta.audio.includes("Atmos") || meta.audio.includes("7.1"));
  });

  it("parseMediaMetadata extracts Hindi Multi Audio from path and filename", () => {
    const meta = parseMediaMetadata(
      "/DHAKA-FLIX-14/Hindi Movies/Animal (2023) 1080p Hindi Multi Audio NF-WEB x264 AAC 2.0-Telly.mkv",
      "2.8 GB"
    );
    assert.strictEqual(meta.resolution, "1080p");
    assert.strictEqual(meta.source, "WEB-DL");
    assert.strictEqual(meta.videoCodec, "H.264 (x264)");
    assert.ok(meta.languages.includes("Multi Audio") && meta.languages.includes("Hindi"));
    assert.strictEqual(meta.audio, "AAC 2.0");
  });

  it("parseMediaMetadata handles minimal filename with only resolution cleanly", () => {
    // 1. Without parent language
    const meta1 = parseMediaMetadata("/Sample Minimal Movie 720p.mkv", null);
    assert.strictEqual(meta1.resolution, "720p");
    assert.strictEqual(meta1.source, null);
    assert.strictEqual(meta1.videoCodec, null);
    assert.strictEqual(meta1.formattedSize, null);
    assert.strictEqual(meta1.languages, null);

    const title1 = formatStreamTitle(meta1, "DhakaFlix 7");
    assert.ok(!title1.includes("undefined"));
    assert.ok(!title1.includes("• •"));
    assert.strictEqual(title1.split("\n").length, 2); // line 1 (res) + line 3 (filename)

    // 2. With parent folder language (/English Movies/)
    const meta2 = parseMediaMetadata("/DHAKA-FLIX-7/English Movies/Sample Minimal Movie 720p.mkv", null);
    assert.strictEqual(meta2.languages, "English");
    const title2 = formatStreamTitle(meta2, "DhakaFlix 7");
    assert.strictEqual(title2.split("\n").length, 3); // line 1 + line 2 (English) + line 3
  });

  it("Uses the file and nearest folder to label video quality", () => {
    const collection = "/DHAKA-FLIX-14/English Movies (1080p)/";
    assert.strictEqual(parseMediaMetadata(collection + "Movie (2024) 720p.mkv").resolution, "720p");
    assert.strictEqual(parseMediaMetadata(collection + "Movie (2024) 720p/Movie.mkv").resolution, "720p");
    assert.strictEqual(parseMediaMetadata(collection + "Movie.mkv", null, "720p").resolution, "720p");
    assert.strictEqual(parseMediaMetadata(collection + "Movie (2024) 720p DS4K.mkv").resolution, "720p");
  });

  it("sortStreams ranks 4K over 1080p and larger sizes first within same resolution", () => {
    const streams = [
      {
        quality: "1080p",
        behaviorHints: { videoSize: 1000000000 },
        _meta: { source: "WEB-DL" }
      },
      {
        quality: "4K",
        behaviorHints: { videoSize: 20000000000 },
        _meta: { source: "WEB-DL" }
      },
      {
        quality: "1080p",
        behaviorHints: { videoSize: 4500000000 },
        _meta: { source: "BluRay" }
      },
      {
        quality: "720p",
        behaviorHints: { videoSize: 800000000 },
        _meta: { source: "WEBRip" }
      }
    ];

    const sorted = sortStreams(streams);
    assert.strictEqual(sorted[0].quality, "4K");
    assert.strictEqual(sorted[1].quality, "1080p");
    // Larger 1080p BluRay (4.5GB) before 1080p WEB-DL (1GB)
    assert.strictEqual(sorted[1].behaviorHints.videoSize, 4500000000);
    assert.strictEqual(sorted[2].behaviorHints.videoSize, 1000000000);
    assert.strictEqual(sorted[3].quality, "720p");
  });

  // ---------------------------------------------------------------------------
  // 11. Static Catalog Fast-Path Verification
  // ---------------------------------------------------------------------------
  console.log("\n⚡ Group 11: Static Catalog Fast-Path Verification");

  it("getShardKey computes correct 2-digit modulo 100 shard hash", () => {
    assert.strictEqual(getShardKey("872585"), "85"); // 872585 % 100 = 85
    assert.strictEqual(getShardKey("1396"), "96");   // 1396 % 100 = 96
    assert.strictEqual(getShardKey("77236"), "36");  // 77236 % 100 = 36
    assert.strictEqual(getShardKey("5"), "05");      // 5 % 100 = 05
    assert.strictEqual(getShardKey("100"), "00");    // 100 % 100 = 00
    assert.strictEqual(getShardKey(""), "00");       // fallback
  });

  await itAsync(
    "lookupStaticIndex extracts and formats movie stream tuples from shard",
    async () => {
      const originalFetch = global.fetch;
      try {
        global.fetch = async (url) => {
          const urlStr = url.toString();
          if (urlStr.includes("index/m/85.json")) {
            return {
              ok: true,
              status: 200,
              json: async () => ({
                "872585": [
                  [
                    0,
                    "/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282023%29%201080p/Oppenheimer%20%282023%29%201080p/Oppenheimer.2023.IMAX.1080p.BluRay.x265.HEVC.ESub.[Dual.Audio].[Hindi.5.1+English.5.1].mkv",
                    "1080p",
                    "4.2 GB"
                  ]
                ]
              })
            };
          }
          if (urlStr.includes("index/meta.json")) {
            return {
              ok: true,
              status: 200,
              json: async () => ({
                version: 1,
                hosts: DEFAULT_HOSTS
              })
            };
          }
          return { ok: false, status: 404 };
        };

        const streams = await lookupStaticIndex("872585", "movie");
        assert.strictEqual(streams.length, 1);
        assert.strictEqual(streams[0].name, "DhakaFlix ⚡");
        assert.strictEqual(streams[0].quality, "1080p");
        assert.strictEqual(streams[0].size, "4.2 GB");
        assert.ok(streams[0].behaviorHints && streams[0].behaviorHints.videoSize > 0);
        assert.ok(streams[0].title.includes("Oppenheimer"));
        assert.ok(streams[0].title.includes("HEVC (x265)"));
        assert.ok(streams[0].url.startsWith("http://172.16.50.14/DHAKA-FLIX-14/"));
      } finally {
        global.fetch = originalFetch;
      }
    }
  );

  await itAsync(
    "lookupStaticIndex extracts targeted TV episode stream from shard",
    async () => {
      const originalFetch = global.fetch;
      try {
        global.fetch = async (url) => {
          const urlStr = url.toString();
          if (urlStr.includes("index/t/96.json")) {
            return {
              ok: true,
              status: 200,
              json: async () => ({
                "1396": {
                  "1-1": [
                    [
                      1,
                      "/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Breaking%20Bad%20%28TV%20Series%202008%E2%80%932013%29%201080p%20%5BDual%20Audio%5D/Season%201/Breaking%20Bad%20S01E01%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D.mkv",
                      "1080p",
                      "1.03 GB"
                    ]
                  ],
                  "1-2": [
                    [
                      1,
                      "/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Breaking%20Bad%20%28TV%20Series%202008%E2%80%932013%29%201080p%20%5BDual%20Audio%5D/Season%201/Breaking%20Bad%20S01E02%201080p%20BluRay%20x265%20HEVC.mkv",
                      "1080p",
                      "869 MB"
                    ]
                  ]
                }
              })
            };
          }
          if (urlStr.includes("index/meta.json")) {
            return {
              ok: true,
              status: 200,
              json: async () => ({ version: 1, hosts: DEFAULT_HOSTS })
            };
          }
          return { ok: false, status: 404 };
        };

        const s1e1Streams = await lookupStaticIndex("1396", "tv", 1, 1);
        assert.strictEqual(s1e1Streams.length, 1);
        assert.strictEqual(s1e1Streams[0].name, "DhakaFlix ⚡");
        assert.strictEqual(s1e1Streams[0].quality, "1080p");
        assert.strictEqual(s1e1Streams[0].size, "1.03 GB");
        assert.ok(s1e1Streams[0].title.includes("S01E01"));
        assert.ok(s1e1Streams[0].title.includes("BluRay"));
        assert.ok(s1e1Streams[0].title.includes("Dual Audio (Hindi, English)"));

        const s1e2Streams = await lookupStaticIndex("1396", "tv", 1, 2);
        assert.strictEqual(s1e2Streams.length, 1);
        assert.strictEqual(s1e2Streams[0].size, "869 MB");

        const s9e9Streams = await lookupStaticIndex("1396", "tv", 9, 9);
        assert.strictEqual(s9e9Streams.length, 0); // Episode does not exist
      } finally {
        global.fetch = originalFetch;
      }
    }
  );

  // ---------------------------------------------------------------------------
  // 12. End-to-End Performance & Visual Card Inspection
  // ---------------------------------------------------------------------------
  console.log("\n📺 Group 12: Visual Inspection of NuvioTV Rendered Stream Cards");

  await itAsync(
    "Inspect formatted NuvioTV stream card for Fast-Path Movie (Oppenheimer)",
    async () => {
      const originalFetch = global.fetch;
      try {
        let staticIndexCalls = 0;
        let tmdbCalls = 0;
        let bdixCalls = 0;

        global.fetch = async (url) => {
          const urlStr = url.toString();
          if (urlStr.includes("raw.githubusercontent.com") || urlStr.includes("jsdelivr.net")) {
            staticIndexCalls++;
            return {
              ok: true,
              status: 200,
              json: async () => ({
                "872585": [
                  [
                    0,
                    "/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282023%29%201080p/Oppenheimer%20%282023%29%201080p%20%5BDual%20Audio%5D/Oppenheimer%20%282023%29%20IMAX%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv",
                    "1080p",
                    "4.2 GB"
                  ]
                ]
              })
            };
          }
          if (urlStr.includes("api.themoviedb.org")) tmdbCalls++;
          if (urlStr.includes("172.16.50")) bdixCalls++;
          return { ok: false, status: 404 };
        };

        const t0 = Date.now();
        const streams = await provider.getStreams("872585", "movie");
        const elapsed = Date.now() - t0;

        assert.ok(streams.length > 0);
        assert.strictEqual(tmdbCalls, 0);
        assert.strictEqual(bdixCalls, 0);

        console.log(`\n     --- [Rendered Movie Stream Card (Fast-Path: ${elapsed}ms)] ---`);
        console.log(`     name:          ${streams[0].name}`);
        console.log(`     quality:       ${streams[0].quality}`);
        console.log(`     size:          ${streams[0].size}`);
        console.log(`     behaviorHints: ${JSON.stringify(streams[0].behaviorHints)}`);
        console.log(`     title:`);
        streams[0].title.split("\n").forEach((line) => console.log(`       | ${line}`));
        console.log(`     url:           ${streams[0].url}`);
        console.log(`     -------------------------------------------------------------\n`);
      } finally {
        global.fetch = originalFetch;
      }
    }
  );

  await itAsync(
    "Inspect formatted NuvioTV stream card for Fast-Path TV Episode (Breaking Bad)",
    async () => {
      const originalFetch = global.fetch;
      try {
        global.fetch = async (url) => {
          const urlStr = url.toString();
          if (urlStr.includes("raw.githubusercontent.com") || urlStr.includes("jsdelivr.net")) {
            return {
              ok: true,
              status: 200,
              json: async () => ({
                "1396": {
                  "1-1": [
                    [
                      1,
                      "/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Breaking%20Bad%20%28TV%20Series%202008%E2%80%932013%29%201080p%20%5BDual%20Audio%5D/Season%201/Breaking%20Bad%20S01E01%20%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-MsMod.mkv",
                      "1080p",
                      "1.03 GB"
                    ]
                  ]
                }
              })
            };
          }
          return { ok: false, status: 404 };
        };

        const t0 = Date.now();
        const streams = await provider.getStreams("1396", "tv", 1, 1);
        const elapsed = Date.now() - t0;

        assert.strictEqual(streams.length, 1);
        console.log(`\n     --- [Rendered TV Episode Stream Card (Fast-Path: ${elapsed}ms)] ---`);
        console.log(`     name:          ${streams[0].name}`);
        console.log(`     quality:       ${streams[0].quality}`);
        console.log(`     size:          ${streams[0].size}`);
        console.log(`     behaviorHints: ${JSON.stringify(streams[0].behaviorHints)}`);
        console.log(`     title:`);
        streams[0].title.split("\n").forEach((line) => console.log(`       | ${line}`));
        console.log(`     url:           ${streams[0].url}`);
        console.log(`     -------------------------------------------------------------------\n`);
      } finally {
        global.fetch = originalFetch;
      }
    }
  );

  // ---------------------------------------------------------------------------
  // 13. Safety Gate: Bundle Architecture Verification
  // ---------------------------------------------------------------------------
  console.log("\n🛡️ Group 13: QuickJS / Hermes Sandbox Safety Gate");

  it("Compiled bundle providers/bdix-dhakaflix.js has zero Node.js built-in imports", () => {
    const fs = require("fs");
    const bundlePath = "./providers/bdix-dhakaflix.js";
    assert.ok(fs.existsSync(bundlePath), "providers/bdix-dhakaflix.js must exist");

    const bundleCode = fs.readFileSync(bundlePath, "utf-8");
    const builtins = ["fs", "path", "crypto", "http", "https", "buffer", "child_process", "os", "net", "stream"];
    for (const mod of builtins) {
      assert.ok(
        !bundleCode.includes(`require("${mod}")`) && !bundleCode.includes(`require('${mod}')`),
        `Bundle must not require Node built-in module: "${mod}"`
      );
    }
  });

  // Exercise the same build settings with a catalog independent of daily syncs.
  const fixtureCatalog = {
    hosts: DEFAULT_HOSTS,
    shards: {},
    local: {
      m: JSON.stringify({ "872585": [[0, "/Oppenheimer (2023) 1080p.mkv", "1080p"]] }),
      t: JSON.stringify({ "1396": { "1-2": [[1, "/Breaking Bad S01E02.mkv", "HD"]] } })
    }
  };
  function buildFixture(catalog) {
    return require("esbuild").buildSync({
      entryPoints: ["src/bdix-dhakaflix/index.js"], bundle: true, target: "es2016",
      platform: "neutral", format: "cjs", write: false,
      define: { __BDIX_CATALOG__: JSON.stringify(catalog) }
    }).outputFiles[0].text;
  }
  const fixtureCode = buildFixture(fixtureCatalog);
  function loadPlugin(fetch, timers = true, overrides = {}, code = fixtureCode) {
    const context = { module: { exports: {} }, fetch };
    if (timers) Object.assign(context, { setTimeout, clearTimeout });
    Object.assign(context, overrides);
    require("vm").runInNewContext(code, context);
    return context.module.exports;
  }

  const jsonResponse = data => ({ ok: true, json: async () => data });
  const title = { title: "Alpine River", name: "Alpine River", original_language: "en" };

  await itAsync("Bundled movies and episodes need no network requests", async () => {
    let calls = 0;
    const plugin = loadPlugin(async () => { calls++; return { ok: false }; });
    const movie = await plugin.getStreams("872585", "movie");
    const episode = await plugin.getStreams("1396", "series", "1", "2");
    assert(movie.length > 0);
    assert(episode[0].url.includes("S01E02"));
    assert.strictEqual(calls, 0);
  });

  const remoteFixture = buildFixture({ ...fixtureCatalog, shards: { "m/00.json": true, "t/96.json": true } });

  await itAsync("A remote movie shard returns the index hit without contacting TMDB or BDIX", async () => {
    const calls = [];
    const plugin = loadPlugin(async url => {
      calls.push(url);
      return jsonResponse({ "990000": [[2, "/Alpine River 720p.mkv", "720p"]] });
    }, true, {}, remoteFixture);
    const streams = await plugin.getStreams("990000");
    assert.strictEqual(streams.length, 1);
    assert.strictEqual(streams[0].provider, "DhakaFlix 7");
    assert.strictEqual(calls.length, 1);
    assert(calls[0].endsWith("/index/m/00.json"));
    assert(plugin.getLastTimings().indexed);
  });

  await itAsync("An episode outside the bundled preview still loads from the shared catalog", async () => {
    const calls = [];
    const plugin = loadPlugin(async url => {
      calls.push(url);
      return jsonResponse({ "1396": { "2-3": [[1, "/Breaking Bad S02E03.mkv", "HD"]] } });
    }, true, {}, remoteFixture);
    const streams = await plugin.getStreams("1396", "tv", 2, 3);
    assert(streams[0].url.endsWith("S02E03.mkv"));
    assert.strictEqual(calls.length, 1);
    assert(calls[0].endsWith("/index/t/96.json"));
  });

  await itAsync("A stalled remote catalog cannot hold a playable live movie result", async () => {
    let indexSignal;
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("raw.githubusercontent.com")) {
        indexSignal = options.signal;
        return new Promise(() => {});
      }
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      return jsonResponse({ search: [{ href: "/Alpine River 720p.mkv" }] });
    }, true, { AbortController, setTimeout: (fn, ms) => setTimeout(fn, ms === 500 ? 10 : ms) }, remoteFixture);
    const streams = await plugin.getStreams("990000");
    assert.strictEqual(streams.length, 2);
    assert(indexSignal.aborted);
    assert.strictEqual(plugin.getLastTimings().indexed, false);
  });

  await itAsync("Concurrent episodes share live metadata, search and season listings", async () => {
    const requests = [];
    const plugin = loadPlugin(async (url, options) => {
      requests.push(url);
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      if (options.method === "POST") {
        return jsonResponse({ search: [{ href: "/shows/Alpine River/" }] });
      }
      const html = url.includes("Season")
        ? '<a href="Alpine.River.S01E01.mkv">E01</a><a href="Alpine.River.S01E02.mkv">E02</a>'
        : '<a href="Season%201/">Season 1</a>';
      return { ok: true, text: async () => html };
    });
    const [first, second] = await Promise.all([1, 2].map(ep =>
      plugin.getStreams("990000", "tv", 1, ep)
    ));
    assert(first[0].url.includes("S01E01"));
    assert(second[0].url.includes("S01E02"));
    assert.strictEqual(requests.length, 4);
    assert(requests[0].includes("themoviedb.org"));
  });

  await itAsync("Timerless bridge stops after the first successful movie search", async () => {
    let calls = 0;
    const plugin = loadPlugin(async url => {
      calls++;
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      return jsonResponse({ search: [{ href: "/Alpine River 1080p.mkv", size: 1234 }] });
    }, false);
    const streams = await plugin.getStreams("990000", "movie");
    assert.strictEqual(streams.length, 1);
    assert.strictEqual(calls, 2);
  });

  await itAsync("A stalled response body cannot hold a playable result", async () => {
    let release;
    let finished = false;
    const stalled = new Promise(resolve => { release = resolve; });
    const plugin = loadPlugin(async url => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      if (url.includes("50.7/")) {
        return { ok: true, json: async () => {
          await stalled;
          finished = true;
          return { search: [] };
        }};
      }
      return jsonResponse({ search: [{ href: "/Alpine River 1080p.mkv", size: 1234 }] });
    });
    const safety = setTimeout(release, 1500);
    try {
      const results = await plugin.getStreams("990000", "movie");
      assert.strictEqual(results.length, 1);
      assert.strictEqual(finished, false);
    } finally {
      clearTimeout(safety);
      release();
    }
  });

  await itAsync("An empty response still allows slower fallback hosts to match", async () => {
    const plugin = loadPlugin(async url => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      if (!url.includes("50.9/")) return jsonResponse({ search: [] });
      return jsonResponse({ search: [{ href: "/Alpine River S02E03.mkv", size: 5000 }] });
    });
    const results = await plugin.getStreams("990000", "tv", 2, 3);
    assert.strictEqual(results.length, 1);
    assert(results[0].url.includes("S02E03"));
  });

  await itAsync("Encoded season folders skip the show root and retain both qualities", async () => {
    const directories = [];
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      if (options.method === "POST") return jsonResponse({ search: [
        { href: "/TV/Alpine%20River/" },
        { href: "/TV/Other/Season%202/" },
        { href: "/TV/Alpine%20River/Season%202/" }
      ] });
      directories.push(url);
      const files = ["Episode.03.720p.mkv", "S02E03.1080p.mkv", "S02E04.mkv"];
      return { ok: true, text: async () => files.map(f => `<a href="${f}">${f}</a>`).join("") };
    });
    const streams = await plugin.getStreams("990000", "tv", 2, 3);
    assert.strictEqual(directories.length, 1);
    assert(directories[0].endsWith("/Alpine%20River/Season%202/"));
    assert.strictEqual(streams.length, 2);
    assert.strictEqual(streams[0].quality, "1080p");
    assert.strictEqual(streams[1].quality, "720p");
  });

  await itAsync("Direct relative episode files require a matching show and season", async () => {
    const urls = [];
    const plugin = loadPlugin(async url => {
      urls.push(url);
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      return jsonResponse({ search: [
        { href: "/TV/Other/S02/03.mkv" },
        { href: "/TV/Alpine%20River/S03/E03.mkv" },
        { href: "/TV/Alpine%20River/S02/S03E03.mkv" },
        { href: "/TV/Alpine%20River/S02/EP03.mkv" }
      ] });
    });
    const streams = await plugin.getStreams("990000", "series", 2, 3);
    assert.strictEqual(streams.length, 1);
    assert(streams[0].url.endsWith("/S02/EP03.mkv"));
    assert.strictEqual(urls.length, 2);
  });

  await itAsync("Gaps in numbered season and episode lists do not return an adjacent file", async () => {
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      if (options.method === "POST") return jsonResponse({ search: [{ href: "/Alpine River/" }] });
      const html = url.includes("Season")
        ? '<a href="E01.mkv">E01</a><a href="E03.mkv">E03</a>'
        : '<a href="Season1/">Season 1</a><a href="Season3/">Season 3</a>';
      return { ok: true, text: async () => html };
    });
    assert.strictEqual((await plugin.getStreams("990000", "tv", 1, 2)).length, 0);
    assert.strictEqual((await plugin.getStreams("990000", "tv", 2, 1)).length, 0);
  });

  await itAsync("Repeated empty searches reuse the short-lived cache", async () => {
    let calls = 0;
    const plugin = loadPlugin(async url => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      calls++;
      return jsonResponse({ search: [] });
    });
    await plugin.getStreams("990000", "movie");
    await plugin.getStreams("990000", "movie");
    assert.strictEqual(calls, 2);
  });

  await itAsync("Backup finds an episode before a stalled primary finishes", async () => {
    let release;
    const stalled = new Promise(resolve => { release = resolve; });
    let finished = false;
    const plugin = loadPlugin(async url => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      if (url.includes("50.12/")) {
        await stalled;
        finished = true;
      }
      return jsonResponse({ search: url.includes("50.9/")
        ? [{ href: "/Alpine River S01E01.mkv", size: 12345 }] : [] });
    });
    const safety = setTimeout(release, 2000);
    try {
      const streams = await plugin.getStreams("990000", "tv", 1, 1);
      assert.strictEqual(streams.length, 1);
      assert.strictEqual(finished, false);
    } finally {
      clearTimeout(safety);
      release();
    }
  });

  it("Bengali films and documentaries prioritize their dedicated collections", () => {
    assert.strictEqual(routeServers("movie", {original_language: "bn"}).primary[0].id, "7");
    const documentaries = routeServers("movie", {original_language: "en", genre_ids: [99]});
    assert.strictEqual(documentaries.primary[0].id, "9");
    assert(documentaries.fallback.some(host => host.id === "7"));
  });

  it("Temporary failures use bounded retry delays and recover after success", () => {
    const host = "test-host";
    const originalNow = Date.now;
    let now = 0;
    Date.now = () => now;
    try {
      markHostDead(host);
      markHostDead(host);
      now += 15000;
      assert(!isHostDead(host));
      markHostDead(host);
      now += 15000;
      assert(isHostDead(host));
      now += 15000;
      assert(!isHostDead(host));
      markHostAlive(host);
      markHostDead(host);
      now += 15000;
      assert(!isHostDead(host));
    } finally {
      Date.now = originalNow;
      markHostAlive(host);
    }
  });

  await itAsync("A timerless TV host can recover from a server error without a full restart", async () => {
    let attempts = 0;
    const plugin = loadPlugin(async url => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      if (url.includes("50.14/")) {
        attempts++;
        return { ok: false, status: 503 };
      }
      return jsonResponse({ search: [{ href: "/Alpine River 1080p.mkv", size: 5000 }] });
    }, false);
    for (const id of ["990000", "990001"]) {
      const streams = await plugin.getStreams(id, "movie");
      assert.strictEqual(streams.length, 1);
      assert(streams[0].url.includes("50.7/"));
    }
    assert.strictEqual(attempts, 1);
  });

  console.log("\nGroup 14: v2 targeted search and request lifecycle");

  it("Both manifest formats keep the install ID and declare v2 playback capabilities", () => {
    const manifest = require("./manifest.json");
    assert.strictEqual(manifest.version, require("./package.json").version);
    for (const entry of [...manifest.scrapers, ...manifest.providers]) {
      assert.strictEqual(entry.id, "bdix-dhakaflix");
      assert.strictEqual(entry.version, manifest.version);
      assert.strictEqual(entry.supportsExternalPlayer, true);
      assert(entry.contentLanguage.includes("ko") && entry.contentLanguage.includes("ja"));
    }
  });

  it("Language, year and genre choose the relevant DhakaFlix collection", () => {
    const { collectionPath } = require("./src/bdix-dhakaflix/routing.js");
    for (const [id, type, lang, genres, suffix] of [
      ["14", "movie", "hi", [], "Hindi Movies/(2024)/"],
      ["14", "movie", "ta", [], "SOUTH INDIAN MOVIES/South Movies/2024/"],
      ["14", "movie", "en", [16], "Animation Movies (1080p)/"],
      ["7", "movie", "bn", [], "Kolkata Bangla Movies/(2024)/"],
      ["7", "movie", "ko", [], "Foreign Language Movies/Korean Language/"],
      ["7", "movie", "cn", [], "Foreign Language Movies/Chinese Language/"],
      ["7", "movie", "fr", [], "Foreign Language Movies/French Language/"],
      ["9", "movie", "en", [99], "Documentary/"],
      ["9", "tv", "ja", [], "Anime & Cartoon TV Series/"],
      ["14", "tv", "ko", [], "KOREAN TV & WEB Series/"]
    ]) {
      const server = { id, serverName: "DHAKA-FLIX-" + id };
      const path = collectionPath(server, type, { original_language: lang, genre_ids: genres, year: "2024" });
      assert.strictEqual(path, "/" + server.serverName + "/" + suffix);
    }
    const movie = { original_language: "en", year: "1984" };
    assert(collectionPath({id: "14", serverName: "DHAKA-FLIX-14"}, "movie", movie).endsWith("(1995) 1080p & Before/"));
    assert(collectionPath({id: "7", serverName: "DHAKA-FLIX-7"}, "movie", movie).endsWith("(1960-1994)/"));
    assert.strictEqual(routeServers("movie", { original_language: "fr" }).primary[0].id, "7");
  });

  await itAsync("TV initials follow the actual partitions for titles that begin with articles", async () => {
    const paths = [];
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("themoviedb.org")) return jsonResponse({ ...title, name: "The Alpine River" });
      const { href } = JSON.parse(options.body).search;
      paths.push(href);
      return jsonResponse({ search: [{ href: "/The.Alpine.River.S01E02.mkv" }] });
    });
    assert.strictEqual((await plugin.getStreams("990000", "tv", 1, 2)).length, 1);
    assert.strictEqual(paths.length, 1);
    assert(paths[0].includes("S  —  Z"));
  });

  await itAsync("Live movie results skip sample and trailer files", async () => {
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      if (options.method === "POST") return jsonResponse({ search: [{ href: "/Alpine River/" }] });
      return { ok: true, text: async () => '<a href="Sample.mkv">Sample</a>' +
        '<a href="Alpine.River.720p.Trailer.mp4">Alpine River Trailer</a><a href="Alpine.River.720p.mkv">Alpine River</a>' };
    }, false);
    const result = await plugin.getStreams("990000");
    assert.strictEqual(result.length, 1);
    assert(result[0].url.endsWith("Alpine.River.720p.mkv"));
  });

  await itAsync("A year hit uses only one POST per movie server and no extra directory GET", async () => {
    const paths = [];
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("themoviedb.org")) return jsonResponse({ ...title, release_date: "2024-01-03" });
      paths.push(options.method === "POST" && JSON.parse(options.body).search.href);
      return jsonResponse({ search: [
        { href: "/Alpine River 2024/" },
        { href: "/Alpine.River.2024.1080p.WEB-DL.AAC-GROUP.mkv" }
      ] });
    });
    const streams = await plugin.getStreams("990000");
    assert.strictEqual(streams.length, 2);
    assert(streams[0].provider.startsWith("DhakaFlix "));
    assert.deepStrictEqual(paths, ["/DHAKA-FLIX-14/English Movies (1080p)/(2024) 1080p/",
      "/DHAKA-FLIX-7/English Movies/(2024)/"]);
    const stats = plugin.getLastTimings();
    assert.strictEqual(stats.servers["14"].narrowedPaths, 1);
    assert.strictEqual(stats.servers["7"].usedRootFallback, false);
    assert.strictEqual(stats.indexed, false);
    await plugin.getStreams("872585");
    assert.strictEqual(plugin.getLastTimings().indexed, true);
    assert.strictEqual(Object.keys(plugin.getLastTimings().servers).length, 0);
  });

  await itAsync("A quick year miss can find an adjacent release before a broad scan", async () => {
    const paths = [];
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("themoviedb.org")) return jsonResponse({ ...title, release_date: "2024-01-03" });
      const { href } = JSON.parse(options.body).search;
      paths.push(href);
      return jsonResponse({ search: href.includes("(2023)") ?
        [{ href: "/014. Alpine River (2023) 1080p.mkv" }] : [] });
    });
    const results = await plugin.getStreams("990000");
    assert.strictEqual(results.length, 2);
    assert.strictEqual(paths.length, 6);
    assert(paths.every(path => /202[345]/.test(path)));
    assert.strictEqual(plugin.getLastTimings().servers["14"].narrowedPaths, 3);
  });

  await itAsync("South Indian movies can find the Hindi-dubbed collection before a root search", async () => {
    const paths = [];
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("themoviedb.org")) return jsonResponse({ ...title, original_language: "ta", release_date: "2024-01-03" });
      const { href } = JSON.parse(options.body).search;
      paths.push(href);
      return jsonResponse({ search: href.includes("Hindi Dubbed/(2024)/") ? [{ href: "/Alpine.River.2024.720p.mkv" }] : [] });
    }, false);
    const streams = await plugin.getStreams("990000");
    assert.strictEqual(streams.length, 1);
    assert.deepStrictEqual(paths, [
      "/DHAKA-FLIX-14/SOUTH INDIAN MOVIES/South Movies/2024/",
      "/DHAKA-FLIX-14/SOUTH INDIAN MOVIES/Hindi Dubbed/(2024)/"
    ]);
  });

  await itAsync("A timed out search is retried on the next lookup without a cooldown", async () => {
    let count = 0;
    const plugin = loadPlugin(async url => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      if (url.includes("50.14/") && ++count === 1) throw new Error("Request timed out");
      return jsonResponse({ search: [{ href: "/Alpine River 720p.mkv" }] });
    });
    assert.strictEqual((await plugin.getStreams("990000")).length, 1);
    assert.strictEqual(plugin.getLastTimings().servers["14"].status, "timeout");
    assert.strictEqual((await plugin.getStreams("990000")).length, 2);
    assert.strictEqual(count, 2);
  });

  await itAsync("Unusable partition hits widen to the TV root and respect episode numbers", async () => {
    const paths = [];
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      const { href } = JSON.parse(options.body).search;
      paths.push(href);
      return jsonResponse({ search: [{ href: href.endsWith("/TV-WEB-Series/")
        ? "/Alpine River/S02E04.mkv" : "/Alpine River/S02E01.mkv" }] });
    });
    const result = await plugin.getStreams("990000", "tv", 2, 4);
    assert.strictEqual(paths.length, 2);
    assert.strictEqual(result.length, 1);
    assert(result[0].url.endsWith("S02E04.mkv"));
    assert(plugin.getLastTimings().servers["12"].usedRootFallback);
  });

  await itAsync("The alternate title is usable even when only its local name matches", async () => {
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("themoviedb.org")) return jsonResponse({ ...title, original_title: "Monte Verde" });
      const { pattern } = JSON.parse(options.body).search;
      return jsonResponse({ search: pattern === "Monte Verde" ? [{ href: "/Monte.Verde.1080p.mkv" }] : [] });
    }, false);
    assert.strictEqual((await plugin.getStreams("990000")).length, 1);
    assert(!isTitleMatch("Monte Verde 2 2024.mkv", "Monte Verde", "2024"));
    assert(!isTitleMatch("Unrelated Movie 2024.mkv", "映画", "2024"));
    assert.strictEqual(cleanTitle("11.22.63"), "11.22.63");
    assert(generateSearchQueries("The Jewellery Box", "গয়নার বাক্স").includes("গয়নার বাক্স"));
  });

  await itAsync("A shared search survives an earlier caller's grace period", async () => {
    let unblock;
    let sharedSignal;
    let sharedRequests = 0;
    const wait = new Promise(resolve => { unblock = resolve; });
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      if (url.includes("50.12/")) {
        sharedRequests++;
        sharedSignal = options.signal;
        await wait;
        return jsonResponse({ search: [{ href: "/Alpine River S01E02.mkv" }] });
      }
      return jsonResponse({ search: [{ href: "/Alpine River S01E01.mkv" }] });
    }, true, { AbortController });
    const first = plugin.getStreams("990000", "tv", 1, 1);
    const second = plugin.getStreams("990000", "tv", 1, 2);
    const firstLinks = await first;
    assert(firstLinks[0].url.includes("S01E01"));
    assert(plugin.getLastTimings().earlyFinish);
    assert.strictEqual(sharedRequests, 1);
    assert.strictEqual(sharedSignal.aborted, false);
    unblock();
    assert((await second)[0].url.includes("S01E02"));
  });

  await itAsync("Finishing early aborts unshared work without poisoning host health", async () => {
    let signal;
    let attempts = 0;
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      if (url.includes("50.7/") && ++attempts === 1) {
        signal = options.signal;
        return new Promise(() => {});
      }
      return jsonResponse({ search: [{ href: "/Alpine River 720p.mkv" }] });
    }, true, { AbortController });
    assert.strictEqual((await plugin.getStreams("990000")).length, 1);
    assert(signal.aborted);
    assert.strictEqual((await plugin.getStreams("990000")).length, 2);
    assert.strictEqual(attempts, 2);
  });

  await itAsync("Search cache expires independently of metadata and probes only recovering hosts", async () => {
    let now = Date.now();
    let probes = 0, metadata = 0, searches = 0;
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("themoviedb.org")) {
        metadata++;
        return jsonResponse(title);
      }
      if (options.method === "HEAD") {
        probes++;
        return { status: 405 };
      }
      if (!searches++) return { ok: false, status: 503 };
      return jsonResponse({ search: [{ href: "/Alpine River 720p.mkv" }] });
    }, true, { Date: { now: () => now } });
    assert.strictEqual((await plugin.getStreams("990000")).length, 1);
    assert.strictEqual(probes, 0);
    now += 16000;
    assert.strictEqual((await plugin.getStreams("990000")).length, 2);
    assert.strictEqual(probes, 1);
    assert.strictEqual(plugin.getLastTimings().probes["14"].status, 405);
    assert(plugin.getLastTimings().servers["7"].cached);
    now += 6 * 60000;
    await plugin.getStreams("990000");
    assert.strictEqual(searches, 5);
    assert(plugin.getLastTimings().tmdbCached);
    assert.strictEqual(metadata, 1);
    now += 24 * 3600000;
    await plugin.getStreams("990000");
    assert.strictEqual(metadata, 2);
  });

  await itAsync("Overall deadline releases stalled hosts even if fetch ignores abort", async () => {
    const signals = [];
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      signals.push(options.signal);
      return new Promise(() => {});
    }, true, {
      AbortController,
      setTimeout: (fn, ms) => setTimeout(fn, ms > 2500 ? 30 : ms)
    });
    assert.strictEqual((await plugin.getStreams("990000")).length, 0);
    assert(plugin.getLastTimings().deadlineHit);
    assert.strictEqual(signals.length, 2);
    assert(signals.every(signal => signal.aborted));
  });

  await itAsync("Blocking bridges retain a late playable result without starting more work", async () => {
    let now = 0, searches = 0;
    const plugin = loadPlugin(async url => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      now += 3000;
      searches++;
      return jsonResponse({ search: [{ href: "/Alpine River 1080p.mkv" }] });
    }, false, { Date: { now: () => now } });
    assert.strictEqual((await plugin.getStreams("990000")).length, 1);
    assert.strictEqual(searches, 1);
  });

  await itAsync("Matching TV directories can finish past the normal live deadline", async () => {
    let now = 0;
    const plugin = loadPlugin(async (url, options) => {
      if (url.includes("themoviedb.org")) return jsonResponse(title);
      if (options.method === "POST") {
        now += 1600;
        return jsonResponse({ search: [{ href: "/Alpine River/Season 1/" }] });
      }
      now += 1500;
      return { ok: true, text: async () => '<a href="E01.mkv">E01</a>' };
    }, false, { Date: { now: () => now } });
    assert.strictEqual((await plugin.getStreams("990000", "tv", 1, 1)).length, 1);
    const stats = plugin.getLastTimings();
    assert(stats.extended && !stats.deadlineHit && stats.totalMs === 3100);
  });

  // ---------------------------------------------------------------------------
  // Final Summary
  // ---------------------------------------------------------------------------
  console.log("\n=================================================");
  console.log(`🏁 Test Summary: ${passedTests} Passed, ${failedTests} Failed`);
  console.log("=================================================");

  if (failedTests > 0) {
    process.exit(1);
  } else {
    console.log("🎉 All tests passed successfully!");
  }
}

runAllTests().catch((err) => {
  console.error("Test runner crashed:", err);
  process.exit(1);
});
