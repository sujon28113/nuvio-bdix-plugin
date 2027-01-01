#!/usr/bin/env node

/**
 * Nuvio Provider Build & Transpilation Script
 *
 * Bundles ES modules from src/<provider>/ into a single Hermes / QuickJS-safe
 * CommonJS file in providers/<provider>.js.
 *
 * Transpiles ES2017+ async/await into ES2016 Generators, resolving the Hermes
 * engine constraint in NuvioTV & NuvioMobile.
 *
 * Usage:
 *   node build.js                  # Builds all providers in src/
 *   node build.js bdix-dhakaflix   # Builds only bdix-dhakaflix
 *   node build.js --minify         # Builds minified for release
 */

const esbuild = require("esbuild");
const fs = require("fs");
const path = require("path");

const srcDir = path.join(__dirname, "src");
const outDir = path.join(__dirname, "providers");

// Modules supplied natively by Nuvio runtime if any
const EXTERNAL_MODULES = [
  "cheerio-without-node-native",
  "react-native-cheerio",
  "crypto-js",
  "axios"
];

function getProvidersToBuild() {
  const args = process.argv.slice(2).filter((arg) => !arg.startsWith("-"));
  if (args.length > 0) {
    return args;
  }

  if (!fs.existsSync(srcDir)) {
    console.error("❌ src/ directory not found.");
    process.exit(1);
  }

  return fs
    .readdirSync(srcDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
}

// The individual-title budget gives selected movies and TV premieres a fast
// path even when the corresponding catalog shard is too large for the bundle.
function packTitles(candidates, budget) {
  const entries = [];
  for (const candidate of candidates.sort((a, b) => b.priority - a.priority || Number(a.id) - Number(b.id))) {
    const json = JSON.stringify(candidate.id) + ":" + JSON.stringify(candidate.value);
    const bytes = Buffer.byteLength(json) + 1;
    if (bytes > budget) continue;
    entries.push(json);
    budget -= bytes;
  }
  return "{" + entries.join(",") + "}";
}

function buildCatalog() {
  const indexDir = path.join(__dirname, "index");
  const { hosts } = JSON.parse(fs.readFileSync(path.join(indexDir, "meta.json"), "utf8"));
  const shards = {};
  const local = {};
  let shardBudget = 128 * 1024;
  for (const type of ["m", "t"]) {
    const dir = path.join(indexDir, type);
    const candidates = [];
    for (const file of fs.readdirSync(dir).sort()) {
      if (!/^[0-9]{2}\.json$/.test(file)) continue;
      const json = fs.readFileSync(path.join(dir, file), "utf8");
      const size = Buffer.byteLength(json);
      const shardPath = type + "/" + file;
      if (size <= shardBudget) {
        shards[shardPath] = json;
        shardBudget -= size;
        continue;
      }
      shards[shardPath] = true;
      const data = JSON.parse(json);
      for (const [id, value] of Object.entries(data)) {
        if (!/^\d+$/.test(id)) continue;
        if (type === "m") {
          if (!value.length) continue;
          const hosts = new Set(value.map(([host]) => host)).size;
          const top250 = value.some(([, href]) => href.includes("Top-250"));
          const path = value[0][1].replace(/%28|%29|%20/gi, " ");
          const name = path.slice(path.lastIndexOf("/") + 1);
          const year = Number(name.match(/\b(?:19|20)\d{2}\b/)?.[0]) || 1900;
          const priority = (top250 ? 200 : 0) + (year - 1900) + hosts * 8 + Math.min(8, value.length);
          candidates.push({ id, value, priority });
        } else {
          const episodes = {};
          for (const key of ["1-1", "1-2"]) {
            if (value[key]?.length) episodes[key] = value[key];
          }
          if (!Object.keys(episodes).length) continue;
          const priority = Math.min(100, Object.keys(value).length);
          candidates.push({ id, value: episodes, priority });
        }
      }
    }
    local[type] = packTitles(candidates, 24 * 1024 - 2);
  }
  return { hosts, shards, local };
}

async function buildProvider(providerName, shouldMinify = false) {
  const providerDir = path.join(srcDir, providerName);
  const entryPoint = path.join(providerDir, "index.js");
  const outFile = path.join(outDir, `${providerName}.js`);

  if (!fs.existsSync(entryPoint)) {
    console.warn(`⚠️ Skipping ${providerName}: no ${entryPoint} found`);
    return false;
  }

  try {
    await esbuild.build({
      entryPoints: [entryPoint],
      bundle: true,
      define: providerName === "bdix-dhakaflix"
        ? { __BDIX_CATALOG__: JSON.stringify(buildCatalog()) }
        : {},
      outfile: outFile,
      format: "cjs",
      platform: "neutral",
      target: "es2016", // Essential for Hermes / QuickJS async compatibility
      minify: shouldMinify,
      sourcemap: false,
      external: EXTERNAL_MODULES,
      banner: {
        js: `/**\n * ${providerName} - Built for Nuvio\n */`
      },
      logLevel: "warning"
    });

    const stats = fs.statSync(outFile);
    const sizeKB = (stats.size / 1024).toFixed(1);
    console.log(`✅ Successfully built: providers/${providerName}.js (${sizeKB} KB)`);
    return true;
  } catch (err) {
    console.error(`❌ Build error for ${providerName}:`, err.message);
    return false;
  }
}

async function main() {
  const args = process.argv.slice(2);
  const shouldMinify = args.includes("--minify");

  const providers = getProvidersToBuild();

  if (providers.length === 0) {
    console.log("No providers found in src/ directory.");
    return;
  }

  console.log(`\n📦 Building ${providers.length} provider(s)... [target: es2016/Hermes]\n`);

  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  let success = 0;
  let failed = 0;

  for (const provider of providers) {
    const ok = await buildProvider(provider, shouldMinify);
    if (ok) success++;
    else failed++;
  }

  if (failed) process.exitCode = 1;
  console.log(`\n✨ Build Complete: ${success} built, ${failed} failed.\n`);
}

main().catch((err) => {
  console.error("Fatal build error:", err);
  process.exit(1);
});
