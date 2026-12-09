# Other changed operations

Signals: `operations-changed`, `operation-templates-changed`.

## What the signal means

- `operations-changed`: an operation's parameters, responses, or decorators changed, and no other family explains the change. Typical causes are a new query or header parameter, a new status code, a changed response model, or a changed content type.
- `operation-templates-changed`: a shared operation template (for example `FoundryDataPlaneOperation` or `postJob`) changed. The template is never emitted itself; every operation built on it inherits the change. Where the change alters a specific operation's verb, route, body parameter, paging, or preview opt-in, that operation also has its own signal in another family.

## Who writes it

The resolver, in the usual case. It applies the emitted change to an operation that is not customized, and merges it with one that is. It stops when the emitted change and the customization touch the same lines, and then holds the customized code in recovery mode.

## Check

```powershell
# Emitted additions that never reached src/.
node .github/skills/apply-post-emitter-edits/scripts/check-generated-member-parity.mjs
# Changes the resolver held back.
if (Test-Path temp/customization-worklist.md) { Select-String -Path temp/customization-worklist.md -Pattern '^## ' }
```

Then compare the emitted and customized versions of each named operation:

```powershell
git diff $baseline -- generated/api/<group>/operations.ts generated/api/<group>/options.ts
git diff $baseline -- src/api/<group>/operations.ts src/api/<group>/options.ts
```

A change present in the first diff and absent from the second is the work.

## If the check fails

A wire change is never optional. Port it into the customized operation and keep the customized name, parameter order, preview header, paging options, poller, and tracing:

- **New parameter.** For an optional one, add the member to the options type and its mapping in the `*Send` helper (query, header, or body). A required one is positional; take its place in the signature from the emitted method.
- **Changed response.** Adopt the emitted deserializer and return type. If the customized method returns something else on purpose (a stream, a poller with an id), keep that and adapt it.
- **Changed status codes or content type.** Copy the emitted `expectedStatuses` and `accept` or `contentType` values.
- **Template change.** Sample two or three operations built on the template, one of them customized, and confirm each picked up the change. If the customized one did not, every customized operation on that template needs the same port.

When the worklist from recovery mode has an entry for the operation, use the disposition rubric in `apply-post-emitter-edits` [Step 0a](../../apply-post-emitter-edits/SKILL.md#step-0a-disposition-the-recovery-worklist-when-present) and record the result there as well.

## Precedent

- #39782 from Azure/azure-rest-api-specs#44254: the customized `agents.listVersions` gained the `includeDrafts` option and a conditional `DraftAgents=V1Preview` opt-in, forwarded on continuation pages.
