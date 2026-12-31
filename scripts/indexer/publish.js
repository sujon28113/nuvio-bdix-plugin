const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const GENERATED = [
  ":(glob)index/m/*.json", ":(glob)index/t/*.json",
  ":(glob)index/meta.json", ":(glob)index/unresolved.json",
  ":(glob)providers/bdix-dhakaflix.js"
];

function run(root, command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: root, encoding: "utf8", windowsHide: true, ...options
  });
  if (result.error || result.status !== 0) {
    const detail = result.error?.message || result.stderr?.trim() || result.stdout?.trim() || "exit " + result.status;
    throw new Error(command + " " + args[0] + ": " + detail);
  }
  return result.stdout?.trim() || "";
}

function preparePublish(root) {
  const git = (...args) => run(root, "git", args);
  if (git("branch", "--show-current") !== "main") {
    throw new Error("Automatic publishing requires the main branch.");
  }
  git("remote", "get-url", "origin");
  git("fetch", "origin", "main");
  const remote = git("rev-parse", "FETCH_HEAD");
  const ahead = git("log", "--format=%s", remote + "..HEAD");
  if (ahead && ahead.split("\n").some((subject) => !subject.startsWith("chore(index): sync catalog"))) {
    throw new Error("Local main has unpublished commits outside the catalog sync.");
  }
  git("merge", "--ff-only", remote);
  return remote;
}

function buildProvider(root, log) {
  try {
    require.resolve("esbuild", { paths: [root] });
  } catch {
    log("Installing the provider build dependency.");
    run(root, "npm", ["install", "--no-audit", "--no-fund"], {
      shell: process.platform === "win32", stdio: "inherit"
    });
  }
  run(root, process.execPath, [path.join(root, "build.js"), "bdix-dhakaflix"], { stdio: "inherit" });
}

function publishCatalog(root, remote, meta, log) {
  const git = (...args) => run(root, "git", args);
  if (git("branch", "--show-current") !== "main") throw new Error("The branch changed during the catalog sync.");
  const sourceChanges = git("status", "--porcelain", "--", ...GENERATED.slice(0, 3));
  if (sourceChanges) buildProvider(root, log);
  const changes = git("status", "--porcelain", "--", ...GENERATED);
  if (changes) {
    git("add", "--all", "--", ...GENERATED);
    const staged = git("diff", "--cached", "--name-only", "--", ...GENERATED);
    if (staged) {
      // Git commit --only treats literal directories differently from glob
      // pathspecs. Use the exact staged filenames, leaving other staged files alone.
      const files = git("diff", "--cached", "--name-only", "-z", "--", ...GENERATED).split("\0").filter(Boolean);
      const message = `chore(index): sync catalog (${meta.totalMovies} movies, ${meta.totalTvShows} shows)`;
      git("commit", "--only", "-m", message, "--", ...files);
    }
  }
  if (git("rev-parse", "HEAD") === remote) {
    log("GitHub is up to date.");
    return { pushed: false, skipped: true, reason: "up-to-date" };
  }
  git("push", "origin", "HEAD:main");
  const commit = git("rev-parse", "--short", "HEAD");
  log("Pushed catalog to GitHub at " + commit + ".");
  return { pushed: true, commit };
}

function lockCatalog(file) {
  for (let attempt = 0; attempt < 2; attempt++) {
    let fd;
    try {
      fd = fs.openSync(file, "wx");
    } catch (err) {
      if (err.code !== "EEXIST") throw err;
      const owner = Number(fs.readFileSync(file, "utf8"));
      try {
        if (!Number.isSafeInteger(owner) || owner < 1) throw new Error("Unknown lock owner");
        process.kill(owner, 0);
      } catch (probe) {
        if (probe.code === "ESRCH" && attempt === 0) {
          const reclaim = file + ".reclaim";
          let marker;
          try {
            marker = fs.openSync(reclaim, "wx");
          } catch (reclaimError) {
            if (reclaimError.code !== "EEXIST") throw reclaimError;
          }
          if (marker !== undefined) {
            try {
              if (Number(fs.readFileSync(file, "utf8")) === owner) fs.unlinkSync(file);
            } finally {
              fs.closeSync(marker);
              fs.rmSync(reclaim, { force: true });
            }
            continue;
          }
        }
      }
      throw new Error("A catalog sync is already running or holds the lock at " + file);
    }
    try {
      fs.writeFileSync(fd, String(process.pid));
    } finally {
      fs.closeSync(fd);
    }
    return () => fs.rmSync(file, { force: true });
  }
}

module.exports = { preparePublish, publishCatalog, lockCatalog };
