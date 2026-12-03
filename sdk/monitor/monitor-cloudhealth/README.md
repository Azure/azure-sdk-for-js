# Azure Cloud Health Monitor data-plane client library for JavaScript

Use this data-plane library to query health model status, submit health reports to Azure Cloud Health Monitor, and query entity diagnostics, health analysis, history, and data annotations. The library runs in Node.js and browsers and targets data-plane service API version `2026-10-01-preview`.

Use the management (control) plane to create and manage health model resources and configure their entities. This package provides data-plane operations only.

Key links:

- [Source code](https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/monitor/monitor-cloudhealth)
- [Package (NPM)](https://www.npmjs.com/package/@azure/monitor-cloudhealth)
- JavaScript API reference documentation: not yet published for this unreleased preview.
- [REST API reference documentation](https://learn.microsoft.com/rest/api/health-models/data-plane/operation-groups?view=rest-health-models-data-plane-2026-10-01-preview)
- [Runnable samples](https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/monitor/monitor-cloudhealth/samples/v1-beta)

## Getting started

### Currently supported environments

- [LTS versions of Node.js](https://github.com/nodejs/release#release-schedule)
- Latest versions of Safari, Chrome, Edge and Firefox.

See our [support policy](https://github.com/Azure/azure-sdk-for-js/blob/main/SUPPORT.md) for more details.

### Prerequisites

- An [Azure subscription][azure_sub].
- A provisioned Azure Cloud Health Monitor health model and an existing entity configured through the management plane. The examples do not provision resources or configure the model.
- The data-plane URL for your health model. Retrieve it as described in [Get the data-plane endpoint](#get-the-data-plane-endpoint).
- A Microsoft Entra identity with permission to submit health reports and read model status, diagnostics, health analysis, history, and annotations for that resource.

### Install the `@azure/monitor-cloudhealth` package

Install the Azure Cloud Health Monitor client library for JavaScript with `npm`:

```bash
npm install @azure/monitor-cloudhealth@beta
```

### Get the data-plane endpoint

Before using this SDK, call the Azure Monitor Health Models control-plane [Health Models - Get](https://learn.microsoft.com/rest/api/health-models/health-models/get?view=rest-health-models-2026-11-01) operation to retrieve your health model resource:

```http
GET https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}?api-version=2026-11-01
```

Use the data-plane URL returned in the health model response as the endpoint when constructing `DataPlaneClient`. Set `CLOUD_HEALTH_ENDPOINT` to this same URL when running the samples. The `management.azure.com` URL above is the control-plane URL, not the endpoint to pass to this SDK.

`client.model.status()` is a data-plane status query; it does not discover the data-plane URL. The management GET request's API version, `2026-11-01`, is independent of this SDK's data-plane API version, `2026-10-01-preview`.

### Create and authenticate a `DataPlaneClient`

To create a client, use the data-plane URL returned by the [Health Models - Get operation](#get-the-data-plane-endpoint) and a Microsoft Entra credential. Do not substitute an Azure Resource Manager resource ID or a `management.azure.com` URL.

You can authenticate with Microsoft Entra ID using a credential from the [@azure/identity][azure_identity] library or [an existing Microsoft Entra token](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/identity/identity/samples/AzureIdentityExamples.md#authenticating-with-a-pre-fetched-access-token).

To use the [DefaultAzureCredential][defaultazurecredential] provider shown below, or other credential providers provided with the Azure SDK, please install the `@azure/identity` package:

```bash
npm install @azure/identity
```

For local development, sign in with the [Azure CLI](https://learn.microsoft.com/cli/azure/authenticate-azure-cli-interactively) using `az login`. `DefaultAzureCredential` can use that signed-in identity. Ensure the identity has the required data-plane permissions; subscription management permissions alone might not grant access. In Azure, prefer a managed identity with the appropriate permissions.

Using Node.js and Node-like environments, you can use the `DefaultAzureCredential` class to authenticate the client.

```ts snippet:ReadmeSampleCreateClient_Node
import { DataPlaneClient } from "@azure/monitor-cloudhealth";
import { DefaultAzureCredential } from "@azure/identity";

const client = new DataPlaneClient(
  "<data-plane-url-returned-by-health-model-get>",
  new DefaultAzureCredential(),
);
```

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

### DataPlaneClient

`DataPlaneClient` is the entry point for Azure Cloud Health Monitor data-plane operations. Use `model` for health model status, `healthReportIngestion` to submit observations, `entity` for diagnostics, `entityHealthAnalysis` for health analysis, and the history and annotation operation groups to investigate changes over time. Health models and their entities must already be configured through the management plane before calling these operations.

### Health reports

A health report describes a signal on an existing entity. The submitted `healthState` is authoritative: the service does not calculate it from `value` or `evaluationRules`. Evaluation rules record how the sender classified the observation; they do not change the model's configured rules. A successful submission confirms durable acceptance for asynchronous processing, not completion of health evaluation.

## Examples

Replace `<endpoint>` with the data-plane URL from [Get the data-plane endpoint](#get-the-data-plane-endpoint), and replace `<entity-name>` and `<signal-name>` with values from your configured health model. Use a dedicated test entity and external signal when trying ingestion: a later report for the same signal replaces its current observation. The [runnable samples](https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/monitor/monitor-cloudhealth/samples/v1-beta) include environment setup, validation, and a latency-reporting workflow.

Each example is independent and creates a client using the Node.js authentication shown above. Reuse an authenticated client in your application; for browser applications, use the browser authentication example instead. The examples use top-level `await` in an ES module.

| Example                                                               | Service operations                         |
| --------------------------------------------------------------------- | ------------------------------------------ |
| [Check model status](#check-model-status)                             | `model.status`                             |
| [Submit a health report](#submit-a-health-report)                     | `healthReportIngestion.ingestHealthReport` |
| [Query entity diagnostics](#query-entity-diagnostics)                 | `entity.get`, `entity.listDiagnosis`       |
| [Analyze entity health](#analyze-entity-health)                       | `entityHealthAnalysis.getHealthAnalysis`   |
| [Read entity health-state history](#read-entity-health-state-history) | `entityHealthStateHistory.list`            |
| [Read entity transition history](#read-entity-transition-history)     | `entityTransitionHistory.list`             |
| [Read signal history by page](#read-signal-history-by-page)           | `signalHistory.list`                       |
| [List data annotations](#list-data-annotations)                       | `dataAnnotations.list`                     |

Paged operations return a `PagedAsyncIterableIterator`: `for await...of` yields individual items across service pages, while `byPage()` yields arrays of items. See [Resume a paged query](#resume-a-paged-query) to continue from a saved page token.

### Check model status

Read whether the health model associated with the client's endpoint exists and, when present, its current health state. No entity name is required. Use the returned `rootEntityName` directly rather than deriving it from a model identifier.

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

### Submit a health report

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

### Query entity diagnostics

Read the current diagnostic snapshot and inspect bounded diagnosis evidence for the entity and its immediate dependencies. Run this independently of submission: diagnostics might not yet reflect a newly accepted report.

`entity.get` returns a snapshot, while `entity.listDiagnosis` returns paged diagnosis fragments. `maxDepth: 1` bounds the entire diagnosis to the root and its immediate dependencies across all pages; it is not a per-page limit. Both methods accept an optional `timestamp` to query an earlier point in time.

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
for await (const fragment of client.entity.listDiagnosis(entityName, { maxDepth: 1 })) {
  console.log("Diagnosis:", fragment.entityName, fragment.evidence.outcome);
}
```

### Analyze entity health

Calculate health-state durations and evaluate the entity's configured Health Objective for the last hour (`PT1H`) and day (`P1D`). Pass lookbacks as ISO 8601 duration strings. The response's `value` array contains one result per requested lookback, in the same order; it is not paged.

`endAt` selects the end of the analysis windows and must be no more than 30 days in the past; it defaults to now. The optional `timestamp` selects the entity configuration used for the Health Objective, not the history window. `objective.isMet` can be absent when the evaluation is not conclusive, so check it before interpreting the result.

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

### Read entity health-state history

Iterate over contiguous health-state periods overlapping the last 24 hours, newest first. `startAt` and `endAt` in the request are UTC window bounds. A returned period's `startAt` can be absent when its true start is outside the observable history, and `endAt` is absent when that state is still active.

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

### Read entity transition history

List the health-state changes recorded in a UTC time window, newest first. Unlike health-state periods, each transition has an occurrence time, a previous state, and a new state. Its optional `reason` is descriptive historical text, not the typed current-state reason on a diagnostic snapshot.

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

### Read signal history by page

Inspect the last 24 hours of recorded observations, newest first. `maxPageSize` limits each service page, not the total number of results. An empty history does not mean an accepted report was rejected; processing might still be in progress.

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

### List data annotations

Retrieve annotations already recorded for an entity during the last 24 hours, newest first. Descriptions and additional details are optional. This operation reads annotations; this client does not expose annotation create, update, or delete operations.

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

## Troubleshooting

### Logging

Enabling logging may help uncover useful information about failures. In order to see a log of HTTP requests and responses, set the `AZURE_LOG_LEVEL` environment variable to `info`. Alternatively, logging can be enabled at runtime by calling `setLogLevel` in the `@azure/logger`:

```ts snippet:SetLogLevel
import { setLogLevel } from "@azure/logger";

setLogLevel("info");
```

For more detailed instructions on how to enable logs, you can look at the [@azure/logger package docs](https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/core/logger).

## Contributing

If you'd like to contribute to this library, please read the [contributing guide](https://github.com/Azure/azure-sdk-for-js/blob/main/CONTRIBUTING.md) to learn more about how to build and test the code.

## Related projects

- [Microsoft Azure SDK for JavaScript](https://github.com/Azure/azure-sdk-for-js)

[azure_sub]: https://azure.microsoft.com/free/
[azure_identity]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/identity/identity
[defaultazurecredential]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/identity/identity#defaultazurecredential
