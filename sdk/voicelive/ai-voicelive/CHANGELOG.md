# Release History

## 1.1.2 (Unreleased)

### Features Added

### Breaking Changes

### Bugs Fixed

- Added `azure.resource_provider.namespace` alongside `az.namespace` on session spans. [#41165](https://github.com/Azure/azure-sdk-for-js/issues/41165)

### Other Changes

## 1.1.1 (2026-12-04)

### Bugs Fixed

Voice Live traces now record only the tool type and server label for MCP tools. Session requests and MCP authentication are unchanged.

## 1.1.0 (2026-08-03)

General Availability release aligning `@azure/ai-voicelive` with the stable Voice Live API version `2026-07-15`. The changes below are cumulative relative to the previous stable release, `1.0.0`.

### Features Added

- Added `ClientEventInputTextDelta` and `ClientEventInputTextDone` client events (`input_text.delta` / `input_text.done`, plus the corresponding `KnownClientEventType` members) for streaming input text content into a conversation item.
- Added Azure realtime native voices via `AzureRealtimeNativeVoice` (and `AzureRealtimeNativeVoiceName`), including the `KnownAzureRealtimeNativeVoiceName` enum of service-known voice names. `AzureRealtimeNativeVoice` is now part of the `Voice` union.
- Added echo-cancellation reference configuration: `AudioEchoCancellation.channels` and `AudioEchoCancellation.referenceSource`, plus the `EchoCancellationReferenceSource` type and `KnownEchoCancellationReferenceSource` enum.
- Added `ServerEventResponseInvocationDelta` (and `KnownServerEventType.ResponseInvocationDelta`) for passthrough hosted-agent invocation SSE payloads.
- Added `ResponseCreateParams.invokeInput` to supply input data for hosted-agent invocation.
- Added `ResponseSession.expiresAt`: a `Date` for the server-assigned session expiration. It is read-only and cannot be changed with `session.update`.
- Re-exported `RestError` and `isRestError` from `@azure/core-rest-pipeline`.

### Breaking Changes

- API version updated from `2026-04-10` to `2026-07-15`.
- Renamed `RequestImageContentPart.url` to `RequestImageContentPart.imageUrl` to align the SDK model with the `image_url` wire shape.

### Other Changes

- `Background.imageUrl` now serializes to the `image_url` wire field.
- Removed the following preview-only types that were introduced in `1.1.0-beta.1` and are not part of the `2026-07-15` GA surface (this affects consumers upgrading from the `1.1.0-beta.1` preview only):
  - WebRTC SDP negotiation types: `ClientEventRtcCallSdpCreate`, `ServerEventRtcCallSdpCreated`, `ServerEventRtcCallError`, and `RtcCallErrorDetails`.
  - Output-audio playback lifecycle events: `ServerEventOutputAudioBufferStarted` and `ServerEventOutputAudioBufferStopped`.

## 1.1.0-beta.1 (2026-05-28)

### Features Added

- Added Azure realtime native voices via `AzureRealtimeNativeVoice`, including the `KnownAzureRealtimeNativeVoiceName` enum for service-known voice names.
- Added WebRTC SDP negotiation types for RTC calling: `ClientEventRtcCallSdpCreate`, `ServerEventRtcCallSdpCreated`, `ServerEventRtcCallError`, and `RtcCallErrorDetails`.
- Added `ServerEventResponseInvocationDelta` for passthrough hosted-agent invocation SSE payloads.
- Added output-audio playback lifecycle events: `ServerEventOutputAudioBufferStarted` and `ServerEventOutputAudioBufferStopped`.
- Added `KnownEchoCancellationReferenceSource` / `EchoCancellationReferenceSource` to configure echo-cancellation reference input.
- Added `image_url` wire mapping support for `Background.imageUrl`.

### Breaking Changes

- Renamed `RequestImageContentPart.url` to `RequestImageContentPart.imageUrl` to align the SDK model with the `image_url` wire shape used by `2026-06-01-preview`.
- API version updated from `2026-04-10` to `2026-06-01-preview`.

## 1.0.0 (2026-05-21)

General Availability release of `@azure/ai-voicelive`. This release upgrades the wire protocol to API version `2026-04-10` and consolidates the public API surface from beta.1 through beta.4 into a stable contract.

### Features Added

- Real-time speech-to-speech sessions over a persistent WebSocket connection (`VoiceLiveClient`, `VoiceLiveSession`).
- Two session targets: model sessions and AI Foundry agent sessions (`AgentSessionConfig`, `SessionTarget`, `isAgentSessionTarget`, `isModelSessionTarget`).
- Authentication via `DefaultAzureCredential` (Azure AD) and `AzureKeyCredential`.
- Voice customization: OpenAI voices, Azure standard / custom / personal voices, voice style, pitch, rate, volume, custom lexicon and text-normalization URLs, locale and `preferLocales`.
- Avatar support including configuration types, photo-avatar base modes, video parameters, ICE servers, scenes, backgrounds, and avatar output protocols.
- Image content support via `RequestImageContentPart` and `RequestImageContentPartDetail`.
- Model Context Protocol (MCP) integration: server connection, approval workflow, tool listing, and streaming MCP call execution with the full event handler set.
- Reasoning effort configuration (`ReasoningEffort`, `KnownReasoningEffort`).
- Interim response configuration (`InterimResponseConfig`, `StaticInterimResponseConfig`, `LlmInterimResponseConfig`, triggers, and types).
- Response `metadata` for arbitrary key-value pairs on `ResponseCreateParams` and `VoiceLiveResponse`.
- Distributed tracing via `@azure/core-tracing`. Spans cover the session lifecycle (`connect`, `send`, `recv`, `close`) following [GenAI Semantic Conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/). See the [Telemetry / Distributed Tracing](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/voicelive/ai-voicelive/README.md#telemetry--distributed-tracing) section in the README and the [`samples/telemetry/`](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/voicelive/ai-voicelive/samples/telemetry/README.md) and [`samples/telemetry-browser/`](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/voicelive/ai-voicelive/samples/telemetry-browser/README.md) samples.
- Automatic proxy support via standard `HTTPS_PROXY` / `HTTP_PROXY` / `NO_PROXY` environment variables.
- New types added in this GA release (API version `2026-04-10`):
  - Voice: `AzureAvatarVoiceSyncVoice`.
  - Session output control: `SessionIncludeOption`, `KnownSessionIncludeOption`.
  - Output audio buffer control: `ClientEventOutputAudioBufferClear`, `ServerEventOutputAudioBufferCleared`.
  - Web search tool: `ResponseWebSearchCallItem`, `ServerEventResponseWebSearchCallSearching`, `ServerEventResponseWebSearchCallInProgress`, `ServerEventResponseWebSearchCallCompleted`, `ActionSearch`, `ActionSearchSource`, `ActionOpenPage`, `ActionFind`.
  - File search tool: `ResponseFileSearchCallItem`, `FileSearchResult`, `ServerEventResponseFileSearchCallSearching`, `ServerEventResponseFileSearchCallInProgress`, `ServerEventResponseFileSearchCallCompleted`.
  - Avatar speaking-state events: `ServerEventSessionAvatarSwitchToSpeaking`, `ServerEventSessionAvatarSwitchToIdle`, `ServerEventResponseVideoDelta`.
  - Word- and phrase-level transcription: `TranscriptionPhrase`, `TranscriptionWord`.
  - Annotated audio transcripts: `ServerEventResponseAudioTranscriptAnnotationAdded`.
  - Server-side warnings: `ServerEventWarning`, `ServerEventWarningDetails`.

- Real-time speech-to-speech sessions over a persistent WebSocket connection (`VoiceLiveClient`, `VoiceLiveSession`).
- Two session targets: model sessions and AI Foundry agent sessions (`AgentSessionConfig`, `SessionTarget`, `isAgentSessionTarget`, `isModelSessionTarget`).
- Authentication via `DefaultAzureCredential` (Azure AD) and `AzureKeyCredential`.
- Voice customization: OpenAI voices, Azure standard / custom / personal voices, voice style, pitch, rate, volume, custom lexicon and text-normalization URLs, locale and `preferLocales`.
- Avatar support including configuration types, photo-avatar base modes, video parameters, ICE servers, scenes, backgrounds, and avatar output protocols.
- Image content support via `RequestImageContentPart` and `RequestImageContentPartDetail`.
- Model Context Protocol (MCP) integration: server connection, approval workflow, tool listing, and streaming MCP call execution with the full event handler set.
- Reasoning effort configuration (`ReasoningEffort`, `KnownReasoningEffort`).
- Interim response configuration (`InterimResponseConfig`, `StaticInterimResponseConfig`, `LlmInterimResponseConfig`, triggers, and types).
- Response `metadata` for arbitrary key-value pairs on `ResponseCreateParams` and `VoiceLiveResponse`.
- Distributed tracing via `@azure/core-tracing`. Spans cover the session lifecycle (`connect`, `send`, `recv`, `close`) following [GenAI Semantic Conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/). See the [Telemetry / Distributed Tracing](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/voicelive/ai-voicelive/README.md#telemetry--distributed-tracing) section in the README and the [`samples/telemetry/`](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/voicelive/ai-voicelive/samples/telemetry/README.md) and [`samples/telemetry-browser/`](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/voicelive/ai-voicelive/samples/telemetry-browser/README.md) samples.
- Automatic proxy support via standard `HTTPS_PROXY` / `HTTP_PROXY` / `NO_PROXY` environment variables.
- New types added in this GA release (API version `2026-04-10`):
  - Voice: `AzureAvatarVoiceSyncVoice`.
  - Session output control: `SessionIncludeOption`, `KnownSessionIncludeOption`.
  - Output audio buffer control: `ClientEventOutputAudioBufferClear`, `ServerEventOutputAudioBufferCleared`.
  - Web search tool: `ResponseWebSearchCallItem`, `ServerEventResponseWebSearchCallSearching`, `ServerEventResponseWebSearchCallInProgress`, `ServerEventResponseWebSearchCallCompleted`, `ActionSearch`, `ActionSearchSource`, `ActionOpenPage`, `ActionFind`.
  - File search tool: `ResponseFileSearchCallItem`, `FileSearchResult`, `ServerEventResponseFileSearchCallSearching`, `ServerEventResponseFileSearchCallInProgress`, `ServerEventResponseFileSearchCallCompleted`.
  - Avatar speaking-state events: `ServerEventSessionAvatarSwitchToSpeaking`, `ServerEventSessionAvatarSwitchToIdle`, `ServerEventResponseVideoDelta`.
  - Word- and phrase-level transcription: `TranscriptionPhrase`, `TranscriptionWord`.
  - Annotated audio transcripts: `ServerEventResponseAudioTranscriptAnnotationAdded`.
  - Server-side warnings: `ServerEventWarning`, `ServerEventWarningDetails`.

### Breaking Changes

- API version updated from `2026-01-01-preview` to `2026-04-10`.

### Bugs Fixed

- Fixed `voiceSerializer` to convert Azure voice properties (e.g. `endpointId`, `customLexiconUrl`) to snake_case wire format (`endpoint_id`, `custom_lexicon_url`).

- Fixed `voiceSerializer` to convert Azure voice properties (e.g. `endpointId`, `customLexiconUrl`) to snake_case wire format (`endpoint_id`, `custom_lexicon_url`).

### Other Changes

- Cumulative GA entry; see prior beta entries below for the per-release history of features added across `1.0.0-beta.1` through `1.0.0-beta.4`.

- Cumulative GA entry; see prior beta entries below for the per-release history of features added across `1.0.0-beta.1` through `1.0.0-beta.4`.

## 1.0.0-beta.4 (2026-05-06)

### Features Added

- Added distributed tracing support via `@azure/core-tracing`. Spans are emitted for the session lifecycle (`connect`, `send`, `recv`, `close`) following [GenAI Semantic Conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/). Tracing is no-op by default and activates only when an OpenTelemetry tracer provider is registered — CommonJS apps can use the standard `@azure/opentelemetry-instrumentation-azure-sdk` bridge, while ESM and browser apps register an Instrumenter directly via `useInstrumenter`. See the [Telemetry / Distributed Tracing](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/voicelive/ai-voicelive/README.md#telemetry--distributed-tracing) section in the README, plus the new [`samples/telemetry/`](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/voicelive/ai-voicelive/samples/telemetry/README.md) (Node.js ESM, console + Azure Monitor) and [`samples/telemetry-browser/`](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/voicelive/ai-voicelive/samples/telemetry-browser/README.md) (browser, Vite) samples.

### Bugs Fixed

- Fixed `voiceSerializer` to properly convert Azure voice properties (e.g., `endpointId`, `customLexiconUrl`) to snake_case wire format (`endpoint_id`, `custom_lexicon_url`). Previously, Azure voice objects passed through `requestSessionSerializer` were sent with camelCase keys, which the service rejected.

## 1.0.0-beta.3 (2026-02-17)

### Features Added

- Added reasoning effort configuration with `ReasoningEffort` and `KnownReasoningEffort`
- Added interim response configuration for generating responses while waiting
  - `InterimResponseConfig`, `StaticInterimResponseConfig`, `LlmInterimResponseConfig` types
  - `InterimResponseConfigBase`, `InterimResponseConfigBaseUnion` base types
  - `InterimResponseConfigType`, `KnownInterimResponseConfigType` for configuration type selection
  - `InterimResponseTrigger`, `KnownInterimResponseTrigger` for trigger configuration
- Added metadata support for responses
  - `metadata` property added to `ResponseCreateParams` and `Response` for storing key-value pairs
- Added voice customization enhancements
  - `customTextNormalizationUrl` property for voice configuration
- Added event handler subscriptions for MCP events in `VoiceLiveSessionHandlers`
  - MCP event handlers: `onMcpListToolsInProgress`, `onMcpListToolsCompleted`, `onMcpListToolsFailed`, `onResponseMcpCallArgumentsDelta`, `onResponseMcpCallArgumentsDone`, `onResponseMcpCallInProgress`, `onResponseMcpCallCompleted`, `onResponseMcpCallFailed`
- Added agent session mode for targeting AI Foundry agents directly
  - `AgentSessionConfig` and `SessionTarget` types for session configuration
  - `isAgentSessionTarget` and `isModelSessionTarget` helper functions

### Breaking Changes

- `KnownOutputAudioFormat` enum values changed from hyphens to underscores (this fixes a bug where the SDK's format was wrong):
  - `pcm16-8000hz` → `pcm16_8000hz`
  - `pcm16-16000hz` → `pcm16_16000hz`

### Other Changes

- Refactored client modules into `client/` subdirectory for better organization

## 1.0.0-beta.2 (2026-01-05)

### Features Added
- Added Model Context Protocol (MCP) support for integrating external tools and services
  - `MCPServer` tool type for connecting to MCP servers
  - MCP approval workflow with `MCPApprovalType` and approval request/response items
  - MCP tool listing events (`ServerEventMcpListToolsInProgress`, `ServerEventMcpListToolsCompleted`, `ServerEventMcpListToolsFailed`)
  - MCP call execution with streaming support (`ResponseMCPCallItem`, `ServerEventResponseMcpCallArgumentsDelta`, `ServerEventResponseMcpCallArgumentsDone`, `ServerEventResponseMcpCallInProgress`, `ServerEventResponseMcpCallCompleted`, `ServerEventResponseMcpCallFailed`)
  - MCP approval request and response items (`ResponseMCPApprovalRequestItem`, `ResponseMCPApprovalResponseItem`)
- Added avatar configuration enhancements
  - `AvatarConfigTypes` enum with support for `video-avatar` and `photo-avatar`
  - `PhotoAvatarBaseModes` enum with `vasa-1` model support
  - `AvatarOutputProtocol` enum for choosing between `webrtc` and `websocket` output
  - Enhanced `AvatarConfig` with `type`, `model`, and `outputProtocol` properties
- Added image content support
  - `RequestImageContentPart` for including images in conversation input
  - `RequestImageContentPartDetail` for controlling image detail levels
- Added new voice options
  - `Marin` and `Cedar` voice types
  - Enhanced voice configuration with `style`, `pitch`, `rate`, `volume` properties
  - Added `customLexiconUrl`, `preferLocales`, and `locale` options for voice customization
- Added automatic proxy support with environment variable detection (HTTPS_PROXY, HTTP_PROXY)

### Other Changes
- Added comprehensive test infrastructure including integration and unit tests for MCP functionality
- Refactored WebSocket implementations for better maintainability
- Added developer tooling including VS Code debug configurations and additional npm scripts
- Updated workspace dependencies to use caret (^) version specifiers
- Added `https-proxy-agent` dependency for proxy support

## 1.0.0-beta.1 (2025-11-14)

### Features Added

- Initial version of Voice Live Typescript SDK.
