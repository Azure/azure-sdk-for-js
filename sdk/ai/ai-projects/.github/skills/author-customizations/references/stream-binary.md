# Streaming, binary, and multipart bodies

Signals: `binary`, `sse`, `multipart`, `untyped`, and the matching `binary-changed`, `sse-changed`, `multipart-changed`, `untyped-changed`.

## What the signal means

| Signal      | Spec                                                               | What goes wrong in the emitted code                                                                                                                                                   |
| ----------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `binary`    | A `bytes` body, or `application/octet-stream` or `application/zip` | For some response shapes, such as a response declared as bare `bytes`, the method awaits the request. That buffers the body and leaves `blobBody` and `readableStreamBody` undefined. |
| `sse`       | A `text/event-stream` response                                     | The response is deserialized as one JSON model, which cannot represent a stream of events.                                                                                            |
| `multipart` | `multipart/form-data` or `HttpPart<>`                              | File parts lose their typing unless they go through the package's multipart helper.                                                                                                   |
| `untyped`   | An `unknown` or `Record<unknown>` body                             | The parameter and result are emitted as `any`.                                                                                                                                        |

## Who writes it

When the emitter already calls `getBinaryStreamResponse`, the resolver points the import at the package's platform-specific helper. You write everything else.

## Check

```powershell
# Operations that return a stream but await the request. Each line is a stream callers cannot reach.
Get-ChildItem src/api -Recurse -Filter operations.ts | ForEach-Object {
  $text = Get-Content $_.FullName -Raw
  foreach ($m in [regex]::Matches($text, '(?s)\nexport async function _(\w+)Deserialize\((?:(?!\nexport ).)*?readableStreamBody')) {
    $name = [regex]::Escape($m.Groups[1].Value)
    if ($text -notmatch "(?s)\nexport async function $name\((?:(?!\nexport ).)*?getBinaryStreamResponse\(") {
      "$($m.Groups[1].Value) in $(Resolve-Path -Relative $_.FullName)"
    }
  }
}
```

Fix the operations the worklist names. Report any other hit as a pre-existing defect instead of changing it during a regeneration. For `sse`, `multipart`, and `untyped`, read the named operation in `src/api/<group>/operations.ts` against the sections below.

## If the check fails

**Binary or event-stream response.** `getSessionLogStream` and `downloadSessionFile` in `src/api/agents/operations.ts` are the models.

1. In the public function, do not `await` the send helper. Pass its `StreamableMethod` to the stream helper:

   ```ts
   const streamableMethod = _downloadSessionFileSend(
     context,
     agentName,
     agentSessionId,
     path,
     options,
   );
   const result = await getBinaryStreamResponse(streamableMethod);
   return _downloadSessionFileDeserialize(result);
   ```

2. Import the helper from `#platform/static-helpers/serialization/get-binary-stream-response`, not from `@azure-rest/core-client`. The package's helper has browser and React Native variants, and it buffers a failed response so the deserializer can still attach `RestError.details`.
3. The deserializer takes `PathUncheckedResponse & <Response>` and returns `{ blobBody: result.blobBody, readableStreamBody: result.readableStreamBody }`. Keep its error branch.
4. For an event stream, the send helper sets `accept: "text/event-stream"`, and the method returns the raw stream. Do not return the emitted event model: one event is not the response.
5. Mirror the return type in `src/classic/<group>/index.ts`.

**Binary request.** Pass the caller's bytes or stream through as the body, with the content type the spec names. Do not run a JSON serializer over it.

**Multipart.** Keep the emitted body serializer, and make sure file parts use `createFilePartDescriptor` from the customized `src/static-helpers/multipartHelpers.ts`. That file is protected: never replace it with the generated copy. Forward a conditional preview header the same way as for a JSON request.

**Untyped JSON.** Type the parameter and the result `Record<string, unknown>` and send the body unchanged. When the service can answer with JSON or an event stream, send `accept: "application/json, text/event-stream"`, as `invokeLatestToolboxMcp` in `src/api/toolboxes/operations.ts` does.

**Tests.** Add a test that reads the stream to the end, and one that a failed response still surfaces the service's error details. `test/public/node/getBinaryStreamResponse.spec.ts` covers the helper itself.

## Precedents

- #37993 from Azure/azure-rest-api-specs#41847: `downloadSessionFile` routed through the stream helper.
- #39782 from Azure/azure-rest-api-specs#45071: the stream helper buffers failed responses so binary operations keep their error details.
- #39919 from Azure/azure-rest-api-specs#45805: `invokeLatestToolboxMcp` typed as `Record<string, unknown>` and accepting JSON or an event stream.
- #38454 from Azure/azure-rest-api-specs#42881: typed multipart file parts for code-based agent versions.
