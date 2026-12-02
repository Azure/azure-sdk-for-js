# Azure Cloud Health Monitor client library for JavaScript

Use this library to submit health reports to Azure Cloud Health Monitor and query entity diagnostics, health analysis, history, and data annotations. The library runs in Node.js and browsers and targets service API version `2026-10-01-preview`.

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
- A provisioned Azure Cloud Health Monitor resource, its data-plane endpoint, and an existing entity in its health model. The examples do not provision resources or configure the model.
- A Microsoft Entra identity with permission to submit health reports and read diagnostics and history for that resource.

### Install the `@azure/monitor-cloudhealth` package

Install the Azure Cloud Health Monitor client library for JavaScript with `npm`:

```bash
npm install @azure/monitor-cloudhealth@beta
```

### Create and authenticate a `DataPlaneClient`

To create a client, use the data-plane endpoint supplied for your provisioned Azure Cloud Health Monitor resource and a Microsoft Entra credential. Use the complete endpoint supplied by your resource administrator; do not substitute an Azure Resource Manager resource ID.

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

const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
```

For browser environments, use the `InteractiveBrowserCredential` from the `@azure/identity` package to authenticate.

```ts snippet:ReadmeSampleCreateClient_Browser
import { InteractiveBrowserCredential } from "@azure/identity";
import { DataPlaneClient } from "@azure/monitor-cloudhealth";

const credential = new InteractiveBrowserCredential({
  tenantId: "<YOUR_TENANT_ID>",
  clientId: "<YOUR_CLIENT_ID>",
});
const client = new DataPlaneClient("<endpoint>", credential);
```

### JavaScript Bundle

To use this client library in the browser, first you need to use a bundler. For details on how to do this, please refer to our [bundling documentation](https://aka.ms/AzureSDKBundling).

## Key concepts

### DataPlaneClient

`DataPlaneClient` is the entry point for Azure Cloud Health Monitor data-plane operations. Use `healthReportIngestion` to submit observations, `entity` for diagnostics, `entityHealthAnalysis` for health analysis, and the history and annotation operation groups to investigate changes over time.

### Health reports

A health report describes a signal on an existing entity. The submitted `healthState` is authoritative: the service does not calculate it from `value` or `evaluationRules`. Evaluation rules record how the sender classified the observation; they do not change the model's configured rules. A successful submission confirms durable acceptance for asynchronous processing, not completion of health evaluation.

## Examples

Replace `<endpoint>`, `<entity-name>`, and `<signal-name>` with values from your provisioned resource and health model. Use a dedicated test entity and external signal when trying ingestion: a later report for the same signal replaces its current observation. The [runnable samples](https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/monitor/monitor-cloudhealth/samples/v1-beta) include environment setup, validation, and a latency-reporting workflow.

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
