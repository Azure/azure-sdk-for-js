// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// cspell:ignore Fprimary Fprobe

import type { OperationOptions } from "@azure-rest/core-client";
import { NoOpCredential } from "@azure-tools/test-credential";
import type { HttpClient, PipelineRequest } from "@azure/core-rest-pipeline";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import { describe, expect, it, vi } from "vitest";
import type {
  DataPlaneClientOptionalParams,
  HealthReportPayload,
  PagedAsyncIterableIterator,
} from "../../src/index.js";
import { DataPlaneClient } from "../../src/index.js";

const endpoint = "https://cloudhealth.example";
const entityName = "checkout service/primary";
const entityPath = "/api/entities/checkout%20service%2Fprimary";
const firstTimestamp = "2026-10-01T02:00:00.000Z";
const secondTimestamp = "2026-10-01T01:00:00.000Z";

interface MockResponse {
  body: unknown;
  status?: number;
}

function createMockClient(
  responses: MockResponse[],
  options: DataPlaneClientOptionalParams = {},
): { client: DataPlaneClient; requests: PipelineRequest[] } {
  const requests: PipelineRequest[] = [];
  const httpClient: HttpClient = {
    async sendRequest(request) {
      requests.push(request);
      if (request.abortSignal?.aborted) {
        const error = new Error("The operation was aborted.");
        error.name = "AbortError";
        throw error;
      }
      const response = responses[requests.length - 1];
      if (!response) {
        throw new Error(`Unexpected request: ${request.method} ${request.url}`);
      }
      return {
        request,
        status: response.status ?? 200,
        headers: createHttpHeaders({ "content-type": "application/json" }),
        bodyAsText: JSON.stringify(response.body),
      };
    },
  };
  return {
    client: new DataPlaneClient(endpoint, new NoOpCredential(), {
      ...options,
      retryOptions: { maxRetries: 0 },
      httpClient,
    }),
    requests,
  };
}

const historyOptions = {
  startAt: new Date(secondTimestamp),
  endAt: new Date(firstTimestamp),
  maxPageSize: 1,
};
const historyQuery = {
  startAt: secondTimestamp,
  endAt: firstTimestamp,
  maxpagesize: "1",
};

interface PagedOperationTestCase {
  name: string;
  path: string;
  query: Record<string, string>;
  list: (
    client: DataPlaneClient,
    options?: OperationOptions,
  ) => PagedAsyncIterableIterator<unknown>;
  makeItem: (timestamp: string) => Record<string, unknown>;
  datePath: string;
}

const pagedOperations: PagedOperationTestCase[] = [
  {
    name: "data annotations",
    path: `${entityPath}/dataAnnotations`,
    query: historyQuery,
    list: (client, options) =>
      client.dataAnnotations.list(entityName, { ...historyOptions, ...options }),
    makeItem: (timestamp) => ({
      annotationId: `deployment-${timestamp}`,
      createdAt: timestamp,
      description: "Deployment completed",
      annotationDetails: { version: "1.2.3" },
    }),
    datePath: "createdAt",
  },
  {
    name: "entity diagnosis",
    path: `${entityPath}/diagnosis`,
    query: { maxDepth: "2", timestamp: firstTimestamp },
    list: (client, options) =>
      client.entity.listDiagnosis(entityName, {
        maxDepth: 2,
        timestamp: new Date(firstTimestamp),
        ...options,
      }),
    makeItem: (timestamp) => ({
      entityName,
      evidence: {
        healthState: "Healthy",
        lastHealthTransitionAt: timestamp,
        outcome: "NoActiveDegradation",
        determiningInputCategories: [],
        signals: [],
        dependencies: [],
        signalGroupAggregations: [],
      },
      nonContributingDependencyNames: [],
    }),
    datePath: "evidence.lastHealthTransitionAt",
  },
  {
    name: "entity health-state history",
    path: `${entityPath}/healthStateHistory`,
    query: historyQuery,
    list: (client, options) =>
      client.entityHealthStateHistory.list(entityName, { ...historyOptions, ...options }),
    makeItem: (timestamp) => ({ healthState: "Healthy", startAt: timestamp }),
    datePath: "startAt",
  },
  {
    name: "entity transition history",
    path: `${entityPath}/transitions`,
    query: historyQuery,
    list: (client, options) =>
      client.entityTransitionHistory.list(entityName, { ...historyOptions, ...options }),
    makeItem: (timestamp) => ({
      previousState: "Degraded",
      newState: "Healthy",
      occurredAt: timestamp,
      reason: "Probe recovered",
    }),
    datePath: "occurredAt",
  },
  {
    name: "signal history",
    path: `${entityPath}/signals/availability%2Fprobe/history`,
    query: historyQuery,
    list: (client, options) =>
      client.signalHistory.list(entityName, "availability/probe", {
        ...historyOptions,
        ...options,
      }),
    makeItem: (timestamp) => ({
      occurredAt: timestamp,
      value: 100,
      healthState: "Healthy",
      additionalContext: "Probe succeeded",
    }),
    datePath: "occurredAt",
  },
];

describe("DataPlaneClient", () => {
  it("serializes health reports and repeatability headers", async () => {
    const { client, requests } = createMockClient([{ body: { accepted: true } }]);
    const report: HealthReportPayload = {
      signalName: "availability/probe",
      displayName: "Checkout availability",
      healthState: "Degraded",
      value: 95,
      evaluationRules: {
        degradedRule: { operator: "LessThan", threshold: 99 },
        unhealthyRule: { operator: "LessThan", threshold: 90 },
      },
      expiresInMinutes: 5,
      additionalContext: "One probe failed",
    };

    const result = await client.healthReportIngestion.ingestHealthReport(entityName, report, {
      repeatabilityRequestId: "00000000-0000-4000-8000-000000000001",
      repeatabilityFirstSent: new Date(firstTimestamp),
    });

    expect(result).toEqual({ accepted: true });
    expect(requests).toHaveLength(1);
    const request = requests[0];
    expect(request.method).toBe("POST");
    const url = new URL(request.url);
    expect(url.pathname).toBe(`${entityPath}/healthReports`);
    expect(url.searchParams.get("api-version")).toBe("2026-10-01-preview");
    expect(request.headers.get("content-type")).toContain("application/json");
    expect(request.headers.get("repeatability-request-id")).toBe(
      "00000000-0000-4000-8000-000000000001",
    );
    expect(request.headers.get("repeatability-first-sent")).toBe(
      new Date(firstTimestamp).toUTCString(),
    );
    expect(request.body).toBe(JSON.stringify(report));
  });

  it("deserializes the model status without deriving the root entity name", async () => {
    const body = {
      rootEntityName: "persisted-root-entity",
      healthModelExists: true,
      healthModelState: "Healthy",
    };
    const { client, requests } = createMockClient([{ body }]);

    expect(await client.model.status()).toEqual(body);
    expect(new URL(requests[0].url).pathname).toBe("/api");
  });

  it("serializes the diagnostic timestamp and deserializes nested health inputs", async () => {
    const body = {
      entityName,
      healthState: "Degraded",
      lastHealthTransitionAt: firstTimestamp,
      lastHealthTransitionReason: "SignalTransition",
      impact: "Standard",
      signalInputs: [{ name: "availability/probe", effectiveHealthState: "Degraded" }],
      dependencyInputs: [{ name: "database", effectiveHealthState: "Healthy" }],
      effectiveDependencyAggregation: {
        configuration: { aggregationType: "WorstOf", ignoreUnknown: false },
        resolution: "ImplicitDefault",
      },
      signalAggregationGroups: [],
      tags: { environment: "test" },
    };
    const { client, requests } = createMockClient([{ body }]);

    const result = await client.entity.get(entityName, {
      timestamp: new Date(secondTimestamp),
    });

    expect(result).toEqual({ ...body, lastHealthTransitionAt: new Date(firstTimestamp) });
    const url = new URL(requests[0].url);
    expect(url.pathname).toBe(entityPath);
    expect(url.searchParams.get("timestamp")).toBe(secondTimestamp);
  });

  it("serializes lookback windows and deserializes health-objective analysis", async () => {
    const analysis = {
      lookback: "PT1H",
      startAt: secondTimestamp,
      endAt: firstTimestamp,
      stateDurations: {
        healthy: "PT55M",
        degraded: "PT5M",
        unhealthy: "PT0S",
        unknown: "PT0S",
      },
      objective: {
        timestamp: firstTimestamp,
        evaluationStatus: "Complete",
        healthObjective: 99,
        actualNonHealthyDuration: "PT5M",
        isMet: false,
      },
    };
    const { client, requests } = createMockClient([{ body: { value: [analysis] } }]);

    const result = await client.entityHealthAnalysis.getHealthAnalysis(
      entityName,
      ["PT1H", "P1D"],
      { endAt: new Date(firstTimestamp), timestamp: new Date(secondTimestamp) },
    );

    const url = new URL(requests[0].url);
    expect(url.pathname).toBe(`${entityPath}/healthAnalysis`);
    expect(url.searchParams.get("lookbacks")).toBe("PT1H,P1D");
    expect(url.searchParams.get("endAt")).toBe(firstTimestamp);
    expect(url.searchParams.get("timestamp")).toBe(secondTimestamp);
    expect(result.value[0]).toMatchObject({
      ...analysis,
      startAt: new Date(secondTimestamp),
      endAt: new Date(firstTimestamp),
      objective: { ...analysis.objective, timestamp: new Date(firstTimestamp) },
    });
  });

  it.each([400, 413, 415, 429, 503])(
    "deserializes a health-report service error with status %i",
    async (status) => {
      const error = { code: "ReportRejected", message: "The report could not be accepted." };
      const { client } = createMockClient([{ status, body: { error } }]);

      await expect(
        client.healthReportIngestion.ingestHealthReport(entityName, {
          signalName: "availability/probe",
          healthState: "Healthy",
        }),
      ).rejects.toMatchObject({
        name: "RestError",
        statusCode: status,
        code: error.code,
        details: { error },
      });
    },
  );

  it("deserializes diagnostic service errors", async () => {
    const error = { code: "EntityNotFound", message: "The entity does not exist." };
    const { client } = createMockClient([{ status: 404, body: { error } }]);

    await expect(client.entity.get(entityName)).rejects.toMatchObject({
      name: "RestError",
      statusCode: 404,
      code: error.code,
      details: { error },
    });
  });

  describe.each(pagedOperations)("$name", (operation) => {
    const nextLink = `${endpoint}${operation.path}?nextMarker=opaque%2B%2F%3D`;

    it("iterates and deserializes every page while preserving caller options", async () => {
      const { client, requests } = createMockClient([
        { body: { value: [operation.makeItem(firstTimestamp)], nextLink } },
        { body: { value: [operation.makeItem(secondTimestamp)] } },
      ]);
      const controller = new AbortController();
      const onResponse = vi.fn();
      const values: unknown[] = [];

      for await (const value of operation.list(client, {
        abortSignal: controller.signal,
        onResponse,
        requestOptions: {
          timeout: 1234,
          headers: {
            "x-cloudhealth-test": "all-pages",
            accept: "application/json; charset=utf-8",
          },
        },
      })) {
        values.push(value);
      }

      expect(values).toHaveLength(2);
      expect(values[0]).toHaveProperty(operation.datePath, new Date(firstTimestamp));
      expect(values[1]).toHaveProperty(operation.datePath, new Date(secondTimestamp));
      expect(requests).toHaveLength(2);
      const firstUrl = new URL(requests[0].url);
      expect(firstUrl.pathname).toBe(operation.path);
      expect(firstUrl.searchParams.get("api-version")).toBe("2026-10-01-preview");
      for (const [name, value] of Object.entries(operation.query)) {
        expect(firstUrl.searchParams.get(name)).toBe(value);
      }
      const continuationUrl = new URL(requests[1].url);
      expect(continuationUrl.pathname).toBe(operation.path);
      expect(continuationUrl.searchParams.get("nextMarker")).toBe("opaque+/=");
      expect(continuationUrl.searchParams.get("api-version")).toBe("2026-10-01-preview");
      for (const name of Object.keys(operation.query)) {
        expect(continuationUrl.searchParams.has(name)).toBe(false);
      }
      for (const request of requests) {
        expect(request.method).toBe("GET");
        expect(request.abortSignal).toBe(controller.signal);
        expect(request.timeout).toBe(1234);
        expect(request.headers.get("x-cloudhealth-test")).toBe("all-pages");
        expect(request.headers.get("accept")).toBe("application/json; charset=utf-8");
      }
      expect(onResponse).toHaveBeenCalledTimes(2);
    });

    it("resumes a continuation token with caller options and default accept headers", async () => {
      const { client, requests } = createMockClient([
        { body: { value: [operation.makeItem(secondTimestamp)] } },
      ]);
      const controller = new AbortController();
      const onResponse = vi.fn();
      const pages = operation
        .list(client, {
          abortSignal: controller.signal,
          onResponse,
          requestOptions: { timeout: 2345, headers: { "x-cloudhealth-test": "resumed" } },
        })
        .byPage({ continuationToken: nextLink });

      const page = await pages.next();

      expect(page.value?.[0]).toHaveProperty(operation.datePath, new Date(secondTimestamp));
      expect(page.value?.continuationToken).toBeUndefined();
      expect((await pages.next()).done).toBe(true);
      expect(requests).toHaveLength(1);
      expect(new URL(requests[0].url).searchParams.get("nextMarker")).toBe("opaque+/=");
      expect(requests[0].abortSignal).toBe(controller.signal);
      expect(requests[0].timeout).toBe(2345);
      expect(requests[0].headers.get("x-cloudhealth-test")).toBe("resumed");
      expect(requests[0].headers.get("accept")).toBe("application/json");
      expect(onResponse).toHaveBeenCalledTimes(1);
    });

    it("honors cancellation after the first page", async () => {
      const { client } = createMockClient([
        { body: { value: [operation.makeItem(firstTimestamp)], nextLink } },
        { body: { value: [operation.makeItem(secondTimestamp)] } },
      ]);
      const controller = new AbortController();
      const pages = operation.list(client, { abortSignal: controller.signal }).byPage();

      const firstPage = await pages.next();
      expect(firstPage.value?.continuationToken).toBe(nextLink);
      controller.abort();

      await expect(pages.next()).rejects.toMatchObject({ name: "AbortError" });
    });
  });

  it("continues through an empty page and supports an empty final result", async () => {
    const nextLink = `${endpoint}${entityPath}/signals/probe/history?nextMarker=next`;
    const { client, requests } = createMockClient([
      { body: { value: [], nextLink } },
      {
        body: {
          value: [{ occurredAt: firstTimestamp, healthState: "Healthy" }],
        },
      },
      { body: { value: [] } },
    ]);
    const values = [];
    for await (const value of client.signalHistory.list(entityName, "probe")) {
      values.push(value);
    }

    expect(values).toEqual([{ occurredAt: new Date(firstTimestamp), healthState: "Healthy" }]);
    const emptyPages = client.signalHistory.list(entityName, "probe").byPage();
    expect((await emptyPages.next()).value).toHaveLength(0);
    expect((await emptyPages.next()).done).toBe(true);
    expect(requests).toHaveLength(3);
  });

  it("preserves the service API version in a continuation link", async () => {
    const nextLink = `${endpoint}${entityPath}/signals/probe/history?api-version=2026-10-01-preview&nextMarker=next`;
    const { client, requests } = createMockClient(
      [{ body: { value: [], nextLink } }, { body: { value: [] } }],
      { apiVersion: "2026-11-01-preview" },
    );
    const pages = client.signalHistory.list(entityName, "probe").byPage();

    await pages.next();
    await pages.next();

    expect(new URL(requests[0].url).searchParams.get("api-version")).toBe("2026-11-01-preview");
    expect(requests[1].url).toBe(nextLink);
  });

  it("surfaces errors returned by a continuation request", async () => {
    const nextLink = `${endpoint}${entityPath}/signals/probe/history?nextMarker=next`;
    const { client } = createMockClient([
      { body: { value: [], nextLink } },
      {
        status: 403,
        body: { error: { code: "Forbidden", message: "Access to history was denied." } },
      },
    ]);
    const pages = client.signalHistory.list(entityName, "probe").byPage();
    await pages.next();

    await expect(pages.next()).rejects.toMatchObject({
      name: "RestError",
      statusCode: 403,
      code: "Forbidden",
    });
  });
});
