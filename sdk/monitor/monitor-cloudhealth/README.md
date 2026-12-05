# Azure Monitor health models data-plane client library for JavaScript

The Azure Monitor health models data-plane client library lets JavaScript applications query health model status, inspect entity health and diagnoses, retrieve historical health data, and submit external health reports.

## Documentation

| Resource | Description |
| --- | --- |
| [Control-plane REST API](https://learn.microsoft.com/rest/api/health-models/operation-groups) | Create and manage health models, entities, relationships, signal definitions, and discovery rules. |
| [Control-plane JavaScript SDK](https://www.npmjs.com/package/@azure/arm-cloudhealth) | Manage health model resources with the separate `@azure/arm-cloudhealth` package. |
| [Data-plane REST API](https://learn.microsoft.com/rest/api/health-models/data-plane/operation-groups) | Query health data and submit health reports. |
| [Health models product documentation](https://learn.microsoft.com/azure/azure-monitor/health-models/overview) | Learn about health models, concepts, and configuration. |

## Available functions

| Function | Description |
| --- | --- |
| [List data annotations](#list-data-annotations) | Retrieve annotations recorded for an entity. |
| [Get an entity's diagnostic snapshot](#get-an-entitys-diagnostic-snapshot) | Inspect an entity's health state, impact, and contributing inputs. |
| [Diagnose an entity and its dependencies](#diagnose-an-entity-and-its-dependencies) | Inspect the evidence explaining an entity's health. |
| [Analyze health over lookback windows](#analyze-health-over-lookback-windows) | Calculate health-state durations and evaluate health objectives. |
| [List health state periods](#list-health-state-periods) | Retrieve health-state periods active during a time window. |
| [List health state transitions](#list-health-state-transitions) | Retrieve recorded changes in an entity's health state. |
| [Submit a health report](#submit-a-health-report) | Submit a health observation for an existing entity's signal. |
| [Check health model status](#check-health-model-status) | Check whether a health model exists and retrieve its health state. |
| [List signal history](#list-signal-history) | Retrieve recorded signal values and health states. |

## Getting started

### Currently supported environments

- [LTS versions of Node.js](https://github.com/nodejs/release#release-schedule)
- Latest versions of Safari, Chrome, Edge and Firefox.

See our [support policy](https://github.com/Azure/azure-sdk-for-js/blob/main/SUPPORT.md) for more details.

### Install the package

Install the client library for JavaScript with [npm](https://www.npmjs.com/):

```bash
npm install @azure/monitor-cloudhealth@beta @azure/identity
```

### Prerequisites

- An [Azure subscription][azure_sub] and an Azure Monitor health models resource provisioned in the Azure portal.
- A Microsoft Entra credential, such as `DefaultAzureCredential` from the [@azure/identity][azure_identity] package.
- The data-plane URL for your health model and Microsoft Entra authorization to access its data plane. Retrieve the URL as described in [Get the data-plane endpoint](#get-the-data-plane-endpoint).

### Get the data-plane endpoint

Before using this SDK, call the Azure Monitor health models control-plane [Health Models - Get](https://learn.microsoft.com/rest/api/health-models/health-models/get) operation to retrieve your health model resource.

Use the data-plane URL returned in the health model response as the `endpoint` when constructing `DataPlaneClient`. Set `CLOUD_HEALTH_ENDPOINT` to this same URL when running the samples. The `management.azure.com` control-plane URL is not the endpoint to pass to this SDK.

The SDK's `client.model.status()` method is a data-plane status query; it does not discover the data-plane URL.

### Authenticate the client

Create a `DataPlaneClient` with the data-plane URL returned by the control-plane GET operation and a Microsoft Entra credential. The following Node.js example uses [DefaultAzureCredential][defaultazurecredential]:

```ts snippet:ReadmeSampleCreateClient_Node
import { DataPlaneClient } from "@azure/monitor-cloudhealth";
import { DefaultAzureCredential } from "@azure/identity";

const client = new DataPlaneClient(
  "<data-plane-url-returned-by-health-model-get>",
  new DefaultAzureCredential(),
);
```

For local development, sign in with the [Azure CLI](https://learn.microsoft.com/cli/azure/authenticate-azure-cli-interactively) using `az login`. `DefaultAzureCredential` can use that signed-in identity. Ensure the identity has the required data-plane permissions; subscription management permissions alone might not grant access. In Azure, prefer a managed identity with the appropriate permissions.

For browser environments, use the `InteractiveBrowserCredential` from the `@azure/identity` package to authenticate.

```ts snippet:ReadmeSampleCreateClient_Browser
import { InteractiveBrowserCredential } from "@azure/identity";
import { DataPlaneClient } from "@azure/monitor-cloudhealth";

const credential = new InteractiveBrowserCredential({
  tenantId: "<YOUR_TENANT_ID>",
  clientId: "<YOUR_CLIENT_ID>",
});
const client = new DataPlaneClient("<data-plane-url-returned-by-health-model-get>", credential);
```

### JavaScript Bundle

To use this client library in the browser, first you need to use a bundler. For details on how to do this, please refer to our [bundling documentation](https://aka.ms/AzureSDKBundling).

## Key concepts

The Azure Monitor health models data plane provides health-model status, entity health and diagnosis queries, historical health data, and health-report ingestion. A health model and its entities are configured through the control plane before they can be queried; submitting a health report does not create an entity.

## Examples

The examples below follow the operation-group and operation order in the [data-plane REST API reference](https://learn.microsoft.com/rest/api/health-models/data-plane/operation-groups). They cover every data-plane operation and use top-level `await` in an ES module.

Replace `<endpoint>` with the data-plane URL from [Get the data-plane endpoint](#get-the-data-plane-endpoint), and replace `<entity-name>` and `<signal-name>` with an entity and signal in your health model. The history examples query the last 24 hours.

Each example is independent and creates a client using the Node.js authentication shown in [Authenticate the client](#authenticate-the-client). Reuse an authenticated client in your application; for browser applications, use the browser authentication example instead.

Collection queries return a `PagedAsyncIterableIterator`. Iterating with `for await...of` automatically retrieves subsequent pages, while `byPage()` yields arrays of items. The optional `maxPageSize` parameter limits each service page, not the total number of results. See [Resume a paged query](#resume-a-paged-query) to continue from a saved page token.

### List data annotations

Return the data annotations recorded for an entity, newest first. Use `dataAnnotations.list` for the [Data Annotations - List](https://learn.microsoft.com/rest/api/health-models/data-plane/data-annotations/list) operation. Descriptions and additional details are optional.

```ts snippet:ReadmeSampleListDataAnnotations
import { DataPlaneClient } from "@azure/monitor-cloudhealth";
import { DefaultAzureCredential } from "@azure/identity";

const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
const endAt = new Date();
const startAt = new Date(endAt.getTime() - 24 * 60 * 60 * 1000);
for await (const annotation of client.dataAnnotations.list("<entity-name>", {
  startAt,
  endAt,
  maxPageSize: 100,
})) {
  console.log({
    annotationId: annotation.annotationId,
    createdAt: annotation.createdAt.toISOString(),
    description: annotation.description,
    annotationDetails: annotation.annotationDetails,
  });
}
```

### Get an entity's diagnostic snapshot

Return the current diagnostic snapshot for an entity. Use `entity.get` for the [Entity - Get](https://learn.microsoft.com/rest/api/health-models/data-plane/entity/get) operation to retrieve the entity's health state, impact, and contributing inputs. Omit `timestamp` for the latest snapshot, or supply it to retrieve the entity at a point in time.

```ts snippet:ReadmeSampleGetEntityDiagnostics
import { DataPlaneClient } from "@azure/monitor-cloudhealth";
import { DefaultAzureCredential } from "@azure/identity";

const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
const entityName = "<entity-name>";
const snapshot = await client.entity.get(entityName);
console.log("Entity health:", snapshot.healthState, "Impact:", snapshot.impact);
for (const signal of snapshot.signalInputs) {
  console.log("Signal:", signal.name, "Health:", signal.effectiveHealthState);
}
```

### Diagnose an entity and its dependencies

Return one bounded diagnosis for an entity, paged across the results. Use `entity.listDiagnosis` for the [Entity - List Diagnosis](https://learn.microsoft.com/rest/api/health-models/data-plane/entity/list-diagnosis) operation to inspect the evidence explaining an entity's health. `maxDepth: 1` bounds the entire diagnosis to the root and its immediate dependencies, not each page. An optional `timestamp` selects an earlier point in time.

```ts snippet:ReadmeSampleListEntityDiagnosis
import { DataPlaneClient } from "@azure/monitor-cloudhealth";
import { DefaultAzureCredential } from "@azure/identity";

const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
const entityName = "<entity-name>";
for await (const fragment of client.entity.listDiagnosis(entityName, { maxDepth: 1 })) {
  console.log("Diagnosis:", fragment.entityName, fragment.evidence.outcome);
}
```

### Analyze health over lookback windows

Calculate health-state durations and evaluate the entity's configured Health Objective over one or more lookback windows. Use `entityHealthAnalysis.getHealthAnalysis` for the [Entity Health Analysis - Get Health Analysis](https://learn.microsoft.com/rest/api/health-models/data-plane/entity-health-analysis/get-health-analysis) operation. Pass lookbacks as ISO 8601 duration strings. This example requests one-hour and one-day windows ending now.

```ts snippet:ReadmeSampleGetEntityHealthAnalysis
import { DataPlaneClient } from "@azure/monitor-cloudhealth";
import { DefaultAzureCredential } from "@azure/identity";

const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
const analysis = await client.entityHealthAnalysis.getHealthAnalysis(
  "<entity-name>",
  ["PT1H", "P1D"],
  { endAt: new Date() },
);
for (const result of analysis.value) {
  console.log("Window:", result.lookback, result.startAt.toISOString(), result.endAt.toISOString());
  console.log("Time in each health state:", result.stateDurations);
  console.log("Objective evaluation:", result.objective.evaluationStatus);
  if (result.objective.isMet !== undefined) {
    console.log("Health objective met:", result.objective.isMet);
  }
}
```

The response's `value` array contains one result per requested lookback, in the same order; it is not paged. The optional `timestamp` selects the entity configuration used for the Health Objective, not the history window. `objective.isMet` is absent when the objective evaluation is not conclusive. Check `objective.evaluationStatus` rather than treating an absent result as success or failure.

### List health state periods

Return the health-state periods active during the requested window for an entity. Use `entityHealthStateHistory.list` for the [Entity Health State History - List](https://learn.microsoft.com/rest/api/health-models/data-plane/entity-health-state-history/list) operation. `startAt` and `endAt` in the request are UTC window bounds.

```ts snippet:ReadmeSampleListEntityHealthStateHistory
import { DataPlaneClient } from "@azure/monitor-cloudhealth";
import { DefaultAzureCredential } from "@azure/identity";

const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
const endAt = new Date();
const startAt = new Date(endAt.getTime() - 24 * 60 * 60 * 1000);
for await (const period of client.entityHealthStateHistory.list("<entity-name>", {
  startAt,
  endAt,
  maxPageSize: 100,
})) {
  console.log({
    healthState: period.healthState,
    startAt: period.startAt?.toISOString(),
    endAt: period.endAt?.toISOString(),
  });
}
```

A returned period's `startAt` can be absent when its true start is outside the observable history, and `endAt` is absent when that state is still active.

### List health state transitions

Return the health-state transitions recorded for an entity, newest first. Use `entityTransitionHistory.list` for the [Entity Transition History - List](https://learn.microsoft.com/rest/api/health-models/data-plane/entity-transition-history/list) operation to query a time range.

```ts snippet:ReadmeSampleListEntityTransitionHistory
import { DataPlaneClient } from "@azure/monitor-cloudhealth";
import { DefaultAzureCredential } from "@azure/identity";

const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
const endAt = new Date();
const startAt = new Date(endAt.getTime() - 24 * 60 * 60 * 1000);
for await (const transition of client.entityTransitionHistory.list("<entity-name>", {
  startAt,
  endAt,
  maxPageSize: 100,
})) {
  console.log(
    transition.occurredAt.toISOString(),
    transition.previousState,
    transition.newState,
    transition.reason,
  );
}
```

Unlike health-state periods, each transition has an occurrence time, a previous state, and a new state. Its optional `reason` is descriptive historical text, not the typed current-state reason on a diagnostic snapshot.

### Submit a health report

Durably accept a health report for asynchronous processing. Use `healthReportIngestion.ingestHealthReport` for the [Health Report Ingestion - Ingest Health Report](https://learn.microsoft.com/rest/api/health-models/data-plane/health-report-ingestion/ingest-health-report) operation. This data-plane operation writes a health observation for an existing entity's signal.

This example reports a measured response latency of 250 milliseconds as healthy, with the sender's degraded and unhealthy thresholds recorded as provenance. Adjust the observation and the reported state together for your application.

```ts snippet:ReadmeSampleSubmitHealthReport
import {
  DataPlaneClient,
  type HealthReportPayload,
  KnownHealthState,
  KnownSignalOperator,
} from "@azure/monitor-cloudhealth";
import { DefaultAzureCredential } from "@azure/identity";

const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
const report: HealthReportPayload = {
  signalName: "<signal-name>",
  healthState: KnownHealthState.Healthy,
  value: 250,
  evaluationRules: {
    degradedRule: { operator: KnownSignalOperator.GreaterThanOrEqual, threshold: 500 },
    unhealthyRule: { operator: KnownSignalOperator.GreaterThanOrEqual, threshold: 1000 },
  },
  expiresInMinutes: 5,
  additionalContext: "Application response latency in milliseconds.",
};
const result = await client.healthReportIngestion.ingestHealthReport("<entity-name>", report);
console.log("Report accepted for asynchronous processing:", result.accepted);
```

The submitted `healthState` is authoritative; the service does not recalculate it from `value` or `evaluationRules`. Evaluation rules record how the sender classified the observation; they do not change the model's configured rules. Acceptance means the report is durably queued for asynchronous processing, not that health evaluation has finished. Query the signal history or entity snapshot later to observe the result.

Use a dedicated test entity and external signal when trying ingestion: a later report for the same signal replaces its current observation.

### Check health model status

Return whether the health model exists and its current health state. Use `model.status` for the [Model - Status](https://learn.microsoft.com/rest/api/health-models/data-plane/model/status) operation to check status and identify the root entity. No entity name is required; use the returned `rootEntityName` directly rather than deriving it from a model identifier.

```ts snippet:ReadmeSampleGetModelStatus
import { DataPlaneClient } from "@azure/monitor-cloudhealth";
import { DefaultAzureCredential } from "@azure/identity";

const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
const status = await client.model.status();
console.log("Health model exists:", status.healthModelExists);
if (status.healthModelExists) {
  console.log("Root entity:", status.rootEntityName);
  console.log("Health model state:", status.healthModelState);
}
```

### List signal history

Return the data points recorded for an entity's signal, newest first. Use `signalHistory.list` for the [Signal History - List](https://learn.microsoft.com/rest/api/health-models/data-plane/signal-history/list) operation to retrieve the recorded values and health states. This example reads the results one page at a time.

```ts snippet:ReadmeSampleListSignalHistoryByPage
import { DataPlaneClient } from "@azure/monitor-cloudhealth";
import { DefaultAzureCredential } from "@azure/identity";

const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
const endAt = new Date();
const startAt = new Date(endAt.getTime() - 24 * 60 * 60 * 1000);
const history = client.signalHistory.list("<entity-name>", "<signal-name>", {
  startAt,
  endAt,
  maxPageSize: 100,
});
for await (const page of history.byPage()) {
  console.log("Data points in this page:", page.length);
  for (const point of page) {
    console.log(point.occurredAt.toISOString(), point.healthState, point.value);
  }
}
```

An empty history does not mean an accepted report was rejected; processing might still be in progress.

### Resume a paged query

Read one page of signal history, then resume at the next page without repeating the first. Keep the original endpoint, entity and signal names, and time window when resuming later. `page.continuationToken` is opaque: pass it unchanged to `byPage({ continuationToken })`, not to the list operation's `nextMarker` option. An absent token means there are no more pages; calling `byPage` without a token would start over.

Set `maxPageSize` on the list operation, not on `byPage`. This limits each service page, not the total number of items.

```ts snippet:ReadmeSampleResumeSignalHistory
import { DataPlaneClient } from "@azure/monitor-cloudhealth";
import { DefaultAzureCredential } from "@azure/identity";

const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
const entityName = "<entity-name>";
const signalName = "<signal-name>";
const endAt = new Date();
const options = {
  startAt: new Date(endAt.getTime() - 24 * 60 * 60 * 1000),
  endAt,
  maxPageSize: 100,
};
const firstPage = await client.signalHistory.list(entityName, signalName, options).byPage().next();
if (!firstPage.done) {
  console.log("First page:", firstPage.value);
  const continuationToken = firstPage.value.continuationToken;
  if (continuationToken) {
    const remainingPages = client.signalHistory
      .list(entityName, signalName, options)
      .byPage({ continuationToken });
    for await (const page of remainingPages) {
      console.log("Next page:", page);
    }
  }
}
```

## Troubleshooting

### Logging

Enabling logging may help uncover useful information about failures. In order to see a log of HTTP requests and responses, set the `AZURE_LOG_LEVEL` environment variable to `info`. Alternatively, logging can be enabled at runtime by calling `setLogLevel` in the `@azure/logger`:

```ts snippet:SetLogLevel
import { setLogLevel } from "@azure/logger";

setLogLevel("info");
```

For more detailed instructions on how to enable logs, you can look at the [@azure/logger package docs](https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/core/logger).

## Next steps

- Explore the [runnable samples](https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/monitor/monitor-cloudhealth/samples/v1-beta) for environment setup, validation, and a latency-reporting workflow.
- Find the library's [source code](https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/monitor/monitor-cloudhealth) and [npm package](https://www.npmjs.com/package/@azure/monitor-cloudhealth).

## Contributing

If you'd like to contribute to this library, please read the [contributing guide](https://github.com/Azure/azure-sdk-for-js/blob/main/CONTRIBUTING.md) to learn more about how to build and test the code.

[azure_sub]: https://azure.microsoft.com/free/
[azure_identity]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/identity/identity
[defaultazurecredential]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/identity/identity#defaultazurecredential
