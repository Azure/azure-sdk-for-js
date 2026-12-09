# Operation groups and client wiring

Signals: `operations-added`, `client-group-added`, `client-group-removed`, `operations-removed`, `operations-hidden`, `visibility-changed`, `operations-promoted`, `operations-moved-to-beta`, `operations-relocated`, `route-changed`.

## What the signal means

Each operation is named by where it lands in the JavaScript client (for example `beta.voiceAgents.telephony`) and by its JavaScript method name, after `@@clientLocation`, `@@clientName`, and `@@scope` are applied. An operation the spec marks `Access.internal` is still emitted for JavaScript, so it is listed like any other. A beta-to-root move is reported as `operations-promoted`; the same move usually also retires a preview opt-in, which the worklist lists under [preview-header.md](./preview-header.md).

## Who writes it

| Signal                                                            | Resolver writes                                                                                                                              | You write                                                                                                               |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `operations-added` in an existing group                           | The operation, its send and deserialize helpers, options, classic member, and exports                                                        | Nothing, unless another signal on the same operation applies                                                            |
| `client-group-added`                                              | The new `src/api/` and `src/classic/` modules and their exports                                                                              | The group's member and initialization in `src/aiProjectClient.ts`, which is protected. Check a beta group's wiring too. |
| `operations-promoted`, `operations-relocated`                     | Carries each operation's customizations to its new module by HTTP method and route. Wires the root client for three reviewed promotions only | Root wiring for any other group; custom-only helpers; consumers                                                         |
| `route-changed`                                                   | Follows the emitter when the route still identifies the operation                                                                            | A resolver policy when the old and new routes cannot be matched                                                         |
| `operations-removed`, `client-group-removed`, `operations-hidden` | Removes uncustomized code                                                                                                                    | A decision for every customized or custom-only declaration left behind                                                  |

## Check

```powershell
# Groups the emitter wires that the customized client does not. No output means all are wired.
foreach ($file in 'aiProjectClient.ts', 'classic/beta/index.ts') {
  $groups = { param($tree) Select-String -Path "$tree/$file" -Pattern '^\s+(?:public readonly )?(\w+): \w+Operations;' | ForEach-Object { $_.Matches[0].Groups[1].Value } }
  (& $groups generated) | Where-Object { (& $groups src) -notcontains $_ } | ForEach-Object { "$file is missing $_" }
}
node .github/skills/apply-post-emitter-edits/scripts/check-generated-member-parity.mjs
```

For each added or moved operation, also confirm that `review/ai-projects-node.api.md` shows it on the expected operations interface after API extraction.

## If the check fails

**New root group.** Edit `src/aiProjectClient.ts` narrowly: import `<Group>Operations` and `_get<Group>Operations` from `./classic/<group>/index.js`, declare `public readonly <group>: <Group>Operations`, and initialize it in the constructor. Leave the constructor, authentication scopes, tracing, user-agent tokens, and OpenAI setup unchanged.

Choose the context deliberately. `_cognitiveScopeClient` pins the `https://ai.azure.com/.default` scope; `_azureScopeClient` honors `options.credentials.scopes`. A promoted group keeps the context its beta group used, which is `_cognitiveScopeClient`. For a group that was never in beta, match the closest sibling in the same service area and mark it **needs review**. Never copy the emitter's single `this._client` initialization. `test/public/voiceIntegration.spec.ts` asserts the token scope a root group requests; add the new group there.

**New beta group.** Add the member to `BetaOperations` and to the object `_getBetaOperations` returns in `src/classic/beta/index.ts`. Keep that function's extra parameters.

**Promotion or relocation.** Follow `apply-post-emitter-edits` [Step 0b](../../apply-post-emitter-edits/SKILL.md#step-0b-mirror-verified-operation-group-relocations) to mirror the whole move, including custom-only helpers the resolver cannot match. The resolver adds root wiring only for `agentInsightMonitors`, `skills`, and `voiceAgents`. For another group, wire it by hand, or add a reviewed policy with a regression fixture as the [resolver policies](../../../../scripts/customization/README.md#resolution-policies) describe. Then:

- Remove `Beta*OptionalParams` types that no unpromoted beta operation still uses. See [the retention rule](../../apply-post-emitter-edits/SKILL.md#retain-beta-options-only-for-unpromoted-beta-operations). Keeping the old names as aliases is a compatibility decision: mark it **needs review**.
- Move tracing wrappers with their operations. They must still call the same delegate exactly once.
- Update `samples-dev/`, tests, and README paths, and record the move under **Breaking Changes** in the changelog.

**Traced groups.** Tracing has no signal of its own. The classic factories under `src/classic/voiceAgents/` wrap write operations in `run("<name>", ...)` and leave reads as plain delegates; `_getVoiceAgentsTelephony` is the model. The emitter adds a new operation as a plain delegate, so give a new write operation in a traced group the same wrapper as its siblings.

**Removal.** Confirm the removal in `temp/typespec-commit-descriptions.md` before deleting customized code. `operations-hidden` and `visibility-changed` mean the operation still exists in the service but is no longer emitted for JavaScript; treat it as a removal from the client.

## Precedents

- #41023 from Azure/azure-rest-api-specs#48616: Skills moved from `project.beta.skills` to `project.skills`, wired with the beta authentication context.
- #40642 from Azure/azure-rest-api-specs#47930 and Azure/azure-rest-api-specs#47464: the voice GA split and the Agent Insight Monitor promotion.
