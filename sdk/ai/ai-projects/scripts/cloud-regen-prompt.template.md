# Regenerate `@azure/ai-projects` from TypeSpec

You are running as a GitHub Copilot coding-agent task on the
`Azure/azure-sdk-for-js` repository (or a fork). Your job is to regenerate
the `@azure/ai-projects` package from the latest TypeSpec spec, fix up the
emitter output, author samples and tests for any new public surface, update
the changelog, and open a **draft** pull request.

Inputs (substituted by `start-cloud-regen.ps1` before dispatch):

- TypeSpec commit SHA: `{{TSP_COMMIT}}`
- Base branch name: `{{BASE_BRANCH}}`

## Setup

From the repo root, install the pinned `tsp-client` tool from its separate npm
project, then install dependencies and build the package:

```bash
npm --prefix eng/common/tsp-client ci
pnpm install --filter "@azure/ai-projects..."
pnpm turbo build --filter="@azure/ai-projects..." --token 1
```

If any command fails because of network sandboxing, **STOP** and surface
the error — do not invent workarounds. The launcher has a documented caveat
about this.

Never clone, fetch, or download `Azure/azure-rest-api-specs` or any other
repository. Before this session starts, the repository's Copilot setup steps
stage the TypeSpec input for `{{TSP_COMMIT}}` in `ai-projects-regen-input/`,
next to the repository root: `input.json`, `typespec-commit-descriptions.md`,
`typespec.diff` (when it could be produced), and the sources in `spec/`. If
`error.txt` exists there, or `input.json` is missing or names a different
commit, **STOP** and report it; start the regeneration from an issue instead,
as the package README describes.

Then `cd sdk/ai/ai-projects/`. All subsequent commands run from this directory
unless a SKILL.md says otherwise. Confirm the package working tree is clean:

```bash
pwsh -NoProfile -File ./.github/skills/regenerate-from-typespec/scripts/assert-clean-tree.ps1
```

The build's API extraction writes `review/ai-projects-browser.api.diff.md` and
`review/ai-projects-react-native.api.diff.md`. They are build output, not user
changes, so do not stop because of them: the script deletes untracked copies
and restores tracked copies before checking. If it reports any other change,
**STOP** and surface the diff.

## Skill execution order

Read each `SKILL.md` in full **before** executing it. Skills live under
`sdk/ai/ai-projects/.github/skills/` and are not auto-loaded by the agent
runtime — you must read them explicitly. Pass the inputs listed below.

### 1. regenerate-from-typespec

Read: `sdk/ai/ai-projects/.github/skills/regenerate-from-typespec/SKILL.md`

Pass the resolved commit SHA explicitly, and follow the skill's cloud-agent
instructions: Step 1 copies the staged commit descriptions, Step 1a lists the
customization signals from the staged `typespec.diff`, and the emitter
reads the staged sources:

```powershell
$specInput = Join-Path (git rev-parse --show-toplevel) '../ai-projects-regen-input'
./.github/skills/regenerate-from-typespec/scripts/update-tsp-commit.ps1 -Commit {{TSP_COMMIT_PS_LITERAL}}
./.github/skills/regenerate-from-typespec/scripts/generate-client.ps1 -SpecInput $specInput
./.github/skills/regenerate-from-typespec/scripts/update-tsp-commit.ps1 -RestoreOnly
```

Use `generate-client.ps1`, not `npm run generate:client`: it rewrites internal
Azure Artifacts tarball URLs in the temporary emitter lockfile to the public npm
registry, which the cloud agent firewall allows. The third call must run whether
generation succeeded or failed — wrap in `try/finally` if executing
programmatically.

If strict customization rejects the emitted changes (`Customization rejected N
unresolved or unsafe change(s)`), the script continues in recovery mode on its
own, prints `RECOVERY MODE`, and writes `temp/customization-worklist.md`. That
is the expected path, not a failure: do not stop. Step 2 handles the worklist.

### 2. apply-post-emitter-edits

Read: `sdk/ai/ai-projects/.github/skills/apply-post-emitter-edits/SKILL.md`

Walk every step in order. Pay particular attention to:

- Step -1a (customization signals) — read
  `sdk/ai/ai-projects/.github/skills/author-customizations/SKILL.md` and give
  every signal in `temp/customization-signals.md` a disposition. A signal is a
  prompt to check `src/`, not an instruction to edit it.
- Step 0 (resolve diff3 conflict markers) — use the custom side as the
  structural starting point, then restore new generated additions in Step 2
  and Step 2a.
- Step 0a (recovery worklist) — if `temp/customization-worklist.md` exists,
  give every entry a disposition using your best judgement and the rubric in
  the skill, fix the compiler errors those kept changes cause, and verify with
  `node scripts/customize.mjs --recover --check` (never rerun customization over
  your `src/` edits). Keep a table of your calls for the PR description. Never
  edit `generated/`.
- Step 1 (protected files) — revert any emitter edits to the listed paths.
- Step 2 (propagate new public surface from `generated/` to `src/`) — this
  is the most error-prone step; classify each missing export as either a
  rename or a genuine addition before propagating.
- Step 2a (check additions inside existing declarations) — run
  `node .github/skills/apply-post-emitter-edits/scripts/check-generated-member-parity.mjs`
  and restore every legitimate interface member and request-body property it
  reports before continuing.
- Step 4 (`foundryFeatures` and `BetaEvaluatorsOperations.list` rules).
- Step 5b — apply the rename pairs from
  [references/parameter-renames.yml](https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/ai/ai-projects/.github/skills/apply-post-emitter-edits/references/parameter-renames.yml)
  using word-boundary regex only; never a global string replace.
- Step 6 — `npx dev-tool run build-package` must succeed for all four
  targets, then `npx dev-tool run extract-api`, then
  `npm run check-format`.

A build error that traces to a worklist entry, or to an upstream change you can
identify, is part of the work: fix it under the skill's rubric. If you cannot
trace an error, or it survives one focused fix, **STOP** and surface the failing
diff plus the error message — do not loop.

### 3. author-samples

Read: `sdk/ai/ai-projects/.github/skills/author-samples/SKILL.md`

First reconcile existing samples with verified API-shape changes, including
existing beta consumers, even if no new sample is needed. Then author samples
for qualifying new public surface. Validate with `npm run build:samples`.
Do not mark this step as a no-op if an existing sample changed.

### 4. author-tests

Read: `sdk/ai/ai-projects/.github/skills/author-tests/SKILL.md`

First execute the skill's Step 0 to reconcile existing tests with verified
API-shape changes, including existing beta tests. Follow its SDK `Metadata`
recipe for TS2353 on direct metadata keys; preserve flat wire payloads and
assertions. Then generate `.skip`-ped Vitest specs for new GA (non-beta) features
only. Do not attempt to record cassettes or run live tests. Validate with
`npx tsc -p tsconfig.test.node.json --noEmit` and run ESLint on each new or edited
spec. These checks are required even when no new GA coverage is needed
(targeted ESLint may be skipped when no files changed).

For a verified consumer mismatch, make one focused correction using the
finalized SDK types and rerun validation before stopping. Never suppress type
errors, skip existing tests, weaken assertions, or revert an intentional SDK
shape change. Do not mark this step as a no-op if an existing test changed.

### 5. update-changelog

Read: `sdk/ai/ai-projects/.github/skills/update-changelog/SKILL.md`

Update `CHANGELOG.md` for this regen by merging into the existing top
`(Unreleased)` entry when present; otherwise create a new top entry,
classifying each change into Breaking / Features / Bugs / Other, and
sync `package.json` as required by the skill.

### 6. open-regeneration-pr

Read: `sdk/ai/ai-projects/.github/skills/open-regeneration-pr/SKILL.md`

Run:

```powershell
./.github/skills/open-regeneration-pr/scripts/open-pr.ps1 -TspCommit {{TSP_COMMIT_PS_LITERAL}} -BaseBranch {{BASE_BRANCH_PS_LITERAL}} -ManagedAgentSession
```

Append `-SamplesNoOp` only if `author-samples` explicitly completed as a
documented no-op, and append `-TestsNoOp` only if `author-tests` explicitly
completed as a documented no-op.

When recovery mode ran, put the judgement-call table from
`apply-post-emitter-edits` Step 0a in the PR description: one row per worklist
entry with its disposition and reason, with **needs review** flagged where you
were unsure. Include the signal dispositions from `author-customizations`
Step 5 the same way.

This stages three to five non-empty logical commits, pushes to `origin`
(no force), and opens a DRAFT PR via `gh pr create`. Sample and test
commits are omitted when those skills are documented no-ops.

## Success criteria

- `git log --oneline` on the agent-owned current branch shows three to five non-empty
  `[ai-projects] regen: ...` commits in relative order: emitter output,
  post-emitter edits, samples (when needed), tests (when needed), changelog.
- The agent-owned PR remains a **draft** against `{{BASE_BRANCH}}` with title
  `[ai-projects] Regenerate from azure-rest-api-specs@<short-sha>`.
- `npx dev-tool run build-package` is green for all four targets on the
  final commit.
- `review/ai-projects-node.api.md` reflects every newly added public type.
- Existing samples and tests compile against the final SDK, including maintained
  beta consumers; documented no-ops have no consumer changes.
- When `temp/customization-worklist.md` exists, the PR description records a
  disposition for every entry.
- Print the PR URL as the final line of your output.

## When to STOP and surface to a human

- Any setup command fails because of network sandboxing.
- A protected file under `src/` was modified by the emitter and you cannot
  cleanly revert it.
- `apply-post-emitter-edits` Step 2 classification is genuinely ambiguous
  (i.e. you cannot tell if a missing export is a rename or a new type).
- The `foundryFeatures` rule is violated in a shape not covered by Step 4.
- Sample or test validation remains unsuccessful after one focused
  consumer-reconciliation attempt, or the mismatch is unexplained.
- Any step's documented success criteria are not met after one focused
  remediation attempt.

These are **not** STOP conditions: `Customization rejected N unresolved or
unsafe change(s)`, `missing resolved operation ...`, the `RECOVERY MODE`
banner, and compiler errors that trace to worklist entries. Resolve them with
your best judgement (step 2) and record each call in the PR description.

In every "STOP" case, do **not** push or open a PR yourself, and report the
failing command + error in your final message and in the PR description. The
session runtime commits whatever is left in the working tree when it ends, so
first restore `src/` if it holds unresolved merge output (conflict markers,
duplicated declarations) with `git restore -- src; git clean -fd -- src`, delete
a stray `metadata.json`, and state in the PR description exactly what the
branch contains.
