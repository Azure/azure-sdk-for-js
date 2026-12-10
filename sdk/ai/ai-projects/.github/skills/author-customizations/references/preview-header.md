# Preview opt-in headers

Signals: `preview-required`, `preview-conditional`, `preview-unknown`, `preview-introduced`, `preview-retired`, `preview-changed`, `feature-flag-added`, `feature-flag-removed`, `feature-flag-version-increment`, `preview-gating-added`, `preview-gating-removed`, `preview-alias-changed`.

## What the signal means

Preview operations send a `foundry-features` header. The spec declares the opt-in as required or conditional, and the package treats the two differently:

| Spec                                                                                                           | Emitter writes                                                                          | Package keeps                                                                                         |
| -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Required: `FoundryDataPlaneRequiredPreviewOperation`, `WithRequiredFoundryPreviewHeader`, `required_previews`  | A positional `foundryFeatures: "<Flag>"` parameter on the method and its `*Send` helper | No parameter. `*Send` declares `const foundryFeatures = "<Flag>"` and sends it.                       |
| Conditional: `FoundryDataPlanePreviewOperation`, `WithConditionalFoundryPreviewHeader`, `conditional_previews` | An optional `foundryFeatures?:` member on the options bag                               | The same optional member, forwarded only when the caller sets it. Never a constant, never positional. |

The header must also reach continuation pages (`nextPageRequestOptions`) and polling requests (`pollHeaders`). The canonical rule, including the per-operation VoiceAgents split, is in [post-emitter-workarounds.md](../../../../scripts/post-emitter-workarounds.md).

## Who writes it

The resolver writes almost all of it:

- For a required opt-in it drops the positional parameter from the method, the `*Send` helper, the classic member, and their call sites, and adds the local constant. It fails with `required foundryFeatures needs an explicit literal default` when the emitted parameter type is not one string literal.
- For a new pager or poller it forwards the request headers, including the opt-in.
- When an opt-in is retired, it removes the constant header, the local constant, and the continuation header.
- A changed opt-in literal follows the emitter.

You write the cases that need judgement: a required opt-in that becomes conditional, a feature-flag version increment, and anything reported as `preview-unknown`.

## Check

```powershell
# Must print nothing: foundryFeatures is never a positional parameter.
Select-String -CaseSensitive -Pattern 'foundryFeatures: ' -Path (Get-ChildItem src/api, src/classic -Recurse -Filter *.ts).FullName

# A required opt-in is a constant in the operation's *Send helper.
Select-String -Path src/api/<group>/operations.ts -Pattern 'const foundryFeatures = "<Flag>"'

node scripts/customize.mjs --check
```

After `preview-retired`, also confirm that no retired literal is left: `Select-String -Path (Get-ChildItem src -Recurse -Filter *.ts).FullName -Pattern '<Flag>=V1Preview'`. Remaining hits are legitimate only on operations or models that still declare the opt-in.

## If the check fails

- **Positional parameter in `src/`.** Remove it from the public function, the `*Send` helper, the classic interface and factory, and every call site. Declare the constant at the top of `*Send`. `_getAuthorizationSend` in `src/api/agents/operations.ts` is the model.
- **`preview-changed` from required to conditional.** The resolver keeps the constant unless the transition has a reviewed policy, so a GA request would keep sending a preview flag. Replace the constant with the emitted optional spread, expose `foundryFeatures?:` on the options type, and forward it on continuation and polling requests. Add a test that an ordinary call sends no `foundry-features` header, as `test/public/agentsPreviewOptIn.spec.ts` does.
- **`preview-introduced` on an existing operation.** For a conditional opt-in, confirm the options type gained `foundryFeatures?:` with the emitted literal union and that the send helper forwards it. Do not invent a default.
- **`feature-flag-version-increment`.** Apply the [schema replacement rule](../../../../scripts/post-emitter-workarounds.md#feature-flag-version-increments): the target schema replaces the previous one. Remove previous-version fields and literals instead of keeping a union of both.
- **`feature-flag-added` or `feature-flag-removed`.** The key union follows the emitter. Check that hand-written unions and documentation that list opt-in keys agree with it.
- **`preview-gating-added` or `preview-gating-removed`.** Model gating changes no request code by itself. Check that TSDoc, the README, and samples that use those models describe and pass the right opt-in, and record a GA promotion in the changelog.
- **`preview-unknown`.** The detector could not tell whether a `*PreviewHeader` alias is required or conditional. Read the alias in the spec, then apply the matching row above.

The Realtime and Live WebSocket clients set their opt-ins by hand; see [realtime-live.md](./realtime-live.md).

## Precedents

- #41050 from Azure/azure-rest-api-specs#48383: required `ConnectionAuthorizations=V1Preview` constant on three new operations.
- #40043 from Azure/azure-rest-api-specs#45904: `Evaluations=V1Preview` retired from promoted evaluator operations.
- #40642 from Azure/azure-rest-api-specs#47930: voice operations went from required to none or conditional, per operation.
- #40507 from Azure/azure-rest-api-specs#45040: Routines V1 compatibility removed after the flag advanced to V2.
