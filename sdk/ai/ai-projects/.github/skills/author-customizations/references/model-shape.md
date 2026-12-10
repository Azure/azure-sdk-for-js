# Model shape

Signals: `read-only-required-in-request`, `untyped-properties`, `empty-models`, `union-openness-changed`, `requiredness-changed`, `property-types-changed`, `discriminator-changed`, `alternateType-changed`.

## What the signal means

These signals mark places where the emitted TypeScript shape has been wrong or awkward for callers before. They are the least precise family: many past model-shape customizations recorded how the service behaves, which the spec does not say. Treat each line as a question to answer, not a change to make.

## Who writes it

You. The resolver merges emitted member changes into customized declarations and applies a few reviewed policies (null-safe Unix timestamps, `RealtimeFunctionToolParameters`, the extensible telephony reason unions, the voice definition discriminator). Everything else needs evidence.

Follow the emitter unless one of the rows below applies. A deviation needs a reason the spec cannot express; leave a one-line comment at the declaration that says why, in the form the package already uses (`// CUSTOMIZATION: SDK-IMPROVEMENT: ...`).

## Check

```powershell
# What the emitter changed for a model, and what src/ says now.
git diff $baseline -- generated/models | Select-String '<Model>' -Context 2, 8
Select-String -Path src/models/models.ts -Pattern 'export interface <Model>\b' -Context 0, 30
node .github/skills/apply-post-emitter-edits/scripts/check-generated-member-parity.mjs
```

## Decide

| Signal                          | The problem                                                                                                                                    | What the package has done                                                                                                                                                                                                                                                |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `read-only-required-in-request` | The emitter does not split models by visibility, so a create call would have to pass server-populated properties such as `id` or `created_at`. | If the spec has a `*Create` input model, adopt it. Otherwise make the listed properties optional on the interface with null-safe deserialization (`AgentOptimizationJob`), or define a narrow input with `Omit` or `Pick` and serialize that (`TelephonyBindingCreate`). |
| `untyped-properties`            | `unknown` and `Record<unknown>` are emitted as `any`.                                                                                          | Type the property `unknown` or `Record<string, unknown>` and pass it through both converters unchanged.                                                                                                                                                                  |
| `empty-models`                  | A model with no declared properties serializes to `{}`, dropping whatever the caller supplied.                                                 | When the value is open-ended JSON (a JSON Schema, tool parameters), expose `Record<string, unknown>` with pass-through converters. Leave a marker model alone.                                                                                                           |
| `union-openness-changed`        | A union became closed or extensible.                                                                                                           | Keep `\| string` on values the service can extend, such as reason and status codes. Follow the emitter when the spec closes an input-only union on purpose.                                                                                                              |
| `requiredness-changed`          | Optional to required breaks callers who construct the model. Required to optional breaks callers who read it.                                  | Follow the emitter for inputs. For a response property that is now required, confirm the service always returns it; keep it optional when a list or unexpanded response omits it (`ToolboxObject.versions`).                                                             |
| `property-types-changed`        | A property was retyped: nullable, date encoding, or a string narrowed to a named union.                                                        | Follow the emitter, then check both converters. Preserve an explicit `null` where it has meaning (`VoiceAgentAudioInputConfig.turn_detection`).                                                                                                                          |
| `discriminator-changed`         | Union converters dispatch on the discriminator.                                                                                                | Make every union serializer and deserializer switch on the wire property name, and decide what an omitted discriminator means before removing a `case undefined` default.                                                                                                |
| `alternateType-changed`         | A JavaScript-only `@@alternateType` changed the emitted type of a property.                                                                    | Follow the emitter unless a customized alias already covers the property; then point the alias at the new type.                                                                                                                                                          |

Whatever you decide, the interface, the serializer, and the deserializer must agree, and the wire names must stay the spec's. A requiredness or type change to a public model is a changelog entry, under **Breaking Changes** when it narrows what callers may pass or read.

For a feature-flag version increment, none of the rows apply: the target schema replaces the old one. See [preview-header.md](./preview-header.md).

## Tests

Add a focused serialization test for any shape you write by hand: the request body a caller builds reaches the wire, and a minimal response without the optional properties deserializes without `Invalid Date` or a thrown error.

## Precedents

- #40043 from Azure/azure-rest-api-specs#46314: read-only server fields on `AgentOptimizationJob` made optional.
- #40642 from Azure/azure-rest-api-specs#46465: narrow `TelephonyBindingCreate` and `TelephonyCampaignCreate` inputs.
- #39919 from Azure/azure-rest-api-specs#45852: `RealtimeFunctionToolParameters` kept as `Record<string, unknown>`.
- #39990 from Azure/azure-rest-api-specs#46316: telephony reason codes kept extensible.
- #39782 from Azure/azure-rest-api-specs#45444: JSON value types instead of `any` on Agent Insights models.
