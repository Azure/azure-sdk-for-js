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
    const client = new DataPlaneClient(
      "<data-plane-url-returned-by-health-model-get>",
      new DefaultAzureCredential(),
    );
  });

  it("ReadmeSampleCreateClient_Browser", async () => {
    const credential = new InteractiveBrowserCredential({
      tenantId: "<YOUR_TENANT_ID>",
      clientId: "<YOUR_CLIENT_ID>",
    });
    const client = new DataPlaneClient("<data-plane-url-returned-by-health-model-get>", credential);
  });

  it("ReadmeSampleGetModelStatus", async () => {
    const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
    const status = await client.model.status();
    console.log("Health model exists:", status.healthModelExists);
    if (status.healthModelExists) {
      console.log("Root entity:", status.rootEntityName);
      console.log("Health model state:", status.healthModelState);
    }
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
  });

  it("ReadmeSampleListEntityDiagnosis", async () => {
    const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
    const entityName = "<entity-name>";
    for await (const fragment of client.entity.listDiagnosis(entityName, { maxDepth: 1 })) {
      console.log("Diagnosis:", fragment.entityName, fragment.evidence.outcome);
    }
  });

  it("ReadmeSampleGetEntityHealthAnalysis", async () => {
    const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
    const analysis = await client.entityHealthAnalysis.getHealthAnalysis(
      "<entity-name>",
      ["PT1H", "P1D"],
      { endAt: new Date() },
    );

    for (const result of analysis.value) {
      console.log(
        "Window:",
        result.lookback,
        result.startAt.toISOString(),
        result.endAt.toISOString(),
      );
      console.log("Time in each health state:", result.stateDurations);
      console.log("Objective evaluation:", result.objective.evaluationStatus);
      if (result.objective.isMet !== undefined) {
        console.log("Health objective met:", result.objective.isMet);
      }
    }
  });

  it("ReadmeSampleListEntityHealthStateHistory", async () => {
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
  });

  it("ReadmeSampleListEntityTransitionHistory", async () => {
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

  it("ReadmeSampleResumeSignalHistory", async () => {
    const client = new DataPlaneClient("<endpoint>", new DefaultAzureCredential());
    const entityName = "<entity-name>";
    const signalName = "<signal-name>";
    const endAt = new Date();
    const options = {
      startAt: new Date(endAt.getTime() - 24 * 60 * 60 * 1000),
      endAt,
      maxPageSize: 100,
    };
    const firstPage = await client.signalHistory
      .list(entityName, signalName, options)
      .byPage()
      .next();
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
  });

  it("ReadmeSampleListDataAnnotations", async () => {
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
  });

  it("SetLogLevel", async () => {
    setLogLevel("info");
  });
});
