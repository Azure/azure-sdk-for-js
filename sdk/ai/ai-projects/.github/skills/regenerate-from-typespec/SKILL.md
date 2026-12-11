---
name: regenerate-from-typespec
description: "Regenerate the @azure/ai-projects client from the latest TypeSpec commit on Azure/azure-rest-api-specs. Use when refreshing emitted code, bumping the pinned tsp-location commit, running tsp-client update, or pulling in upstream Foundry spec changes. Handles the rename dance between tsp-location.saved.yaml and tsp-location.yaml, and captures upstream commit descriptions for post-merge validation."
---

# Regenerate ai-projects from TypeSpec

## When to Use

- You need to pull the newest TypeSpec changes from `Azure/azure-rest-api-specs` into this package.
- The pinned commit in `tsp-location.saved.yaml` is stale and you want to re-emit the generated client.
- Someone asks to "regen from TypeSpec", "bump the spec commit", "run tsp-client update", or similar.

## Inputs

| Name                     | Default                                | Description                                                                                           |
| ------------------------ | -------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `branch`                 | `feature/foundry-release`              | Branch on `Azure/azure-rest-api-specs` to read the latest commit from.                                |
| `commit`                 | _(none)_                               | Optional explicit commit SHA. If provided, skip the `git ls-remote` lookup.                           |
| `commitDescriptionsPath` | `temp/typespec-commit-descriptions.md` | File to write upstream commit subjects and bodies for the old-exclusive/new-inclusive TypeSpec range. |

## Prerequisites

- `git` on PATH.
- `npm` on PATH.
- The pinned `@azure-tools/typespec-client-generator-cli` (provides `tsp-client`) must be installed from its separate npm project. From the repository root, run `npm --prefix eng/common/tsp-client ci` if it is not already installed. The generation script invokes it with `npm --prefix ... exec`, so it does not need to be on `PATH`.
- The TypeSpec sources for the target commit. Locally, Step 1 and `tsp-client sync` in Step 3 clone the public `Azure/azure-rest-api-specs` repository. The Copilot cloud agent must not clone or fetch other repositories. Before a cloud session starts, the repository's Copilot setup steps run [scripts/stage-spec-input.ps1](./scripts/stage-spec-input.ps1), which writes the sources, the commit descriptions, and `input.json` to `ai-projects-regen-input/` next to the repository root. It stages the directories that `tsp-location` lists and any additional directories that the target `tspconfig.yaml` declares. In the cloud agent, use that staged input as Step 1 and Step 3 describe, and never clone.
- **Clean working tree under `sdk/ai/ai-projects/`.** `dev-tool customization apply` does a 3-way merge against the committed `generated/` baseline; running it on a tree with uncommitted changes from a prior failed regen produces silently-incorrect output (e.g. new model types from upstream do not get propagated into `src/`). Verify with `git status -- sdk/ai/ai-projects/` and revert any leftover changes before proceeding. After a package build, run `scripts/assert-clean-tree.ps1` from `sdk/ai/ai-projects/` instead: it restores tracked browser and react-native API diff reports under `review/`, removes only untracked copies, and fails on anything else. Keep the tracked reports when publishing regenerated API changes.

## Procedure

Run from the package root: `sdk/ai/ai-projects/`.

### Step 1: Capture the current and target commits

Before mutating `tsp-location.saved.yaml`, capture the currently pinned commit and resolve the target commit. Then fetch enough `Azure/azure-rest-api-specs` history to write the commit subjects and bodies from the commit after the current hash through the target hash, inclusive. Use this artifact later to verify that the SDK code after emitter merge adheres to the upstream change descriptions.

```powershell
$currentCommit = (Select-String -Path tsp-location.saved.yaml -Pattern '^commit:\s*(\S+)' | ForEach-Object { $_.Matches[0].Groups[1].Value })
$targetCommit = ./.github/skills/regenerate-from-typespec/scripts/update-tsp-commit.ps1 -ResolveOnly -Branch feature/foundry-release
$commitDescriptionsPath = 'temp/typespec-commit-descriptions.md'

$specRepo = Join-Path $env:TEMP 'azure-rest-api-specs-foundry'
if (-not (Test-Path $specRepo)) {
	git clone --filter=blob:none --no-checkout https://github.com/Azure/azure-rest-api-specs.git $specRepo
}
git -C $specRepo fetch --filter=blob:none --no-tags origin feature/foundry-release

New-Item -ItemType Directory -Force (Split-Path $commitDescriptionsPath) | Out-Null
git -C $specRepo log --reverse --format='commit %H%nsubject: %s%n%n%b%n---' "$currentCommit..$targetCommit" > $commitDescriptionsPath
if (-not (Get-Content $commitDescriptionsPath -Raw).Trim()) {
	throw "No upstream commit descriptions found for range $currentCommit..$targetCommit"
}
```

With an explicit commit, set `$targetCommit = '<40-char-sha>'` instead of using `-ResolveOnly`. If `git log` returns no commits, stop and verify that `$currentCommit` is an ancestor of `$targetCommit` on the selected TypeSpec branch; do not proceed with an empty commit-description artifact unless the user explicitly confirms the hashes are intentionally identical.

In the Copilot cloud agent, the target commit is always explicit. Do not clone or fetch `Azure/azure-rest-api-specs`, and do not use `-ResolveOnly`, which queries it. Check the staged input and copy its commit descriptions instead:

```powershell
$specInput = Join-Path (git rev-parse --show-toplevel) '../ai-projects-regen-input'
if (Test-Path (Join-Path $specInput 'error.txt')) {
	throw "Staging the TypeSpec input failed: $(Get-Content (Join-Path $specInput 'error.txt') -Raw)"
}
$staged = Get-Content (Join-Path $specInput 'input.json') -Raw | ConvertFrom-Json
if ($staged.commit -ne $targetCommit -or $staged.baseCommit -ne $currentCommit) {
	throw "The staged TypeSpec input covers $($staged.baseCommit)..$($staged.commit), not $currentCommit..$targetCommit"
}
New-Item -ItemType Directory -Force (Split-Path $commitDescriptionsPath) | Out-Null
Copy-Item (Join-Path $specInput 'typespec-commit-descriptions.md') $commitDescriptionsPath
```

If the staged input is missing or does not match, stop and report it. Do not clone the spec repository instead.

### Step 2: Apply the target commit

Invoke the bundled script. It (a) resolves the latest commit hash for `branch` (or accepts an explicit `-Commit`), (b) renames `tsp-location.saved.yaml` → `tsp-location.yaml`, and (c) rewrites the `commit:` field in place.

```powershell
./.github/skills/regenerate-from-typespec/scripts/update-tsp-commit.ps1 -Branch feature/foundry-release
# or, with an explicit commit:
./.github/skills/regenerate-from-typespec/scripts/update-tsp-commit.ps1 -Commit <40-char-sha>
```

See [scripts/update-tsp-commit.ps1](./scripts/update-tsp-commit.ps1).

### Step 3: Run the emitter

In the Copilot cloud agent, pass the staged input with `-SpecInput`. `tsp-client sync` then copies those sources (`--local-spec-repo`) instead of cloning, after the script checks that their commit and directory match `tsp-location.yaml`.

```powershell
./.github/skills/regenerate-from-typespec/scripts/generate-client.ps1
# In the Copilot cloud agent:
./.github/skills/regenerate-from-typespec/scripts/generate-client.ps1 -SpecInput $specInput
```

See [scripts/generate-client.ps1](./scripts/generate-client.ps1). It is equivalent to `npm run generate:client` (`tsp-client update -d` followed by the customization steps), but invokes the separately pinned CLI with `npm --prefix eng/common/tsp-client exec` and runs `tsp-client sync` and `tsp-client generate` separately. Between them, it rewrites Azure Artifacts tarball URLs (`https://<host>/.../_packaging/<feed>/npm/registry/`) in the temporary `TempTypeSpecFiles/package-lock.json` to `https://registry.npmjs.org/`. The committed `eng/emitter-package-lock.json` can pin internal feeds such as `ms-feed-25.pkgs.visualstudio.com`, which the Copilot cloud agent firewall cannot resolve (`npm ci` fails with `ENOTFOUND`). Integrity hashes are unchanged, so npm still verifies every tarball, and the repository lockfile is never modified. Always use this script rather than `npm run generate:client` in the cloud agent. If it reports a remaining non-public host, stop and report it.

The script also keeps `additionalDirectories` in step with the target spec. `tsp-client sync` copies only the directories that `tsp-location.yaml` lists, but the SDK pipelines' `tsp-client init` reads them from the target `tspconfig.yaml`. So the target spec can import a directory that the pin doesn't list yet, which fails with `import-not-found`. After the first sync, the script adds each directory that the target `tspconfig.yaml` declares and `tsp-location.yaml` lacks, prints them, and syncs again. They stay in `tsp-location.saved.yaml` and belong in the emitter output. `npm run generate:client` doesn't do this. With `-SpecInput`, if the staged snapshot lacks such a directory, the script stops before generating: restage the commit rather than cloning.

After emission, the script runs the strict customization steps in the same order as `npm run generate:client`: the generic customization merge (`dev-tool customization apply -s ./generated -t ./src`), the guarded package resolver (`scripts/customize.mjs`) before formatting, and validation of the formatted result (`scripts/customize.mjs --check`). Customization runs only locally: the package intentionally defines no `customize` script, so the SDK Generation and SDK Validation pipelines, which run `npm run --if-present customize`, skip it. Customization does not run `npm run post-emitter`. The next skill (`apply-post-emitter-edits`) audits the resulting working-tree diff and handles unresolved per-rule fixes. There is no `incoming/` snapshot.

**A customization rejection is not a stop condition.** The resolver is strict by default: it exits nonzero and writes nothing when it cannot merge an emitted change with a customization. `generate-client.ps1` handles that itself. After the strict run fails, it reruns customization in recovery mode, formats, validates the result, prints a `RECOVERY MODE` banner, and exits 0. Recovery keeps the customized code for every change it could not merge and records each one in `temp/customization-worklist.md`. The earlier `Customization rejected N unresolved or unsafe change(s)` output, the banner, and the worklist are the expected path, not a failure. Continue with Step 4, then hand off to `apply-post-emitter-edits` and follow its "Step 0a" worklist procedure. Verify later with `node scripts/customize.mjs --recover --check` (strict without `--recover`, because it re-plans from the committed baseline), and never rerun the customization steps or a non-check `customize.mjs` over edited `src/`.

The script does not attempt recovery when `src/` already had uncommitted changes (recovery rewrites `src/` from the committed baseline), and `-Strict` disables recovery for a maintainer who wants the hard stop. Both exit nonzero. For dirty `src/`, restore it as the message says and rerun. If recovery itself fails, the diagnostics name a plan or guard failure rather than a merge conflict. The script then restores `src/` to the committed state, so the unresolved output of the generic merge that ran first is not left behind (a managed session publishes whatever remains in its working tree). Follow the guidance in `apply-post-emitter-edits` Step 0a and stop only as that skill and the calling workflow allow. See the [resolver workflow](../../../scripts/customization/README.md#recovery-mode) for what recovery does and does not hold.

In particular, a removed module containing custom-only declarations can reject
recovery before any worklist is written. Successful emission does not mean the move
was mirrored into `src/`. Preserve the emitted tree and use the clean pre-regeneration
baseline to follow
[`apply-post-emitter-edits` Step 0b](../apply-post-emitter-edits/SKILL.md#step-0b-mirror-verified-operation-group-relocations);
do not rerun the emitter or discard the custom helper to bypass the diagnostic.

### Step 4: Restore the saved-yaml filename

This MUST run whether Step 3 succeeded or failed.

```powershell
./.github/skills/regenerate-from-typespec/scripts/update-tsp-commit.ps1 -RestoreOnly
```

The script wraps Step 2's edits in a `try/finally` when invoked normally, but if you ran the emitter in a separate shell, call it again with `-RestoreOnly` to put `tsp-location.yaml` back to `tsp-location.saved.yaml`.

### Step 5: Verify

- `tsp-location.saved.yaml` exists, `tsp-location.yaml` does not.
- The `commit:` line in `tsp-location.saved.yaml` matches the resolved hash.
- `additionalDirectories` in `tsp-location.saved.yaml` includes every directory that the target `tspconfig.yaml` declares.
- `temp/typespec-commit-descriptions.md` exists and contains the upstream commit descriptions for `$currentCommit..$targetCommit`.
- `git status` shows changes under `generated/` and/or `src/` from the regen.
- If the script printed `RECOVERY MODE`, `temp/customization-worklist.md` exists and lists every change whose customized code was kept. Carry it into the hand-off.
- Review the commit descriptions against the emitted diff before and after post-emitter merging; any SDK behavior, API shape, samples, or tests added during follow-up work should trace back to those upstream descriptions or be called out as an intentional local workaround.

## Hand-off

Once this skill completes, hand off to the `apply-post-emitter-edits` skill to merge the emitted output into `src/`. Include `temp/typespec-commit-descriptions.md` in that hand-off so the post-merge SDK diff can be checked against the upstream TypeSpec commit descriptions, and `temp/customization-worklist.md` when it exists so every kept change gets a disposition.

## Notes

- This skill never commits. It only edits `tsp-location.saved.yaml` (its `commit:` line and, when the target spec declares new directories, `additionalDirectories`), writes `temp/typespec-commit-descriptions.md`, and runs the emitter.
- The branch default is `feature/foundry-release`. Override only when explicitly asked.
- The emitter writes directly into `generated/` and `src/`. Leave those changes in the working tree (do **not** stash, revert, or stage them) so `apply-post-emitter-edits` can inspect them via `git diff`.
- After editing `scripts/generate-client.ps1`, `scripts/stage-spec-input.ps1`, or `scripts/spec-directories.ps1`, run `node --test .github/skills/regenerate-from-typespec/scripts/generate-client.test.mjs .github/skills/regenerate-from-typespec/scripts/stage-spec-input.test.mjs`. The tests stub the emitter, `npm`, `npx`, and `node` to check the strict customization steps, the recovery fallback, staging, and the `additionalDirectories` sync.
