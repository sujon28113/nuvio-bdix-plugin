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
const { entryKey, mergeEntryLists, readJsonFile, writeJsonAtomic } = require("./store");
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
    this.remoteItems = new Map();
  }

  load() {
    const pending = readJsonFile(this.pendingFile, null);
    if (pending && typeof pending === "object" && pending.entries && typeof pending.entries === "object") {
      this.pending = pending;
    } else {
      this.pending = { version: 1, entries: {} };
    }
    this._pendingSnapshot = stableStringify(this.pending.entries);
    const unresolved = readJsonFile(this.unresolvedFile, null);
    for (const item of unresolved?.items || []) {
      if (item.key && !this.pending.entries[item.key]) this.remoteItems.set(item.key, item);
    }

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
    const prior = this.pending.entries[key];
    this.pending.entries[key] = {
      type: "movie",
      title: data.title,
      year: data.year || null,
      reason: data.reason || "unmatched",
      candidates: data.candidates || [],
      sampleFiles: [...new Set([...(prior?.sampleFiles || []), ...(data.sampleFiles || [])])].sort().slice(0, 3),
      items: mergeEntryLists(prior?.items, data.items)
    };
  }

  recordTv(key, data) {
    const prior = this.pending.entries[key];
    const episodes = { ...prior?.episodes };
    for (const [episode, entries] of Object.entries(data.episodes || {})) {
      episodes[episode] = mergeEntryLists(episodes[episode], entries);
    }
    const unknownFiles = new Map([...(prior?.unknownFiles || []), ...(data.unknownFiles || [])]
      .map((pair) => [entryKey(pair[0]), pair]));
    this.pending.entries[key] = {
      type: "tv",
      title: data.title,
      year: data.year || null,
      reason: data.reason || "unmatched",
      candidates: data.candidates || [],
      sampleFiles: [...new Set([...(prior?.sampleFiles || []), ...(data.sampleFiles || [])])].sort().slice(0, 3),
      episodes,
      ...(unknownFiles.size && { unknownFiles: [...unknownFiles.values()] })
    };
  }

  removePending(key) {
    delete this.pending.entries[key];
    this.remoteItems.delete(key);
  }

  removeMovieEntries(key, entries) {
    const pending = this.pending.entries[key];
    const keys = new Set(entries.map(entryKey));
    if (pending?.items) pending.items = pending.items.filter((entry) => !keys.has(entryKey(entry)));
    if (!pending?.items?.length) this.removePending(key);
  }

  removeTvEntries(key, episodes) {
    const pending = this.pending.entries[key];
    if (pending?.episodes) {
      for (const [episode, entries] of Object.entries(episodes)) {
        const keys = new Set(entries.map(entryKey));
        const remaining = pending.episodes[episode]?.filter((entry) => !keys.has(entryKey(entry))) || [];
        if (remaining.length) pending.episodes[episode] = remaining;
        else delete pending.episodes[episode];
      }
    }
    if (!Object.keys(pending?.episodes || {}).length) this.removePending(key);
  }

  removeUnknownEntries(key, files) {
    if (!files.length) return;
    const keys = new Set(files.map(([entry]) => entryKey(entry)));
    const pending = this.pending.entries[key];
    if (pending?.unknownFiles) {
      pending.unknownFiles = pending.unknownFiles.filter(([entry]) => !keys.has(entryKey(entry)));
    }
    if (!pending?.unknownFiles?.length) this.removePending(key);
  }

  pendingCount() {
    return this.buildUnresolvedDoc().count;
  }

  /** Public unresolved document derived from the local pending queue. */
  buildUnresolvedDoc() {
    const localItems = Object.entries(this.pending.entries)
      .map(([key, e]) => ({
        key,
        type: e.type || "movie",
        title: e.title || "",
        year: e.year || null,
        reason: e.reason || "unmatched",
        candidates: Array.isArray(e.candidates) ? e.candidates : [],
        sampleFiles: Array.isArray(e.sampleFiles) ? e.sampleFiles.slice(0, 3) : []
      }));
    const items = [...new Map([...this.remoteItems, ...localItems.map((item) => [item.key, item])]).values()]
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
        this.removePending(key);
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
        movies.set(tmdbId, mergeEntryLists(movies.get(tmdbId), items));
      } else {
        const episodes = { ...entry.episodes };
        for (const [stream, name] of entry.unknownFiles || []) {
          const episode = decision.entry.episodes && Object.hasOwn(decision.entry.episodes, name)
            ? decision.entry.episodes[name] : null;
          if (/^\d{1,2}-\d{1,3}$/.test(episode || "")) {
            episodes[episode] = mergeEntryLists(episodes[episode], [stream]);
          }
        }
        if (!Object.keys(episodes).length) continue;
        if (!tv.has(tmdbId)) tv.set(tmdbId, new Map());
        const showMap = tv.get(tmdbId);
        for (const [epKey, items] of Object.entries(episodes)) {
          if (!Array.isArray(items) || !items.length) continue;
          if (!showMap.has(epKey)) showMap.set(epKey, []);
          showMap.set(epKey, mergeEntryLists(showMap.get(epKey), items));
        }
        if (entry.unknownFiles?.length) {
          const appliedPaths = new Set(Object.values(episodes).flat().map(entryKey));
          entry.unknownFiles = entry.unknownFiles.filter(([stream]) => !appliedPaths.has(entryKey(stream)));
          if (entry.unknownFiles.length) {
            entry.episodes = {};
            entry.sampleFiles = [...new Set(entry.unknownFiles.map(([, name]) => name))].sort().slice(0, 3);
            applied++;
            continue;
          }
        }
      }

      this.removePending(key);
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
    return true;
  }
}

module.exports = { CatalogQueue, itemKey };
