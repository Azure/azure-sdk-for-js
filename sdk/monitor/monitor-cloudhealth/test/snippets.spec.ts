// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  DataPlaneClient,
  KnownHealthState,
  KnownSignalOperator,
  type HealthReportPayload,
} from "../src/index.js";
import { DefaultAzureCredential, InteractiveBrowserCredential } from "@azure/identity";
import { setLogLevel } from "@azure/logger";
import { describe, it } from "vitest";

describe("snippets", () => {
  it("ReadmeSampleCreateClient_Node", async () => {
    const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
  });

  it("ReadmeSampleCreateClient_Browser", async () => {
    const credential = new InteractiveBrowserCredential({
      tenantId: "<YOUR_TENANT_ID>",
      clientId: "<YOUR_CLIENT_ID>",
    });
    const client = new DataPlaneClient("<endpoint>", credential);
  });

  it("ReadmeSampleSubmitHealthReport", async () => {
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
  });

  it("ReadmeSampleGetEntityDiagnostics", async () => {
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
  });

  it("ReadmeSampleListSignalHistoryByPage", async () => {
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
  });

  it("SetLogLevel", async () => {
    setLogLevel("info");
  });
});
