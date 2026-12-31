/**
 * Unresolved-title queue + AI override storage.
 *
 * Two files are involved:
 *   .cache/<name>-pending.json  (LOCAL ONLY, never committed) - contains the
 *       BDIX file entries needed to index a title once it is resolved.
 *   <outDir>/unresolved.json    (public, committed) - titles only, no paths,
 *       no hosts/IPs. This is what hosted OpenCode reads to resolve unknowns.
 *   <outDir>/overrides.json     (public, committed) - AI decisions keyed by
 *       the same stable key used in unresolved.json.
 */

const fs = require("fs");
const path = require("path");
const { readJsonFile, writeJsonAtomic } = require("./store");
const { itemKey } = require("./util");

function stableStringify(value) {
  return JSON.stringify(value);
}

class CatalogQueue {
  constructor({ pendingFile, unresolvedFile, overridesFile }) {
    this.pendingFile = pendingFile;
    this.unresolvedFile = unresolvedFile;
    this.overridesFile = overridesFile;
    this.pending = { version: 1, entries: {} };
    this.overrides = { version: 1, entries: {} };
    this._pendingSnapshot = "";
    this._overridesSnapshot = "";
  }

  load() {
    const pending = readJsonFile(this.pendingFile, null);
    if (pending && typeof pending === "object" && pending.entries && typeof pending.entries === "object") {
      this.pending = pending;
    } else {
      this.pending = { version: 1, entries: {} };
    }
    this._pendingSnapshot = stableStringify(this.pending.entries);

    const overrides = readJsonFile(this.overridesFile, null);
    if (overrides && typeof overrides === "object") {
      if (overrides.entries && typeof overrides.entries === "object") {
        this.overrides = { version: overrides.version || 1, updatedAt: overrides.updatedAt, entries: overrides.entries };
      } else {
        // Tolerate a plain key -> decision map.
        this.overrides = { version: 1, entries: overrides };
      }
    } else {
      this.overrides = { version: 1, entries: {} };
    }
    this._overridesSnapshot = stableStringify(this.overrides.entries);
    return this;
  }

  /**
   * Returns { kind: "accept", id, title, year, key } | { kind: "reject", key } | null
   */
  getOverrideDecision(type, title, year) {
    if (!title) return null;
    const key = itemKey(type, title, year);
    let entry = this.overrides.entries[key];
    if (!entry && year) {
      // Also accept an override recorded without a year.
      const looseKey = itemKey(type, title, null);
      if (this.overrides.entries[looseKey]) {
        entry = this.overrides.entries[looseKey];
      }
    }
    if (!entry) return null;
    if (entry.reject === true || entry.tmdbId === null || entry.tmdbId === undefined || entry.tmdbId === "") {
      return { kind: "reject", key, entry };
    }
    const id = Number(entry.tmdbId);
    if (!isFinite(id) || id <= 0) return { kind: "reject", key, entry };
    return {
      kind: "accept",
      id,
      title: entry.title || title,
      year: entry.year || year || null,
      key,
      entry
    };
  }

  recordMovie(key, data) {
    // data: { title, year, reason, candidates, sampleFiles, items }
    this.pending.entries[key] = {
      type: "movie",
      title: data.title,
      year: data.year || null,
      reason: data.reason || "unmatched",
      candidates: data.candidates || [],
      sampleFiles: data.sampleFiles || [],
      items: data.items || []
    };
  }

  recordTv(key, data) {
    // data: { title, year, reason, candidates, sampleFiles, episodes }
    this.pending.entries[key] = {
      type: "tv",
      title: data.title,
      year: data.year || null,
      reason: data.reason || "unmatched",
      candidates: data.candidates || [],
      sampleFiles: data.sampleFiles || [],
      episodes: data.episodes || {}
    };
  }

  removePending(key) {
    delete this.pending.entries[key];
  }

  pendingCount() {
    return Object.keys(this.pending.entries).length;
  }

  /** Public unresolved document derived from the local pending queue. */
  buildUnresolvedDoc() {
    const items = Object.entries(this.pending.entries)
      .map(([key, e]) => ({
        key,
        type: e.type || "movie",
        title: e.title || "",
        year: e.year || null,
        reason: e.reason || "unmatched",
        candidates: Array.isArray(e.candidates) ? e.candidates : [],
        sampleFiles: Array.isArray(e.sampleFiles) ? e.sampleFiles.slice(0, 3) : []
      }))
      .sort((a, b) => a.key.localeCompare(b.key));
    return { version: 1, generatedAt: null, count: items.length, items };
  }

  /**
   * Applies AI overrides to locally pending items and returns catalog updates.
   * This does NOT crawl BDIX; it only reindexes items already in the pending queue.
   */
  applyOverridesToPending() {
    const movies = new Map();
    const tv = new Map();
    let applied = 0;
    let rejected = 0;

    for (const [key, entry] of Object.entries(this.pending.entries)) {
      const decision = this.getOverrideDecision(entry.type || "movie", entry.title, entry.year);
      if (!decision) continue;

      if (decision.kind === "reject") {
        delete this.pending.entries[key];
        rejected++;
        continue;
      }

      const tmdbId = String(decision.id);
      if ((entry.type || "movie") === "movie") {
        const items = Array.isArray(entry.items) ? entry.items : [];
        if (!items.length) {
          // No local file refs to index (shouldn't happen), keep pending for manual handling.
          continue;
        }
        if (!movies.has(tmdbId)) movies.set(tmdbId, []);
        const existing = movies.get(tmdbId);
        for (const it of items) {
          if (Array.isArray(it) && it.length >= 2 && !existing.some((e) => e[1] === it[1])) existing.push(it);
        }
      } else {
        const episodes = entry.episodes && typeof entry.episodes === "object" ? entry.episodes : {};
        if (!Object.keys(episodes).length) continue;
        if (!tv.has(tmdbId)) tv.set(tmdbId, new Map());
        const showMap = tv.get(tmdbId);
        for (const [epKey, items] of Object.entries(episodes)) {
          if (!Array.isArray(items) || !items.length) continue;
          if (!showMap.has(epKey)) showMap.set(epKey, []);
          const existing = showMap.get(epKey);
          for (const it of items) {
            if (Array.isArray(it) && it.length >= 2 && !existing.some((e) => e[1] === it[1])) existing.push(it);
          }
        }
      }

      delete this.pending.entries[key];
      applied++;
    }

    return { movies, tv, applied, rejected };
  }

  /**
   * Writes local pending state and (only when it actually changed) the public
   * unresolved.json. Unchanged runs never create commit noise.
   */
  save() {
    const entriesJson = stableStringify(this.pending.entries);
    if (entriesJson !== this._pendingSnapshot || !fs.existsSync(this.pendingFile)) {
      writeJsonAtomic(this.pendingFile, this.pending, true);
      this._pendingSnapshot = entriesJson;
    }

    const overridesJson = stableStringify(this.overrides.entries);
    if (overridesJson !== this._overridesSnapshot && Object.keys(this.overrides.entries).length) {
      this.overrides = {
        version: 1,
        updatedAt: new Date().toISOString(),
        entries: this.overrides.entries
      };
      writeJsonAtomic(this.overridesFile, this.overrides, true);
      this._overridesSnapshot = overridesJson;
    }

    const doc = this.buildUnresolvedDoc();
    const existing = readJsonFile(this.unresolvedFile, null);
    const same =
      existing &&
      Array.isArray(existing.items) &&
      stableStringify(existing.items.map(({ key, type, title, year, reason, candidates, sampleFiles }) => ({
        key, type, title, year, reason, candidates, sampleFiles
      }))) === stableStringify(doc.items);
    if (same) return false;

    doc.generatedAt = new Date().toISOString();
    writeJsonAtomic(this.unresolvedFile, doc, true);
    // Also keep the in-memory result quiet: callers use pending directly.
    if (fs.existsSync(this.unresolvedFile)) {
      // Touch the local pending file so generatedAt stays in sync? Not needed.
    }
    return true;
  }
}

module.exports = { CatalogQueue, itemKey };
