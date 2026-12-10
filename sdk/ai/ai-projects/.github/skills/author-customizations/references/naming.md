# Names and positional parameters

Signals: `operation-renamed`, `client-name-declared`, `client-name-removed`, `reserved-method-name`, `path-parameter-renamed`, `body-parameter-renamed`, `property-client-name-changed`.

## What the signal means

The package keeps some public names that differ from what the emitter produces, for example `list` instead of `listLatestVersions`, `sessionId` instead of `agentSessionId`, and `deleteCampaign` instead of `deleteTelephony`. A name change in the spec therefore lands on one of two things: a name the package follows, or a name the package deliberately overrides.

- `operation-renamed`: the JavaScript method name changed, through the TypeSpec operation name or a `@@clientName`.
- `client-name-declared`, `client-name-removed`: the spec started or stopped pinning the JavaScript name. When the pinned name equals the customized one, the customization-layer rename is now redundant.
- `reserved-method-name`: a TypeSpec operation is named `delete` and the spec gives it no JavaScript name. The emitter does not emit `delete` for it; it derives a name from the group, such as `deleteTelephony`. The signal is raised when such an operation is added, moves to another group (which changes the derived name), or loses its `@@clientName`. The worklist shows the TypeSpec name, not the derived one.
- `path-parameter-renamed`, `body-parameter-renamed`: a positional parameter changes name. The route and wire body are unchanged unless a `route-changed` signal says otherwise.
- `property-client-name-changed`: a model property has a new JavaScript name while its wire name stays.

## Who writes it

The resolver matches operations by HTTP method and route, so a renamed operation keeps its implementation customizations. It also aligns a parameter-only rename when the baseline signatures are otherwise identical, including inside a tracing wrapper that still calls the same delegate once. Renamed model properties follow the emitter.

You decide what the public name should be, and you fix whatever the alignment could not.

## Check

```powershell
# Public classic members this regeneration added, removed, or renamed.
git diff $baseline -- src/classic | Select-String '^[-+]\s{2,4}\w+: \('

# A signature that kept its name while the body took the emitted one fails here with TS2304.
npx tsc -p tsconfig.src.json --noEmit
```

`$baseline` is the clean pre-regeneration ref, as in `apply-post-emitter-edits` Step 1. After API extraction, the diff of `review/ai-projects-node.api.md` is the final word on which public names changed.

## If the check fails

**Decide the public name first.** Use the first row that fits.

| Situation                                                                              | Do                                                                                                                                                                                                                                                                                               |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `temp/typespec-commit-descriptions.md` describes the rename as intended for JavaScript | Adopt it. For a name that has shipped, either keep the old method as a deprecated alias of the same implementation or list the rename under **Breaking Changes**, and say which in the disposition.                                                                                              |
| The package overrides this name on purpose (listed in the rename tables below)         | Keep the customized name. Update the table entry if the emitted side of the pair changed.                                                                                                                                                                                                        |
| `client-name-declared` now pins exactly the customized name                            | Drop the customization-layer rename and its table entry; the emitter produces the name itself.                                                                                                                                                                                                   |
| `reserved-method-name`                                                                 | Read the emitted name in `generated/classic/<group>/index.ts`. Keep it, or expose a clearer one and keep the emitted name as a deprecated alias of the same implementation, as `deleteCampaign` does for `deleteTelephony`. A JavaScript `@@clientName` in the spec removes the need for either. |
| Positional parameter rename only                                                       | Follow the emitted name unless a table entry overrides it. This changes the API report but not callers.                                                                                                                                                                                          |
| Unclear                                                                                | Keep the released name, adopt the new one as an additional alias, and mark it **needs review**.                                                                                                                                                                                                  |

**Then make the code agree.**

- Signature and body must use the same identifier. Fix a `TS2304` with a word-boundary replacement on the affected lines only, as `apply-post-emitter-edits` [Step 5b](../../apply-post-emitter-edits/SKILL.md#step-5b-sync-renamed-positional-parameters-in-function-bodies) describes. Never use a global string replace.
- Rename in every layer together: `src/api/<group>/operations.ts`, its options type, `src/classic/<group>/index.ts` (interface and factory), and the root exports.
- A renamed model property needs no serializer work when you follow the emitter. If you keep the old property name, the interface, serializer, and deserializer must all keep it, and the wire name must still be the spec's.
- Update `samples-dev/`, tests, and README snippets that call the old name, and record a public rename in the changelog.

**Keep the rename tables current.** Three places record deliberate overrides; a new override belongs in each one that applies:

- "Known customization-layer renames" in [post-emitter-workarounds.md](../../../../scripts/post-emitter-workarounds.md).
- [parameter-renames.yml](../../apply-post-emitter-edits/references/parameter-renames.yml) for positional parameters.
- `symbolRenames` in `check-generated-member-parity.mjs` for send helpers and options types the parity guard compares.

## Precedents

- #39653 and #39758 from Azure/azure-rest-api-specs#45828: the spec pinned the JavaScript `delete` names, so the package's own preservation rule was removed.
- #38298 from Azure/azure-rest-api-specs#42421: `skillName` and `toolboxName` positional parameters kept after the spec renamed the path parameters.
- #40642 from Azure/azure-rest-api-specs#48046: `deleteCampaign` preferred, with the emitted `deleteTelephony` kept as a deprecated alias.
