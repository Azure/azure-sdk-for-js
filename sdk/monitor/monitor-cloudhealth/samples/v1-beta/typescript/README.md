---
page_type: sample
languages:
  - typescript
products:
  - azure
  - azure-monitor
urlFragment: monitor-cloudhealth-typescript-beta
---

# Cloud Health Monitor client library samples for TypeScript (Beta)

<!-- cspell:ignore listsignalhistorybypage -->

Use these samples as a workflow: submit an application latency observation, inspect the entity's diagnostic evidence, then review the signal's recorded history. Each program runs independently against the same entity and signal.

Ingestion is asynchronous. Acceptance does not mean that diagnostics or history already include the observation. Run the read samples later as needed; they do not poll or assume a fixed processing delay.

These sample programs show how to use the TypeScript client libraries for Cloud Health Monitor in some common scenarios.

| **File Name**                                         | **Description**                                                              |
| ----------------------------------------------------- | ---------------------------------------------------------------------------- |
| [submitHealthReport.ts][submithealthreport]           | Submit a measured application latency as a typed health report.              |
| [getEntityDiagnostics.ts][getentitydiagnostics]       | Inspect entity health, contributing signals, and bounded diagnosis evidence. |
| [listSignalHistoryByPage.ts][listsignalhistorybypage] | Read the last 24 hours of signal observations one service page at a time.    |

## Prerequisites

The sample programs are compatible with [LTS versions of Node.js](https://github.com/nodejs/release#release-schedule).

Before running the samples in Node, compile them to JavaScript using the TypeScript compiler included in the sample's development dependencies. The setup commands below install and run it locally. For more information, see the [TypeScript documentation][typescript].

You need [an Azure subscription][freesub] to run these sample programs.

- Use Node.js 22 or later.
- Have a provisioned **Azure Cloud Health Monitor** resource and an existing entity in its health model. These samples do not create resources, entities, or model configuration.
- Obtain the complete data-plane endpoint from your resource administrator. Use it exactly as provided rather than constructing an endpoint or using an Azure Resource Manager resource ID.
- Use a dedicated test entity and an external signal representing application response latency in milliseconds. Use the same entity and signal names in all three programs. Submitting a report updates that signal's current observation; an unknown signal name creates an external signal instance. To observe its contribution to entity health, configure the model to include that signal.
- Grant your Microsoft Entra identity the data-plane permissions needed to submit reports and read entity diagnostics and signal history. Subscription management permissions alone might not grant data-plane access.

The programs use `DefaultAzureCredential`. For local development, authenticate with `az login` using the [Azure CLI](https://learn.microsoft.com/cli/azure/authenticate-azure-cli-interactively). In Azure, prefer a managed identity with the required permissions. Do not put credentials in the sample source or commit your `.env` file.

Copy `sample.env` to `.env` in the directory from which you run the programs, then fill in the following values:

| Environment variable       | Used by                | Value                                                                               |
| -------------------------- | ---------------------- | ----------------------------------------------------------------------------------- |
| `CLOUD_HEALTH_ENDPOINT`    | All samples            | Complete data-plane endpoint of the provisioned resource.                           |
| `CLOUD_HEALTH_ENTITY_NAME` | All samples            | Existing entity name from the health model.                                         |
| `CLOUD_HEALTH_SIGNAL_NAME` | Submission and history | External latency signal name on that entity.                                        |
| `CLOUD_HEALTH_LATENCY_MS`  | Submission             | Actual measured response latency in milliseconds, as a finite, non-negative number. |

`submitHealthReport` classifies the supplied measurement locally: below 500 ms is `Healthy`, at least 500 ms but below 1000 ms is `Degraded`, and 1000 ms or more is `Unhealthy`. Adjust these illustrative thresholds for your application. The submitted state is authoritative; `evaluationRules` records the sender's thresholds but does not configure service-side rules. The sample report expires after five minutes.

`getEntityDiagnostics` reads the current snapshot and diagnosis evidence with a maximum dependency depth of one. `listSignalHistoryByPage` reads the previous 24 hours, requests up to 100 observations per page, and cancels the operation after 30 seconds. History may be empty if there are no processed observations in that window.

The samples use `DefaultAzureCredential` for authentication and environment variables for resource names and measurements. Do not hard-code credentials in the source files.

Adapting the samples to run in the browser may require some additional consideration. For details, please see the [package README][package].

## Setup

To run the samples using the published version of the package:

1. Install the dependencies using `npm`:

```bash
npm install
```

2. Compile the samples:

```bash
npm run build
```

3. Copy `sample.env` to `.env` and set the resource endpoint, entity name, signal name, and measurement described above. The sample programs read `.env` automatically. Authenticate with `az login` before running them locally.

4. Run whichever samples you like (note that some samples may require additional setup, see the table above):

```bash
node dist/submitHealthReport.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
npx cross-env CLOUD_HEALTH_ENDPOINT="<cloud health endpoint>" CLOUD_HEALTH_ENTITY_NAME="<cloud health entity name>" CLOUD_HEALTH_SIGNAL_NAME="<cloud health signal name>" CLOUD_HEALTH_LATENCY_MS="<cloud health latency ms>" node dist/submitHealthReport.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

After running `submitHealthReport`, run `getEntityDiagnostics` and `listSignalHistoryByPage` using the same environment. For TypeScript, execute the compiled programs with `node dist/getEntityDiagnostics.js` and `node dist/listSignalHistoryByPage.js`. For JavaScript, use `node getEntityDiagnostics.js` and `node listSignalHistoryByPage.js`.

The read programs do not resubmit the report. Rerun them later if ingestion is still processing. The samples do not delete resources or change model configuration; the submitted observation expires after five minutes.

[submithealthreport]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/monitor/monitor-cloudhealth/samples/v1-beta/typescript/src/submitHealthReport.ts
[getentitydiagnostics]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/monitor/monitor-cloudhealth/samples/v1-beta/typescript/src/getEntityDiagnostics.ts
[listsignalhistorybypage]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/monitor/monitor-cloudhealth/samples/v1-beta/typescript/src/listSignalHistoryByPage.ts
[apiref]: https://learn.microsoft.com/javascript/api/@azure/monitor-cloudhealth?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/monitor/monitor-cloudhealth/README.md
[typescript]: https://www.typescriptlang.org/docs/home.html
