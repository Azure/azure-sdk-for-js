# Coverage and limits

How far to trust the worklist, measured against this package's history.

## Method

The package's customization history was replayed through the detector: 225 customizations in 32 SDK commits, each traced to the TypeSpec commit that prompted it. Of those, 178 (79%) follow a TypeSpec change and 47 are SDK-only. The detector ran over the 18 regenerations in that history (previous pinned commit to new pinned commit, which is what a regeneration sees) and over every one of the 521 spec commits that changed a file the client imports.

## What the signals found

| Family           | Customizations | Made in one of the 18 regenerations | A signal of that family was raised | A signal named the same code |
| ---------------- | -------------- | ----------------------------------- | ---------------------------------- | ---------------------------- |
| `client-wiring`  | 23             | 20                                  | 20                                 | 19                           |
| `preview-header` | 26             | 19                                  | 19                                 | 19                           |
| `paging`         | 15             | 6                                   | 6                                  | 5                            |
| `lro-poller`     | 5              | 4                                   | 4                                  | 4                            |
| `naming`         | 26             | 13                                  | 11                                 | 10                           |
| `compat-alias`   | 33             | 18                                  | 17                                 | 15                           |
| `model-shape`    | 32             | 17                                  | 14                                 | 9                            |
| `stream-binary`  | 5              | 4                                   | 4                                  | 3                            |
| `realtime-live`  | 18             | 10                                  | 10                                 | 10                           |
| Total            | 183            | 111                                 | 105 (95%)                          | 94 (85%)                     |

The third column counts customizations written in the regeneration that brought in the TypeSpec commit they follow. The last column is the stricter measure: a signal of that family mentions an operation, model, or property that the customization touched.

## What to expect from a worklist

- **Size.** 2 to 53 signals per regeneration, with a median of about 15.
- **Most signals need no edit.** The detector favors recall. Those 18 regenerations raised 333 signals for 111 customizations, and 338 of the 521 spec commits (65%) raise at least one signal, about four each. Much of what was written by hand in that history is now written by the resolver, so the share of signals that need an edit today is lower still.
- **One commit at a time is weaker.** When assessing a single specs pull request, a signal of the right family appears for 83% of customizations and names the same code for 71%. Paging (69%) and model shape (52%) are the weakest, because the change that prompts those customizations is often in a different commit from the one that adds the operation. Compare the whole range when you can.

## What has no signal

Forty-two customizations (19%) belong to families the spec does not describe:

| Family                                                  | Count | What catches it instead                                                                                        |
| ------------------------------------------------------- | ----- | -------------------------------------------------------------------------------------------------------------- |
| SDK helpers (uploads, `getOpenAIClient`, error details) | 15    | Nothing. This is design work outside a regeneration.                                                           |
| Tracing                                                 | 8     | The traced-groups note in [client-wiring.md](./client-wiring.md).                                              |
| Emitter workarounds                                     | 6     | The `eng/emitter-package.json` check in `SKILL.md` Step 1, and `apply-post-emitter-edits` Steps 2b, 5, and 5c. |
| Documentation                                           | 5     | `apply-post-emitter-edits` Step 5: hand-written TSDoc the emitter replaced.                                    |
| Emitted members that were not carried into `src/`       | 4     | The member-parity guard and the recovery worklist.                                                             |
| Resolver and guard tooling                              | 4     | The resolver's fixture tests.                                                                                  |

Two more blind spots:

- **The upstream OpenAI TypeSpec package.** OpenAI models, including the GPT Live event set, come from `@azure-tools/openai-typespec`, which `eng/emitter-package.json` pins. A bump there changes `generated/` with no change in the Foundry spec.
- **Service behavior.** A property the spec calls required but the service omits, or a timestamp it encodes differently, shows up in tests and bug reports, not in TypeSpec.

## Detector limits

- It outlines TypeSpec; it does not compile it. Unknown syntax is skipped. Operation templates, job templates, and interfaces that extend an interface template are resolved by the patterns the Foundry spec uses today. A new template style needs a detector rule.
- Its view of the client is checked against the emitter's. At spec commit `4ae9448`, the groups and method names it derives match `generated/classic/` for all 22 groups, except for the one `delete` operation it reports as `reserved-method-name`.
- About one emitted operation in five takes its route from a template or from automatic routing. The detector has no route for those, so it cannot report a route change on them or pair a rename by route.
- A rename is inferred from shape or from the route, never declared. Confirm it in the spec.
- Diff mode with `--spec-dir` rebuilds the previous sources and gives the same signals as comparing two commits; that was checked on all 18 regenerations. Diff mode without `--spec-dir` compares hunks only, cannot follow imports or namespaces, and is noisy.

## Keeping this current

When a regeneration needs a customization that no signal predicted, decide which case it is. If the spec did show the change, add a detector rule with a test and a recipe line. If it did not, add the family to the table above so the next reader knows where to look instead.
