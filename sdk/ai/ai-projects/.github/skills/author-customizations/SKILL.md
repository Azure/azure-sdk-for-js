---
name: author-customizations
description: "Predict and write the hand-maintained customization code that incoming TypeSpec changes need in ai-projects. Use before or right after a regeneration, when assessing a specs pull request or an SDK Validation - JS failure, or when asked which customizations a TypeSpec change requires. Detects TypeSpec signals (preview opt-in headers; list paging; long-running operations; operation-group promotion and client wiring; renames; removed or renamed models; model shape; streaming and binary bodies; Realtime and Live protocol changes) and applies the matching recipe only where the resolver has not already written the code. Invoked by regenerate-from-typespec and apply-post-emitter-edits."
---

# Author customizations for incoming TypeSpec changes

`src/` is the emitter output in `generated/` plus hand-maintained customizations. Nearly all of them repeat a few patterns, and each pattern follows a recognizable TypeSpec change. This skill reads the TypeSpec changes, lists the ones that have needed customization before, and gives the recipe for writing what is missing.

It does not replace the resolver or the guards. `scripts/customize.mjs` writes the mechanical customizations during generation, and `apply-post-emitter-edits` audits the result. This skill says where to look, and it supplies recipes for the code that neither of them writes.

## Common pitfalls

- **Check `src/` before you write.** A signal is a prompt, not an instruction. The resolver has usually written the customization already. Edit only when the recipe's check fails.
- **Compare two commits, not a commit range.** The pinned TypeSpec commit can be a release-train snapshot or a squash, so `git log old..new` on the spec repository can list hundreds of unrelated commits or omit real ones. The detector compares the two trees.
- **Operations that never reach the client are not work.** The detector already drops operations marked `@removed(Versions.v1)`, operations a `@@scope` excludes from JavaScript, and the upstream `OpenAI` routes. Do not wire an operation it reports as hidden.
- **A promoted group keeps its beta authentication context.** Wire it with `this._cognitiveScopeClient`, as beta did. The emitter's single-client initialization is wrong for it.
- **The Realtime and Live clients are hand-written.** The emitter cannot update `src/realtime/` or `src/live/`. Only the exhaustive event maps fail to compile when the protocol changes; required-field lists, connect query names, and tracing do not.
- **Never edit `generated/`, loosen a guard, or add a `customize` npm script** to make a signal go away.

## When to Use

- A regeneration is starting or has just run, and you need to know which customizations the spec update calls for.
- A specs pull request fails **SDK Validation - JS**, or you are asked what it will require in this package before it merges.
- A recovery worklist or a guard failure needs an explanation in terms of the upstream change.

## Inputs

- Two TypeSpec commits: the pinned one (`commit:` in `tsp-location.saved.yaml`) and the target. In a cloud agent session, the staged `ai-projects-regen-input/` directory replaces them.
- `temp/typespec-commit-descriptions.md` from `regenerate-from-typespec`, as supporting evidence for intent.

## Procedure

Run from `sdk/ai/ai-projects/`.

### Step 1: Produce the worklist

Run the detector for your situation. It reads TypeSpec only and writes `temp/customization-signals.md`.

```powershell
$detect = '.github/skills/author-customizations/scripts/detect-customization-signals.mjs'

# Local regeneration: $specRepo, $currentCommit and $targetCommit come from regenerate-from-typespec Step 1.
node $detect --spec-repo $specRepo --from $currentCommit --to $targetCommit

# Cloud agent session: the Copilot setup steps staged the diff and the target sources.
$specInput = Join-Path (git rev-parse --show-toplevel) '../ai-projects-regen-input'
node $detect --diff (Join-Path $specInput 'typespec.diff') --spec-dir (Join-Path $specInput 'spec')

# A specs pull request that has not merged (local only; a cloud agent must not fetch).
# Use the pull request's base branch if it is not feature/foundry-release.
git -C $specRepo fetch --no-tags --filter=blob:none origin feature/foundry-release
git -C $specRepo fetch --no-tags --filter=blob:none origin "pull/$number/head"
$head = git -C $specRepo rev-parse FETCH_HEAD
node $detect --spec-repo $specRepo --from (git -C $specRepo merge-base $head origin/feature/foundry-release) --to $head
```

`temp/` is gitignored and `npm run clean` deletes it, so rerun the detector if the worklist is lost. In a cloud session, if `typespec.diff` was not staged or the detector fails, say so in the pull request and continue with `apply-post-emitter-edits`: the worklist is an aid, not a gate.

The spec is not the emitter's only input. Check whether the emitter or the upstream OpenAI TypeSpec package changed since the last regeneration:

```powershell
git --no-pager diff (git log -1 --format=%H -- generated) -- (Join-Path (git rev-parse --show-toplevel) 'eng/emitter-package.json')
```

Any output means `generated/` can change in ways no signal names. Review `git diff --stat -- generated` beyond the worklist, and see [references/coverage.md](./references/coverage.md).

### Step 2: Resolve TypeSpec input signals before emitting

A **TypeSpec inputs** signal means the client imports a directory that `tsp-location.saved.yaml` does not list, so emission cannot compile. Follow [references/spec-input.md](./references/spec-input.md) before running the emitter.

### Step 3: Give every signal a disposition

After `generate-client.ps1` has run, take each checkbox in the worklist, open the recipe for its family, and run the recipe's check against `generated/` and `src/`. Each recipe names the symbols in `src/` to copy from and ends with precedents, written `#N` for a pull request in this repository.

| Family in the worklist                  | Usually written by                                                   | Recipe                                                             |
| --------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Operation groups and client wiring      | Resolver for existing groups; you for new groups and promotions      | [references/client-wiring.md](./references/client-wiring.md)       |
| Preview opt-in headers                  | Resolver; you when an opt-in becomes conditional or a flag advances  | [references/preview-header.md](./references/preview-header.md)     |
| List operations and paging              | Resolver                                                             | [references/paging.md](./references/paging.md)                     |
| Long-running operations                 | You (id-bearing pollers, status mapping); resolver adds poll headers | [references/lro-poller.md](./references/lro-poller.md)             |
| Names and positional parameters         | Resolver aligns parameters; you decide public names                  | [references/naming.md](./references/naming.md)                     |
| Removed or renamed declarations         | Resolver retains; you add aliases or confirm removals                | [references/compat-alias.md](./references/compat-alias.md)         |
| Model shape                             | You                                                                  | [references/model-shape.md](./references/model-shape.md)           |
| Streaming, binary, and multipart bodies | Emitter for most downloads; you for event streams and bare `bytes`   | [references/stream-binary.md](./references/stream-binary.md)       |
| Realtime and Live WebSocket clients     | You                                                                  | [references/realtime-live.md](./references/realtime-live.md)       |
| Other changed operations                | Resolver; you port what it held back                                 | [references/changed-contract.md](./references/changed-contract.md) |

Use one of four dispositions:

- **Already handled**: the check passes without an edit. Say what wrote it (emitter or resolver).
- **Written**: you applied the recipe. Name the files.
- **Not needed**: the signal does not apply. Give the reason.
- **Needs review**: the recipe leaves a judgement call, or two options look equally plausible. Implement the option that preserves public API and existing behavior, and flag it.

When strict customization was rejected and `temp/customization-worklist.md` exists, the signals usually explain why: a promotion, a rename, or a removed model. The disposition rubric in `apply-post-emitter-edits` Step 0a still decides each worklist entry; use the recipe for the code.

### Step 4: Verify

```powershell
npm run format
node scripts/customize.mjs --check        # add --recover after a recovery run
node .github/skills/apply-post-emitter-edits/scripts/check-generated-member-parity.mjs
npx tsc -p tsconfig.src.json --noEmit
```

Add or update a focused test for behavior you wrote by hand, following `author-tests`. The build, API extraction, lint, and format checks in `apply-post-emitter-edits` Step 6 still apply.

### Step 5: Record the dispositions

Keep a table with one row per signal: the signal, its disposition, and the files or reason. Carry it to `open-regeneration-pr` with the Step 0a table so a reviewer can overrule any call.

## Limits

Signals come from the Foundry TypeSpec sources, so they cannot see work those sources do not describe: tracing, new hand-written clients, upload helpers, documentation, emitter defects, and changes in the upstream OpenAI TypeSpec package. Model-shape signals are the weakest, because many of those customizations record how the service behaves. [references/coverage.md](./references/coverage.md) has the measured coverage and the families with no signal. Finish `apply-post-emitter-edits` in full even when the worklist is empty.

## Maintaining this skill

When a regeneration needs a customization that no signal predicted, add a detector rule and a recipe line with it. Durable package rules still belong in `scripts/post-emitter-workarounds.md`. Validate the detector after editing it:

```powershell
node --test .github/skills/author-customizations/scripts/detect-customization-signals.test.mjs
```
