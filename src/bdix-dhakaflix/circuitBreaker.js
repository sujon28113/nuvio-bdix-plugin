// A transient timeout should not disable a server for the whole session.
// Parallel failures during the same cooldown count as one failed attempt.
const failures = new Map();
const FIRST_RETRY_MS = 15000;
const MAX_RETRY_MS = 120000;

export function isHostDead(hostUrl) {
  const state = failures.get(hostUrl);
  return !!state && Date.now() < state.retryAt;
}

export function markHostDead(hostUrl) {
  if (!hostUrl || isHostDead(hostUrl)) return;
  const previous = failures.get(hostUrl);
  const delay = previous ? Math.min(previous.delay * 2, MAX_RETRY_MS) : FIRST_RETRY_MS;
  failures.set(hostUrl, { delay, retryAt: Date.now() + delay });
}

export function markHostAlive(hostUrl) {
  failures.delete(hostUrl);
}

export function needsProbe(hostUrl) {
  const state = failures.get(hostUrl);
  return !!state && !isHostDead(hostUrl) && Date.now() >= (state.nextProbe || 0);
}

export function recordProbe(hostUrl, status) {
  const state = failures.get(hostUrl);
  if (!state || isHostDead(hostUrl)) return;
  if (status >= 200 && status < 400) {
    markHostAlive(hostUrl);
  } else {
    // Some servers reject HEAD but serve POST. Never fail a host on HEAD alone.
    state.nextProbe = Date.now() + 60000;
  }
}
