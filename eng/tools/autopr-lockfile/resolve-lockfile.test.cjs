// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const assert = require("node:assert/strict");
const { test } = require("node:test");
const {
  ALLOWED_AUTHOR,
  buildGitAuthEnv,
  buildSanitizedEnv,
  computeGitBlobSha,
  discoverConflictingAutoPrs,
  escapeHtml,
  findStaleCatalogPins,
  getIneligibilityReason,
  getLockfileCatalogAdditions,
  parseLockfileCatalogs,
  parseLockfilePackageVersions,
  resolveAutoPrLockfiles,
} = require("./resolve-lockfile.cjs");

const BASE_REPO = "Azure/azure-sdk-for-js";
const HEAD_SHA = "a".repeat(40);

function makePr(overrides = {}) {
  return {
    number: 40100,
    state: "open",
    draft: false,
    title: "[AutoPR @azure/arm-foo]",
    mergeable: false,
    mergeable_state: "dirty",
    user: { login: ALLOWED_AUTHOR },
    base: { ref: "main" },
    head: {
      ref: "sdkauto/foo",
      sha: HEAD_SHA,
      repo: { full_name: BASE_REPO },
    },
    ...overrides,
  };
}

function makeCore() {
  const outputs = {};
  const warnings = [];
  const errors = [];
  const infos = [];
  const groups = [];
  let failed = null;
  let summaryTable = null;
  let summaryWritten = false;

  const summary = {
    addHeading() {
      return summary;
    },
    addTable(rows) {
      summaryTable = rows;
      return summary;
    },
    async write() {
      summaryWritten = true;
    },
  };

  return {
    outputs,
    warnings,
    errors,
    infos,
    groups,
    get failed() {
      return failed;
    },
    get summaryTable() {
      return summaryTable;
    },
    get summaryWritten() {
      return summaryWritten;
    },
    info: (msg) => infos.push(msg),
    warning: (msg) => warnings.push(msg),
    error: (msg) => errors.push(msg),
    setOutput: (k, v) => {
      outputs[k] = v;
    },
    setFailed: (msg) => {
      failed = msg;
    },
    startGroup: (name) => groups.push(["start", name]),
    endGroup: () => groups.push(["end"]),
    summary,
  };
}

function makeContext(eventName = "workflow_dispatch") {
  return {
    eventName,
    repo: { owner: "Azure", repo: "azure-sdk-for-js" },
  };
}

test("getIneligibilityReason accepts valid same-repo AutoPR and rejects ineligible ones", () => {
  assert.equal(getIneligibilityReason(makePr(), BASE_REPO), null);
  assert.match(getIneligibilityReason(makePr({ state: "closed" }), BASE_REPO), /not open/);
  assert.match(getIneligibilityReason(makePr({ draft: true }), BASE_REPO), /draft/);
  assert.match(
    getIneligibilityReason(makePr({ title: "Failed-SDK Generation" }), BASE_REPO),
    /Failed-/,
  );
  assert.match(
    getIneligibilityReason(
      makePr({ head: { ref: "sdkauto/foo", repo: { full_name: "evil/fork" } } }),
      BASE_REPO,
    ),
    /from fork/,
  );
  assert.match(
    getIneligibilityReason(makePr({ base: { ref: "feature" } }), BASE_REPO),
    /targets feature/,
  );
  assert.match(
    getIneligibilityReason(makePr({ user: { login: "someone-else" } }), BASE_REPO),
    /PR author/,
  );
  assert.match(
    getIneligibilityReason(
      makePr({ head: { ref: "main-fix", repo: { full_name: BASE_REPO } } }),
      BASE_REPO,
    ),
    /does not start with sdkauto\//,
  );
});

test("escapeHtml escapes HTML special characters", () => {
  assert.equal(escapeHtml("sdkauto/<a&b>"), "sdkauto/&lt;a&amp;b&gt;");
});

test("discoverConflictingAutoPrs filters drafts, Failed- PRs, non-dirty PRs, and sleeps on push", async () => {
  const prs = {
    101: makePr({ number: 101, mergeable_state: "dirty" }),
    102: makePr({ number: 102, mergeable_state: "clean", mergeable: true }),
    103: makePr({ number: 103, draft: true }),
    104: makePr({ number: 104, title: "Failed-SDK Generation" }),
    105: makePr({ number: 105, user: { login: "human" } }),
    106: makePr({ number: 106, mergeable: null, mergeable_state: "unknown" }),
  };

  const github = {
    paginate: async () => Object.values(prs),
    rest: {
      pulls: {
        get: async ({ pull_number }) => ({ data: prs[pull_number] }),
      },
    },
  };
  const core = makeCore();
  const sleepCalls = [];

  const result = await discoverConflictingAutoPrs({
    github,
    context: makeContext("push"),
    core,
    inputPrNumber: "",
    sleep: async (ms) => sleepCalls.push(ms),
  });

  assert.deepEqual(result, [101]);
  assert.equal(core.outputs.prs, "[101]");
  assert.equal(sleepCalls[0], 30_000);
  assert.ok(core.infos.some((msg) => msg.includes("PR #106") && msg.includes("still unknown")));
});

test("discoverConflictingAutoPrs rejects non-numeric pr_number input", async () => {
  const core = makeCore();
  const result = await discoverConflictingAutoPrs({
    github: { rest: { pulls: {} } },
    context: makeContext("workflow_dispatch"),
    core,
    inputPrNumber: "123abc",
    sleep: async () => {},
  });

  assert.deepEqual(result, []);
  assert.match(core.failed, /Invalid pr_number input/);
});

test("resolveAutoPrLockfiles resolves pnpm-lock.yaml-only PR, skips multi-file conflict, and writes summary", async () => {
  const prs = {
    10: makePr({ number: 10, head: { ref: "sdkauto/one", sha: HEAD_SHA, repo: { full_name: BASE_REPO } } }),
    11: makePr({ number: 11, head: { ref: "sdkauto/two", sha: HEAD_SHA, repo: { full_name: BASE_REPO } } }),
  };

  const comments = [];
  const github = {
    rest: {
      pulls: {
        get: async ({ pull_number }) => ({ data: prs[pull_number] }),
      },
      issues: {
        createComment: async (params) => comments.push(params),
      },
    },
  };

  let activeBranch = "";
  const commands = [];
  const execFileSync = (cmd, args) => {
    commands.push([cmd, ...args]);
    if (cmd === "git" && args[0] === "checkout" && args[1] === "-B") {
      activeBranch = args[2];
      return "";
    }
    if (cmd === "git" && args[0] === "rev-parse") return `${HEAD_SHA}\n`;
    if (cmd === "git" && args[0] === "merge-base") throw new Error("not ancestor");
    if (cmd === "git" && args[0] === "merge" && args[1] === "--no-commit") {
      throw new Error("CONFLICT");
    }
    if (cmd === "git" && args[0] === "diff" && args.includes("--diff-filter=U")) {
      return activeBranch === "sdkauto/one"
        ? "pnpm-lock.yaml\n"
        : "pnpm-lock.yaml\nsdk/core/constants.ts\n";
    }
    if (cmd === "git" && args[0] === "ls-files") return "";
    if (cmd === "git" && args[0] === "diff" && args[1] === "--name-only") return "pnpm-lock.yaml\n";
    return "";
  };

  const core = makeCore();
  const results = await resolveAutoPrLockfiles({
    github,
    context: makeContext("workflow_dispatch"),
    core,
    prNumbers: [10, 11],
    execFileSync,
    readFileSync: () => "lockfileVersion: '9.0'\n",
  });

  assert.equal(core.failed, null);
  assert.equal(core.summaryWritten, true);
  assert.equal(core.summaryTable.length, 3);
  assert.equal(results[0].status, "✅ Resolved");
  assert.equal(results[1].status, "⏭️ Skipped");
  assert.match(results[1].details, /sdk\/core\/constants\.ts/);
  assert.equal(comments.length, 1);
  assert.equal(comments[0].issue_number, 10);
  assert.ok(
    commands.some(
      (c) => c[0] === "pnpm" && c.includes("--lockfile-only") && c.includes("--ignore-scripts"),
    ),
  );
  assert.ok(
    commands.some(
      (c) =>
        c[0] === "git" &&
        c[1] === "push" &&
        c[2] === `--force-with-lease=refs/heads/sdkauto/one:${HEAD_SHA}` &&
        c[4] === "HEAD:refs/heads/sdkauto/one",
    ),
  );
  assert.ok(
    !commands.some(
      (c) => c[0] === "git" && c[1] === "push" && c.includes("HEAD:refs/heads/sdkauto/two"),
    ),
  );
});

test("resolveAutoPrLockfiles fails job when conflict markers remain in pnpm-lock.yaml", async () => {
  const github = {
    rest: {
      pulls: {
        get: async () => ({ data: makePr({ number: 20 }) }),
      },
      issues: {
        createComment: async () => {
          throw new Error("should not comment on failure");
        },
      },
    },
  };

  const execFileSync = (cmd, args) => {
    if (cmd === "git" && args[0] === "rev-parse") return `${HEAD_SHA}\n`;
    if (cmd === "git" && args[0] === "merge-base") throw new Error("not ancestor");
    if (cmd === "git" && args[0] === "merge" && args[1] === "--no-commit") {
      throw new Error("CONFLICT");
    }
    if (cmd === "git" && args[0] === "diff" && args.includes("--diff-filter=U")) {
      return "pnpm-lock.yaml\n";
    }
    if (cmd === "git" && args[0] === "ls-files") return "";
    if (cmd === "git" && args[0] === "diff" && args[1] === "--name-only") return "pnpm-lock.yaml\n";
    return "";
  };

  const core = makeCore();
  const results = await resolveAutoPrLockfiles({
    github,
    context: makeContext("workflow_dispatch"),
    core,
    prNumbers: [20],
    execFileSync,
    readFileSync: () => "<<<<<<< HEAD\nfoo\n=======\nbar\n>>>>>>> origin/main\n",
  });

  assert.equal(results[0].status, "❌ Failed");
  assert.match(results[0].details, /Conflict markers remain/);
  assert.match(core.failed, /1 of 1 AutoPR\(s\) failed/);
});

test("resolveAutoPrLockfiles treats post-push comment error as non-fatal warning", async () => {
  const github = {
    rest: {
      pulls: {
        get: async () => ({ data: makePr({ number: 21 }) }),
      },
      issues: {
        createComment: async () => {
          throw new Error("other side closed");
        },
      },
    },
  };

  const execFileSync = (cmd, args) => {
    if (cmd === "git" && args[0] === "rev-parse") return `${HEAD_SHA}\n`;
    if (cmd === "git" && args[0] === "merge-base") throw new Error("not ancestor");
    if (cmd === "git" && args[0] === "merge" && args[1] === "--no-commit") {
      throw new Error("CONFLICT");
    }
    if (cmd === "git" && args[0] === "diff" && args.includes("--diff-filter=U")) {
      return "pnpm-lock.yaml\n";
    }
    if (cmd === "git" && args[0] === "ls-files") return "";
    if (cmd === "git" && args[0] === "diff" && args[1] === "--name-only") return "pnpm-lock.yaml\n";
    return "";
  };

  const core = makeCore();
  const results = await resolveAutoPrLockfiles({
    github,
    context: makeContext("workflow_dispatch"),
    core,
    prNumbers: [21],
    execFileSync,
    readFileSync: () => "lockfileVersion: '9.0'\n",
  });

  assert.equal(core.failed, null);
  assert.equal(results[0].status, "✅ Resolved");
  assert.match(results[0].details, /comment failed/);
  assert.ok(core.warnings.some((w) => w.includes("other side closed")));
});

test("findStaleCatalogPins detects stale catalog versions and missing peer packages while ignoring links", () => {
  const baseText = "importers:\n  existing: {}\n";
  const cases = [
    { name: "workspace link", pr: "link:../../core/provisioning-core", main: "1.0.0-beta.2", stale: false },
    { name: "workspace protocol", pr: "workspace:*", main: "1.0.0", stale: false },
    { name: "file protocol", pr: "file:../local", main: "1.0.0", stale: false },
    { name: "matching registry", pr: "1.0.0-beta.2", main: "1.0.0-beta.2", stale: false },
    { name: "stale registry", pr: "1.0.0-beta.1", main: "1.0.0-beta.2", stale: true },
    { name: "peer suffix", pr: "1.0.0(peer@2.0.0)", main: "2.0.0", stale: true },
    { name: "upstream workspace", pr: "1.0.0", main: "link:../local", stale: false },
  ];

  for (const catalog of ["default", "testing"]) {
    const specifier = catalog === "default" ? "'catalog:'" : "catalog:testing";
    for (const c of cases) {
      const headText = `importers:\n  existing: {}\n  sdk/test:\n    dependencies:\n      '@azure/provisioning-core':\n        specifier: ${specifier}\n        version: ${c.pr}\n`;
      const mainText = `catalogs:\n  ${catalog}:\n    '@azure/provisioning-core':\n      specifier: ^1.0.0\n      version: ${c.main}\nimporters:\n  existing: {}\npackages:\n  peer@2.0.0:\n    resolution: {integrity: test}\n`;
      const additions = getLockfileCatalogAdditions(baseText, headText);
      const pins = findStaleCatalogPins(
        additions,
        parseLockfileCatalogs(mainText),
        parseLockfilePackageVersions(mainText),
      );
      assert.equal(pins.length, c.stale ? 1 : 0, `${catalog}/${c.name}`);
      if (c.stale) {
        assert.equal(pins[0].name, "@azure/provisioning-core");
        assert.equal(pins[0].catalog, catalog);
        assert.equal(pins[0].mainVersion, c.main);
      }
    }
  }

  // Stale peer reference & multi-doc repeated packages sections
  const headPeerText = `importers:\n  sdk/test:\n    devDependencies:\n      vitest:\n        specifier: catalog:testing\n        version: 5.1.0(vite@8.3.7(@types/node@22.20.5))\n`;
  const mainPeerText = `packages:\n  '@types/node@22.20.5':\n    resolution: {integrity: test}\n---\ncatalogs:\n  testing:\n    vitest:\n      specifier: ^5.1.0\n      version: 5.1.0\nimporters: {}\npackages:\n  vite@8.3.8:\n    resolution: {integrity: test}\n`;
  const peerPins = findStaleCatalogPins(
    getLockfileCatalogAdditions(baseText, headPeerText),
    parseLockfileCatalogs(mainPeerText),
    parseLockfilePackageVersions(mainPeerText),
  );
  assert.equal(peerPins.length, 1);
  assert.deepEqual(peerPins[0], {
    name: "vite",
    catalog: "testing",
    prVersion: "8.3.7",
    mainVersion: "8.3.8",
  });

  // Up-to-date peer reference produces 0 stale pins
  const currentPeerPins = findStaleCatalogPins(
    getLockfileCatalogAdditions(baseText, headPeerText.replace("vite@8.3.7", "vite@8.3.8")),
    parseLockfileCatalogs(mainPeerText),
    parseLockfilePackageVersions(mainPeerText),
  );
  assert.equal(currentPeerPins.length, 0);
});

test("discoverConflictingAutoPrs detects non-conflicting stale lockfile PRs and reuses cache across runs", async () => {
  const baseLock = "importers:\n  existing: {}\n";
  const headLock = `importers:\n  existing: {}\n  sdk/new-pkg:\n    devDependencies:\n      vitest:\n        specifier: catalog:testing\n        version: 4.1.11\n`;
  const mainLockV1 = `catalogs:\n  testing:\n    vitest:\n      specifier: ^5.0.1\n      version: 5.0.1\nimporters:\n  existing: {}\npackages:\n  vitest@5.0.1:\n    resolution: {integrity: test}\n`;
  const mainLockV2 = mainLockV1.replaceAll("5.0.1", "5.0.2");

  const baseBlob = computeGitBlobSha(baseLock);
  const headBlob = computeGitBlobSha(headLock);
  const blobs = { [baseBlob]: baseLock, [headBlob]: headLock };
  const refToBlob = { mergebase1: baseBlob, [HEAD_SHA]: headBlob };

  const pr = makePr({ number: 201, mergeable: true, mergeable_state: "clean" });
  let compareCalls = 0;
  let blobCalls = 0;

  const github = {
    paginate: async () => [pr],
    rest: {
      pulls: { get: async () => ({ data: pr }) },
      repos: {
        getCommit: async () => ({ data: { sha: "mainsha1" } }),
        compareCommitsWithBasehead: async () => {
          compareCalls++;
          return { data: { merge_base_commit: { sha: "mergebase1" } } };
        },
        getContent: async ({ ref }) => ({ data: { sha: refToBlob[ref] } }),
      },
      git: {
        getBlob: async ({ file_sha }) => {
          blobCalls++;
          return { data: { content: Buffer.from(blobs[file_sha], "utf8").toString("base64") } };
        },
      },
    },
  };

  let savedCache = "";
  const core1 = makeCore();
  const res1 = await discoverConflictingAutoPrs({
    github,
    context: makeContext("workflow_dispatch"),
    core: core1,
    inputPrNumber: "",
    sleep: async () => {},
    lockfilePath: "pnpm-lock.yaml",
    cachePath: ".autopr-lockfile-cache.json",
    readFileSync: (p) => {
      if (p === "pnpm-lock.yaml") return mainLockV1;
      throw new Error("ENOENT");
    },
    writeFileSync: (_p, data) => {
      savedCache = data;
    },
    nowMs: 1_000_000,
  });

  assert.deepEqual(res1, [201]);
  assert.equal(core1.outputs.cache_dirty, "true");
  assert.equal(compareCalls, 1);
  assert.equal(blobCalls, 2);

  // Second run with a NEW main lockfile should reuse cached PR additions with 0 compare/blob calls
  const core2 = makeCore();
  const res2 = await discoverConflictingAutoPrs({
    github,
    context: makeContext("workflow_dispatch"),
    core: core2,
    inputPrNumber: "",
    sleep: async () => {},
    lockfilePath: "pnpm-lock.yaml",
    cachePath: ".autopr-lockfile-cache.json",
    readFileSync: (p) => (p === "pnpm-lock.yaml" ? mainLockV2 : savedCache),
    writeFileSync: () => {
      throw new Error("should not rewrite clean cache");
    },
    nowMs: 1_005_000,
  });

  assert.deepEqual(res2, [201]);
  assert.equal(core2.outputs.cache_dirty, "false");
  assert.equal(compareCalls, 1);
  assert.equal(blobCalls, 2);
});

test("resolveAutoPrLockfiles refreshes clean-merge stale lockfile and skips when pnpm makes no changes", async () => {
  const prs = {
    30: makePr({
      number: 30,
      mergeable: true,
      mergeable_state: "clean",
      head: { ref: "sdkauto/stale", sha: HEAD_SHA, repo: { full_name: BASE_REPO } },
    }),
    31: makePr({
      number: 31,
      mergeable: true,
      mergeable_state: "clean",
      head: { ref: "sdkauto/nochange", sha: HEAD_SHA, repo: { full_name: BASE_REPO } },
    }),
  };

  const comments = [];
  const github = {
    rest: {
      pulls: { get: async ({ pull_number }) => ({ data: prs[pull_number] }) },
      issues: { createComment: async (params) => comments.push(params) },
    },
  };

  let activeBranch = "";
  const commands = [];
  const execFileSync = (cmd, args) => {
    commands.push([cmd, ...args]);
    if (cmd === "git" && args[0] === "checkout" && args[1] === "-B") {
      activeBranch = args[2];
      return "";
    }
    if (cmd === "git" && args[0] === "rev-parse") return `${HEAD_SHA}\n`;
    if (cmd === "git" && args[0] === "merge-base") throw new Error("not ancestor");
    if (cmd === "git" && args[0] === "ls-files") return "";
    if (cmd === "git" && args[0] === "diff" && args[1] === "--name-only") {
      return activeBranch === "sdkauto/stale" ? "pnpm-lock.yaml\n" : "";
    }
    return "";
  };

  const core = makeCore();
  const results = await resolveAutoPrLockfiles({
    github,
    context: makeContext("workflow_dispatch"),
    core,
    prNumbers: [30, 31],
    execFileSync,
    readFileSync: () => "lockfileVersion: '9.0'\n",
  });

  assert.equal(core.failed, null);
  assert.equal(results[0].status, "✅ Resolved");
  assert.match(results[0].details, /refreshed stale/);
  assert.equal(results[1].status, "⏭️ Skipped");
  assert.match(results[1].details, /No pnpm-lock\.yaml changes/);
  assert.equal(comments.length, 1);
  assert.equal(comments[0].issue_number, 30);
  assert.match(comments[0].body, /refreshed stale/);
  assert.ok(
    commands.some(
      (c) =>
        c[0] === "git" &&
        c[1] === "push" &&
        c[2] === `--force-with-lease=refs/heads/sdkauto/stale:${HEAD_SHA}` &&
        c[4] === "HEAD:refs/heads/sdkauto/stale",
    ),
  );
  assert.ok(
    !commands.some(
      (c) => c[0] === "git" && c[1] === "push" && c.includes("HEAD:refs/heads/sdkauto/nochange"),
    ),
  );
});

test("buildSanitizedEnv strips token variables while preserving non-secret env", () => {
  const sanitized = buildSanitizedEnv({
    PATH: "/usr/bin",
    HOME: "/home/runner",
    AUTOPR_PUSH_TOKEN: "ghs_secret_app_token",
    PUSH_TOKEN: "ghs_secret_push_token",
    GITHUB_TOKEN: "ghs_secret_github_token",
    GH_TOKEN: "ghs_secret_gh_token",
    "INPUT_GITHUB-TOKEN": "ghs_secret_input_github_token",
    ACTIONS_RUNTIME_TOKEN: "eyJ_runtime",
    ACTIONS_ID_TOKEN_REQUEST_TOKEN: "eyJ_oidc_token",
    ACTIONS_ID_TOKEN_REQUEST_URL: "https://pipelines.actions.githubusercontent.com/oidc",
  });

  assert.equal(sanitized.PATH, "/usr/bin");
  assert.equal(sanitized.HOME, "/home/runner");
  assert.equal(sanitized.AUTOPR_PUSH_TOKEN, undefined);
  assert.equal(sanitized.PUSH_TOKEN, undefined);
  assert.equal(sanitized.GITHUB_TOKEN, undefined);
  assert.equal(sanitized.GH_TOKEN, undefined);
  assert.equal(sanitized["INPUT_GITHUB-TOKEN"], undefined);
  assert.equal(sanitized.ACTIONS_RUNTIME_TOKEN, undefined);
  assert.equal(sanitized.ACTIONS_ID_TOKEN_REQUEST_TOKEN, undefined);
  assert.equal(sanitized.ACTIONS_ID_TOKEN_REQUEST_URL, undefined);
});

test("buildGitAuthEnv scopes extraheader to server URL, preserves existing GIT_CONFIG entries, and handles empty token", () => {
  const expectedHeader = `AUTHORIZATION: basic ${Buffer.from("x-access-token:ghs_tok123", "utf8").toString("base64")}`;

  const authEnv = buildGitAuthEnv(
    {
      PATH: "/usr/bin",
      PUSH_TOKEN: "ghs_tok123",
      GIT_CONFIG_COUNT: "1",
      GIT_CONFIG_KEY_0: "core.autocrlf",
      GIT_CONFIG_VALUE_0: "false",
    },
    "ghs_tok123",
    "https://github.com///",
  );

  assert.equal(authEnv.PUSH_TOKEN, undefined);
  assert.equal(authEnv.GIT_CONFIG_COUNT, "2");
  assert.equal(authEnv.GIT_CONFIG_KEY_0, "core.autocrlf");
  assert.equal(authEnv.GIT_CONFIG_VALUE_0, "false");
  assert.equal(authEnv.GIT_CONFIG_KEY_1, "http.https://github.com/.extraheader");
  assert.equal(authEnv.GIT_CONFIG_VALUE_1, expectedHeader);

  const noTokenEnv = buildGitAuthEnv({ PATH: "/usr/bin", PUSH_TOKEN: "stale" }, "");
  assert.equal(noTokenEnv.PUSH_TOKEN, undefined);
  assert.equal(noTokenEnv.GIT_CONFIG_COUNT, undefined);
});

test("resolveAutoPrLockfiles isolates push token to git fetch/push and strips secrets from pnpm", async () => {
  const github = {
    rest: {
      pulls: { get: async () => ({ data: makePr({ number: 40 }) }) },
      issues: { createComment: async () => ({}) },
    },
  };

  const calls = [];
  const execFileSync = (cmd, args, options) => {
    calls.push({ cmd, args, env: options?.env || {} });
    if (cmd === "git" && args[0] === "rev-parse") return `${HEAD_SHA}\n`;
    if (cmd === "git" && args[0] === "merge-base") throw new Error("not ancestor");
    if (cmd === "git" && args[0] === "merge" && args[1] === "--no-commit") {
      throw new Error("CONFLICT");
    }
    if (cmd === "git" && args[0] === "diff" && args.includes("--diff-filter=U")) {
      return "pnpm-lock.yaml\n";
    }
    if (cmd === "git" && args[0] === "ls-files") return "";
    if (cmd === "git" && args[0] === "diff" && args[1] === "--name-only") return "pnpm-lock.yaml\n";
    return "";
  };

  const core = makeCore();
  const results = await resolveAutoPrLockfiles({
    github,
    context: makeContext("workflow_dispatch"),
    core,
    prNumbers: [40],
    pushToken: "ghs_app_push_token",
    serverUrl: "https://github.com",
    env: {
      PATH: "/usr/bin",
      AUTOPR_PUSH_TOKEN: "ghs_app_push_token",
      PUSH_TOKEN: "ghs_app_push_token",
      GITHUB_TOKEN: "ghs_default_token",
      GH_TOKEN: "ghs_cli_token",
      "INPUT_GITHUB-TOKEN": "ghs_input_token",
      ACTIONS_ID_TOKEN_REQUEST_TOKEN: "eyJ_oidc_token",
      ACTIONS_ID_TOKEN_REQUEST_URL: "https://pipelines.actions.githubusercontent.com/oidc",
    },
    execFileSync,
    readFileSync: () => "lockfileVersion: '9.0'\n",
  });

  assert.equal(core.failed, null);
  assert.equal(results[0].status, "✅ Resolved");

  const expectedHeader = `AUTHORIZATION: basic ${Buffer.from("x-access-token:ghs_app_push_token", "utf8").toString("base64")}`;

  const pnpmCall = calls.find((c) => c.cmd === "pnpm");
  assert.ok(pnpmCall, "expected pnpm install call");
  assert.equal(pnpmCall.env.AUTOPR_PUSH_TOKEN, undefined);
  assert.equal(pnpmCall.env.PUSH_TOKEN, undefined);
  assert.equal(pnpmCall.env.GITHUB_TOKEN, undefined);
  assert.equal(pnpmCall.env.GH_TOKEN, undefined);
  assert.equal(pnpmCall.env["INPUT_GITHUB-TOKEN"], undefined);
  assert.equal(pnpmCall.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN, undefined);
  assert.equal(pnpmCall.env.ACTIONS_ID_TOKEN_REQUEST_URL, undefined);
  assert.equal(pnpmCall.env.GIT_CONFIG_COUNT, undefined);
  assert.equal(pnpmCall.env.GIT_CONFIG_VALUE_0, undefined);

  const authCalls = calls.filter((c) => c.cmd === "git" && (c.args[0] === "fetch" || c.args[0] === "push"));
  assert.equal(authCalls.length, 2);
  for (const call of authCalls) {
    assert.equal(call.env.GIT_CONFIG_COUNT, "1");
    assert.equal(call.env.GIT_CONFIG_KEY_0, "http.https://github.com/.extraheader");
    assert.equal(call.env.GIT_CONFIG_VALUE_0, expectedHeader);
    assert.equal(call.env.PUSH_TOKEN, undefined);
    assert.equal(call.env.AUTOPR_PUSH_TOKEN, undefined);
  }

  const nonAuthCalls = calls.filter(
    (c) => !(c.cmd === "git" && (c.args[0] === "fetch" || c.args[0] === "push")),
  );
  for (const call of nonAuthCalls) {
    assert.equal(call.env.GIT_CONFIG_COUNT, undefined);
    assert.equal(call.env.PUSH_TOKEN, undefined);
    assert.equal(call.env.AUTOPR_PUSH_TOKEN, undefined);
  }
});
