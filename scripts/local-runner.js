/**
 * DhakaFlix Local Runner - Mobile Web Dashboard
 *
 * Serves a mobile-first UI at http://127.0.0.1:8787.
 * Provides a [Sync] button that runs the indexing pipeline over your local BDIX connection.
 */

const http = require("http");
const fs = require("fs");
const path = require("path");
const { EventEmitter } = require("events");

const {
  loadHosts,
  loadServerRoots,
  loadTmdbKey,
  ROOT_DIR,
  DEFAULT_ROOT
} = require("./indexer/config");
const { readJsonFile, writeJsonAtomic, writeShards, writeMeta, ensureDir } = require("./indexer/store");
const { Crawler } = require("./indexer/crawler");
const { CatalogQueue } = require("./indexer/queue");

const PORT = process.env.BDIX_RUNNER_PORT || 8787;
const CACHE_DIR = path.join(ROOT_DIR, ".cache");
const CACHE_FILE = path.join(CACHE_DIR, "indexer-cache.json");
const PENDING_FILE = path.join(CACHE_DIR, "indexer-pending.json");
const INDEX_DIR = path.join(ROOT_DIR, "index");
const STATUS_FILE = path.join(CACHE_DIR, "runner-status.json");

const bus = new EventEmitter();
let activeJob = null;
let currentStatus = {
  state: "idle", // idle, starting, crawling, matching, finalizing, error, completed
  progress: 0,
  stats: {},
  logs: [],
  lastUpdatedAt: new Date().toISOString()
};

function log(msg) {
  const line = `[${new Date().toLocaleTimeString()}] ${msg}`;
  console.log(line);
  currentStatus.logs.push(line);
  if (currentStatus.logs.length > 200) currentStatus.logs.shift();
  currentStatus.lastUpdatedAt = new Date().toISOString();
  saveStatus();
  bus.emit("update", currentStatus);
}

function saveStatus() {
  ensureDir(CACHE_DIR);
  writeJsonAtomic(STATUS_FILE, currentStatus, true);
}

function updateStatus(patch) {
  for (const key of Object.keys(patch)) {
    if (patch[key] !== undefined) currentStatus[key] = patch[key];
  }
  currentStatus.lastUpdatedAt = new Date().toISOString();
  saveStatus();
  bus.emit("update", currentStatus);
}

// ---------------------------------------------------------------------------
// PIPELINE EXECUTION
// ---------------------------------------------------------------------------
async function runSyncPipeline(options = {}) {
  if (activeJob) throw new Error("A sync job is already running.");

  const controller = new AbortController();
  activeJob = controller;
  updateStatus({
    state: "starting",
    progress: 0,
    stats: {},
    logs: [],
    error: null
  });

  try {
    log("🚀 Starting Sync Pipeline...");

    // 1. Setup
    const hosts = loadHosts();
    const tmdbKey = loadTmdbKey();
    if (!tmdbKey) throw new Error("TMDB_API_KEY missing. Configure it in src/bdix-dhakaflix/constants.js");

    const queue = new CatalogQueue({
      pendingFile: PENDING_FILE,
      unresolvedFile: path.join(INDEX_DIR, "unresolved.json"),
      overridesFile: path.join(INDEX_DIR, "overrides.json")
    }).load();

    const cacheData = readJsonFile(CACHE_FILE, { tmdbMatches: {}, processedFolders: {}, fileSizes: {} });

    // 2. Crawl
    const serverRoots = loadServerRoots(hosts.length);
    const crawler = new Crawler({
      hosts,
      serverRoots,
      apiKey: tmdbKey,
      cacheData,
      queue,
      isCancelled: () => controller.signal.aborted,
      onProgress: (evt) => {
        if (evt.phase === "crawling_error" && evt.url) {
          log(`⚠️  Network error: ${evt.url} (${evt.reason})`);
          return;
        }
        if (evt.phase === "probe_complete" && Array.isArray(evt.probeResults)) {
          for (const p of evt.probeResults) {
            log(p.ok ? `✅ ${p.host} reachable (${p.detail})` : `⚠️ ${p.host} unreachable (${p.detail}) — skipping`);
          }
          if (evt.reachableCount === 0) {
            log("❌ No BDIX host is reachable. Connect to BDIX Wi-Fi.");
          }
          return;
        }
        if (evt.phase === "skipping_host" && evt.host) {
          log(`⏭️ Skipping server ${evt.server} (${evt.host}) because it is offline.`);
          return;
        }
        if (evt.phase === "crawling" && evt.category) {
          updateStatus({
            state: "crawling",
            progress: evt.progress || 0,
            stats: evt.stats,
            current: { server: evt.server, category: evt.category }
          });
          return;
        }
        updateStatus({
          state: evt.phase === "completed" ? "finalizing" : evt.phase === "probing" ? "starting" : (evt.phase || "starting"),
          progress: evt.progress != null ? evt.progress : undefined,
          stats: evt.stats
        });
      }
    });

    log(`Probing ${hosts.length} BDIX hosts...`);
    const results = await crawler.run();

    if (controller.signal.aborted) {
      log("🛑 Sync cancelled by user.");
      updateStatus({ state: "idle" });
      return;
    }

    const reachableCount = (results.probeResults || []).filter((p) => p.ok).length;
    if (reachableCount === 0) {
      log("❌ No BDIX host reachable — aborting sync. Connect to a BDIX network (Wi-Fi) and tap Sync again.");
      updateStatus({ state: "error", error: "No BDIX hosts reachable", stats: results.stats });
      return;
    }

    // 3. Persist Shards
    log("💾 Merging and writing shards...");
    writeShards(INDEX_DIR, results);

    log("📊 Recomputing meta.json...");
    const meta = writeMeta(INDEX_DIR, hosts);

    // 4. Update Queue & Cache
    log("📦 Updating unresolved queue and persistent cache...");
    const unresolvedChanged = queue.save();
    writeJsonAtomic(CACHE_FILE, cacheData);

    // 5. Auto-publish to GitHub (main) when git is available/configured
    const autoPush = process.env.BDIX_AUTO_PUSH !== "0";
    let publish = { pushed: false, skipped: true, reason: "disabled" };
    if (autoPush) {
      publish = await publishToGitHub(results.stats, meta);
    } else {
      log("⏭️  Auto-push disabled (BDIX_AUTO_PUSH=0).");
    }

    log("✅ Sync completed successfully.");
    log(`Stats: ${results.stats.matchedMovies} movies, ${results.stats.matchedTvShows} shows, ${results.stats.matchedTvEpisodes} episodes, unresolved ${queue.pendingCount()}.`);
    if (unresolvedChanged || queue.pendingCount() > 0) {
      log("🔔 index/unresolved.json updated. Ask OpenCode to resolve unknowns, then tap Sync again.");
    }
    if (publish.pushed) log(`📤 Pushed to GitHub: ${publish.commit || "ok"}`);

    updateStatus({
      state: "completed",
      progress: 100,
      stats: results.stats,
      unresolvedChanged,
      publish
    });

  } catch (err) {
    log(`❌ Error: ${err.message}`);
    updateStatus({ state: "error", error: err.message });
  } finally {
    activeJob = null;
  }
}

// ---------------------------------------------------------------------------
// WEB SERVER
// ---------------------------------------------------------------------------
const HTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>DhakaFlix Indexer</title>
  <style>
    :root { --bg: #0f172a; --card: #1e293b; --primary: #3b82f6; --text: #f8fafc; --muted: #94a3b8; --success: #22c55e; --error: #ef4444; }
    body { font-family: -apple-system, system-ui, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 20px; }
    .card { background: var(--card); border-radius: 12px; padding: 20px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); margin-bottom: 20px; }
    h1 { font-size: 1.5rem; margin: 0 0 8px 0; display: flex; align-items: center; gap: 8px; }
    .status-badge { font-size: 0.75rem; padding: 4px 8px; border-radius: 999px; background: var(--muted); color: var(--bg); text-transform: uppercase; font-weight: bold; }
    .status-idle { background: var(--muted); }
    .status-crawling, .status-starting { background: var(--primary); }
    .status-completed { background: var(--success); }
    .status-error { background: var(--error); }
    .stats { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 20px 0; }
    .stat-item { background: rgba(255,255,255,0.05); padding: 12px; border-radius: 8px; text-align: center; }
    .stat-val { font-size: 1.25rem; font-weight: bold; display: block; }
    .stat-label { font-size: 0.7rem; color: var(--muted); text-transform: uppercase; }
    button { width: 100%; padding: 16px; border-radius: 8px; border: none; font-size: 1.1rem; font-weight: bold; cursor: pointer; transition: 0.2s; }
    .btn-sync { background: var(--primary); color: white; }
    .btn-sync:active { transform: scale(0.98); opacity: 0.9; }
    .btn-sync:disabled { background: #334155; cursor: not-allowed; }
    .btn-cancel { background: transparent; border: 1px solid var(--error); color: var(--error); margin-top: 12px; }
    .logs { background: #000; color: #0f0; font-family: monospace; font-size: 0.75rem; padding: 12px; border-radius: 6px; height: 180px; overflow-y: auto; white-space: pre-wrap; margin-top: 20px; border: 1px solid #334155; }
    .footer { text-align: center; color: var(--muted); font-size: 0.75rem; margin-top: 20px; }
    progress { width: 100%; height: 8px; border-radius: 4px; overflow: hidden; margin: 10px 0; }
    progress::-webkit-progress-bar { background-color: #334155; }
    progress::-webkit-progress-value { background-color: var(--primary); transition: width 0.3s; }
  </style>
</head>
<body>
  <div class="card">
    <h1>⚡ DhakaFlix <span id="state-badge" class="status-badge status-idle">Idle</span></h1>
    <p style="color:var(--muted); font-size:0.85rem; margin-top:0;">Static Indexer Runner</p>

    <div class="stats">
      <div class="stat-item"><span class="stat-val" id="stat-movies">0</span><span class="stat-label">Movies</span></div>
      <div class="stat-item"><span class="stat-val" id="stat-shows">0</span><span class="stat-label">TV Shows</span></div>
      <div class="stat-item"><span class="stat-val" id="stat-eps">0</span><span class="stat-label">Episodes</span></div>
      <div class="stat-item"><span class="stat-val" id="stat-unresolved">0</span><span class="stat-label">Unknowns</span></div>
    </div>

    <div id="progress-container" style="display:none">
      <div style="display:flex; justify-content:space-between; font-size:0.75rem; margin-bottom:4px;">
        <span id="current-op">Scanning...</span>
        <span id="progress-pct">0%</span>
      </div>
      <progress id="sync-progress" value="0" max="100"></progress>
    </div>

    <button id="sync-btn" class="btn-sync">Start Sync</button>
    <button id="cancel-btn" class="btn-cancel" style="display:none">Cancel Sync</button>

    <div class="logs" id="log-box">Waiting for connection...</div>
  </div>

  <div class="footer">Nuvio BDIX Plugin v2.0.0</div>

  <script>
    const stateBadge = document.getElementById('state-badge');
    const syncBtn = document.getElementById('sync-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const logBox = document.getElementById('log-box');
    const progContainer = document.getElementById('progress-container');
    const progBar = document.getElementById('sync-progress');
    const progPct = document.getElementById('progress-pct');
    const currentOp = document.getElementById('current-op');

    const statsIds = ['movies', 'shows', 'eps', 'unresolved'];

    function updateUI(status) {
      stateBadge.textContent = status.state;
      stateBadge.className = 'status-badge status-' + status.state;

      const isRunning = !['idle', 'completed', 'error'].includes(status.state);
      syncBtn.disabled = isRunning;
      syncBtn.textContent = status.state === 'completed' ? 'Sync Again' : 'Start Sync';
      cancelBtn.style.display = isRunning ? 'block' : 'none';
      progContainer.style.display = isRunning || status.state === 'completed' ? 'block' : 'none';

      progBar.value = status.progress || 0;
      progPct.textContent = Math.round(status.progress || 0) + '%';

      if (status.state === 'crawling') currentOp.textContent = 'Crawling Servers...';
      else if (status.state === 'finalizing') currentOp.textContent = 'Saving Shards...';
      else currentOp.textContent = status.state;

      if (status.stats) {
        document.getElementById('stat-movies').textContent = status.stats.matchedMovies || 0;
        document.getElementById('stat-shows').textContent = status.stats.matchedTvShows || 0;
        document.getElementById('stat-eps').textContent = status.stats.matchedTvEpisodes || 0;
        document.getElementById('stat-unresolved').textContent = status.stats.unresolvedItems || 0;
      }

      if (status.logs) {
        logBox.textContent = status.logs.join('\\n');
        logBox.scrollTop = logBox.scrollHeight;
      }

      if (status.state === 'error' && status.error) {
        alert('Sync Error: ' + status.error);
      }
    }

    async function fetchStatus() {
      try {
        const res = await fetch('/api/status');
        const status = await res.json();
        updateUI(status);
      } catch (e) {}
    }

    syncBtn.onclick = async () => {
      try {
        await fetch('/api/sync', { method: 'POST' });
        fetchStatus();
      } catch (e) { alert(e.message); }
    };

    cancelBtn.onclick = async () => {
      try {
        await fetch('/api/cancel', { method: 'POST' });
        fetchStatus();
      } catch (e) { alert(e.message); }
    };

    setInterval(fetchStatus, 1500);
    fetchStatus();
  </script>
</body>
</html>
`;

const { spawnSync } = require("child_process");

function runCmd(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: "utf8", cwd: opts.cwd || ROOT_DIR, env: { ...process.env, ...(opts.env || {}) } });
  return { ok: r.status === 0, status: r.status, stdout: (r.stdout || "").trim(), stderr: (r.stderr || "").trim() };
}

async function publishToGitHub(stats, meta) {
  // Publish via local git when the repo has a configured remote + credentials.
  // This keeps BDIX traffic local (only HTTPS to GitHub happens here).
  const git = runCmd("git", ["rev-parse", "--is-inside-work-tree"]);
  if (!git.ok) {
    log("ℹ️  No git repo detected; skipping auto-push. (Index files are written locally.)");
    return { pushed: false, skipped: true, reason: "no-git" };
  }

  const remote = runCmd("git", ["remote", "get-url", "origin"]);
  if (!remote.ok || !remote.stdout) {
    log("ℹ️  No git origin remote configured; skipping auto-push.");
    return { pushed: false, skipped: true, reason: "no-remote" };
  }

  // Stage only index artifacts (never cache/pending files)
  runCmd("git", ["add", "index"]);
  const diff = runCmd("git", ["diff", "--cached", "--name-only", "--", "index"]);
  if (!diff.stdout) {
    log("ℹ️  No index changes to publish.");
    return { pushed: false, skipped: true, reason: "no-changes" };
  }

  const msg = `chore(index): sync catalog (${meta.totalMovies} movies, ${meta.totalTvShows} shows, ${meta.totalTvEpisodes} eps)`;
  const commit = runCmd("git", ["commit", "-m", msg]);
  if (!commit.ok) {
    const out = (commit.stdout + "\n" + commit.stderr).toLowerCase();
    if (out.includes("nothing to commit")) return { pushed: false, skipped: true, reason: "no-changes" };
    log(`⚠️  git commit failed: ${commit.stderr || commit.stdout}`);
    return { pushed: false, skipped: false, reason: "commit-failed", error: commit.stderr || commit.stdout };
  }

  const push = runCmd("git", ["push", "origin", "HEAD:main"]);
  if (!push.ok) {
    log(`⚠️  git push failed: ${push.stderr || push.stdout}`);
    log("   Tip: configure git credentials on this device (GitHub PAT/credential helper) then tap Sync again.");
    return { pushed: false, skipped: false, reason: "push-failed", error: push.stderr || push.stdout };
  }

  const sha = runCmd("git", ["rev-parse", "--short", "HEAD"]).stdout;
  return { pushed: true, commit: sha, message: msg };
}

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(HTML);
  } else if (req.method === "GET" && req.url === "/api/status") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(currentStatus));
  } else if (req.method === "POST" && req.url === "/api/sync") {
    if (activeJob) {
      res.writeHead(400);
      res.end("Already running");
    } else {
      runSyncPipeline().catch(console.error);
      res.writeHead(202);
      res.end("Accepted");
    }
  } else if (req.method === "POST" && req.url === "/api/cancel") {
    if (activeJob) {
      activeJob.abort();
      res.writeHead(200);
      res.end("Cancelled");
    } else {
      res.writeHead(400);
      res.end("Not running");
    }
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`\n=================================================`);
  console.log(`⚡ DhakaFlix Local Runner is ONLINE`);
  console.log(`   URL: http://127.0.0.1:${PORT}`);
  console.log(`   Network: http://YOUR_PHONE_IP:${PORT}`);
  console.log(`=================================================\n`);
});
