#!/usr/bin/env node

const { syncCatalog } = require("./indexer/sync");
const { safeDecode } = require("./indexer/util");
const args = new Set(process.argv.slice(2));

syncCatalog({
  mode: args.has("--full") || args.has("--force") ? "full" : "incremental",
  publish: args.has("--publish") && process.env.BDIX_AUTO_PUSH !== "0",
  sample: args.has("--sample"),
  overridesOnly: args.has("--apply-overrides"),
  moviesOnly: args.has("--movies-only"),
  tvOnly: args.has("--tv-only"),
  onProgress(event) {
    if (event.phase === "probe_complete") {
      for (const { host, ok, detail } of event.probeResults) {
        console.log(`${host} ${ok ? "reachable" : "skipped"} (${detail})`);
      }
    } else if (event.phase === "crawling") {
      console.log(`[${event.server}] ${safeDecode(event.category)}`);
    } else if (event.phase === "crawling_error") {
      console.warn(`Listing failed for ${event.url} (${event.reason})`);
    }
  }
}).catch((error) => {
  console.error("Catalog sync failed: " + error.message);
  process.exitCode = 1;
});
