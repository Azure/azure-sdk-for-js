// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const childProcess = require("node:child_process");
const crypto = require("node:crypto");
const fs = require("node:fs");

const ALLOWED_AUTHOR = "azure-sdk-automation[bot]";
const ALLOWED_BRANCH_PREFIX = "sdkauto/";
const ALLOWED_BASE_BRANCH = "main";
const LOCKFILE_PATH = "pnpm-lock.yaml";
const PUSH_RECOMPUTE_DELAY_MS = 30_000;
const MERGEABLE_RETRY_DELAY_MS = 2_000;
const MERGEABLE_MAX_ATTEMPTS = 3;
const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const CACHE_MAX_ENTRIES = 500;
const SEMVER_RE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;
const PEER_REF_RE =
  /((?:@[^/@(),\s]+\/)?[^/@(),\s]+)@(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?)/g;

const defaultSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function computeGitBlobSha(text) {
  const buf = Buffer.from(text, "utf8");
  return crypto
    .createHash("sha1")
    .update(`blob ${buf.length}\0`)
    .update(buf)
    .digest("hex");
}

function unquoteYamlScalar(value) {
  const trimmed = value.trim();
  if (trimmed.length >= 2 && trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return trimmed.slice(1, -1).replace(/''/g, "'");
  }
  if (trimmed.length >= 2 && trimmed.startsWith('"') && trimmed.endsWith('"')) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseLockfileCatalogs(text) {
  const catalogs = new Map();
  let inCatalogs = false;
  let currentCatalog = null;
  let currentName = null;

  for (const rawLine of text.split(/\r?\n/)) {
    if (/^catalogs:\s*$/.test(rawLine)) {
      inCatalogs = true;
      currentCatalog = null;
      currentName = null;
      continue;
    }
    if (!inCatalogs) continue;
    if (/^\S/.test(rawLine)) {
      inCatalogs = false;
      continue;
    }

    const catalogMatch = rawLine.match(/^  ([^ ].*):\s*$/);
    if (catalogMatch && !rawLine.startsWith("    ")) {
      currentCatalog = unquoteYamlScalar(catalogMatch[1]);
      if (!catalogs.has(currentCatalog)) catalogs.set(currentCatalog, new Map());
      currentName = null;
      continue;
    }

    const nameMatch = rawLine.match(/^    ([^ ].*):\s*$/);
    if (nameMatch && !rawLine.startsWith("      ")) {
      currentName = unquoteYamlScalar(nameMatch[1]);
      continue;
    }

    const versionMatch = rawLine.match(/^      version:\s*(.+)$/);
    if (versionMatch && currentCatalog && currentName) {
      catalogs.get(currentCatalog).set(currentName, unquoteYamlScalar(versionMatch[1]));
    }
  }

  return catalogs;
}

function parseLockfilePackageVersions(text) {
  const versions = new Map();
  let inPackages = false;

  for (const rawLine of text.split(/\r?\n/)) {
    if (/^packages:\s*$/.test(rawLine)) {
      inPackages = true;
      continue;
    }
    if (/^\S/.test(rawLine)) {
      inPackages = false;
      continue;
    }
    if (!inPackages) continue;

    const entryMatch = rawLine.match(/^  ([^ ].*):\s*$/);
    if (!entryMatch || rawLine.startsWith("    ")) continue;

    const key = unquoteYamlScalar(entryMatch[1]);
    const baseKey = key.split("(", 1)[0];
    const pkgMatch = baseKey.match(
      /^((?:@[^/]+\/)?[^@]+)@(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?)$/,
    );
    if (!pkgMatch) continue;

    const [, name, version] = pkgMatch;
    if (!versions.has(name)) versions.set(name, new Set());
    versions.get(name).add(version);
  }

  return versions;
}

function parseLockfilePeerReferences(resolution) {
  const parenIndex = resolution.indexOf("(");
  if (parenIndex === -1) return [];

  const peerSuffix = resolution.slice(parenIndex);
  const references = [];
  for (const match of peerSuffix.matchAll(PEER_REF_RE)) {
    references.push({ name: match[1], version: match[2] });
  }
  return references;
}

function parseLockfileCatalogImporters(text) {
  const entries = new Map();
  let inImporters = false;
  let currentImporter = null;
  let currentSection = null;
  let currentName = null;
  let currentSpecifier = null;

  for (const rawLine of text.split(/\r?\n/)) {
    if (/^importers:\s*$/.test(rawLine)) {
      inImporters = true;
      currentImporter = null;
      currentSection = null;
      currentName = null;
      currentSpecifier = null;
      continue;
    }
    if (/^\S/.test(rawLine)) {
      inImporters = false;
      continue;
    }
    if (!inImporters) continue;

    if (rawLine.startsWith("  ") && !rawLine.startsWith("    ")) {
      const m = rawLine.match(/^  ([^ ].*):\s*(?:\{\}\s*)?$/);
      currentImporter = m ? unquoteYamlScalar(m[1]) : null;
      currentSection = null;
      currentName = null;
      currentSpecifier = null;
      continue;
    }

    if (rawLine.startsWith("    ") && !rawLine.startsWith("      ")) {
      const m = rawLine.match(/^    ([^ ].*):\s*(?:\{\}\s*)?$/);
      currentSection = m ? unquoteYamlScalar(m[1]) : null;
      currentName = null;
      currentSpecifier = null;
      continue;
    }

    if (rawLine.startsWith("      ") && !rawLine.startsWith("        ")) {
      const m = rawLine.match(/^      ([^ ].*):\s*$/);
      currentName = m ? unquoteYamlScalar(m[1]) : null;
      currentSpecifier = null;
      continue;
    }

    if (!currentImporter || !currentSection || !currentName) continue;

    const specMatch = rawLine.match(/^        specifier:\s*(.+)$/);
    if (specMatch) {
      currentSpecifier = unquoteYamlScalar(specMatch[1]);
      continue;
    }

    const verMatch = rawLine.match(/^        version:\s*(.+)$/);
    if (verMatch && currentSpecifier && currentSpecifier.startsWith("catalog:")) {
      const catalog = currentSpecifier.slice("catalog:".length) || "default";
      const resolution = unquoteYamlScalar(verMatch[1]);
      const version = resolution.split("(", 1)[0];
      const key = `${currentImporter}\0${currentSection}\0${currentName}\0${catalog}\0${resolution}`;
      entries.set(key, { name: currentName, catalog, version, resolution });
    }
  }

  return entries;
}

function getLockfileCatalogAdditions(baseText, headText) {
  const baseEntries = parseLockfileCatalogImporters(baseText);
  const headEntries = parseLockfileCatalogImporters(headText);
  const additions = [];
  const seen = new Set();

  for (const [key, entry] of headEntries) {
    if (baseEntries.has(key)) continue;
    const dedupKey = `${entry.name}\0${entry.catalog}\0${entry.resolution}`;
    if (seen.has(dedupKey)) continue;
    seen.add(dedupKey);
    additions.push(entry);
  }

  return additions;
}

function findStaleCatalogPins(additions, mainCatalogs, mainPackageVersions) {
  const stale = [];
  const reported = new Set();

  for (const addition of additions) {
    if (!SEMVER_RE.test(addition.version)) continue;

    const catalogTable = mainCatalogs.get(addition.catalog);
    const mainVersion = catalogTable ? catalogTable.get(addition.name) : undefined;
    if (mainVersion && SEMVER_RE.test(mainVersion) && mainVersion !== addition.version) {
      const key = `${addition.name}|${addition.catalog}|${addition.version}`;
      if (!reported.has(key)) {
        reported.add(key);
        stale.push({
          name: addition.name,
          catalog: addition.catalog,
          prVersion: addition.version,
          mainVersion,
        });
      }
    }

    for (const peer of parseLockfilePeerReferences(addition.resolution)) {
      const presentVersions = mainPackageVersions.get(peer.name);
      if (presentVersions && presentVersions.has(peer.version)) continue;

      const key = `${peer.name}|${addition.catalog}|${peer.version}`;
      if (reported.has(key)) continue;
      reported.add(key);

      const sorted = presentVersions ? [...presentVersions].sort() : [];
      stale.push({
        name: peer.name,
        catalog: addition.catalog,
        prVersion: peer.version,
        mainVersion:
          sorted.length === 0
            ? "<missing>"
            : sorted.length === 1
              ? sorted[0]
              : `<missing; available: ${sorted.join(", ")}>`,
      });
    }
  }

  return stale;
}

function loadAdditionsCache(cachePath, readFileSync, nowMs) {
  if (!cachePath) return {};
  try {
    const parsed = JSON.parse(readFileSync(cachePath, "utf8"));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const pruned = {};
    for (const [sha, entry] of Object.entries(parsed)) {
      if (
        entry &&
        typeof entry === "object" &&
        Array.isArray(entry.additions) &&
        typeof entry.updatedAt === "number" &&
        nowMs - entry.updatedAt <= CACHE_TTL_MS
      ) {
        pruned[sha] = entry;
      }
    }
    return pruned;
  } catch {
    return {};
  }
}

function saveAdditionsCache(cachePath, cache, writeFileSync) {
  if (!cachePath) return;
  const entries = Object.entries(cache)
    .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0))
    .slice(0, CACHE_MAX_ENTRIES);
  writeFileSync(cachePath, JSON.stringify(Object.fromEntries(entries)), "utf8");
}

async function getLockfileBlobSha(github, context, ref) {
  const { data } = await github.rest.repos.getContent({
    ...context.repo,
    path: LOCKFILE_PATH,
    ref,
  });
  return data.sha;
}

async function getLockfileTextByBlobSha(github, context, blobSha, blobCache) {
  if (blobCache.has(blobSha)) return blobCache.get(blobSha);
  const { data } = await github.rest.git.getBlob({
    ...context.repo,
    file_sha: blobSha,
  });
  const text = Buffer.from(data.content.replace(/[\r\n]/g, ""), "base64").toString("utf8");
  blobCache.set(blobSha, text);
  return text;
}

function getIneligibilityReason(pr, baseRepo) {
  if (pr.state !== "open") return "PR is not open";
  if (pr.draft) return "PR is a draft";
  if ((pr.title || "").startsWith("Failed-")) return "PR title starts with Failed-";
  if (pr.head?.repo?.full_name !== baseRepo) {
    return `PR is from fork ${pr.head?.repo?.full_name || "unknown"}`;
  }
  if (pr.base?.ref !== ALLOWED_BASE_BRANCH) {
    return `PR targets ${pr.base?.ref}, not ${ALLOWED_BASE_BRANCH}`;
  }
  if (pr.user?.login !== ALLOWED_AUTHOR) {
    return `PR author is ${pr.user?.login}, not ${ALLOWED_AUTHOR}`;
  }
  if (!pr.head?.ref?.startsWith(ALLOWED_BRANCH_PREFIX)) {
    return `PR branch ${pr.head?.ref} does not start with ${ALLOWED_BRANCH_PREFIX}`;
  }
  return null;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function getPrWithMergeState(github, context, pullNumber, sleep) {
  // GitHub computes mergeable_state asynchronously on first read; retry briefly if null.
  for (let attempt = 0; attempt < MERGEABLE_MAX_ATTEMPTS; attempt++) {
    const { data: pr } = await github.rest.pulls.get({
      ...context.repo,
      pull_number: pullNumber,
    });
    if (pr.mergeable !== null && pr.mergeable_state !== "unknown") {
      return pr;
    }
    await sleep(MERGEABLE_RETRY_DELAY_MS);
  }
  const { data: pr } = await github.rest.pulls.get({
    ...context.repo,
    pull_number: pullNumber,
  });
  return pr;
}

async function checkPrStaleLockfile({
  github,
  context,
  core,
  pr,
  mainSha,
  mainBlobSha,
  mainCatalogs,
  mainPackageVersions,
  additionsCache,
  blobCache,
  nowMs,
}) {
  const headSha = pr.head?.sha;
  if (!headSha || !mainSha || !mainBlobSha) {
    return { stalePins: [], cacheMutated: false };
  }

  let entry = additionsCache[headSha];
  let cacheMutated = false;

  if (!entry) {
    const { data: comparison } = await github.rest.repos.compareCommitsWithBasehead({
      ...context.repo,
      basehead: `${headSha}...${mainSha}`,
    });
    const mergeBaseSha = comparison.merge_base_commit?.sha;
    if (!mergeBaseSha) {
      return { stalePins: [], cacheMutated: false };
    }

    const mergeBaseBlobSha = await getLockfileBlobSha(github, context, mergeBaseSha);
    const headBlobSha = await getLockfileBlobSha(github, context, headSha);

    let additions = [];
    if (headBlobSha !== mergeBaseBlobSha) {
      const [baseText, headText] = await Promise.all([
        getLockfileTextByBlobSha(github, context, mergeBaseBlobSha, blobCache),
        getLockfileTextByBlobSha(github, context, headBlobSha, blobCache),
      ]);
      additions = getLockfileCatalogAdditions(baseText, headText);
    }

    entry = { mergeBaseBlobSha, headBlobSha, additions, updatedAt: nowMs };
    additionsCache[headSha] = entry;
    cacheMutated = true;
  }

  if (entry.mergeBaseBlobSha === mainBlobSha) {
    core.info(`PR #${pr.number} pnpm-lock.yaml unchanged in ${ALLOWED_BASE_BRANCH} since fork`);
    return { stalePins: [], cacheMutated };
  }

  if (entry.additions.length === 0) {
    return { stalePins: [], cacheMutated };
  }

  const stalePins = findStaleCatalogPins(entry.additions, mainCatalogs, mainPackageVersions);
  return { stalePins, cacheMutated };
}

async function discoverConflictingAutoPrs({
  github,
  context,
  core,
  inputPrNumber = process.env.INPUT_PR_NUMBER || "",
  sleep = defaultSleep,
  lockfilePath = LOCKFILE_PATH,
  cachePath = process.env.AUTOPR_LOCKFILE_CACHE_PATH || "",
  readFileSync = fs.readFileSync,
  writeFileSync = fs.writeFileSync,
  nowMs = Date.now(),
}) {
  const baseRepo = `${context.repo.owner}/${context.repo.repo}`;
  const prNumberInput = String(inputPrNumber).trim();

  let mainLockfileText = null;
  let mainBlobSha = null;
  let mainCatalogs = null;
  let mainPackageVersions = null;
  let mainSha = null;

  if (lockfilePath) {
    try {
      mainLockfileText = readFileSync(lockfilePath, "utf8");
      mainBlobSha = computeGitBlobSha(mainLockfileText);
      mainCatalogs = parseLockfileCatalogs(mainLockfileText);
      mainPackageVersions = parseLockfilePackageVersions(mainLockfileText);
    } catch {
      core.info(`Could not read ${lockfilePath}; stale non-conflicting lockfile checks disabled`);
    }
  }

  const ensureMainSha = async () => {
    if (mainSha) return mainSha;
    if (!github.rest.repos?.getCommit) return null;
    const { data } = await github.rest.repos.getCommit({
      ...context.repo,
      ref: ALLOWED_BASE_BRANCH,
    });
    mainSha = data.sha;
    return mainSha;
  };

  const additionsCache = loadAdditionsCache(cachePath, readFileSync, nowMs);
  const blobCache = new Map();
  let cacheDirty = false;

  const inspectStaleLockfile = async (pr) => {
    if (!mainLockfileText || !github.rest.repos?.compareCommitsWithBasehead) return [];
    try {
      const resolvedMainSha = await ensureMainSha();
      const { stalePins, cacheMutated } = await checkPrStaleLockfile({
        github,
        context,
        core,
        pr,
        mainSha: resolvedMainSha,
        mainBlobSha,
        mainCatalogs,
        mainPackageVersions,
        additionsCache,
        blobCache,
        nowMs,
      });
      if (cacheMutated) cacheDirty = true;
      return stalePins;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      core.warning(`Stale lockfile check failed for PR #${pr.number}: ${msg}`);
      return [];
    }
  };

  const finalizeCache = () => {
    if (cacheDirty && cachePath) {
      saveAdditionsCache(cachePath, additionsCache, writeFileSync);
    }
    core.setOutput("cache_dirty", cacheDirty ? "true" : "false");
  };

  if (!prNumberInput && context.eventName === "push") {
    // Give GitHub time to invalidate and recompute mergeable_state after a push to main.
    core.info("Waiting 30s for GitHub to recompute PR mergeability after push to main...");
    await sleep(PUSH_RECOMPUTE_DELAY_MS);
  }

  if (prNumberInput) {
    if (!/^\d+$/.test(prNumberInput)) {
      core.setFailed(`Invalid pr_number input: ${prNumberInput}`);
      return [];
    }
    const prNumber = parseInt(prNumberInput, 10);
    const pr = await getPrWithMergeState(github, context, prNumber, sleep);
    const reason = getIneligibilityReason(pr, baseRepo);
    if (reason) {
      core.warning(`PR #${prNumber} skipped: ${reason}`);
      core.setOutput("prs", "[]");
      finalizeCache();
      return [];
    }
    if (pr.mergeable_state === "dirty") {
      core.info(`Selected conflicting PR #${prNumber} (${pr.head.ref})`);
      core.setOutput("prs", JSON.stringify([prNumber]));
      finalizeCache();
      return [prNumber];
    }
    if (pr.mergeable === true) {
      const stalePins = await inspectStaleLockfile(pr);
      if (stalePins.length > 0) {
        const summary = stalePins.map((p) => `${p.name} (${p.prVersion} -> ${p.mainVersion})`).join(", ");
        core.info(`Selected PR #${prNumber} (${pr.head.ref}) with stale lockfile pins: ${summary}`);
        core.setOutput("prs", JSON.stringify([prNumber]));
        finalizeCache();
        return [prNumber];
      }
    }
    core.info(
      `PR #${prNumber} mergeable_state is '${pr.mergeable_state}' with no stale lockfile pins — skipping`,
    );
    core.setOutput("prs", "[]");
    finalizeCache();
    return [];
  }

  const openPrs = await github.paginate(github.rest.pulls.list, {
    ...context.repo,
    state: "open",
    base: ALLOWED_BASE_BRANCH,
    sort: "updated",
    direction: "desc",
    per_page: 100,
  });

  const candidates = openPrs.filter((pr) => getIneligibilityReason(pr, baseRepo) === null);

  core.info(`Found ${candidates.length} open eligible AutoPR(s); checking merge state`);

  const selectedPrs = [];
  for (const candidate of candidates) {
    const pr = await getPrWithMergeState(github, context, candidate.number, sleep);
    if (pr.mergeable_state === "dirty") {
      core.info(`Queueing conflicting AutoPR #${pr.number} (${pr.head.ref})`);
      selectedPrs.push(pr.number);
    } else if (pr.mergeable === null || pr.mergeable_state === "unknown") {
      core.info(`PR #${pr.number} mergeable_state is still unknown after retries — skipping`);
    } else if (pr.mergeable === true) {
      const stalePins = await inspectStaleLockfile(pr);
      if (stalePins.length > 0) {
        const summary = stalePins.map((p) => `${p.name} (${p.prVersion} -> ${p.mainVersion})`).join(", ");
        core.info(`Queueing stale-lockfile AutoPR #${pr.number} (${pr.head.ref}): ${summary}`);
        selectedPrs.push(pr.number);
      }
    }
  }

  finalizeCache();
  core.info(`Selected ${selectedPrs.length} AutoPR(s) for lockfile update: ${JSON.stringify(selectedPrs)}`);
  core.setOutput("prs", JSON.stringify(selectedPrs));
  return selectedPrs;
}

const SENSITIVE_ENV_VARS = [
  "AUTOPR_PUSH_TOKEN",
  "PUSH_TOKEN",
  "GITHUB_TOKEN",
  "GH_TOKEN",
  "INPUT_GITHUB-TOKEN",
  "ACTIONS_RUNTIME_TOKEN",
  "ACTIONS_ID_TOKEN_REQUEST_TOKEN",
  "ACTIONS_ID_TOKEN_REQUEST_URL",
];

function buildSanitizedEnv(baseEnv = process.env) {
  const env = { ...baseEnv };
  for (const key of SENSITIVE_ENV_VARS) {
    delete env[key];
  }
  return env;
}

function buildGitAuthEnv(
  baseEnv = process.env,
  pushToken = "",
  serverUrl = "https://github.com",
) {
  const env = buildSanitizedEnv(baseEnv);
  if (!pushToken) {
    return env;
  }
  const normalizedServerUrl = (serverUrl || "https://github.com").replace(/\/+$/, "");
  const basicAuth = Buffer.from(`x-access-token:${pushToken}`, "utf8").toString("base64");
  const existingCount = Number.parseInt(env.GIT_CONFIG_COUNT || "0", 10);
  const count = Number.isFinite(existingCount) && existingCount > 0 ? existingCount : 0;
  return {
    ...env,
    GIT_CONFIG_COUNT: String(count + 1),
    [`GIT_CONFIG_KEY_${count}`]: `http.${normalizedServerUrl}/.extraheader`,
    [`GIT_CONFIG_VALUE_${count}`]: `AUTHORIZATION: basic ${basicAuth}`,
  };
}

async function resolveAutoPrLockfiles({
  github,
  context,
  core,
  prNumbers = JSON.parse(process.env.PRS_JSON || "[]"),
  pushToken = process.env.PUSH_TOKEN || "",
  serverUrl = process.env.GITHUB_SERVER_URL || "https://github.com",
  env = process.env,
  execFileSync = childProcess.execFileSync,
  readFileSync = fs.readFileSync,
}) {
  const baseRepo = `${context.repo.owner}/${context.repo.repo}`;
  const sanitizedEnv = buildSanitizedEnv(env);
  const gitAuthEnv = buildGitAuthEnv(env, pushToken, serverUrl);

  const runCapture = (cmd, args, cmdEnv = sanitizedEnv) =>
    execFileSync(cmd, args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      env: cmdEnv,
    }).trim();

  const runStream = (cmd, args, cmdEnv = sanitizedEnv) =>
    execFileSync(cmd, args, { stdio: "inherit", env: cmdEnv });

  const resetWorktree = () => {
    try {
      execFileSync("git", ["merge", "--abort"], { stdio: "ignore", env: sanitizedEnv });
    } catch {
      // No merge in progress.
    }
    execFileSync("git", ["checkout", "--detach", "--force", `origin/${ALLOWED_BASE_BRANCH}`], {
      stdio: "ignore",
      env: sanitizedEnv,
    });
    execFileSync("git", ["clean", "-fdx"], { stdio: "ignore", env: sanitizedEnv });
  };

  runStream("git", ["config", "user.name", "github-actions[bot]"]);
  runStream("git", ["config", "user.email", "github-actions[bot]@users.noreply.github.com"]);

  const results = [];

  for (const prNumber of prNumbers) {
    let prBranch = "";
    core.startGroup(`PR #${prNumber}`);
    try {
      const { data: pr } = await github.rest.pulls.get({
        ...context.repo,
        pull_number: prNumber,
      });

      prBranch = pr.head?.ref || "";
      const reason = getIneligibilityReason(pr, baseRepo);
      if (reason) {
        core.warning(`PR #${prNumber} is no longer eligible (${reason}) — skipping`);
        results.push({ prNumber, prBranch, status: "⏭️ Skipped", details: reason });
        continue;
      }

      const prHeadSha = pr.head.sha;
      runStream(
        "git",
        [
          "fetch",
          "--no-tags",
          "origin",
          `refs/heads/${prBranch}:refs/remotes/origin/${prBranch}`,
        ],
        gitAuthEnv,
      );
      runStream("git", ["checkout", "-B", prBranch, `refs/remotes/origin/${prBranch}`]);

      const currentSha = runCapture("git", ["rev-parse", "HEAD"]);
      if (currentSha !== prHeadSha) {
        core.info(`Branch moved from ${prHeadSha} to ${currentSha} since validation — skipping`);
        results.push({
          prNumber,
          prBranch,
          status: "⏭️ Skipped",
          details: "Branch moved since validation",
        });
        continue;
      }

      let alreadyUpToDate = false;
      try {
        execFileSync(
          "git",
          ["merge-base", "--is-ancestor", `origin/${ALLOWED_BASE_BRANCH}`, "HEAD"],
          {
            stdio: "ignore",
            env: sanitizedEnv,
          },
        );
        alreadyUpToDate = true;
      } catch {
        alreadyUpToDate = false;
      }

      if (alreadyUpToDate) {
        core.info(`Branch is already up to date with ${ALLOWED_BASE_BRANCH} — skipping`);
        results.push({
          prNumber,
          prBranch,
          status: "⏭️ Skipped",
          details: `Already up to date with ${ALLOWED_BASE_BRANCH}`,
        });
        continue;
      }

      let mergeHadConflict = false;
      try {
        runStream("git", ["merge", "--no-commit", "--no-ff", `origin/${ALLOWED_BASE_BRANCH}`]);
      } catch {
        mergeHadConflict = true;
      }

      if (mergeHadConflict) {
        const conflictedFiles = runCapture("git", ["diff", "--name-only", "--diff-filter=U"]);
        if (conflictedFiles !== LOCKFILE_PATH) {
          core.info(
            `Conflicts exist outside ${LOCKFILE_PATH}; manual resolution required:\n${conflictedFiles}`,
          );
          const fileList = conflictedFiles.split(/\r?\n/).filter(Boolean).join(", ") || "none";
          results.push({
            prNumber,
            prBranch,
            status: "⏭️ Skipped",
            details: `Conflicts outside ${LOCKFILE_PATH}: ${fileList}`,
          });
          continue;
        }

        core.info(`Only ${LOCKFILE_PATH} has merge conflicts; regenerating from main's lockfile`);
        runStream("git", ["checkout", `origin/${ALLOWED_BASE_BRANCH}`, "--", LOCKFILE_PATH]);
      } else {
        core.info(`Clean merge with ${ALLOWED_BASE_BRANCH}; refreshing ${LOCKFILE_PATH} to normalize stale versions`);
      }

      // Regenerate lockfile only without installing node_modules or running any scripts/hooks.
      runStream("pnpm", [
        "install",
        "--lockfile-only",
        "--no-frozen-lockfile",
        "--ignore-scripts",
        "--ignore-pnpmfile",
      ]);

      const untrackedFiles = runCapture("git", ["ls-files", "--others", "--exclude-standard"]);
      if (untrackedFiles) {
        throw new Error(
          `Unexpected untracked files created during lockfile regeneration: ${untrackedFiles}`,
        );
      }

      const unstagedFiles = runCapture("git", ["diff", "--name-only"]);
      if (unstagedFiles && unstagedFiles !== LOCKFILE_PATH) {
        throw new Error(
          `Unexpected files modified during lockfile regeneration: ${unstagedFiles}`,
        );
      }

      if (!mergeHadConflict && !unstagedFiles) {
        core.info(
          `Merge was clean and pnpm install made no ${LOCKFILE_PATH} changes — skipping`,
        );
        results.push({
          prNumber,
          prBranch,
          status: "⏭️ Skipped",
          details: `No ${LOCKFILE_PATH} changes after clean merge`,
        });
        continue;
      }

      const lockfileContent = readFileSync(LOCKFILE_PATH, "utf8");
      if (/^(<<<<<<<|=======|>>>>>>>)/m.test(lockfileContent)) {
        throw new Error(`Conflict markers remain in ${LOCKFILE_PATH}`);
      }

      runStream("git", ["add", LOCKFILE_PATH]);
      const commitMessage = mergeHadConflict
        ? `Merge branch '${ALLOWED_BASE_BRANCH}' into ${prBranch} and resolve ${LOCKFILE_PATH} conflict`
        : `Merge branch '${ALLOWED_BASE_BRANCH}' into ${prBranch} and refresh stale ${LOCKFILE_PATH}`;
      runStream("git", ["commit", "-m", commitMessage]);
      runStream(
        "git",
        [
          "push",
          `--force-with-lease=refs/heads/${prBranch}:${prHeadSha}`,
          "origin",
          `HEAD:refs/heads/${prBranch}`,
        ],
        gitAuthEnv,
      );

      const commentBody = mergeHadConflict
        ? "✅ Automatically merged `main` and resolved the `pnpm-lock.yaml` merge conflict."
        : "✅ Automatically merged `main` and refreshed stale `pnpm-lock.yaml` versions.";
      let details = mergeHadConflict
        ? "Merged `main` and regenerated `pnpm-lock.yaml`"
        : "Merged `main` and refreshed stale `pnpm-lock.yaml`";
      try {
        await github.rest.issues.createComment({
          ...context.repo,
          issue_number: prNumber,
          body: commentBody,
        });
      } catch (commentErr) {
        const commentMsg = commentErr instanceof Error ? commentErr.message : String(commentErr);
        core.warning(`Resolved PR #${prNumber}, but failed to post confirmation comment: ${commentMsg}`);
        details = `${details} (comment failed)`;
      }

      results.push({
        prNumber,
        prBranch,
        status: "✅ Resolved",
        details,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      core.error(`Failed to resolve PR #${prNumber}: ${message}`);
      results.push({
        prNumber,
        prBranch,
        status: "❌ Failed",
        details: message.split(/\r?\n/)[0],
      });
    } finally {
      resetWorktree();
      core.endGroup();
    }
  }

  const rows = [
    [
      { data: "PR", header: true },
      { data: "Branch", header: true },
      { data: "Status", header: true },
      { data: "Details", header: true },
    ],
    ...results.map((r) => [
      `<a href="https://github.com/${baseRepo}/pull/${r.prNumber}">#${r.prNumber}</a>`,
      r.prBranch ? `<code>${escapeHtml(r.prBranch)}</code>` : "—",
      r.status,
      escapeHtml(r.details),
    ]),
  ];

  await core.summary
    .addHeading("AutoPR pnpm-lock.yaml Conflict Resolution", 2)
    .addTable(rows)
    .write();

  const failedCount = results.filter((r) => r.status === "❌ Failed").length;
  if (failedCount > 0) {
    core.setFailed(`${failedCount} of ${results.length} AutoPR(s) failed lockfile resolution`);
  }

  return results;
}

module.exports = {
  ALLOWED_AUTHOR,
  ALLOWED_BASE_BRANCH,
  ALLOWED_BRANCH_PREFIX,
  buildGitAuthEnv,
  buildSanitizedEnv,
  computeGitBlobSha,
  discoverConflictingAutoPrs,
  escapeHtml,
  findStaleCatalogPins,
  getIneligibilityReason,
  getLockfileCatalogAdditions,
  parseLockfileCatalogImporters,
  parseLockfileCatalogs,
  parseLockfilePackageVersions,
  parseLockfilePeerReferences,
  resolveAutoPrLockfiles,
};
