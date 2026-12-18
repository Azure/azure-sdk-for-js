# Release History

## 1.0.0-beta.2 (Unreleased)

### Features Added

- Regenerated the client for `2026-10-15-preview`, including all eight Agent Hooks context variants and native Verdict responses. ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276))
- Updated the Foundry evaluation profile to require `targetResourceId` with the selected Guardrail ID, revision, and semantic digest. Explicit administrator hierarchy policies may be returned as additional evaluated layers. ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276))
- Provenance detection can now report AI declarations found in content metadata. `DetectedProvenanceType` adds `"Metadata"` alongside `"C2PA"` and `"Watermark"`. ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276))

### Breaking Changes

- `unifiedModerate` now accepts an `AgentContextUnion` and returns an `AgentEvaluationResult` envelope containing the native `verdict` and a policy-evaluation receipt at `extensions.aacs.receipt`. Policy and resource selectors move to the operation options and are sent as query parameters. ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276))
- Migrate the removed beta.1 exports as follows ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276)):
  - Replace `UnifiedModerateOptions` and its nested `UnifiedModerateContext` with a point-specific `AgentContextUnion` payload. Replace `UnifiedModerateSource` with its `interceptionPoint` discriminator (`AgentInterceptionPoint`).
  - Replace `UnifiedModerateResult` with `AgentEvaluationResult` and `AcsVerdict` with `AgentVerdictUnion`. Instead of the `UnifiedModerateVerdict` string or `AcsDecision`, read `result.verdict.decision` (`AgentDecision`: `"allow"`, `"deny"`, or `"transform"`).
  - Replace `AcsTransform` with `AgentTransform`, `AcsApproval` with the deny verdict's `approval` object (`AgentJsonObject`), and `AcsEvidence` with `AgentEvidence`.
  - Replace `AcsHarmResult` and `AcsHarmDetail` with `AgentHarmResult` and `AgentHarmDetail`. Read harm results from `result.extensions.aacs.receipt.harmResults` rather than the verdict.
- Replaced the rejected developer-policy selectors with `selectedPolicyId`, `selectedPolicyRevision`, and `selectedPolicySemanticDigest`; removed `appliedGeneration`; renamed the selected policy layer and policy-selection errors to match the corrected service contract. ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276))
- Renamed policy-layer `manifestRegoDigest` to `activatedArtifactDigest` and removed `supportedInterventionPoints`, `capabilityVersion`, `bindingEpoch`, and `readinessEpoch` from the public Foundry receipt. Authenticated producer identity, target identity, and project incarnation remain available. ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276))
- Agent Hooks SDK properties use `createdAt`, `initialization`, and `artifact`; the wire names remain `timestamp`, `agent_init`, and `artefact`. ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276))
- Without an explicit `apiVersion`, `unifiedModerate` uses `2026-10-15-preview`, `ContentProvenanceClient` uses `2026-09-01-preview`, and all other `ContentSafetyClient` operations and all `BlocklistClient` operations use `2024-09-01`. Setting `apiVersion` overrides the default for every operation on that client. The September Unified Moderate request and response format requires the earlier SDK contract. ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276))

### Bugs Fixed

- Keep blocklist paging customizations separate from API version conflicts when regenerating the client. ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276))
- Resolve regeneration conflicts in Unified Moderate request serialization and model exports while retaining the existing provenance and blocklist customizations. ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276))
- Preserve native JSON member names such as `__proto__` as own properties in tool arguments and opaque response metadata. ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276))
- Include explicit null in Verdict, warning and evidence property types where the Agent Hooks wire contract permits it. ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276))
- Keep AgentContext, Verdict and receipt discriminated unions closed so known variants cannot omit their required fields. ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276))
- Decode the current Foundry and named-policy public examples without requiring removed receipt fields, while preserving activated artifact digests and opaque selected-policy ETags. ([#40276](https://github.com/Azure/azure-sdk-for-js/pull/40276))

## 1.0.0-beta.1 (2026-09-18)

### Features Added

- Initial beta release of the modular `@azure/ai-content-safety` package, generated from API version `2026-09-01-preview`. ([#39966](https://github.com/Azure/azure-sdk-for-js/pull/39966))
- Added `ContentSafetyClient` operations for Unified Moderate, prompt shielding, and protected-material detection.
- Added `ContentProvenanceClient` with long-running content provenance detection and poller restoration.
- Added regex matching support for blocklist items.

### Breaking Changes

- Migrating from `@azure-rest/ai-content-safety` requires installing `@azure/ai-content-safety` and updating package imports.
- Replaced the default REST factory with named `ContentSafetyClient`, `ContentProvenanceClient`, and `BlocklistClient` classes.
- Added dedicated request models for blocklist item and blocklist update payloads so service-generated identifiers are not required as input.
- Changed `ImageData.content` from a base64-encoded string to raw `Uint8Array` bytes.

### Bugs Fixed

- Honor `byPage({ maxPageSize })` for initial, continuation, and resumed blocklist-item pages. The operation-level `maxpagesize` option remains supported but is deprecated.
- Preserve the custom response type in `restorePoller` deserialization callbacks.
