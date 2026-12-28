# Release History

## 2.12.1 (Unreleased)

### Features Added

- Add private-preview operations for managing Foundry knowledge bases, sources, and source files through `project.beta.knowledgeBases` and `project.beta.knowledgeSources`.

### Bugs Fixed

- Isolate concurrent and retried folder uploads in separate storage paths, and explain the file-ID requirement for single-file dataset uploads. [#41146](https://github.com/Azure/azure-sdk-for-js/pull/41146)
- Add `azure.resource_provider.namespace` alongside `az.namespace` on custom tracing spans. [#41114](https://github.com/Azure/azure-sdk-for-js/issues/41114)
- `datasets.uploadFolder()`, `datasets.uploadFile()` and `beta.models.create()` no longer follow symbolic links or junctions. Only regular files located within the selected folder are uploaded. `datasets.uploadFolder()` skips links and special files encountered while enumerating a folder, while `beta.models.create()` rejects a source folder that contains links or junctions (for example a Hugging Face Hub cache folder; copy the files into a regular folder first) or that contains no files. Passing a symbolic link as the file or folder to upload is rejected. On Windows, a folder whose real path cannot be resolved is rejected. Folder uploads reject an empty source path and enumerate the folder before transferring files. Detected changes to the enumerated entries abort the upload before a dataset or model version is created. Folders on file systems that do not report file IDs (for example some network drives, WebDAV, or VirtualBox shared folders) are not supported; copy the files to a local folder first. [#41146](https://github.com/Azure/azure-sdk-for-js/pull/41146)

## 2.12.0 (2026-12-11)

### Breaking Changes

- Rename the multipart request type for `project.skills.createFromFiles` from `CreateSkillVersionFromFilesBody` to `CreateSkillFromFilesBody`. `project.skills.listVersions` now uses its own `SkillsListVersionsOptionalParams` declaration, with no change to the method or option fields. [#41108](https://github.com/Azure/azure-sdk-for-js/issues/41108)
- Remove `allowed_tools` from `SkillInlineContent` and `Skills=V1Preview` from `FoundryFeaturesOptInKeys`. Use `Skills=V1Preview` only with agent definition operations that opt into skills. [#41093](https://github.com/Azure/azure-sdk-for-js/issues/41093)
- Move Skills operations from `project.beta.skills` to `project.skills`. These operations no longer send the `Skills=V1Preview` header; attaching skills to agents still requires the preview opt-in. [#41022](https://github.com/Azure/azure-sdk-for-js/issues/41022)

### Features Added

- Add `project.agents.unpublishFromMicrosoft365` to remove a Personal-scope Foundry agent publication from Microsoft 365 and Microsoft Teams. [#41049](https://github.com/Azure/azure-sdk-for-js/issues/41049)
- Add preview connection authorization operations (`getAuthorization`, `grantAuthorization`, and `revokeAuthorization`) on `project.agents` and opt-in egress credential rules for hosted agents. [#41049](https://github.com/Azure/azure-sdk-for-js/issues/41049)
- Add `simulator_type` to user conversation simulation configurations to select the default or adversarial strategy. [#41049](https://github.com/Azure/azure-sdk-for-js/issues/41049)

- Add `AccessBoundary` authorization for Autopilot agent endpoints and accept the `DigitalWorker=V1Preview` opt-in when patching an agent. [#40976](https://github.com/Azure/azure-sdk-for-js/issues/40976)
- Expose the Realtime `output_audio_buffer.started` and `output_audio_buffer.stopped` events with their response IDs. [#40976](https://github.com/Azure/azure-sdk-for-js/issues/40976)
- Add GIF and SVG output, image complexity controls, and new image models to `ImageGenTool`. [#40976](https://github.com/Azure/azure-sdk-for-js/issues/40976)
- Expose cache-write input token counts by cache lifetime in response usage. [#40976](https://github.com/Azure/azure-sdk-for-js/issues/40976)

### Bugs Fixed

- Reject Realtime connection attempts that close during startup and prevent duplicate shutdown of custom transports. [#41072](https://github.com/Azure/azure-sdk-for-js/pull/41072)
- Report unexpected Realtime WebSocket error closes in browsers instead of silently ending event iteration. [#40832](https://github.com/Azure/azure-sdk-for-js/pull/40832)
- Allow `sendResponseItem()`, `sendToolOutput()`, and `requestResponse()` on GPT Live sessions with Foundry-managed agent delegation. Foundry handles these commands in managed sessions, so the client no longer rejects function results for the managed agent's local tools or typed user input. Client delegation still rejects them. [#40837](https://github.com/Azure/azure-sdk-for-js/pull/40837)
- Fix a security issue in dataset uploads. [#40962](https://github.com/Azure/azure-sdk-for-js/pull/40962)

## 2.11.0 (2026-11-12)

### Breaking Changes

- Rename `AzureAITraceDataSourceEvalRunDataSource` to `TraceSourceEvalRunDataSource`, `AzureAITraceDataSourcePreviewEvalRunDataSource` to `TraceSourcePreviewEvalRunDataSource`, and `EvalCsvRunDataSource` to `CsvEvalRunDataSource`. Preserve their wire discriminators and update the evaluation source unions. [#40762](https://github.com/Azure/azure-sdk-for-js/issues/40762)
- Replace `AgentOptimizationJobStatus` with shared `JobStatus` for optimization job resources and list filters, removing the optimization-specific `"skipped"` status from the typed contract. [#40756](https://github.com/Azure/azure-sdk-for-js/issues/40756)
- Move Skills operations from `project.skills` back to `project.beta.skills`, replacing `SkillsOperations`, `Skills*OptionalParams`, and `SkillsDownloadResponse` with their corresponding `BetaSkills*` types. Keep the existing version-operation option aliases. [#40748](https://github.com/Azure/azure-sdk-for-js/pull/40748)
- Move `project.beta.agents.createFromPrompt` to `project.agents.createFromPrompt`, and move Realtime conversation and non-campaign telephony operations to `project.voiceAgents.conversations` and `project.voiceAgents.telephony`. Replace their `Beta*OptionalParams` and conversation-download response types with the corresponding non-beta types, and remove the empty `BetaAgentsOperations` and `BetaVoiceAgentsConversationsOperations` groups. Keep campaigns and GPT Live under `project.beta.voiceAgents`. [#40720](https://github.com/Azure/azure-sdk-for-js/issues/40720)
- Stop adding `VoiceAgents=V1Preview` automatically to native Realtime connections. Use `project.voiceAgents.realtime` and pass `{ foundryFeatures: "VoiceAgents=V1Preview" }` to `connect()` when the agent uses inline handoff, SIP transfer destinations, or `post_call`. Ordinary Realtime connections need no opt-in. [#40721](https://github.com/Azure/azure-sdk-for-js/issues/40721)
- Rename `VersionedDatasetReference` to `DatasetReference` for resolved evaluator-generation artifacts and require `DatasetReference.version`. Use `TelephonyCampaignDatasetReference` for `TelephonyCampaign.recipient_dataset`, retaining optional versions that resolve to latest during campaign preparation. [#40698](https://github.com/Azure/azure-sdk-for-js/issues/40698)
- Move outbound campaign operations from `project.beta.voiceAgents.campaigns` to `project.beta.voiceAgents.telephony`, retaining the preferred `deleteCampaign` name and renaming the `BetaVoiceAgentsCampaigns*OptionalParams` types to `BetaVoiceAgentsTelephony*OptionalParams`. Remove `BetaVoiceAgentsCampaignsOperations`. [#40692](https://github.com/Azure/azure-sdk-for-js/issues/40692)
- Narrow voice conversation-engine, greeting, interim-response, tool, and WebRTC error `type` properties from unrestricted strings to the corresponding named discriminator types. Use the supported literal values when constructing these models. [#40674](https://github.com/Azure/azure-sdk-for-js/issues/40674)
- Replace telephony create-request models with `TelephonyBindingCreateUnion` and `TelephonyCallJobCreate`, and rename `TelephonyOutboundFixedIntervalRetryPolicy` to `FixedIntervalRetryPolicy`. Use typed `TelephonyAddressUnion` objects for call-job sources, destinations, and transfer targets instead of scalar sources or `kind`-discriminated transfer destinations. [#40653](https://github.com/Azure/azure-sdk-for-js/issues/40653)
- Remove telephony binding lifecycle `status` properties, the binding-list `status` filter, and `TelephonyBindingStatus`. Use the remaining binding configuration fields for updates. [#40653](https://github.com/Azure/azure-sdk-for-js/issues/40653)
- Change `VoiceAgentResponseCreateParams.input` to `RealtimeResponseInputItem[]`, matching the upstream Realtime response input contract. [#40646](https://github.com/Azure/azure-sdk-for-js/issues/40646)
- Replace `VoiceAgentSubagentConfig.subagents` with discriminated `VoiceAgentSubagentConfigUnion` configurations. Use `VoiceAgentDelegateSubagentConfig` with `subagentType: "delegate"` for existing background specialists, or `VoiceAgentInlineSubagentConfig` with `subagentType: "inline"` for inline voice subagents. [#40640](https://github.com/Azure/azure-sdk-for-js/issues/40640)

### Features Added

- Add explicit `A2AAgents=V1Preview` opt-in for hosted-agent A2A passthrough through agent definition, code-upload, manifest, and endpoint writes. Keep prompt-agent A2A translation and ordinary agent operations free of automatic preview headers. [#40773](https://github.com/Azure/azure-sdk-for-js/issues/40773)
- Remove the required voice preview opt-in from Realtime/cascaded definitions, delegate subagents, phone system tools, agent generation, ordinary Realtime sessions, all stored Realtime conversation operations, and TPE/Twilio telephony. Keep SIP writes conditional and campaigns, GPT Live, inline handoff, SIP models, and post-call delivery in preview. [#40720](https://github.com/Azure/azure-sdk-for-js/issues/40720)
- Add optional `foundryFeatures` to `RealtimeConnectOptions` for explicit per-connection preview opt-in, using the `foundry-features` header in Node.js and the `foundry_features` query parameter in browsers and React Native. [#40721](https://github.com/Azure/azure-sdk-for-js/issues/40721)
- Expose the native Realtime client at `project.voiceAgents.realtime` and use this GA path in documentation and samples. [#40721](https://github.com/Azure/azure-sdk-for-js/issues/40721)
- Add `project.beta.voiceAgents.live` for native GPT Live WebSocket sessions, including typed events, streamed audio and transcripts, context appends, Responses function results, cancellation through operation signals, and graceful session finalization. Preserve existing Realtime behavior. [#40419](https://github.com/Azure/azure-sdk-for-js/pull/40419)
- Add self-contained Node.js samples and a README example for GPT Live text, PCM audio, and Responses function calling, with audio-clock and correlated instruction-acknowledgement guidance. [#40419](https://github.com/Azure/azure-sdk-for-js/pull/40419)
- Add focused VoiceAgents samples for inline handoff, stored conversation and recording inspection, and read-only campaign and call-job monitoring. [#40419](https://github.com/Azure/azure-sdk-for-js/pull/40419)
- Surface handoff and service-managed system-tool argument and input-collection events as typed Realtime events. [#40419](https://github.com/Azure/azure-sdk-for-js/pull/40419)
- Add named voice discriminator types and allow unknown string values in `RealtimeClientEventType` and `RealtimeConversationItemType` for forward compatibility. [#40674](https://github.com/Azure/azure-sdk-for-js/issues/40674)
- Add outbound campaign creation, validation errors, scheduling, cancellation, deletion, and operation tracking to `project.beta.voiceAgents.telephony`. Add `listCallJobs` and `deleteCallJob` to `project.voiceAgents.telephony`, including campaign-filtered job listing. [#40653](https://github.com/Azure/azure-sdk-for-js/issues/40653)
- Add voice system tools for language detection, digit recognition, SMS/DTMF collection and sending, and transfers, including private parameter binding and typed system-tool output. [#40653](https://github.com/Azure/azure-sdk-for-js/issues/40653)
- Add GPT Live voice definitions, delegation configuration, and native Live session and event models. Share settings through `VoiceAgentBaseDefinition`, retaining `VoiceAgentDefinition` for Realtime and defaulting omitted `sub_protocol` to Realtime without adding it to the wire payload. [#40646](https://github.com/Azure/azure-sdk-for-js/issues/40646)
- Add `project.beta.voiceAgents.liveConversations` for listing, reading, and deleting persisted Live conversations and retrieving their items and audio. Preserve preview headers and request options across cursor pages. [#40646](https://github.com/Azure/azure-sdk-for-js/issues/40646)
- Add preview inline voice subagents, handoff conditions and policy, effective handoff state, and started, completed, and aborted handoff events. Share voice settings through `VoiceAgentVoiceConfig` while preserving the flattened audio output wire shape. [#40640](https://github.com/Azure/azure-sdk-for-js/issues/40640)
- Add preview SIP bindings to `project.voiceAgents.telephony`, including optional display phone numbers and caller-number restrictions that can be cleared with an empty list. [#40640](https://github.com/Azure/azure-sdk-for-js/issues/40640)
- Add preview voice-agent `post_call` configuration for delivering transcripts to Event Grid connections and routines after a session ends, with optional `audio` delivery as a URL to the merged call recording. [#40616](https://github.com/Azure/azure-sdk-for-js/issues/40616) [#40720](https://github.com/Azure/azure-sdk-for-js/issues/40720)
- Add `review_target` to misalignment error details and `message` to realtime response failure details. [#40616](https://github.com/Azure/azure-sdk-for-js/issues/40616)

### Bugs Fixed

- Restore `"skipped"` in shared `JobStatus` for optimization job resources and list filters. [#40762](https://github.com/Azure/azure-sdk-for-js/issues/40762)
- Restore `PromptOptimizationConfiguration.context` to `OptimizationContextUnion[]`, preserving steering prompts, skill references, and agent traces during serialization and deserialization. [#40749](https://github.com/Azure/azure-sdk-for-js/issues/40749)
- Restore the `/skills` preview routes, query API versioning, and `Skills=V1Preview` headers for Skills requests and continuation pages. [#40748](https://github.com/Azure/azure-sdk-for-js/pull/40748)
- Normalize Realtime session handoff state so node descriptions use the public `display_description` property in `session.created` and `session.updated` events. [#40642](https://github.com/Azure/azure-sdk-for-js/pull/40642)
- Emit experimental Voice Agents tracing spans for `project.voiceAgents.telephony.deleteCallJob`, including failed and cancelled requests without recording call contents. [#40642](https://github.com/Azure/azure-sdk-for-js/pull/40642)
- Allow explicit `null` turn detection in Realtime voice-agent definitions for manually controlled input, matching the documented configuration contract. [#40419](https://github.com/Azure/azure-sdk-for-js/pull/40419)
- Preserve service error details when pagination or long-running operations fail, including invalid-cursor and ETag errors. [#40419](https://github.com/Azure/azure-sdk-for-js/pull/40419)
- Preserve HTTP status and raw details for gateway failures without an `error` envelope, instead of throwing a nested-model `TypeError`. [#40419](https://github.com/Azure/azure-sdk-for-js/pull/40419)
- Correlate the Realtime tracing sample and Voice Agent documentation example with the requested response instead of closing on a generated greeting. [#40419](https://github.com/Azure/azure-sdk-for-js/pull/40419)
- Resolve campaign creation and cancellation pollers through a final Campaign GET guarded by the initiating response's `Operation-Id`, preventing monitor deserialization failures and results from a reused campaign name. [#40653](https://github.com/Azure/azure-sdk-for-js/issues/40653)
- Accept campaign and telephony binding creation inputs without requiring service-generated response fields, while retaining complete response models. [#40653](https://github.com/Azure/azure-sdk-for-js/issues/40653)
- Send the canonical `agent_version_override` query parameter in Realtime handshakes, while retaining reserved-name checks and structured-input snapshots. Preserve Node.js structured inputs in a header; require explicit `query.structured_inputs` opt-in before placing them in a URL. Browser transport remains query-based. [#40646](https://github.com/Azure/azure-sdk-for-js/issues/40646) [#40727](https://github.com/Azure/azure-sdk-for-js/pull/40727)
- Encode direct outbound call-job schedule dates as whole Unix seconds without mutating caller inputs or wrapping timestamps beyond 2038. Reject invalid dates before sending a request. [#40727](https://github.com/Azure/azure-sdk-for-js/pull/40727)
- Wait for an existing Realtime agent's startup greeting before requesting the weather response in the text-and-tools sample. [#40727](https://github.com/Azure/azure-sdk-for-js/pull/40727)

### Other Changes

- Regenerate the client from azure-rest-api-specs commit `204e491900807846c55f1fc0191af90706d6c199`, preserving customized client behavior and checking preview opt-ins through the maintained agent PATCH-options rename. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/204e491900807846c55f1fc0191af90706d6c199). [#40773](https://github.com/Azure/azure-sdk-for-js/issues/40773)
- Deprecate the beta Realtime compatibility alias in favor of `project.voiceAgents.realtime`, and deprecate `project.beta.voiceAgents.telephony.deleteTelephony` in favor of `deleteCampaign`. [#40721](https://github.com/Azure/azure-sdk-for-js/issues/40721)
- Rename the session and session-file sample and notebook to `agentSessions`, matching their `project.agents` usage without changing hosted deployment behavior. [#40721](https://github.com/Azure/azure-sdk-for-js/issues/40721)
- Keep published TypeScript and JavaScript Voice samples compatible with the released 2.10.0 SDK; retain examples requiring unreleased APIs in `samples-dev` until the corresponding release. [#40727](https://github.com/Azure/azure-sdk-for-js/pull/40727)
- Regenerate the client from azure-rest-api-specs commit `56dfbc9e3cf89ab5fa013932d63410b8fa982098`, preserving customized client behavior and evaluation data-source serialization. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/56dfbc9e3cf89ab5fa013932d63410b8fa982098). [#40762](https://github.com/Azure/azure-sdk-for-js/issues/40762)
- Regenerate the client from azure-rest-api-specs commit `491a64aebe41b99281425b515b1288d5e29290e8`, preserving customized client behavior. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/491a64aebe41b99281425b515b1288d5e29290e8). [#40756](https://github.com/Azure/azure-sdk-for-js/issues/40756)
- Regenerate the client from azure-rest-api-specs commit `134c3c4624ca04410c740d1230a82cba31595be9`, preserving customized client behavior. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/134c3c4624ca04410c740d1230a82cba31595be9). [#40749](https://github.com/Azure/azure-sdk-for-js/issues/40749)
- Regenerate the client from azure-rest-api-specs commit `a75562c31c8c17a88e532a127b130f052930a54a`, reconciling the Skills preview reversion and campaign relocation while preserving authentication, tracing, paging, and guarded campaign poller results. Preserve historical tool-alias barrel exports in the customization resolver. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/a75562c31c8c17a88e532a127b130f052930a54a). [#40748](https://github.com/Azure/azure-sdk-for-js/pull/40748)
- Regenerate the client from azure-rest-api-specs commit `56d0a40aac679a336fce7fd8ba7dafbbac751374`, preserving tracing, cognitive authentication, cursor paging, and guarded campaign poller results across the voice GA split. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/56d0a40aac679a336fce7fd8ba7dafbbac751374). [#40720](https://github.com/Azure/azure-sdk-for-js/issues/40720)
- Regenerate the client from azure-rest-api-specs commit `029ccd85da3da9a7c4a654becdad37e0d43846fe`, separating resolved dataset references from telephony campaign inputs while preserving customized client behavior. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/029ccd85da3da9a7c4a654becdad37e0d43846fe). [#40698](https://github.com/Azure/azure-sdk-for-js/issues/40698)
- Regenerate the client from azure-rest-api-specs commit `d7363f1cd9566b2a85b25b30ca5e28f893d36f2c`, moving campaign operations into telephony while preserving guarded final resource resolution, preview headers, and cursor paging. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/d7363f1cd9566b2a85b25b30ca5e28f893d36f2c). [#40692](https://github.com/Azure/azure-sdk-for-js/issues/40692)
- Regenerate the client from azure-rest-api-specs commit `30ed36b5ac7a3015dfae9832478e7254e9c811e1`, preserving released tool names, compatibility aliases, and customized client behavior. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/30ed36b5ac7a3015dfae9832478e7254e9c811e1). [#40674](https://github.com/Azure/azure-sdk-for-js/issues/40674)
- Regenerate the client from azure-rest-api-specs commit `8d46b0a57a38e80d47535db5705c1f9154722e9b`, retaining customized tracing, preview headers, cursor paging, and public tool aliases. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/8d46b0a57a38e80d47535db5705c1f9154722e9b). [#40653](https://github.com/Azure/azure-sdk-for-js/issues/40653)
- Regenerate the client from azure-rest-api-specs commit `a868344d9bc9274f4897766b001d996f39dd4599`, preserving customized client behavior, tracing, and Realtime serialization. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/a868344d9bc9274f4897766b001d996f39dd4599). [#40646](https://github.com/Azure/azure-sdk-for-js/issues/40646)
- Regenerate the client from azure-rest-api-specs commit `047993e651cabbd249e5cf83e2a2056b6737b388`, preserving customized tool aliases, client behavior, and preview headers. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/047993e651cabbd249e5cf83e2a2056b6737b388). [#40640](https://github.com/Azure/azure-sdk-for-js/issues/40640)
- Regenerate from azure-rest-api-specs commit `ef1f55a194fedc8de81a785d685bd2749e6cc72c` to restore released tool names in generated output. Preserve `Tool*` compatibility aliases and customized converter behavior through explicit historical identity mappings. [Upstream change](https://github.com/Azure/azure-rest-api-specs/pull/47872). [#40636](https://github.com/Azure/azure-sdk-for-js/pull/40636)
- Regenerate the client from azure-rest-api-specs commit `f5ead4e289e118a0037dabc893316670e5435850`, exposing the emitted `Tool*` names as aliases while preserving existing tool shapes and serializer dispatch. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/f5ead4e289e118a0037dabc893316670e5435850). [#40616](https://github.com/Azure/azure-sdk-for-js/issues/40616)

## 2.10.0 (2026-10-30)

### Breaking Changes

- Require `max_samples` in `SimulationSeedDataGenerationJobConfiguration` when creating simulation-seed data-generation jobs through `project.datasets.createGenerationJob`. [#40570](https://github.com/Azure/azure-sdk-for-js/issues/40570)
- Align routine options with the generated V2 preview contract introduced in [#39782](https://github.com/Azure/azure-sdk-for-js/pull/39782). Remove `Routines=V1Preview` from routine options and `FoundryFeaturesOptInKeys`, remove the unsupported `before` parameter from routine and run lists, and narrow `order` to `PageOrder` (`"asc" | "desc"`).

### Features Added

- Add voice-agent `soundscape` configuration for built-in background ambience and opening, working, transfer, and closing cues on telephony calls. [#40502](https://github.com/Azure/azure-sdk-for-js/issues/40502)
- Add managed Azure Speech transcription `profanity_filter` modes, the `azure-speech-streaming` transcription model, and headset and personalized noise suppression options. [#40502](https://github.com/Azure/azure-sdk-for-js/issues/40502)
- Add `enable_memory_snapshot` to hosted agent definitions and `voice_conversation_engine` to supported agent protocols. [#40502](https://github.com/Azure/azure-sdk-for-js/issues/40502)
- Add GPT Image 2.5 Sunburst and Flare model identifiers, including their dated snapshots, and `xhigh` and `max` image quality options. [#40502](https://github.com/Azure/azure-sdk-for-js/issues/40502)

### Other Changes

- Regenerate the client from azure-rest-api-specs commit `4c0bca84cb8862569a22ec3f8fae2a6e14871a97`. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/4c0bca84cb8862569a22ec3f8fae2a6e14871a97). [#40570](https://github.com/Azure/azure-sdk-for-js/issues/40570)
- Regenerate the client from azure-rest-api-specs commit `1af5aada936fd34b72a8362d832b4d7fcd0a9ac6`, preserving customized transcription fields and voice audio contracts. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/1af5aada936fd34b72a8362d832b4d7fcd0a9ac6). [#40502](https://github.com/Azure/azure-sdk-for-js/issues/40502)

## 2.9.0 (2026-10-19)

### Breaking Changes

- Remove `VoiceResponseBase` and `VoiceAgentRealtimeResponseBase`, composing their fields directly into `VoiceResponse` and `VoiceAgentRealtimeResponse`. Make persisted response `id` and `conversation_id` optional and change `VoiceResponse.metadata` to `Metadata`, with SDK keys under `additionalProperties` and unchanged flat wire metadata. Preserve the Foundry audio contract and string voice API. [#40339](https://github.com/Azure/azure-sdk-for-js/issues/40339)
- Rename Teams Phone binding models from `*TeamsPhoneExtension*` to `*TeamsPhoneExtensibility*` and replace `teams_phone_extension` with `teams_phone_extensibility` in `TelephonyProvider`, binding discriminators, and `TelephonyCallLifecycleEventSource`. [#40216](https://github.com/Azure/azure-sdk-for-js/issues/40216)

### Features Added

- Add `MicrosoftCopilotHarness` and `MicrosoftCopilotToolsetPreview` for prompt agents, including built-in tool enablement overrides and the `MicrosoftCopilot=V1Preview` opt-in. Retain the legacy GitHub Copilot contracts for compatibility. [#40375](https://github.com/Azure/azure-sdk-for-js/issues/40375)
- Add OpenTelemetry tracing for Voice Agents generation, telephony mutations, conversation deletion, and realtime connection/response lifecycles using the existing experimental tracing configuration. Include content-free message summaries, response duration/token metrics, aggregate audio bytes, and SDK-observed first-audio latency. Preserve message roles and correlate delayed audio transcripts without replacing newer pending input. Message contents require `contentRecording: true`; raw media and transport authentication fields are excluded. [#40320](https://github.com/Azure/azure-sdk-for-js/pull/40320)
- Add `FineTuningSessions=V1Preview` to `FoundryFeaturesOptInKeys`. [#40216](https://github.com/Azure/azure-sdk-for-js/issues/40216)

### Other Changes

- Upgrade `openai` dependency to `^7.28.0` and `ws` to `^8.21.0`. [#39489](https://github.com/Azure/azure-sdk-for-js/issues/39489)
- Regenerate the client from azure-rest-api-specs commit `a7ef5b9218652546fbbddea463a4ac56e187102f` and document the Microsoft Copilot replacements for legacy GitHub Copilot models. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/a7ef5b9218652546fbbddea463a4ac56e187102f). [#40375](https://github.com/Azure/azure-sdk-for-js/issues/40375)
- Regenerate the client from azure-rest-api-specs commit `24b904e4e5f77231feaf05e3d39fca48dc531565` to simplify OpenAI-backed voice models while retaining customized MCP tools, response inputs, audio serialization, and realtime behavior. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/24b904e4e5f77231feaf05e3d39fca48dc531565). [#40339](https://github.com/Azure/azure-sdk-for-js/issues/40339)
- Regenerate the client from azure-rest-api-specs commit `9224f3baca6db983469634f3e7ff723697f76d92` and update `SessionConfiguration.idle_timeout_seconds` documentation to reflect the increased maximum of 14,400 seconds (4 hours), retaining the 120-second minimum and 900-second server default. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/9224f3baca6db983469634f3e7ff723697f76d92). [#40224](https://github.com/Azure/azure-sdk-for-js/issues/40224)
- Regenerate the client from azure-rest-api-specs commit `98d958ad0d13deafa0d66119bc99301324cd86bd`, keeping the existing `VoiceAgentTransport` contract reachable in emitted code. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/98d958ad0d13deafa0d66119bc99301324cd86bd). [#40216](https://github.com/Azure/azure-sdk-for-js/issues/40216)

## 2.8.0 (2026-10-05)

### Breaking Changes

- Flatten `project.evaluators.createGenerationJob` to accept `EvaluatorGenerationInputs` directly. Replace `EvaluatorGenerationJob.inputs` with top-level `sources`, `model`, `evaluator_name`, `evaluator_display_name`, and `evaluator_description` fields. Preserve the `JobPoller<EvaluatorVersion>` return type. [#40179](https://github.com/Azure/azure-sdk-for-js/issues/40179)
- Rename data-generation `DataGenerationJobOptions` and its scenario-specific variants to `DataGenerationJobConfiguration` and corresponding `*Configuration` types. Rename evaluation and fine-tuning `*OutputTarget` types to `*OutputConfiguration`. [#40179](https://github.com/Azure/azure-sdk-for-js/issues/40179)
- Adopt upstream `DataGenerationJobType` values, removing the legacy `task_generation` discriminator and deprecated `TaskGenerationDataGenerationJobOptions` model. Use `simulation_seed` with `SimulationSeedDataGenerationJobConfiguration` for task generation. [#40179](https://github.com/Azure/azure-sdk-for-js/issues/40179)
- Rename data-generation job scenario values `supervised_finetuning` and `reinforcement_finetuning` to `supervised_finetuning_preview` and `reinforcement_finetuning_preview` in `DataGenerationJobScenario` and the corresponding job input and response models. Keep `evaluation` unchanged. [#40166](https://github.com/Azure/azure-sdk-for-js/issues/40166)
- Move evaluator version CRUD, list, and generation-job operations from `project.beta.evaluators` to `project.evaluators`, replacing their `BetaEvaluators*OptionalParams` types with `Evaluators*OptionalParams`. Keep `getCredentials`, `pendingUpload`, and their options under `project.beta.evaluators`. [#40152](https://github.com/Azure/azure-sdk-for-js/issues/40152)
- Move data-generation job operations from `project.beta.datasets` to `project.datasets`, replace `BetaDatasets*GenerationJob*OptionalParams` with the corresponding `Datasets*GenerationJob*OptionalParams`, and remove the empty `BetaDatasetsOperations` group. Preserve the `DataGenerationJobs=V1Preview` header and `JobPoller<DataGenerationJobResult>` return type. [#40147](https://github.com/Azure/azure-sdk-for-js/issues/40147)
- Move optimization job operations from `project.beta.agents` to `project.agents`, replace their `BetaAgents*OptimizationJobOptionalParams` types with `Agents*OptimizationJobOptionalParams`, and remove the `AgentsOptimization=V2Preview` opt-in. [#40126](https://github.com/Azure/azure-sdk-for-js/issues/40126)
- Replace optimization job `inputs` and `progress` with top-level `optimization_configuration`, `optimization_model_configuration`, optional `target_configuration`, and read-only `run_duration_ms`. Replace the old dataset, evaluator, options, progress, list-item, and promotion models and their dependent deprecated aliases with the redesigned optimization configuration and candidate contracts. [#40126](https://github.com/Azure/azure-sdk-for-js/issues/40126)
- Reshape optimization candidates around required candidate/job identifiers, lifecycle status and start time, optional typed output mutations, evaluation, and promotion metadata. Replace embedded job-result candidates with `candidate_summary`, required `token_usage` and `latency_metrics`, and optional `termination_reason`; retrieve candidates through the new candidate operations. [#40126](https://github.com/Azure/azure-sdk-for-js/issues/40126)
- Flatten `project.beta.datasets.createGenerationJob` inputs into `DataGenerationJobInputsUnion`, rename `options` to `generation_configuration`, and replace `DataGenerationJobOutputOptions` with scenario-specific `output_configuration` models. Return `DataGenerationJobUnion` from get, list, and cancel operations, with top-level input fields instead of an `inputs` wrapper. [#40126](https://github.com/Azure/azure-sdk-for-js/issues/40126)
- Remove the `foundryFeatures` option from evaluator generation-job, credential, and pending-upload operations after the upstream GA promotion. These operations no longer send the `Evaluations=V1Preview` header automatically. [#40096](https://github.com/Azure/azure-sdk-for-js/issues/40096)

### Features Added

- Add per-connection `query` parameters to `project.beta.voiceAgents.realtime.connect`, with automatic URL encoding, endpoint query overrides and removal, and validation of SDK-reserved names. [#40138](https://github.com/Azure/azure-sdk-for-js/pull/40138)
- Add `project.agents.estimateOptimizationJob`, `listOptimizationCandidates`, `getOptimizationCandidate`, and `promoteOptimizationCandidate` for estimating optimization costs and inspecting or promoting generated candidates. Support agent and prompt optimization configurations, typed mutations, and target-completion or conversation-simulation evaluation sets. [#40126](https://github.com/Azure/azure-sdk-for-js/issues/40126)
- Add scenario-specific evaluation, supervised fine-tuning, and reinforcement fine-tuning data-generation output configurations under `project.datasets`, including fine-tuning filenames, write modes, and merge-file identifiers. [#40126](https://github.com/Azure/azure-sdk-for-js/issues/40126)
- Add `BrowserAutomationTool` and `BrowserAutomationToolboxTool` for configuring the `browser_automation` tool on agents and toolboxes, while retaining the existing preview tool contracts. [#40063](https://github.com/Azure/azure-sdk-for-js/issues/40063)
- Add `OpenAPI` and `RemoteA2A` connection types. [#40063](https://github.com/Azure/azure-sdk-for-js/issues/40063)
- Add `transport` option to `VoiceAgentRealtimeClientConnectOptions` for selecting between the `"websocket"` (default) and `"webrtc"` realtime connection transports. [#40102](https://github.com/Azure/azure-sdk-for-js/pull/40102)

### Bugs Fixed

- Send voice-agent structured inputs using the service-defined `structured_input` query parameter in browsers and React Native, and snapshot structured inputs before authentication so caller mutations cannot change the handshake. [#40138](https://github.com/Azure/azure-sdk-for-js/pull/40138)
- Follow `last_id` / `has_more` cursors and forward caller request options and preview headers when listing data-generation jobs through `project.datasets`. [#40147](https://github.com/Azure/azure-sdk-for-js/issues/40147)
- Follow `last_id` / `has_more` cursors and forward caller headers when listing optimization jobs. Preserve caller polling headers and the queued job identity after the GA promotion without injecting the retired preview header. [#40126](https://github.com/Azure/azure-sdk-for-js/issues/40126)
- Fix evaluator generation-job listing (now `project.evaluators.listGenerationJobs`) to read the customized `data` response and follow `last_id` / `has_more` cursors. [#40096](https://github.com/Azure/azure-sdk-for-js/issues/40096)
- Forward caller request options and headers on evaluator list continuation requests, and preserve custom polling headers and job identity without injecting a preview header. [#40096](https://github.com/Azure/azure-sdk-for-js/issues/40096)

### Other Changes

- Regenerate the client from azure-rest-api-specs commit `1a33d4c4bc483e7464d8e14ed5382c05f2ca5c2e`, including clarified agent optimization estimate-band documentation. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/1a33d4c4bc483e7464d8e14ed5382c05f2ca5c2e). [#40179](https://github.com/Azure/azure-sdk-for-js/issues/40179)
- Regenerate the client from azure-rest-api-specs commit `2b572b3a58b56537b66ed3c6f9fc9e93eb6c4af0`. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/2b572b3a58b56537b66ed3c6f9fc9e93eb6c4af0). [#40166](https://github.com/Azure/azure-sdk-for-js/issues/40166)
- Add multi-turn evaluation samples under `samples-dev/evaluations`: conversation evaluation over a JSONL dataset, conversation simulation against an agent, synthetic generation-with-simulation, and trace-based evaluation by conversation/trace ID and by agent filter. [#40161](https://github.com/Azure/azure-sdk-for-js/pull/40161)
- Keep custom code, prompt, and endpoint evaluator definitions in preview, requiring explicit `requestOptions.headers` opt-in with `"foundry-features": "Evaluations=V1Preview"` on `project.evaluators`; rubric definitions remain generally available without this header. [#40152](https://github.com/Azure/azure-sdk-for-js/issues/40152)
- Regenerate the client from azure-rest-api-specs commit `8c957a5e7a56a9852ac6ec588a543eb5a514bc5c`. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/8c957a5e7a56a9852ac6ec588a543eb5a514bc5c). [#40152](https://github.com/Azure/azure-sdk-for-js/issues/40152)
- Regenerate the client from azure-rest-api-specs commit `b877f34c27ff72652f31f271505fa505d5787edc`. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/b877f34c27ff72652f31f271505fa505d5787edc). [#40147](https://github.com/Azure/azure-sdk-for-js/issues/40147)
- Regenerate the client from azure-rest-api-specs commit `35f603d55852190612789712f9812461903a3c58`. Rename the then-beta `project.beta.evaluators.createGenerationJob` parameter back from `body` to `job` without changing its position or behavior. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/35f603d55852190612789712f9812461903a3c58). [#40126](https://github.com/Azure/azure-sdk-for-js/issues/40126)
- Regenerate the client from azure-rest-api-specs commit `f349669dbbb06d16ef38e3235d6872d843ac4301`. Rename the then-beta `project.beta.evaluators.createGenerationJob` parameter from `job` to `body` without changing its position, request shape, or `JobPoller<EvaluatorVersion>` return type. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/f349669dbbb06d16ef38e3235d6872d843ac4301). [#40096](https://github.com/Azure/azure-sdk-for-js/issues/40096)

## 2.7.1 (2026-09-23)

### Bugs Fixed

- Fix browser bundling of `VoiceAgentRealtimeClient` and `AIProjectClient` by isolating Node.js-only dataset and model file uploads from the browser entry point. [#40054](https://github.com/Azure/azure-sdk-for-js/pull/40054)

## 2.7.0 (2026-09-18)

### Breaking Changes

- Remove `max_samples` from the shared `DataGenerationJobOptions` and inherited `SimulationSeedDataGenerationJobOptions` contract. Keep it required on `SimpleQnADataGenerationJobOptions`, `TaskGenerationDataGenerationJobOptions`, and `ToolUseFineTuningDataGenerationJobOptions`, and make it optional on `TracesDataGenerationJobOptions`. [#39911](https://github.com/Azure/azure-sdk-for-js/issues/39911)
- Move telephony operations from `project.beta.agents` and `project.beta.agentTelephony` to `project.beta.voiceAgents.telephony`, with shorter names such as `createBinding` and `listCalls`. Move `project.beta.agentEndpointConversations` to `project.beta.voiceAgents.conversations` and rename the associated operation and options types. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/2de409f907e0b84ec714953e86025c1a2668add0)
- Rename `project.beta.agents.generate` to `project.beta.agents.createFromPrompt`. Keep its request body and preview opt-in behavior unchanged. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/2de409f907e0b84ec714953e86025c1a2668add0)
- Rename voice item-audio methods to `getAudioItem`, `downloadAudioItem`, `getGeneratedAudioItem`, and `downloadGeneratedAudioItem`, with matching response type names. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/6bbf003013d52052af35f57f1f29daff9e536ad5)
- Rename `connection` to `connection_name` on telephony binding contracts. Replace `telephony_binding_id` with required `connection_name` and scalar `source` fields on outbound call-job contracts. [Azure/azure-rest-api-specs#46289](https://github.com/Azure/azure-rest-api-specs/pull/46289)
- Remove the public `project.beta.voiceAgentWebSocket.connectVoiceAgent` handshake operation; the underlying realtime protocol operation is now internal. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/2de409f907e0b84ec714953e86025c1a2668add0)
- Remove campaign operations and their supporting models and options from `project.beta.voiceAgents.telephony`. Outbound call jobs, bindings, and calls remain available. [Azure/azure-rest-api-specs#46418](https://github.com/Azure/azure-rest-api-specs/pull/46418)
- Rename `VoiceAudioItemResponse`, `VoiceGeneratedAudioItemResponse`, and `VoiceRecordingResponse` to `VoiceAudioItem`, `VoiceGeneratedAudioItem`, and `VoiceRecording`, respectively. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/ca6532606645a9f69005bf52b1e53f37aad0c09b)
- Make `TelephonyOutboundFixedIntervalRetryPolicy.interval` required and replace the removed `TelephonyOutboundRetryPolicyResponseUnion` with `TelephonyOutboundRetryPolicyUnion` on `TelephonyCallJob.retry_policy`. The shared policy has optional `max_attempts`. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/ca6532606645a9f69005bf52b1e53f37aad0c09b)
- Remove the unreleased `BrowserAutomationTool` and `BrowserAutomationToolboxTool` contracts. Use the retained `BrowserAutomationPreviewTool` and `BrowserAutomationPreviewToolboxTool` contracts instead. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/ca6532606645a9f69005bf52b1e53f37aad0c09b)
- Rename `startedAfter` and `startedBefore` to `startedAfterTime` and `startedBeforeTime` in the options for `project.beta.voiceAgents.telephony.listCalls`. Keep the `started_after` and `started_before` wire query names unchanged. [Azure/azure-rest-api-specs#46423](https://github.com/Azure/azure-rest-api-specs/pull/46423)

### Features Added

- Add voice agent definitions to `project.agents.createVersion` and `project.beta.agents.createFromPrompt` for authoring a voice agent from a natural-language goal, with `VoiceAgents=V1Preview` opt-in. Include audio, greeting, tool, avatar, subagent, and conversation-storage configuration, plus realtime voice event models. [#39911](https://github.com/Azure/azure-sdk-for-js/issues/39911)
- Add telephony binding management, call history and lifecycle operations, and transfer-target configuration to `project.beta.voiceAgents.telephony` for Twilio and Teams Phone Extension voice agents. [#39911](https://github.com/Azure/azure-sdk-for-js/issues/39911)
- Add outbound call jobs to `project.beta.voiceAgents.telephony`, including creation, retrieval, and cancellation. [#39911](https://github.com/Azure/azure-sdk-for-js/issues/39911)
- Add `project.beta.voiceAgents.conversations` for listing and retrieving voice conversations, responses, and items, deleting conversations, and retrieving or downloading recorded and generated audio. [#39911](https://github.com/Azure/azure-sdk-for-js/issues/39911)
- Add explicit `trace_ids` filtering and dataset output `write_mode` options (`overwrite` or `merge`) to data generation jobs under `project.beta.datasets`. [#39911](https://github.com/Azure/azure-sdk-for-js/issues/39911)
- Add the optional read-only `AgentSessionResource.stopped_at` timestamp for hosted-agent session lifecycle tracking. [Azure/azure-rest-api-specs#46214](https://github.com/Azure/azure-rest-api-specs/pull/46214)
- Add known telephony lifecycle, call-end, and outbound-job reason codes while retaining support for unknown string values. [Azure/azure-rest-api-specs#46316](https://github.com/Azure/azure-rest-api-specs/pull/46316)
- Expose typed system, user, and assistant message items already supported by realtime voice conversations. [#39911](https://github.com/Azure/azure-sdk-for-js/issues/39911)
- Expose voice transcription language metadata, multiple language hints, and keyword configuration from the regenerated models. [#39911](https://github.com/Azure/azure-sdk-for-js/issues/39911)
- Expose the existing `external_web_access` setting on web search tools and toolbox tools to control live web access. [#39911](https://github.com/Azure/azure-sdk-for-js/issues/39911)
- Add `project.beta.voiceAgents.realtime` (`VoiceAgentRealtimeClient`), a WebSocket client for bidirectional streaming of text, audio (`audio/pcm`, `audio/pcmu`, `audio/pcma`), and tool calls with a voice agent, with browser and React Native support (a Microsoft Entra bearer token carried in the WebSocket subprotocol, since browsers cannot set a custom `Authorization` header on a WebSocket upgrade request). Connections yield `VoiceAgentRealtimeEvent`, including `VoiceAgentUnknownEvent` fallbacks that preserve the original event type and payload for forward compatibility. [#39922](https://github.com/Azure/azure-sdk-for-js/pull/39922) [#40010](https://github.com/Azure/azure-sdk-for-js/pull/40010)
- Add the optional `async` flag to function and custom tool definitions. [Azure/azure-rest-api-specs#46209](https://github.com/Azure/azure-rest-api-specs/pull/46209)
- Add `gpt-image-2` and `gpt-image-2-2026-04-21` to the supported `ImageGenTool.model` values. [Azure/azure-rest-api-specs#46209](https://github.com/Azure/azure-rest-api-specs/pull/46209)
- Expose structured misalignment details on `ErrorModel.misalignment`. [Azure/azure-rest-api-specs#46209](https://github.com/Azure/azure-rest-api-specs/pull/46209)
- Add `project.toolboxes.invokeLatestToolboxMcp` for invoking the latest toolbox version through its MCP endpoint. [#39933](https://github.com/Azure/azure-sdk-for-js/pull/39933)

### Other Changes

- Keep verbose dataset upload diagnostics focused on noncredential metadata as a defense-in-depth logging improvement. [#39993](https://github.com/Azure/azure-sdk-for-js/pull/39993)
- Regenerate the client from azure-rest-api-specs commit `710828f4424a112000ac9a81896a8648f87b7548`. [Upstream change](https://github.com/Azure/azure-rest-api-specs/commit/710828f4424a112000ac9a81896a8648f87b7548)
- Preserve existing public model exports and custom serializers when the emitter separates models into namespaces. [#39911](https://github.com/Azure/azure-sdk-for-js/issues/39911)
- Add samples for voice definitions, voice generation, and read-only telephony inspection, with offline public-client tests for voice authoring and telephony operations. [#39911](https://github.com/Azure/azure-sdk-for-js/issues/39911)
- Add the `ws` and `https-proxy-agent` dependencies, required by `project.beta.voiceAgents.realtime`.

## 2.6.0 (2026-09-03)

### Features Added

- Add `project.beta.agentInsightMonitors` for creating and managing Agent Insights monitors, runs, and insights. [#39797](https://github.com/Azure/azure-sdk-for-js/pull/39797)
- Add `RunOperationState` and `RunPoller` types, exposing the `runId` of an Agent Insights run on the poller returned by `project.beta.agentInsightMonitors.createRun`. [#39797](https://github.com/Azure/azure-sdk-for-js/pull/39797)
- Add Microsoft 365 publishing operations and digital-worker metadata to `project.agents`. [#39797](https://github.com/Azure/azure-sdk-for-js/pull/39797)
- Add A2A tools and protocol configuration, shell tools for agents and toolboxes, and Model Router control contracts. [#39797](https://github.com/Azure/azure-sdk-for-js/pull/39797)
- Add hosted-agent session configuration and routine dispatch authorization options. [#39797](https://github.com/Azure/azure-sdk-for-js/pull/39797)
- Add opt-in preview support for creating and listing draft agent versions through the `draft` and `includeDrafts` options when callers set `foundryFeatures: "DraftAgents=V1Preview"`. [#39797](https://github.com/Azure/azure-sdk-for-js/pull/39797)
- Add invocation content moderation configuration to `RaiConfig`, including request and response text selectors. [#39856](https://github.com/Azure/azure-sdk-for-js/issues/39856)
- Add the optional `operationId` property to `BetaAgentInsightMonitorsCreateRunOptionalParams` for idempotent retries. [#39856](https://github.com/Azure/azure-sdk-for-js/issues/39856)

### Other Changes

- Regenerate the client from azure-rest-api-specs commit `641d5b415a03c9ca61eb469e46f8ef10b55d9caa`. [#39759](https://github.com/Azure/azure-sdk-for-js/issues/39759)

## 2.5.0 (2026-08-20)

### Features Added

- Add beta agent optimization models with `AgentOptimization*` names and `OptimizedAgentIdentifier`, while retaining the previous names as deprecated aliases. [#39650](https://github.com/Azure/azure-sdk-for-js/issues/39650)
- Add `SimulationSeedDataGenerationJobOptions` with the `simulation_seed` discriminator, while retaining `TaskGenerationDataGenerationJobOptions` compatibility. [#39650](https://github.com/Azure/azure-sdk-for-js/issues/39650)
- Update `project.beta.routines` to the `Routines=V2Preview` contract while retaining the previous list options for compatibility. [#39650](https://github.com/Azure/azure-sdk-for-js/issues/39650)
- Add the optional `cache_write_tokens` property to `ResponseUsageInputTokensDetails`. [#39650](https://github.com/Azure/azure-sdk-for-js/issues/39650)
- Add programmatic tool calling with `ProgrammaticToolCallingParam`, `SpecificProgrammaticToolCallingParam`, and `allowed_callers` configuration on callable tools. [#39650](https://github.com/Azure/azure-sdk-for-js/issues/39650)
- Add `output_schema` configuration to function tools. [#39650](https://github.com/Azure/azure-sdk-for-js/issues/39650)
- Add `Reasoning.mode`, the `ReasoningModeEnum` type, and the `max` reasoning effort. [#39650](https://github.com/Azure/azure-sdk-for-js/issues/39650)
- Add `redact_private_content` to trace data generation jobs and `registry_connection_id` to container configuration. [#39650](https://github.com/Azure/azure-sdk-for-js/issues/39650)
- Add the `VoiceAgents=V1Preview` agent definition opt-in key. [#39650](https://github.com/Azure/azure-sdk-for-js/issues/39650)

### Bugs Fixed

- Tracing: Agent creation spans now correctly parent nested HTTP spans by activating span context via `runInSpanContext`.
- Tracing: Agent creation spans now set `error.type` attribute and `ERROR` status when the operation fails.

### Other Changes

- Add the `agents/agentProgrammaticToolCalling.ts` sample demonstrating programmatic tool calling configuration. [#39650](https://github.com/Azure/azure-sdk-for-js/issues/39650)

## 2.4.0 (2026-08-04)

### Breaking Changes

- Changed the beta job creation operations `project.beta.agents.createOptimizationJob`, `project.beta.datasets.createGenerationJob`, and `project.beta.evaluators.createGenerationJob` into long-running operations. Each now returns a poller instead of a promise, and resolves to the job result (`OptimizationJobResult`, `DataGenerationJobResult`, and `EvaluatorVersion` respectively) rather than the queued job. Call `pollUntilDone()` to await completion, or `submitted()` to continue once the job is queued. Each operation also accepts a new `updateIntervalInMs` option to control the polling interval. The queued job's id is available as `poller.operationState?.jobId` once `submitted()` resolves, so it can still be passed to the paired get, cancel, and delete operations.

### Features Added

- Added `JobOperationState` and `JobPoller` types, exposing the `jobId` of a queued job on the pollers returned by the beta job creation operations.
- Added `project.agents.patchAgentObject` for merge-patching agent endpoint configuration and agent card metadata.
- Added `ToolSearchToolboxTool` as a generally available `toolbox_search` tool type on `project.toolboxes`, letting an agent discover a toolbox's tools at run time instead of binding every tool up front.
- Added `status` property and `AgentIdentityStatus` type on `AgentIdentity` to report whether an agent instance identity or agent blueprint is active or disabled.
- Added `TaskGenerationDataGenerationJobOptions` as a `task_generation` job type on `project.beta.datasets` for generating multiturn evaluation test cases.
- Added `max_stalls` to `OptimizationOptions` to cap the number of consecutive reflective minibatch rejections before an optimization job stops early.
- Added generation provenance and input-quality advisories to `project.beta.evaluators`: `generation_job_id` and `warnings` on `EvaluatorVersion`, and `input_quality_warnings` on `EvaluatorGenerationJob`. The advisories are surfaced as `RubricGenerationInputQualityWarning` values.

### Other Changes

- Added the `toolboxes/toolboxToolSearch.ts` sample demonstrating the toolbox search tool end to end.

## 2.3.1 (2026-07-09)

### Other Changes

- The `project.beta.datasets` data generation job operations now always send the `foundry-features: DataGenerationJobs=V1Preview` header instead of deriving it from the caller-supplied `foundryFeatures` option.
- Added hosted agent samples:
  - `agents/hostedAgents/agentUserIdentityIsolation.ts`
  - `agents/hostedAgents/createHostedAgentFromImage.ts`
  - `agents/hostedAgents/sessionsCrud.ts`
  - `agents/hostedAgents/sessionsFilesUploadDownload.ts`
  - `agents/hostedAgents/toolboxWithSkill.ts`

## 2.3.0 (2026-07-01)

### Features Added

- Changed GenAI tracing from a process-wide setting to a per-client configuration via `tracingOptions` on `AIProjectClientOptionalParams`. Tracing is now enabled by passing `tracingOptions: { experimental: true }` when constructing the client instead of calling the global `enableGenAITracing()` function.
- Added `ProtocolConfiguration` and per-protocol configuration types (`ActivityProtocolConfiguration`, `ResponsesProtocolConfiguration`, `A2AProtocolConfiguration`, `McpProtocolConfiguration`, `InvocationsProtocolConfiguration`, `InvocationsWsProtocolConfiguration`) on the agent endpoint.
- Added `BotServiceTenantAuthorizationScheme` as a new `AgentEndpointAuthorizationScheme` subtype.
- Added `VersionSelectionRuleType` type alias.
- Added `draft` property on `AgentVersion` to indicate whether a version is a draft candidate rather than a release.
- Added `isRestError` and `NodeReadableStream` exports.
- Added `enable` and `disable` methods on `project.agents` to control agent operational state.
- Added `AgentState` type and `state` property on `Agent` to reflect whether an agent endpoint is enabled or disabled.
- Promoted session operations (`createSession`, `getSession`, `deleteSession`, `stopSession`, `listSessions`, `getSessionLogStream`, `listSessionFiles`, `downloadSessionFile`, `uploadSessionFile`, `deleteSessionFile`) from `project.beta.agents` to `project.agents`.
- Promoted `createVersionFromCode`, `downloadAgentCode`, and `updateAgentObject` from `project.beta.agents` to `project.agents`.
- Promoted `project.beta.toolboxes` operations to `project.toolboxes`. Toolbox tool types now use `ToolboxToolUnion` and its subtypes (`CodeInterpreterToolboxTool`, `FileSearchToolboxTool`, `WebSearchToolboxTool`, `MCPToolboxTool`).

### Breaking Changes

- Removed the global `enableGenAITracing()` and `disableGenAITracing()` functions. Use `tracingOptions` on `AIProjectClientOptionalParams` instead.
- Removed `ToolboxSearchPreviewTool` from the `ToolUnion`.
- Removed `name`, `description`, and `tool_configs` properties from `MicrosoftFabricPreviewTool`, `SharepointPreviewTool`, and other preview tool interfaces. On `BingGroundingTool`, these properties are deprecated.
- Removed `tools` property from `HostedAgentDefinition`.
- Removed `AgentEndpointProtocol` type alias; replaced by `ProtocolConfiguration` on the agent endpoint.
- Removed beta agent optimization candidate operations, including `listOptimizationCandidates`, `getOptimizationCandidate`, `getOptimizationCandidateConfig`, `getOptimizationCandidateResults`, `getCandidateFile`, and `promoteCandidate`.
- Removed related beta agent optimization candidate response and metadata types, including `AgentsPagedResultOptimizationCandidate`, `CandidateMetadata`, `CandidateFileInfo`, `CandidateDeployConfig`, `CandidateResults`, `PromoteCandidateRequest`, `PromoteCandidateResponse`, and `BetaAgentsGetCandidateFileResponse`.
- Changed `project.beta.agents.createOptimizationJob` to accept an `OptimizationJob` request body instead of `OptimizationJobInputs`.
- Changed `project.beta.agents.listOptimizationJobs` to return `OptimizationJobListItem` values.
- Changed `AgentVersion.metadata` from required to optional.
- Renamed optimization model types from `AgentIdentifier` and `DatasetRef` to the new `Optimization*` model names (e.g., `OptimizationAgentIdentifier`, `OptimizationDatasetInput`, `OptimizationEvaluatorRef`).
- Renamed `BetaAgentsCreateAgentVersionFromCodeOptionalParams` to `AgentsCreateVersionFromCodeOptionalParams`.
- Renamed the `project.beta.models.update` request parameter from `body` to `modelVersionUpdate`.
- Renamed `BetaToolboxesOperations` to `ToolboxesOperations` and moved toolbox option types from `api/beta/toolboxes` to `api/toolboxes`.
- Renamed beta skills option types to include `BetaSkills` prefix (e.g., `DeleteVersionOptionalParams` → `BetaSkillsDeleteVersionOptionalParams`, `ListVersionsOptionalParams` → `BetaSkillsListVersionsOptionalParams`).
- Renamed `VersionSelectorType` to `VersionSelectionRuleType`.
- Removed `SystemDataV3` from the public API surface.
- Removed the implicit `foundry-features` header injection for agent endpoints.

### Bugs Fixed

- Fixed routine run status exports so `RoutineRun.status` can reference the exported `RoutineRunStatus` type.
- Fixed package import mappings for browser and React Native platform-specific helpers.
- Fixed union type deserializers to use bracket notation (`item["type"]`) for consistent property access.

### Other Changes

- Updated minimum Node.js version to 22.
- Replaced `@azure/core-tracing` dependency with direct `@opentelemetry/api` dependency for GenAI tracing.
- Updated `CodeConfiguration.runtime` description to reflect the current supported runtime (`python_3_14`).
- Simplified deserializers by removing unnecessary identity-mapping of record properties.

## 2.2.0 (2026-05-29)

### Breaking Changes

- Removed the `isolationKey` positional parameter from `project.beta.agents.createSession` and `project.beta.agents.deleteSession`.
- Removed `IsolationKeySource`, `IsolationKeySourceUnion`, `IsolationKeySourceKind`, `EntraIsolationKeySource`, and `HeaderIsolationKeySource` from the public API surface.
- Removed `TaskDataGenerationJobOptions` and the `"task"` member from `DataGenerationJobType` / `DataGenerationJobOptionsUnion`.
- Renamed `body` parameters to `job` for beta data generation jobs and evaluator generation jobs.
- Renamed `body` parameters to `taxonomy` for beta evaluation taxonomy create/update operations.
- Renamed `body` parameters to `content` for beta agent code upload operations.
- Renamed `CreateAgentVersionFromCodeRequest` to `CreateAgentVersionFromCodeMetadata`.
- Renamed evaluation target model types from `Target`, `TargetUnion`, `TargetConfig`, and `TargetConfigUnion` to `EvaluationTarget`, `EvaluationTargetUnion`, `RedTeamTargetConfig`, and `RedTeamTargetConfigUnion`.
- Changed `FabricIQPreviewTool` and `WorkIQPreviewTool` configuration fields to live directly on the tool instead of nested parameter objects.
- Changed `PendingUploadRequest.pendingUploadType` and `PendingUploadResponse.pendingUploadType` from `"BlobReference"` to `"TemporaryBlobReference"`.
- Changed `DataGenerationTokenUsage` token count properties from optional to required.
- Changed `Insight` response properties `insight_id`, `metadata`, and `state` from optional to required.
- Changed `ModelSamplingParams` sampling properties from required to optional.
- Renamed `UpdateToolboxRequest.toolbox_name` to `name`.
- Changed `project.beta.agents.downloadAgentCode` to use the `agentVersion` option instead of the version-specific overload and `BetaAgentsDownloadAgentVersionCode*` types.
- Changed `project.beta.models.create` to return the create response body.
- Changed `project.beta.models.pendingUpload` to use `ModelPendingUploadRequest` and `ModelPendingUploadResponse`.
- Renamed `body` parameter to `packageData` for `project.beta.skills.createFromPackage`.

### Features Added

- Added `FabricIQPreviewTool` as a new agent tool kind (`"fabric_iq_preview"`) usable through `project.agents.createVersion` and the `ToolUnion` type.
- Added `WorkIQPreviewTool` as a new agent tool kind (`"work_iq_preview"`) usable through `project.agents.createVersion` and the `ToolUnion` type.
- Added `getSessionLogStream` and `listSessionFiles` operations on `project.beta.agents`.
- Added `createAgentVersionFromCode` and `downloadAgentCode` operations on `project.beta.agents` for code-based hosted agents, plus the `"CodeAgents=V1Preview"` opt-in value on `AgentDefinitionOptInKeys`.
- Added `project.beta.models` route for listing, creating, updating, deleting, and retrieving credentials for model versions.
- Added async model version creation and pending upload support on `project.beta.models`.
- Added `CodeDependencyResolution` and `dependency_resolution` on `CodeConfiguration` for code-based hosted agent dependency resolution.
- Added `AgentVersionStatus` type alias and surfaced `status?: AgentVersionStatus` on `AgentVersion`.
- Added telemetry endpoint configuration support for hosted agents.
- Added `foundryFeatures` opt-in flag (`"Insights=V1Preview"`) on `project.beta.insights` list operations.
- Added evaluator generation support on `project.beta.evaluators`.
- Added evaluation suite version, run, and generation suite job operations on `project.beta.evaluators`.
- Added `createGenerationJob`, `getGenerationJob`, `listGenerationJobs`, `cancelGenerationJob`, and `deleteGenerationJob` operations on `project.beta.datasets`.
- Added memory item CRUD operations on `project.beta.memoryStores`.
- Added `createFromPackage` operation on `project.beta.skills`.
- Added agent optimization job and candidate model types for beta agent optimization scenarios.
- Added tool call status and output item models for agent tool responses.
- Added `BlobReferenceSasCredential` model type (renamed from spec-level `SasCredential`).
- Added `AgentEndpointConfig` model type (renamed from `AgentEndpoint`; `AgentEndpoint` is retained as a deprecated alias).
- Added `ToolboxSearchPreviewTool` as a new agent tool kind (`"toolbox_search_preview"`) usable through `project.agents.createVersion` and the `ToolUnion` type.
- Added `force` option to `project.agents.delete` and `project.agents.deleteVersion` for force-deleting hosted agents with active sessions.
- Added `project.beta.routines` operations for creating, updating, listing, enabling, disabling, and deleting routines.
- Added convenience `create` method on `project.beta.models` that wraps pendingUpload, file upload, and async creation with polling into a single call.

### Bugs Fixed

- Fixed missing `BetaAgentsListSessionFilesOptionalParams`, `BetaAgentsGetSessionLogStreamOptionalParams`, and `BetaAgentsGetSessionOptionalParams` shapes for beta agents session operations.
- Fixed samples and beta agent tests to use the regenerated beta agents session signatures.
- Fixed beta model operations to emit the `api-version` query parameter instead of `api%2Dversion`.
- Removed redundant positional `foundryFeatures` parameters from beta memory store and model operations.
- Fixed generated evaluation and optimization job errors to use `ErrorModel` instead of a standalone `ApiError`.
- Restored the `RubricCriterion` root export for `RubricBasedEvaluatorDefinition`.

## 2.1.1 (2026-05-04)

### Bugs Fixed

- Fix agent list operations that only returned the first page of results due to missing cursor-based pagination support
- Fix deserializer incorrectly calling `.map()` on the response.

## 2.1.0 (2026-04-17)

### Breaking Changes

- Change `container_protocol_versions` property from required to optional in `HostedAgentDefinition` output types.
- Change `code_type` property from required to optional in `getVersion` output type.
- Rename `id` property in `Schedule` interface to `schedule_id`

### Features Added

- Add `project.beta.agents` route for accessing beta agent operations such as managed agent identity blueprints, session files, and sessions
- Add `project.beta.skills` route for accessing skills
- Add `project.beta.toolboxes` route for accessing toolbox features

### Bugs Fixed

- Remove redundant `foundryFeatures` property from `EvaluationRulesCreateOrUpdateOptionalParam`

### Other Changes

- Deprecated `TextResponseFormatConfiguration` in favor of `TextResponseFormat`
- Deprecated `TextResponseFormatConfigurationResponseFormatText` in favor of `TextResponseFormatText`
- Deprecated `TextResponseFormatConfigurationResponseFormatJsonObject` in favor of `TextResponseFormatJsonObject`
- Deprecated `TextResponseFormatConfigurationUnion` in favor of `TextResponseFormatUnion`

## 2.0.2 (2026-04-06)

### Bugs Fixed

- Replace `console.debug` calls with Azure SDK logger to prevent secret leakage (e.g. SAS URIs) in unconditional console output.

## 2.0.1 (2026-03-13)

### Bugs Fixed

- Fix polling for memory store update operations that cannot complete.

## 2.0.0 (2026-03-06)

### Breaking changes

- change `RedTeam` property `target` from required to optional.
- remove `container_app` from `AgentKind` and `ContainerAppAgentDefinition` from `AgentDefinitionUnion`.
- rename `CodeInterpreterContainerAuto` type (see API reference for the new type name).
- update memory store `items` property type to match the latest service API (this may require code changes where `items` is accessed).
- rename `ImageGenActionEnum` type to `ImageGenAction`.
- rename `project.beta.evaluators.listLatestVersions` method to `project.beta.evaluators.list`.
- change `project.connections.get` method parameter `includeCredentials` to be part of options bag parameter instead of a separate boolean parameter.
- change `project.connections.getDefault` method parameter `includeCredentials` to be part of options bag parameter instead of a separate boolean parameter.

## 2.0.0-beta.5 (2026-02-24)

### Features Added

- Add `project.beta` route for accessing beta features, including:
  - `project.beta.schedules`
  - `project.beta.redTeams`
  - `project.beta.memoryStores`
  - `project.beta.insights`
  - `project.beta.evaluators`
  - `project.beta.evaluationTaxonomies`

## 2.0.0-beta.4 (2026-01-29)

### Breaking changes

- To align with OpenAI naming conventions, use "Tool" suffix for class names describing Azure tools that are generally available (stable release):
  - Rename class `AzureAISearchAgentTool` to `AzureAISearchTool`
  - Rename class `OpenApiAgentTool` to `OpenApiTool`
  - Rename class `AzureFunctionAgentTool` to `AzureFunctionTool`
  - Rename class `BingGroundingAgentTool` to `BingGroundingTool`
- To align with OpenAI naming conventions, use "PreviewTool" suffix for class names describing Azure tools in preview:
  - Rename class `MicrosoftFabricAgentTool` to `MicrosoftFabricPreviewTool`
  - Rename class `SharepointAgentTool` to `SharepointPreviewTool`
  - Rename class `BingCustomSearchAgentTool` to `BingCustomSearchPreviewTool`
  - Rename class `BrowserAutomationAgentTool` to `BrowserAutomationPreviewTool`
  - Rename class `A2ATool` to `A2APreviewTool`

- `ResponsesUserMessageItemParam` removed as a valid ItemUnion member.

## 2.0.0-beta.3 (2026-01-09)

### Bugs Fixed

- fix response json schema deserializer

## 2.0.0-beta.2 (2025-12-02)

### Breaking changes

- add back `project.telemetry` route, give users access to get Application Insights connection string for their AI Foundry Project

## 2.0.0-beta.1 (2025-11-12)

### Breaking changes

- add `project.agents` route, built on top OpenAI's "Responses" protocol
- add `project.getOpenAIClient` method to get an authenticated OpenAI client for your AI Foundry Project
- add `project.redTeams` route
- remove `project.inference` route
- remove `project.telemetry` route
- remove `project.getAzureOpenAIClient` method
- remove `project.enableTelemetry` method

## 1.0.1 (2025-10-15)

### Other Changes

- Update dependency package `openai` version to `6.1.0`

## 1.0.0 (2025-08-06)

Initial stable release of the AI projects client library.

### Breaking changes

- remove `project.redTeams`
- remove `project.evaluations`
- remove `project.inference.chatCompletions`, `project.inference.embeddings` and `project.inference.imageEmbeddings`. For guidance on obtaining an authenticated `azure-ai-inference` client for your AI Foundry Project,
  refer to the updated samples in the `samples\inference` directory.
- rename `project.telemetry.getConnectionString` to `project.telemetry.getApplicationInsightsConnectionString`
- rename `project.inference.azureOpenAI` to `project.getAzureOpenAIClient`
- remove `project.inference`

## 1.0.0-beta.10 (2025-07-02)

### Breaking changes

- remove `project.enableTelemetry` method.

## 1.0.0-beta.9 (2025-06-03)

### Breaking changes

- The `project.datasets.uploadFile` method is updated to take an options bag of type `DatasetUploadOptions`.
- The `project.datasets.uploadFolder` method is updated to take an options bag of type `DatasetUploadOptions`.

## 1.0.0-beta.8 (2025-05-21)

### Bugs Fixed

- Upgrading ai-agents package to fix bugs with bing grounding serialization and url encoding

### Other Changes

- Updated to OpenTelemetry v2 packages.

## 1.0.0-beta.7 (2025-05-16)

### Breaking changes

- Function `project.evaluations.createRun` is renamed to `project.evaluations.create`
- Function `project.redTeams.createRun` is renamed to `project.redTeams.createRun`
- The `targetConfig` of `RedTeam` is renamed to `target`
- Removes the optional parameters `top`, `skip`, and `maxpagesize` in `project.connections.list`.
- Removes the optional parameters `top`, `skip`, and `maxpagesize` in `project.deployments.list`.
- Removes the body parameter in `project.datasets.getCredentials`.

### Features Added

- Adds an optional `connectionName` field in `project.datasets.uploadFile` and `project.datasets.uploadFolder`.
- Adds a `fieldMapping` field in `AzureAISearchIndex` and `CosmosDBIndex`.

## 1.0.0-beta.6 (2025-05-15)

Major changes happened in this version as the client library switched to using the new AI Foundry data-plane REST APIs.
Please see updated samples.

### Breaking changes

- Endpoint URL is now needed to construct the `AIProjectClient`, instead of using the method
  `.fromConnectionString`. Find this endpoint URL in your AI Foundry project page.
- Agent operations that were previously part of the `azure.ai.projects` package have moved out to a separate new package
  `@azure/ai-agents` with a client named `AgentsClient`. See [here](https://www.npmjs.com/package/@azure/ai-agents) for more information. You can get the `AgentsClient` by calling `.agents` method on your `AIProjectClient`.
- Several changes to `.connections` operations. Please see new connection samples.

### Features added

- `.deployment` methods to enumerate the deployed AI models in your AI Foundry project.
- `.datasets` methods to upload documents and reference them. These documents will be used to augment the capability
  of your selected LLM (RAG pattern).
- `.indexes` methods to handle your AI search indexes and search queries, as part of RAG pattern.
- `.evaluations` methods to assess the performance of generative AI applications in the cloud.
- `.inference` methods to get an Azure AI Inference client for chat completions, text or image embeddings.
- `.telemetry` methods to enable OpenTelemetry tracing using the `enableTelemetry` function.

## 1.0.0-beta.5 (2025-04-18)

### Features Added

- Adding image input support with samples
- Adding list threads support and sample
- Adding sharepoint sample

### Bugs Fixed

- fixed an issue with tool_calls naming in convertOutputModelsFromWire

### Other Changes

- OpenAPI schema updates
- Using MODEL_DEPLOYMENT_NAME environment variable in samples

## 1.0.0-beta.4 (2025-03-31)

### Features Added

- Adding Fabric support and sample.
- Adding token usage sample

## 1.0.0-beta.3 (2025-03-21)

### Features Added

- Adding Azure Functions and OpenAPI tool support
- Upgrading core-lro package
- Adding Fabric support and sample.

### Bugs Fixed

- Addresses issue in search tool deserialization step during streaming.
- Addresses issue running samples

## 1.0.0-beta.2 (2024-12-19)

### Bugs Fixed

- Address issue creating tool definition from connection.
- Improve Error handling api call failure.

## 1.0.0-beta.1 (2024-12-19)

### Features Added

- This is the initial beta release for the Azure AI Projects SDK
