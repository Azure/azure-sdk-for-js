# Preview SDK customization

The package's customization steps reconcile preview emitter output with the
committed customization baseline. They are executable tooling, not an invocation
of the post-emitter agent skill.

## Inputs and order

Run generation with committed, clean customized source. Keep the old
`generated/` baseline committed until customization finishes.

After the emitter, `npm run generate:client` and the `regenerate-from-typespec`
skill's `generate-client.ps1` run:

1. The repository's `dev-tool customization apply` command.
2. The package resolver and its pre-write guards.
3. Formatting.
4. The guards again against the actual customized source.

These steps run only locally. The package intentionally defines no `customize`
script: the SDK Generation and SDK Validation pipelines run
`npm run --if-present customize`, so they skip customization. Do not add one;
`dev-tool customization init` adds a default `customize` script when it is
missing.

The standalone `post-emitter` script is not part of these steps. The resolver
and guards preserve the existing `azsdk-js-client` and `azsdk-js-api`
user-agent tokens.

The resolver reads the previous `generated/` and `src/` trees from Git and the
new emitter output from `generated/`. It does not reconstruct a baseline from
conflict-marked source and never edits the emitted files.

The initial generic merge may produce conflicts. The package phase uses
declaration and member identities to reconcile supported changes from the
three inputs; it does not select an entire conflict side. A reported unresolved
or unsafe change exits nonzero before formatting can disguise the failure.
[Recovery mode](#recovery-mode) continues past merge rejections instead; the
regeneration script falls back to it when the strict run fails.

## Resolution policies

- Changes to uncustomized declarations and members follow the emitter.
  Independent generated and customized changes are combined. Incompatible
  concurrent changes require review. Trailing commas are formatting, not
  customization; array holes and comma operators remain semantic.
- Interface and type-literal members with unique, stable identities have
  presentation-only order. Contradictory customized and emitted orders keep the
  customized order and append emitted-only members after merging their content
  by identity. Conflicting field edits, overloads, duplicate members, and dynamic
  computed names still require resolution.
- Type unions and unique literal switch cases that terminate without fallthrough
  merge by identity even when their display order changes. Conflicting bodies,
  dynamic cases, and order-sensitive runtime lists still require resolution.
- When a feature flag advances, post-emitter review must apply the
  [schema replacement rule](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/ai/ai-projects/scripts/post-emitter-workarounds.md#feature-flag-version-increments)
  rather than accepting an additive union with the previous version's schema.
  A strict or recovery merge that retained old-version-only fields or literals
  is a starting point for reconciliation, not a completed migration.
- An object literal whose members are all emitter-generated converter mappings
  (plain data reads plus generated `*Serializer`/`*Deserializer` calls, the
  conversions the emitter wraps around them, and no spreads, methods, or
  computed names) has presentation-only member order. Its members merge by
  identity; when the customized and emitted orders contradict, for example a
  customized converter that kept an older emission's order while the emitter
  reordered the same members, the customized order is kept and emitted-only
  members follow it. A member outside that vocabulary, or a baseline member both
  sides replaced, keeps the strict ordering rule and still requires resolution.
- Operations are matched by HTTP method and route identity so moves and
  renames can carry their existing implementation customizations forward.
  Ambiguous matches are errors. Parameter-only binding renames with otherwise
  identical baseline signatures are aligned before merging, including when
  an emitted body parameter moves into options. Binding-aware alignment keeps
  wire keys, literals, and nested bindings intact and refuses name capture.
  The reviewed Skills route migration in azure-rest-api-specs#47858 matches
  `/skills` to `/openai/v1/skills` only within Skills modules, including
  beta-to-root promotion;
  operations sharing a route still require unambiguous name matches.
  Renamed public/send/deserialize declarations covered by a verified operation
  match follow that operation when its old module disappears; they are not
  custom-only methods. Unaccounted custom-only declarations in a removed
  module still require an explicit relocation policy. Incoming API barrel
  exports also follow the resolved operation names.
- Verified Agent Insight Monitor and Skills beta-to-root promotions add only
  the new root client's field, imports, and factory initialization. The
  initialization uses the maintained beta group's authentication context, not
  the emitter's single `_client`; all other constructor customizations remain
  protected.
- The full Skills preview reversion in `azure-rest-api-specs#48068` retires only
  the root Skills client member, its initialization and dedicated imports.
  Reviewed follow-up source edits restore `/skills`, query API versioning and
  `Skills=V1Preview` headers, including pagination, on `beta.skills`. The
  preservation guards require the complete destination surface and reject
  unrelated client changes or stale root callers.
- Classic modules that are plain delegating factories are regenerated from
  their resolved operations. A customized classic module (custom-only members,
  overloads, signature customizations, or factory behavior) is not
  regenerated: the emitter's member delta is applied to it instead. Emitted
  additions, including operations relocated from another group, are rendered
  from the resolved API contract; uncustomized members follow emitted changes
  and removals; customized members the emitter changes are merged by identity
  or reported. A member is uncustomized only when it is unchanged from the
  emitted baseline or is exactly the delegation rendered from its own
  operation's customized signature: the same imported operation from its own
  API module (including an import alias), parameter types and order, plain
  optional parameters, exact argument forwarding, and return type. Delegate
  parameter names may differ from the API's names. Defaults, shadowed or
  rerouted callees, and modified forwarding remain customizations.
  A maintained tracing or option wrapper can follow an emitted parameter-only
  rename when it still contains the exact baseline operation call once; the
  wrapper is retained, while the emitted parameter types and operation
  argument names are adopted. Altered forwarding or multiple matching calls
  still require review.
  The reviewed voice GA split in `azure-rest-api-specs#47930` carries only the
  existing `createFromPrompt`, conversation delete, and telephony write tracing
  wrappers into their verified root destinations. Each wrapper must still call
  its own customized baseline delegate exactly once with unchanged forwarding.
  Factory tracing parameters and the local telephony `run` helper follow the
  wrappers; campaigns and their `getCampaignResult` helper stay in beta telephony.
  Other customized member relocations require review. A module whose API operations or
  options have unresolved changes is not rendered; the unresolved change is
  reported rather than a secondary `missing resolved operation` error from the
  classic module.
- Approved language-scoped model renames are applied only when the old and new
  emitted declarations have the same AST shape (including converters) and the
  customization retains the baseline symbols. This carries the seven
  telephony client names from `azure-rest-api-specs#47968` without accepting an
  unrelated replacement or dropping legacy custom models. The
  `TelephonyProvider` discriminator may add `sip` while retained binding
  request variants still use the two prior values; other full-union replacements
  require an explicit policy. Equivalent filter-alias and wire-discriminator
  representation fixes are similarly limited to their known schemas.
  The evaluation run data-source renames from `azure-rest-api-specs#48159`
  (`AzureAITraceDataSourceEvalRunDataSource`,
  `AzureAITraceDataSourcePreviewEvalRunDataSource`, and `EvalCsvRunDataSource`
  to `TraceSourceEvalRunDataSource`, `TraceSourcePreviewEvalRunDataSource`, and
  `CsvEvalRunDataSource`) are approved the same way: their union dispatch cases
  follow the renamed converters, and the maintained root and model barrel
  exports follow the new names. Only an approved, verified rename waives the
  lost-export guard; the renamed export must still be present.
  An unapproved rename of a discriminated model whose discriminator is unchanged
  still fails on that union converter case with
  `Conflicting additions with no common baseline`: retention keeps the old
  model's dispatch while the emitter adds the new model's dispatch.
- Preview opt-ins are sent as constant `foundry-features` headers rather than
  the emitter's optional `foundryFeatures` option. The emitted optional header
  is normalized into the customized constant form before merging, so a changed
  opt-in literal follows the emitter. When the emitter retires an operation's
  opt-in that its baseline declared, the constant header, local opt-in
  constant, and continuation header are removed; poll headers that only carried
  the opt-in beside the forwarded `options.requestOptions.headers` return to
  the emitted poller shape, and other maintained poll headers are kept. A
  preview header the emitter never sent is a customization and stays.
  The reviewed GA call-job deletion promotion is a scoped exception: its old
  required constant becomes the emitted optional SIP opt-in, while custom
  headers continue to be forwarded. Unreviewed required-to-optional transitions
  still use the standing constant-header policy.
- A custom-only declaration or export may reuse a generated name the
  customization renamed away, for example a compatibility alias. It is retained
  beside the renamed declaration rather than collapsed into it, and a
  custom-only alias of an emitted model follows that model's emitted shape.
  The historical `Tool*` identities restored by
  [Azure/azure-rest-api-specs#47872](https://github.com/Azure/azure-rest-api-specs/pull/47872)
  have explicit model, converter, and helper mappings because those aliases
  prevent structural rename discovery. A reused name must be the corresponding
  compatibility alias, not an independent declaration. Restored tool helpers
  merge their actual union variants into the released inline property types;
  customized toolbox and voice converter calls remain unchanged.
- Models are inventoried across the entire emitted model tree. Moving a model
  into another generated module does not mean it was removed. The customized
  model module `src/models/models.ts` remains canonical and `src/models/index.ts`
  exports the public models, so emitted namespace modules such as
  `models/openAI/` and `models/typeSpec/` are not mirrored into `src/`. A
  re-export module for another model path is kept only while another customized
  file imports that path; one that nothing imports is removed.
- Retained legacy models keep their existing polymorphic union membership,
  discriminator values, and terminal serializer/deserializer registrations.
  Unrelated removed values and intentionally customized-away models are not
  resurrected; ambiguous legacy dispatch still requires review.
  The explicitly approved exception for the data-generation configuration
  migration (azure-rest-api-specs#46941) adopts the upstream
  `DataGenerationJobType` values: `simple_qna`, `traces`, `tool_use`, and
  `simulation_seed`, plus `conversations` when emitted
  (azure-rest-api-specs#47368), without the customized `task_generation` value.
  The output must match the emitted values exactly; other discriminator changes
  still require review.
  Retire renamed options/output-target declarations with the generated-model
  removal synchronizer, including dependent legacy task-generation models.
- Existing package-specific naming, error-model, streaming, JSON Schema,
  paging, preview-header, and poller behavior is retained. Protected
  hand-maintained implementations are not replaced wholesale. A protected
  module admits only operations the planner relocated into it from another
  group: their declarations, the imports their source customization used, and
  their classic interface and factory members. Those operations pass the same
  guards as relocations into unprotected modules; every maintained declaration
  and all other factory behavior must remain unchanged.
- Newly emitted next-link and cursor list operations both forward the initial
  request's preview and caller headers, along with operation options, to
  continuation requests. Cursor metadata is added only for cursor responses;
  an existing continuation-options customization is not overwritten.
- Public exports are reconciled without replacing the customized import
  scaffold. Generated-backed moves are distinguished from custom-only API. An
  unmodified generated export of a group module the emitter removed, for
  example when its operations were merged into another group, is removed rather
  than retained as a compatibility alias.
- Root voice-agent client wiring uses the maintained beta cognitive authentication
  context and tracing configuration. The constructor, OpenAI setup, and user-agent
  tokens are otherwise unchanged. The parity guard permits only verified unused
  promoted voice options and fully promoted group removals; campaign and Live
  options remain beta.

The guard phase checks syntax/conflict markers, declaration/member completeness,
customized exports, and protected behavior. These structural checks complement,
but do not replace, compiling the resulting SDK and reviewing service changes.

## Recovery mode

Strict mode is the default. The first run that finds a change it cannot merge
safely exits nonzero and writes nothing, so a regeneration cannot quietly drop
customized behavior. A maintainer at a terminal can answer that on the spot; an
unattended regeneration has nobody to answer and stops with nothing to continue
from. Recovery mode turns the same findings into a work queue:

```powershell
node scripts/customize.mjs --recover
```

`CUSTOMIZE_RECOVER=1` is equivalent and applies to every invocation in a shell
or session. That matters for `--check`, which re-plans from the committed
baseline and is strict without it.

Once the kept declarations are being resolved by hand in `src/`, run only
`--check` or `--dry-run`. A non-check run rewrites `src/` from the committed
baseline and discards those edits, and the generic merge that starts the
customization steps refuses a `src/` with uncommitted changes before the
resolver starts.

When the merge of a declaration or classic member is rejected, recovery keeps the
**customized** text and does not apply the emitted change to that declaration.
Everything the resolver can merge is merged exactly as in strict mode, and the
guards run over the result unchanged. Each kept change is written to
`temp/customization-worklist.md` (`temp/` is gitignored, and `npm run clean`
deletes it; `--worklist <path>` overrides the location) with the reason it was
not merged, the emitter's change, and the customization's change. The kept
declarations are also listed on stderr. A run that keeps nothing writes no
worklist.

Recovery holds a decision; it does not make one:

- The emitted change to a kept declaration is **not** applied, including
  unrelated additions the emitter made in the same declaration. The completeness
  guards report each addition they can identify (a member, union alternative,
  converter property or case, or `*Send` body mapping) as an unapplied emitted
  addition, listed under the entry in the worklist and on stderr, instead of
  failing, because the declaration was kept on purpose. The SDK can compile while
  missing emitted wire behavior, or a kept declaration can disagree with a
  neighbor that merged cleanly (for example, a public method that takes the
  emitted input type while its kept `*Send` function still takes the old one)
  and fail to compile. Both are expected, and each belongs to the worklist entry
  that caused it. The `apply-post-emitter-edits` skill describes how to give
  every entry a disposition.
- Only merge rejections, and the unapplied additions above, are held.
  Plan-level diagnostics (for example an ambiguous operation match, a customized
  classic member the emitter relocated to another module, or a new emitted file
  that collides with a custom-only file) and every other guard (syntax and
  conflict markers, customized-export preservation, protected-file rules, a
  missing emitted addition in a declaration that was not kept, and the check that
  retained code does not import a symbol its resolved module no longer declares)
  stay strict and still exit nonzero.

`generate-client.ps1` runs strict customization first and falls back to recovery
by itself; see the `regenerate-from-typespec` skill.

## Development

Run the resolver's fixture tests independently of the Foundry service tests:

```powershell
npm run test:customize
```

Inspect a preview without writing resolved source:

```powershell
node scripts/customize.mjs --dry-run
```

An alternate emitter tree can be supplied with `--generated-dir`. Use
`--base-ref <commit>` when the committed comparison baseline is not `HEAD`.
The `--check` mode validates the actual source without writing it.

`node scripts/customize.mjs --recover --dry-run` previews what recovery would
keep. It writes no source but does write the worklist, which is scratch output
under `temp/`; that also rebuilds the worklist for a given baseline when the
file is lost. `--check` never writes it.

A useful integration check must change the emitter input relative to the
committed baseline. Re-emitting an already-reconciled commit and observing no
generated diff does not exercise conflict resolution.

SDK service tests and samples may need follow-up updates for intentional
preview API changes. They are not rewritten by this tooling. A provisional
package still needs a successful source build and correct emitted/customized
API and wire behavior; skipping service-test migration is not permission to
drop emitted members or SDK customizations.
