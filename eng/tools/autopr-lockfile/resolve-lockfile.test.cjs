// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const assert = require("node:assert/strict");
const { test } = require("node:test");
const {
  ALLOWED_AUTHOR,
  discoverConflictingAutoPrs,
  escapeHtml,
  getIneligibilityReason,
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
  assert.ok(commands.some((c) => c[0] === "git" && c[1] === "push" && c[3] === "HEAD:refs/heads/sdkauto/one"));
  assert.ok(!commands.some((c) => c[0] === "git" && c[1] === "push" && c[3] === "HEAD:refs/heads/sdkauto/two"));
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
