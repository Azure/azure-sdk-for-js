# Removed or renamed declarations

Signals: `declarations-removed`, `declarations-renamed`, `properties-removed`, `union-values-removed`, `restored`, `model-client-name-changed`, `access-changed`, `usage-changed`.

## What the signal means

The spec removed, renamed, hid, or brought back something the package may already export. `src/models/models.ts` is additions-only by default: an existing model, property, or union value stays unless upstream intent shows it was removed on purpose.

- `declarations-renamed` is an inference: a removed and an added declaration of the same kind whose member names overlap by at least 70%. Confirm it in the spec before acting on it.
- `model-client-name-changed` is a `@@clientName` for JavaScript, so the emitted TypeScript name changes while the wire shape does not.
- `restored` means a declaration or property that was `@removed` is back. A copy the package retained can now collide with the emitted one.
- `access-changed` and `usage-changed` can make the emitter start or stop emitting a model, or drop its serializer or deserializer.

## Who writes it

The resolver retains removed models that the customization still exports, with their union membership and converter registrations. It follows a rename only when the old and new names are listed in `emittedModelRenames` in `scripts/customization/models.mjs` and the two declarations are structurally identical. The removal synchronizer deletes validated removals.

You decide, for each declaration, which of those should happen, and you write the compatibility alias when one is warranted.

## Check

```powershell
# Dry run: generated model removals that src/ has not followed.
node .github/skills/apply-post-emitter-edits/scripts/sync-generated-model-removals.mjs
# Fails when a baseline export disappeared without a generated-backed removal.
node .github/skills/apply-post-emitter-edits/scripts/check-generated-member-parity.mjs
# Is a removed or renamed name still public?
Select-String -Path src/index.ts, src/models/index.ts, review/ai-projects-node.api.md -Pattern '\b<Name>\b'
```

`Conflicting additions with no common baseline` on a union converter case during generation is the same signal seen from the resolver: a discriminated model was renamed and the old dispatch was retained beside the new one.

## Decide

Read `temp/typespec-commit-descriptions.md` for the commit that made the change, then use the first row that fits.

| Situation                                                                                    | Do                                                                                                                                                                                                   |
| -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Renamed, same members and same discriminator value                                           | Add the old and new names to `emittedModelRenames`, with a comment naming the specs pull request, and rerun `--check`. Add a deprecated alias for the old name if it shipped.                        |
| Renamed with a changed shape                                                                 | Treat as a removal plus an addition. Keep the old declaration only if the service still accepts it.                                                                                                  |
| Removed on purpose (feature retired, contract redesigned, or a feature-flag version advance) | Run the synchronizer with `--write`, as `apply-post-emitter-edits` [Step 3](../../apply-post-emitter-edits/SKILL.md#step-3-apply-the-additions-only-default-and-validated-model-removals) describes. |
| Removed from the spec, but the service still returns or accepts it                           | Keep it. This is the additions-only default; say so in the disposition.                                                                                                                              |
| `properties-removed` or `union-values-removed` without upstream explanation                  | Keep the property on the interface and on both converters, or the literal in the union. Mark it **needs review**.                                                                                    |
| `restored`                                                                                   | Keep one definition. Remove the retained copy when it is identical to the emitted one; otherwise keep the customized one and follow `apply-post-emitter-edits` Step 2b.                              |
| `access-changed`, `usage-changed`                                                            | Compare `generated/models/` before and after. If a converter the package calls disappeared, keep the customized converter and mark it **needs review**.                                              |

## Write a compatibility alias

A deprecated alias keeps the old public name pointing at the new declaration. It never copies the definition. Describe the type rather than the alias:

```ts
/**
 * An agent optimization job that tracks inputs, progress, status, and candidate evaluation results.
 *
 * @deprecated Use `AgentOptimizationJob` instead.
 */
export type OptimizationJob = AgentOptimizationJob;
```

- Model aliases live beside the model in `src/models/models.ts` and are exported from `src/models/index.ts` and `src/index.ts`.
- Options and operations-interface aliases are re-exports in `src/index.ts`, for example `SkillsGetOptionalParams as BetaSkillsGetOptionalParams`.
- A discriminated variant that must stay constructible needs its serializer, deserializer, and union case retained too, not only the type.
- Do not add an alias only to satisfy the export-preservation guard. For options of promoted operations the standing rule is to remove them; see [client-wiring.md](./client-wiring.md).

Record every removal and rename of a public name under **Breaking Changes** in the changelog, and say there when a deprecated alias keeps the old name working.

## Precedents

- #40642 from Azure/azure-rest-api-specs#48159: three evaluation run data sources renamed through `emittedModelRenames`.
- #39653 from Azure/azure-rest-api-specs#45334: deprecated `Optimization*` aliases for the renamed `AgentOptimization*` models.
- #40043 from Azure/azure-rest-api-specs#46314: aliases removed again when the contract they pointed at was redesigned.
- #40642 from Azure/azure-rest-api-specs#47872: `Tool*` compatibility aliases after the spec restored the released tool names.
