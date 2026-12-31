/**
 * DhakaFlix Local Runner - Mobile Web Dashboard
 *
 * Serves a mobile-first UI at http://127.0.0.1:8787.
 * Provides a [Sync] button that runs the indexing pipeline over your local BDIX connection.
 */

const http = require("http");
const path = require("path");
const { ROOT_DIR } = require("./indexer/config");
const { writeJsonAtomic } = require("./indexer/store");
const { syncCatalog } = require("./indexer/sync");

const PORT = process.env.BDIX_RUNNER_PORT || 8787;
const STATUS_FILE = path.join(ROOT_DIR, ".cache", "runner-status.json");
let activeJob = null;
let currentStatus = { state: "idle", progress: 0, stats: {}, logs: [], error: null };

function updateStatus(patch) {
  Object.assign(currentStatus, patch, { lastUpdatedAt: new Date().toISOString() });
  writeJsonAtomic(STATUS_FILE, currentStatus, true);
}

function log(msg) {
  const line = '[' + new Date().toLocaleTimeString() + '] ' + msg;
  console.log(line);
  updateStatus({ logs: [...currentStatus.logs, line].slice(-200) });
}

async function runSyncPipeline() {
  const controller = new AbortController();
  activeJob = controller;
  try {
    updateStatus({ state: "starting", progress: 0, stats: {}, logs: [], error: null });
    const result = await syncCatalog({
      publish: process.env.BDIX_AUTO_PUSH !== "0",
      isCancelled: () => controller.signal.aborted,
      log,
      onProgress(event) {
        if (event.phase === "probe_complete") {
          for (const probe of event.probeResults) {
            log(probe.host + (probe.ok ? " reachable" : " skipped") + " (" + probe.detail + ")");
          }
        } else if (event.phase === "crawling_error") {
          log("Listing failed: " + event.url + " (" + event.reason + ")");
        } else if (event.phase === "crawling") {
          updateStatus({
            state: "crawling", progress: event.progress, stats: event.stats,
            current: { server: event.server, category: event.category }
          });
        } else if (event.phase === "completed") {
          updateStatus({ state: "finalizing", stats: event.stats });
        }
      }
    });
    if (result.cancelled) {
      log("Sync cancelled.");
      updateStatus({ state: "idle" });
      return;
    }
    updateStatus({
      state: "completed", progress: 100,
      stats: { ...result.stats, unresolvedItems: result.pending },
      publish: result.publication
    });
  } catch (error) {
    log("Sync failed: " + error.message);
    updateStatus({ state: "error", error: error.message });
  } finally {
    activeJob = null;
  }
}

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
