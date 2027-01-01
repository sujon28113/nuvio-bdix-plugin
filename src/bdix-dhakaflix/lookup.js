// Each lookup owns its budget. Shared network jobs have independent lifetimes.
const LIVE_MS = 2800;
const DIRECTORY_MS = 1800;
let lastTimings = null;

export function getLastTimings() {
  return lastTimings;
}

export class Lookup {
  constructor() {
    this.started = Date.now();
    this.canSchedule = typeof setTimeout === "function" && typeof clearTimeout === "function";
    this.stopped = new Promise(resolve => { this.resolveStop = resolve; });
    this.stats = {
      indexed: false, indexMs: 0, tmdbMs: 0, tmdbCached: false, probes: {}, servers: {},
      parseMs: 0, totalMs: 0, earlyFinish: false, deadlineHit: false, extended: false
    };
  }

  startLive() {
    this.deadline = Date.now() + LIVE_MS;
    this.arm();
  }

  arm() {
    if (!this.canSchedule) return;
    if (this.timer !== undefined) clearTimeout(this.timer);
    this.timer = setTimeout(() => this.stop("deadline"), Math.max(0, this.deadline - Date.now()));
  }

  // Allow one extension for a matching show or season that needs another GET.
  extendForSeries() {
    if (this.stats.extended || this.closed()) return;
    this.stats.extended = true;
    this.deadline += DIRECTORY_MS;
    this.arm();
  }

  closed(startingRequest = false) {
    // A blocking bridge cannot interrupt native fetch. Accept a completed
    // result even if it ran long, but do not start another network operation.
    if (!this.done && (this.canSchedule || startingRequest) && Date.now() >= this.deadline) {
      this.stop("deadline");
    }
    return !!this.done;
  }

  stop(reason) {
    if (this.done) return;
    this.done = true;
    if (this.timer !== undefined) clearTimeout(this.timer);
    this.stats.deadlineHit = reason === "deadline";
    this.stats.earlyFinish = reason === "grace";
    this.resolveStop(null);
  }

  finish() {
    this.stop();
    this.stats.totalMs = Date.now() - this.started;
    // Outstanding fetches may unwind later. Only publish a completed snapshot.
    lastTimings = JSON.parse(JSON.stringify(this.stats));
  }
}
