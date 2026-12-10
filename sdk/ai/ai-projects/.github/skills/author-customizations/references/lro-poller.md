# Long-running operations

Signals: `long-running`, `long-running-introduced`, `long-running-retired`.

## What the signal means

The spec put `@pollingOperation` on an operation, so the emitter returns `getLongRunningPoller(...) as PollerLike<OperationState<T>, T>`. A job template such as `postJob` without `@pollingOperation` returns the job resource and is not a poller.

Every poller the emitter has produced for this package has needed a customization, for one or more of these reasons:

1. **Polling requests lose headers.** A required preview opt-in or a caller's custom header sent on the initial request is not sent on the polling requests unless the operation passes `pollHeaders`.
2. **The created resource id is unreachable.** When `T` is the terminal `result` payload (the spec marks it `@lroResult`) rather than the resource itself, the caller cannot use the paired get, cancel, or delete operations.
3. **The service reports status its own way.** Non-standard status strings need `statusNormalizations`, and a final result that is not at the polling URL needs its own lookup with `skipFinalGet`.

## Who writes it

The resolver adds `pollHeaders` to a newly emitted poller and keeps an existing `getJobPoller` or `getRunPoller` call when the emitter changes the operation around it. You write reasons 2 and 3 for a new operation.

## Check

```powershell
Select-String -Path src/api/<group>/operations.ts -Pattern 'export function <method>\(' -Context 0, 24
```

Then answer three questions from the emitted return type and the spec:

| Question                                                                       | If yes                                                                                         |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| Does the operation send a preview or custom header?                            | `pollHeaders` must carry it.                                                                   |
| Is `T` a result payload without the created resource's `id`?                   | The operation must return `JobPoller<T>` or `RunPoller<T>`.                                    |
| Does the service use statuses other than core-lro's, or a separate final read? | `statusNormalizations`, or a final-result function with `skipFinalGet: true`, must be present. |

## If the check fails

**Identity-bearing poller.** In `src/api/<group>/operations.ts`:

1. Call `getJobPoller` (exposes `operationState.jobId`) or `getRunPoller` (exposes `operationState.runId`) from `src/static-helpers/pollingHelpers.ts` instead of `getLongRunningPoller`.
2. Drop the trailing `as PollerLike<...>` cast and return `JobPoller<T>` or `RunPoller<T>`.
3. Replace the `@azure/core-lro` type import with a type import from `../../static-helpers/pollingHelpers.js`.
4. Mirror the return type in `src/classic/<group>/index.ts`.

`createOptimizationJob` in `src/api/agents/operations.ts` and `createRun` in `src/api/agentInsightMonitors/operations.ts` are the models. `JobPoller`, `JobOperationState`, `RunPoller`, and `RunOperationState` are already exported from `src/index.ts`; the helper functions stay internal. Do not hand-roll polling or patch `operationState` directly. The canonical rule and the list of operations it covers are in [post-emitter-workarounds.md](../../../../scripts/post-emitter-workarounds.md); add the new operation to that list.

**Poll headers.** Pass the same headers the initial request sends. A required opt-in is the operation's constant; a conditional one is forwarded only when the caller set it. Header values must be strings.

**Status or final result.** `updateMemories` in `src/api/beta/memoryStores/operations.ts` shows `statusNormalizations`. The campaign pollers in `src/api/beta/voiceAgents/telephony/operations.ts` show a guarded final read: they capture the initiating `Operation-Id` and finish through `getCampaignResult`.

**`long-running-retired`.** The operation no longer polls. Remove the poller customization and return the emitted type; this is a breaking change to record in the changelog.

**Tests.** Add a test that the poller exposes the id after `submitted()` and that a polling request carries the expected headers. `test/public/pollingHelpers.spec.ts` is the model.

## Precedents

- #39237 from Azure/azure-rest-api-specs#44285: `JobPoller` and poll headers for the three job-create operations.
- #39782 from Azure/azure-rest-api-specs#45444: `RunPoller` for Agent Insights `createRun`.
- #40642 from Azure/azure-rest-api-specs#46465: guarded campaign pollers with `skipFinalGet`.
