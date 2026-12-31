# Live sample tests for `@azure/ai-projects`

[`tests.yml`](../../../tests.yml) defines the manual Azure DevOps pipeline **js - ai-projects - tests**
(definition 8393). It runs selected `samples-dev` samples against a fresh Foundry resource bundle
owned by that run, using the same flow as the Python and .NET pipelines.

1. **Plan** (no Azure changes): [`New-SampleTestPlan.ps1`](New-SampleTestPlan.ps1) finds the
   `samples-dev/**/*.ts` files that export `main`, applies the selection, and splits the selected
   samples round-robin across at most `testQueueCount` queues (default **4**). Each queue gets a
   `qN/selected-tests.json` manifest.
2. **Batch admission**: the Plan stage creates one infrastructure plan per active queue and runs
   shared `Admission` mode once, resolving identities and checking aggregate model and search capacity.
   The resolved plans are published so every worker uses the same identity selection.
3. **Samples**: there is one worker job per queue. Each worker:
   - builds the package;
   - provisions the shared bundle with [`Invoke-BundleProvisioning.ps1`](Invoke-BundleProvisioning.ps1);
   - runs only its assigned samples with [`Invoke-AssignedSamples.ps1`](Invoke-AssignedSamples.ps1);
   - always deletes its resource group with `shared/Remove-SampleResources.ps1`.

## Selection

| `selectionKind` | Matches | Example |
| --- | --- | --- |
| `sample-path` (default) | The path relative to the package root | `samples-dev/responses/*.ts` |
| `test-id` | The path relative to `samples-dev`, without `.ts` | `responses/responseBasic` |

How patterns work:

- Each pattern is matched against the whole path or ID, ignoring case.
- `*` and `?` are the only wildcards.
- Separate patterns with `;` to select samples matching any of them.
- If any pattern matches nothing, the run fails during Plan.

The default selection is `samples-dev/responses/responseBasic.ts`.

## Running samples

Samples run from the package root with Node 22.18 or later. Samples with local `.js` imports
are compiled to a temporary JavaScript tree first; interactive samples that require terminal input
are rejected instead of being reported as passed.

A sample fails if any of these happens:

- it exits with a non-zero code;
- it passes an `Error` to `console.error`;
- it logs "The sample encountered an error" or "An error occurred";
- it runs longer than the timeout.

The second and third checks exist because most samples catch errors in `main().catch(...)` and still
exit with code 0.

Each worker publishes a JUnit test run plus `sample-results-qN-<attempt>`, which contains
`results.json` and per-sample logs.

## Queueing

```powershell
az pipelines run --organization https://dev.azure.com/azure-sdk --project internal --id 8393 `
  --branch <branch> --parameters identityResourceGroup=<identity resource group>
```

## Shared files

The [`shared`](shared) folder originated in `foundry-sdk-test-resources/ci/shared`. Keep the
JavaScript [infrastructure templates](shared/infra) and their provisioning helpers in sync with
the Python `azure-ai-projects` live-test bundle. In particular, the templates deploy Azure AI
Search Basic, and the preflight checks availability and quota for that same SKU.

The adapter scripts in this folder are specific to JavaScript. Their offline tests are in
[`validation/JsSampleCi.Tests.ps1`](validation/JsSampleCi.Tests.ps1) and use Pester 5:

```powershell
Invoke-Pester sdk/ai/ai-projects/test/samples/ci/validation
```
