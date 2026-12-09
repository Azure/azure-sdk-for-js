# Realtime and Live WebSocket clients

Signals: `event-union-changed`, `event-models-added`, `event-properties-added`, `websocket-contract-changed`, `websocket-visibility-changed`, and `declarations-removed`, `declarations-renamed`, `properties-removed`, `requiredness-changed`, `property-types-changed` on event models.

## What the signal means

`src/realtime/` (native Realtime, `project.voiceAgents.realtime`) and `src/live/` (GPT Live, `project.beta.voiceAgents.live`) are hand-written. The spec excludes the WebSocket connect operations from the emitted client, so a change to their query parameters, headers, or subprotocol changes nothing in `generated/`. Event models and their converters are emitted, but the tables that route events through them are not.

A union variant in the worklist is the TypeSpec name. `output_audio_buffer_started` is the event whose wire `type` is `"output_audio_buffer.started"`; read the `type` literal on the emitted model rather than converting the name.

## Who writes it

You. The compiler helps with part of it:

| Table                                                                                     | File                                       | A missing event type fails to compile |
| ----------------------------------------------------------------------------------------- | ------------------------------------------ | ------------------------------------- |
| `clientEventSerializers`, `serverEventDeserializers`                                      | `src/realtime/protocol.ts`                 | Yes                                   |
| `requiredServerEventFields`, `optionalEventIdServerEvents`                                | `src/realtime/protocol.ts`                 | No                                    |
| `clientTypes`, `requiredFields`                                                           | `src/live/voiceAgentLiveClient.ts`         | Yes                                   |
| `responsesCommandDelegations`, the checks in the Live serialize and deserialize functions | `src/live/voiceAgentLiveClient.ts`         | No                                    |
| `reservedQueryParameters`, `buildWebSocketUrl`                                            | `src/realtime/voiceAgentRealtimeClient.ts` | No                                    |
| `addHeadersToUrl`                                                                         | `src/webSocketTransport-browser.mts`       | No                                    |

An event the tables do not know still reaches callers, as `{ type: "unknown", eventType, rawEvent }`. So a missed registration does not throw; it silently downgrades a typed event.

## Check

```powershell
npx tsc -p tsconfig.src.json --noEmit
# Is each new event type registered and validated?
Select-String -Path src/realtime/protocol.ts, src/live/voiceAgentLiveClient.ts -Pattern '"<event.type>"'
```

Both event unions must first exist in `src/models/models.ts` with the new members; if the type literal is missing there, propagate the models as `apply-post-emitter-edits` Step 2 describes.

## If the check fails

**New Realtime server event.** In `src/realtime/protocol.ts`:

1. Add `"<event.type>": models.<event>Deserializer` to `serverEventDeserializers`.
2. Add the properties the spec declares required, and that callers will dereference (ids, deltas, error details), to `requiredServerEventFields`. The entry is type-checked against the event interface.
3. If the spec lets the event omit `event_id`, add its type to `optionalEventIdServerEvents`. Every other event without `event_id` is rejected as a protocol error.
4. If the event carries a session, pass it through the existing session normalization as `session.created` and `session.updated` do.

**New Realtime client event.** Add its serializer to `clientEventSerializers`. Callers can already send it through `sendEvent`; add a convenience method on the connection only when the event needs one.

**New or changed Live event.** Add the type to `clientTypes` or `requiredFields`, with the required properties. Extend the validation `switch` in `serializeVoiceAgentLiveEvent` or the envelope checks in `deserializeVoiceAgentLiveEvent` when the event has properties whose absence would otherwise fail later with a worse error. Change `responsesCommandDelegations` only when the spec changes which delegation types accept Responses commands.

**`event-properties-added`, `requiredness-changed`, `properties-removed`.** Update the required-field entries to match. A removed or renamed property that an entry names fails to compile, by design.

**`websocket-contract-changed`.** Read the connect operation in the spec and compare it with `buildWebSocketUrl`:

- A new query parameter becomes a connect option that sets it, and its name joins `reservedQueryParameters` so callers cannot also pass it through `query`.
- A renamed parameter keeps the old name reserved.
- A header the browser cannot send needs a query equivalent in `addHeadersToUrl`.
- Preview opt-ins stay explicit: ordinary Realtime connects send none, and Live always sends its required flag. See the VoiceAgents rule in [post-emitter-workarounds.md](../../../../scripts/post-emitter-workarounds.md).

**`websocket-visibility-changed`.** The spec changed how the connect operation is hidden. Confirm it is still not emitted; if it now is, do not expose the emitted method beside the hand-written client.

**Tests.** Add cases to `test/public/realtime/realtime.spec.ts` or `test/public/live/live.spec.ts`: the new event deserializes to its typed shape, and a payload missing a required field is rejected.

## What no signal covers

The GPT Live event set and the OpenAI Realtime event models come from the upstream `@azure-tools/openai-typespec` package, which `eng/emitter-package.json` pins. A version bump there can add events without any change in the Foundry spec. The exhaustive tables above catch new event types at compile time; nothing catches a new optional property that deserves validation.

## Precedents

- #40978 from Azure/azure-rest-api-specs#48547: `output_audio_buffer.started` and `.stopped` registered, with `response_id` required.
- #40642 from Azure/azure-rest-api-specs#46672 and Azure/azure-rest-api-specs#47288: handoff and system-tool events; `input_collection.status` may omit `event_id`.
- #40642 from Azure/azure-rest-api-specs#47196: canonical connect query names (`agent_version_override`, `structured_inputs`), with the old names kept reserved.
