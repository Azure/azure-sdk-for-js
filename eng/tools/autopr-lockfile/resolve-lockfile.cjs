// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const childProcess = require("node:child_process");
const fs = require("node:fs");

const ALLOWED_AUTHOR = "azure-sdk-automation[bot]";
const ALLOWED_BRANCH_PREFIX = "sdkauto/";
const ALLOWED_BASE_BRANCH = "main";
const PUSH_RECOMPUTE_DELAY_MS = 30_000;
const MERGEABLE_RETRY_DELAY_MS = 2_000;
const MERGEABLE_MAX_ATTEMPTS = 3;

const defaultSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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

async function discoverConflictingAutoPrs({
  github,
  context,
  core,
  inputPrNumber = process.env.INPUT_PR_NUMBER || "",
  sleep = defaultSleep,
}) {
  const baseRepo = `${context.repo.owner}/${context.repo.repo}`;
  const prNumberInput = String(inputPrNumber).trim();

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
      return [];
    }
    if (pr.mergeable_state !== "dirty") {
      core.info(
        `PR #${prNumber} mergeable_state is '${pr.mergeable_state}' (not dirty) — skipping`,
      );
      core.setOutput("prs", "[]");
      return [];
    }
    core.info(`Selected PR #${prNumber} (${pr.head.ref})`);
    core.setOutput("prs", JSON.stringify([prNumber]));
    return [prNumber];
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

  const dirtyPrs = [];
  for (const candidate of candidates) {
    const pr = await getPrWithMergeState(github, context, candidate.number, sleep);
    if (pr.mergeable_state === "dirty") {
      core.info(`Queueing conflicting AutoPR #${pr.number} (${pr.head.ref})`);
      dirtyPrs.push(pr.number);
    } else if (pr.mergeable === null || pr.mergeable_state === "unknown") {
      core.info(`PR #${pr.number} mergeable_state is still unknown after retries — skipping`);
    }
  }

  core.info(`Selected ${dirtyPrs.length} conflicting AutoPR(s): ${JSON.stringify(dirtyPrs)}`);
  core.setOutput("prs", JSON.stringify(dirtyPrs));
  return dirtyPrs;
}

async function resolveAutoPrLockfiles({
  github,
  context,
  core,
  prNumbers = JSON.parse(process.env.PRS_JSON || "[]"),
  execFileSync = childProcess.execFileSync,
  readFileSync = fs.readFileSync,
}) {
  const baseRepo = `${context.repo.owner}/${context.repo.repo}`;

  const runCapture = (cmd, args) =>
    execFileSync(cmd, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

  const runStream = (cmd, args) => execFileSync(cmd, args, { stdio: "inherit" });

  const resetWorktree = () => {
    try {
      execFileSync("git", ["merge", "--abort"], { stdio: "ignore" });
    } catch {
      // No merge in progress.
    }
    execFileSync("git", ["checkout", "--detach", "--force", `origin/${ALLOWED_BASE_BRANCH}`], {
      stdio: "ignore",
    });
    execFileSync("git", ["clean", "-fdx"], { stdio: "ignore" });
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
      runStream("git", [
        "fetch",
        "--no-tags",
        "origin",
        `refs/heads/${prBranch}:refs/remotes/origin/${prBranch}`,
      ]);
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

      let mergeHadConflict = false;
      try {
        runStream("git", ["merge", "--no-commit", "--no-ff", `origin/${ALLOWED_BASE_BRANCH}`]);
      } catch {
        mergeHadConflict = true;
      }

      if (!mergeHadConflict) {
        core.info("No merge conflicts detected — aborting uncommitted merge and skipping");
        results.push({ prNumber, prBranch, status: "⏭️ Skipped", details: "No merge conflicts" });
        continue;
      }

      const conflictedFiles = runCapture("git", ["diff", "--name-only", "--diff-filter=U"]);
      if (conflictedFiles !== "pnpm-lock.yaml") {
        core.info(
          `Conflicts exist outside pnpm-lock.yaml; manual resolution required:\n${conflictedFiles}`,
        );
        const fileList = conflictedFiles.split(/\r?\n/).filter(Boolean).join(", ") || "none";
        results.push({
          prNumber,
          prBranch,
          status: "⏭️ Skipped",
          details: `Conflicts outside pnpm-lock.yaml: ${fileList}`,
        });
        continue;
      }

      core.info("Only pnpm-lock.yaml has merge conflicts; regenerating from main's lockfile");
      runStream("git", ["checkout", `origin/${ALLOWED_BASE_BRANCH}`, "--", "pnpm-lock.yaml"]);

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
      if (unstagedFiles && unstagedFiles !== "pnpm-lock.yaml") {
        throw new Error(
          `Unexpected files modified during lockfile regeneration: ${unstagedFiles}`,
        );
      }

      const lockfileContent = readFileSync("pnpm-lock.yaml", "utf8");
      if (/^(<<<<<<<|=======|>>>>>>>)/m.test(lockfileContent)) {
        throw new Error("Conflict markers remain in pnpm-lock.yaml");
      }

      runStream("git", ["add", "pnpm-lock.yaml"]);
      runStream("git", [
        "commit",
        "-m",
        `Merge branch '${ALLOWED_BASE_BRANCH}' into ${prBranch} and resolve pnpm-lock.yaml conflict`,
      ]);
      runStream("git", ["push", "origin", `HEAD:refs/heads/${prBranch}`]);

      let details = "Merged `main` and regenerated `pnpm-lock.yaml`";
      try {
        await github.rest.issues.createComment({
          ...context.repo,
          issue_number: prNumber,
          body: "✅ Automatically merged `main` and resolved the `pnpm-lock.yaml` merge conflict.",
        });
      } catch (commentErr) {
        const commentMsg = commentErr instanceof Error ? commentErr.message : String(commentErr);
        core.warning(`Resolved PR #${prNumber}, but failed to post confirmation comment: ${commentMsg}`);
        details = "Merged `main` and regenerated `pnpm-lock.yaml` (comment failed)";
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
  discoverConflictingAutoPrs,
  escapeHtml,
  getIneligibilityReason,
  resolveAutoPrLockfiles,
};
