// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import fs from "node:fs";
import path from "node:path";
import type { TracerProviderOptions } from "@opentelemetry/sdk-trace";
import { TracerProvider } from "@opentelemetry/sdk-trace";
import type { Attributes, SpanOptions } from "@opentelemetry/api";
import {
  SpanKind,
  SpanStatusCode,
  ROOT_CONTEXT,
  trace,
  context as OTelContext,
} from "@opentelemetry/api";
import { resourceFromAttributes } from "@opentelemetry/resources";
import {
  ATTR_CLIENT_ADDRESS,
  ATTR_DB_COLLECTION_NAME,
  ATTR_DB_NAMESPACE,
  ATTR_DB_OPERATION_NAME,
  ATTR_DB_QUERY_TEXT,
  ATTR_DB_SYSTEM_NAME,
  ATTR_EXCEPTION_MESSAGE,
  ATTR_EXCEPTION_TYPE,
  ATTR_HTTP_REQUEST_METHOD,
  ATTR_HTTP_RESPONSE_STATUS_CODE,
  ATTR_HTTP_ROUTE,
  ATTR_NETWORK_PEER_ADDRESS,
  ATTR_SERVER_ADDRESS,
  ATTR_SERVER_PORT,
  ATTR_URL_FULL,
  ATTR_USER_AGENT_ORIGINAL,
  DBSYSTEMVALUES_HIVE,
  DBSYSTEMVALUES_MONGODB,
  DBSYSTEMVALUES_MYSQL,
  DBSYSTEMVALUES_POSTGRESQL,
  DBSYSTEMVALUES_REDIS,
  DBSYSTEMVALUES_SQLITE,
  SEMATTRS_DB_NAME,
  SEMATTRS_DB_OPERATION,
  SEMATTRS_DB_STATEMENT,
  SEMATTRS_DB_SYSTEM,
  SEMATTRS_HTTP_HOST,
  SEMATTRS_HTTP_METHOD,
  SEMATTRS_HTTP_ROUTE,
  SEMATTRS_HTTP_SCHEME,
  SEMATTRS_HTTP_STATUS_CODE,
  SEMATTRS_HTTP_URL,
  SEMATTRS_NET_PEER_IP,
  SEMATTRS_NET_PEER_NAME,
  SEMATTRS_NET_PEER_PORT,
  SEMATTRS_PEER_SERVICE,
  SEMATTRS_RPC_GRPC_STATUS_CODE,
  SEMATTRS_RPC_SYSTEM,
  SEMRESATTRS_SERVICE_INSTANCE_ID,
  SEMRESATTRS_SERVICE_NAME,
  SEMRESATTRS_SERVICE_NAMESPACE,
} from "@opentelemetry/semantic-conventions";

import type { Tags, Properties, Measurements } from "../../src/types.js";
import { experimentalOpenTelemetryValues, MaxPropertyLengths } from "../../src/types.js";
import { Context, getInstance } from "../../src/platform/index.js";
import { readableSpanToEnvelope, spanEventsToEnvelopes } from "../../src/utils/spanUtils.js";
import type {
  RemoteDependencyData,
  RequestData,
  TelemetryExceptionData,
  MessageData,
  MonitorDomain,
} from "../../src/generated/index.js";
import { KnownContextTagKeys } from "../../src/generated/index.js";
import type { TelemetryItem as Envelope } from "../../src/generated/index.js";
import {
  ApplicationInsightsCustomMeasurements,
  DependencyTypes,
} from "../../src/utils/constants/applicationinsights.js";
import { hrTimeToDate } from "../../src/utils/common.js";
import { describe, it, assert } from "vitest";
import { spanToReadableSpan } from "../utils/spanToReadableSpan.js";
import { APPLICATION_ID_RESOURCE_KEY } from "../../src/Declarations/Constants.js";

const context = getInstance();

const tracerProviderConfig: TracerProviderOptions = {
  resource: resourceFromAttributes({
    [SEMRESATTRS_SERVICE_INSTANCE_ID]: "testServiceInstanceID",
    [SEMRESATTRS_SERVICE_NAME]: "testServiceName",
    [SEMRESATTRS_SERVICE_NAMESPACE]: "testServiceNamespace",
  }),
};

const tracer = new TracerProvider(tracerProviderConfig).getTracer("default");
const packageJsonPath = path.resolve(__dirname, "../../", "./package.json");
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));

function assertEnvelope(
  envelope: Envelope,
  name: string,
  sampleRate: number,
  baseType: string,
  expectedTags: Tags,
  expectedProperties: Properties,
  expectedMeasurements: Measurements | undefined,
  expectedBaseData: Partial<
    RequestData | RemoteDependencyData | TelemetryExceptionData | MessageData
  >,
  expectedTime?: Date,
): void {
  assert.strictEqual(Context.sdkVersion, packageJson.version);
  assert.isDefined(envelope);
  assert.strictEqual(envelope.name, name);
  assert.strictEqual(envelope.sampleRate, sampleRate);
  assert.deepStrictEqual(envelope.data?.baseType, baseType);

  assert.strictEqual(envelope.instrumentationKey, "ikey");
  assert.isDefined(envelope.time);
  assert.isDefined(envelope.version);
  assert.isDefined(envelope.data);

  if (expectedTime) {
    assert.deepStrictEqual(envelope.time, expectedTime);
  }

  const expectedServiceTags: Tags = {
    [KnownContextTagKeys.AiCloudRole]: "testServiceNamespace.testServiceName",
    [KnownContextTagKeys.AiCloudRoleInstance]: "testServiceInstanceID",
  };
  assert.deepStrictEqual(envelope.tags, {
    ...context.tags,
    ...expectedServiceTags,
    ...expectedTags,
  });
  assert.deepStrictEqual(
    (envelope?.data?.baseData as Partial<RequestData>).properties,
    expectedProperties,
  );
  assert.deepStrictEqual(
    (envelope?.data?.baseData as Partial<RequestData>).measurements,
    expectedMeasurements,
  );
  // Not posibble to get specific time + duration in these tests
  const baseData = envelope.data?.baseData as any;
  if (baseData) {
    delete baseData.duration;
    delete baseData.kind;
  }
  assert.deepStrictEqual(envelope.data?.baseData, expectedBaseData as MonitorDomain);
}

const emptyMeasurements: Measurements = {};

describe("spanUtils.ts", () => {
  describe("#readableSpanToEnvelope", () => {
    it("does not attach applicationId to span envelopes", () => {
      const tracerWithAppId = new TracerProvider({
        resource: resourceFromAttributes({
          [SEMRESATTRS_SERVICE_INSTANCE_ID]: "instance-id",
          [SEMRESATTRS_SERVICE_NAME]: "svc",
          [SEMRESATTRS_SERVICE_NAMESPACE]: "ns",
          [APPLICATION_ID_RESOURCE_KEY]: "app-from-resource",
        }),
      }).getTracer("appIdTracer");

      const span = tracerWithAppId.startSpan("span-with-app-id", { kind: SpanKind.CLIENT });
      span.end();
      const readableSpan = spanToReadableSpan(span);

      const envelope = readableSpanToEnvelope(readableSpan, "ikey");

      assert.isUndefined(envelope.tags?.[APPLICATION_ID_RESOURCE_KEY]);
      assert.isUndefined(
        (envelope.data?.baseData as Partial<RequestData | RemoteDependencyData>)?.properties?.[
          APPLICATION_ID_RESOURCE_KEY
        ],
      );
    });

    it.each([
      { kind: SpanKind.SERVER, expectedBaseType: "RequestData" },
      { kind: SpanKind.CLIENT, expectedBaseType: "RemoteDependencyData" },
    ])(
      "should route custom measurements on $expectedBaseType spans to measurements",
      ({ kind, expectedBaseType }) => {
        const span = tracer.startSpan("span-with-custom-measurements", { kind });
        span.setAttributes({
          "extra.attribute": "foo",
          [ApplicationInsightsCustomMeasurements]: '{"itemsProcessed":42,"queueDepth":7}',
        });
        span.end();

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        const baseData = envelope.data?.baseData as RequestData | RemoteDependencyData;

        assert.strictEqual(envelope.data?.baseType, expectedBaseType);
        assert.deepStrictEqual(baseData.measurements, {
          itemsProcessed: 42,
          queueDepth: 7,
        });
        assert.deepStrictEqual(baseData.properties, {
          "extra.attribute": "foo",
        });
      },
    );

    it("should preserve exporter-generated measurements on Event Hubs spans", () => {
      const linkSpan = tracer.startSpan("linked span");
      const span = tracer.startSpan("event hubs consumer", {
        kind: SpanKind.CONSUMER,
        attributes: {
          "az.namespace": "Microsoft.EventHub",
          [ApplicationInsightsCustomMeasurements]: '{"timeSinceEnqueued":1,"custom":2}',
        },
        links: [
          {
            context: linkSpan.spanContext(),
            attributes: {
              enqueuedTime: Date.now() - 1000,
            },
          },
        ],
      });
      span.end();
      linkSpan.end();

      const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
      const baseData = envelope.data?.baseData as RequestData;

      assert.strictEqual(baseData.measurements?.custom, 2);
      assert.isAbove(baseData.measurements?.timeSinceEnqueued ?? 0, 1);
    });

    describe("GRPC", () => {
      it("should create a Request Envelope for Server Spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.SERVER,
        };
        const parentSpan = tracer.startSpan("parent span", spanOptions, ROOT_CONTEXT);
        const ctx = trace.setSpan(OTelContext.active(), parentSpan);
        const childSpan = tracer.startSpan("child span", spanOptions, ctx);
        childSpan.setAttributes({
          "extra.attribute": "foo",
          [SEMATTRS_RPC_GRPC_STATUS_CODE]: 123,
          [SEMATTRS_RPC_SYSTEM]: "test rpc system",
          [experimentalOpenTelemetryValues.SYNTHETIC_TYPE]: "test",
        });
        childSpan.setStatus({
          code: SpanStatusCode.OK,
        });
        childSpan.end();
        parentSpan.end();
        const readableSpan = spanToReadableSpan(childSpan);
        const expectedTags: Tags = {
          [KnownContextTagKeys.AiOperationId]: readableSpan.spanContext().traceId,
          [KnownContextTagKeys.AiOperationParentId]: readableSpan.parentSpanContext?.spanId || "",
          [KnownContextTagKeys.AiOperationName]: "child span",
          [KnownContextTagKeys.AiOperationSyntheticSource]: "True",
        };
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RequestData> = {
          source: undefined,
          id: `${childSpan.spanContext().spanId}`,
          success: true,
          responseCode: "123",
          name: `child span`,
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(readableSpan, "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.Request",
          100,
          "RequestData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("should create a Dependency Envelope for Client Spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.CLIENT,
        };
        const span = tracer.startSpan("parent span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          "extra.attribute": "foo",
          [SEMATTRS_RPC_GRPC_STATUS_CODE]: 123,
          [SEMATTRS_RPC_SYSTEM]: "test rpc system",
        });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const readableSpan = spanToReadableSpan(span);
        const expectedTags: Tags = {
          [KnownContextTagKeys.AiOperationId]: span.spanContext().traceId,
        };
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: `${span.spanContext().spanId}`,
          success: true,
          resultCode: "123",
          target: "test rpc system",
          type: "GRPC",
          name: readableSpan.name,
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(readableSpan, "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("should create success:false Dependency Envelope for Client spans with status code ERROR", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.CLIENT,
        };
        const span = tracer.startSpan("parent span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          "extra.attribute": "foo",
          [SEMATTRS_RPC_GRPC_STATUS_CODE]: 400,
          [SEMATTRS_RPC_SYSTEM]: "test rpc system",
        });
        span.setStatus({
          code: SpanStatusCode.ERROR,
        });
        span.end();
        const readableSpan = spanToReadableSpan(span);
        const expectedTags: Tags = {
          [KnownContextTagKeys.AiOperationId]: span.spanContext().traceId,
        };
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: `${span.spanContext().spanId}`,
          success: false,
          resultCode: "400",
          target: "test rpc system",
          type: "GRPC",
          name: readableSpan.name,
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("should create a Dependency Envelope for Client Spans with an updated dependency target", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.CLIENT,
        };
        const parentSpan = tracer.startSpan("parent span", spanOptions, ROOT_CONTEXT);
        const childSpan = tracer.startSpan(
          "child span",
          spanOptions,
          trace.setSpan(OTelContext.active(), parentSpan),
        );
        childSpan.setAttributes({
          "extra.attribute": "foo",
          [SEMATTRS_RPC_GRPC_STATUS_CODE]: 123,
          [SEMATTRS_RPC_SYSTEM]: "test rpc system",
          [SEMATTRS_PEER_SERVICE]: "test peer service",
          [experimentalOpenTelemetryValues.SYNTHETIC_TYPE]: "bot",
        });
        childSpan.setStatus({
          code: SpanStatusCode.OK,
        });
        parentSpan.end();
        childSpan.end();
        const readableSpan = spanToReadableSpan(childSpan);
        const expectedTags: Tags = {
          [KnownContextTagKeys.AiOperationId]: readableSpan.spanContext().traceId,
          [KnownContextTagKeys.AiOperationParentId]: readableSpan.parentSpanContext?.spanId || "",
          [KnownContextTagKeys.AiOperationSyntheticSource]: "True",
        };
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: `${childSpan.spanContext().spanId}`,
          success: true,
          resultCode: "123",
          target: "test peer service",
          type: "GRPC",
          name: `child span`,
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(readableSpan, "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("should create a Dependency Envelope for Client Spans WCF defined as the RPC system", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.CLIENT,
        };
        const parentSpan = tracer.startSpan("parent span", spanOptions, ROOT_CONTEXT);
        const ctx = trace.setSpan(OTelContext.active(), parentSpan);
        const childSpan = tracer.startSpan("child span", spanOptions, ctx);
        childSpan.setAttributes({
          "extra.attribute": "foo",
          [SEMATTRS_RPC_GRPC_STATUS_CODE]: 123,
          [SEMATTRS_RPC_SYSTEM]: DependencyTypes.Wcf,
        });
        childSpan.setStatus({
          code: SpanStatusCode.OK,
        });
        childSpan.end();
        parentSpan.end();
        const readableSpan = spanToReadableSpan(childSpan);
        const expectedTags: Tags = {
          [KnownContextTagKeys.AiOperationId]: readableSpan.spanContext().traceId,
          [KnownContextTagKeys.AiOperationParentId]: readableSpan.parentSpanContext?.spanId || "",
        };
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: `${childSpan.spanContext().spanId}`,
          success: true,
          resultCode: "123",
          type: "WCF Service",
          target: "WCF Service",
          name: `child span`,
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(readableSpan, "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
    });
    describe("Generic", () => {
      it("should create a Request Envelope for Server Spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.SERVER,
        };
        const parentSpan = tracer.startSpan("parent span", spanOptions, ROOT_CONTEXT);
        const ctx = trace.setSpan(OTelContext.active(), parentSpan);
        const childSpan = tracer.startSpan("child span", spanOptions, ctx);
        childSpan.setAttributes({
          "microsoft.sample_rate": "50",
        });
        childSpan.setStatus({
          code: SpanStatusCode.OK,
        });
        childSpan.end();
        parentSpan.end();
        const readableSpan = spanToReadableSpan(childSpan);
        const expectedTime = hrTimeToDate(readableSpan.startTime);
        const expectedTags: Tags = {
          [KnownContextTagKeys.AiOperationId]: readableSpan.spanContext().traceId,
          [KnownContextTagKeys.AiOperationParentId]: readableSpan.parentSpanContext?.spanId || "",
          [KnownContextTagKeys.AiOperationName]: "child span",
        };
        const expectedBaseData: Partial<RequestData> = {
          id: `${childSpan.spanContext().spanId}`,
          success: true,
          responseCode: "0",
          name: `child span`,
          version: 2,
          source: undefined,
          properties: {}, // Should not add sampleRate
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(readableSpan, "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.Request",
          50,
          "RequestData",
          expectedTags,
          {},
          emptyMeasurements,
          expectedBaseData,
          expectedTime,
        );
      });

      it("should preserve allowlisted microsoft.gen_ai.main_agent.* attributes on Request Envelopes", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.SERVER,
        };
        const parentSpan = tracer.startSpan("parent span", spanOptions, ROOT_CONTEXT);
        const ctx = trace.setSpan(OTelContext.active(), parentSpan);
        const childSpan = tracer.startSpan("child span", spanOptions, ctx);
        childSpan.setAttributes({
          // dropped by the generic microsoft.* filter (negative control)
          "microsoft.internal.foo": "bar",
          // explicitly allowlisted GenAI main-agent attributes
          "microsoft.gen_ai.main_agent.name": "TravelBot",
          "microsoft.gen_ai.main_agent.id": "agent-123",
          "microsoft.gen_ai.main_agent.version": "1.0.0",
          "microsoft.gen_ai.main_agent.conversation_id": "conv-abc",
        });
        childSpan.setStatus({ code: SpanStatusCode.OK });
        childSpan.end();
        parentSpan.end();
        const readableSpan = spanToReadableSpan(childSpan);
        const expectedTime = hrTimeToDate(readableSpan.startTime);
        const expectedTags: Tags = {
          [KnownContextTagKeys.AiOperationId]: readableSpan.spanContext().traceId,
          [KnownContextTagKeys.AiOperationParentId]: readableSpan.parentSpanContext?.spanId || "",
          [KnownContextTagKeys.AiOperationName]: "child span",
        };
        const expectedProperties = {
          "microsoft.gen_ai.main_agent.name": "TravelBot",
          "microsoft.gen_ai.main_agent.id": "agent-123",
          "microsoft.gen_ai.main_agent.version": "1.0.0",
          "microsoft.gen_ai.main_agent.conversation_id": "conv-abc",
        };
        const expectedBaseData: Partial<RequestData> = {
          id: `${childSpan.spanContext().spanId}`,
          success: true,
          responseCode: "0",
          name: `child span`,
          version: 2,
          source: undefined,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(readableSpan, "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.Request",
          100,
          "RequestData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
          expectedTime,
        );
      });

      it("should create a success:false Request Envelope for Server Spans with 4xx status codes", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.SERVER,
        };
        const parentSpan = tracer.startSpan("parent span", spanOptions, ROOT_CONTEXT);
        const ctx = trace.setSpan(OTelContext.active(), parentSpan);
        const childSpan = tracer.startSpan("child span", spanOptions, ctx);
        childSpan.setAttributes({
          "microsoft.sample_rate": "50",
          [SEMATTRS_HTTP_STATUS_CODE]: 400,
        });
        childSpan.setStatus({
          code: SpanStatusCode.UNSET,
        });
        childSpan.end();
        parentSpan.end();
        const readableSpan = spanToReadableSpan(childSpan);
        const expectedTime = hrTimeToDate(readableSpan.startTime);
        const expectedTags: Tags = {
          [KnownContextTagKeys.AiOperationId]: readableSpan.spanContext().traceId,
          [KnownContextTagKeys.AiOperationParentId]: readableSpan.parentSpanContext?.spanId || "",
          [KnownContextTagKeys.AiOperationName]: readableSpan.name,
        };
        const expectedBaseData: Partial<RequestData> = {
          id: `${childSpan.spanContext().spanId}`,
          success: false,
          responseCode: "0",
          name: `child span`,
          version: 2,
          source: undefined,
          properties: {}, // Should not add sampleRate
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(readableSpan, "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.Request",
          50,
          "RequestData",
          expectedTags,
          {},
          emptyMeasurements,
          expectedBaseData,
          expectedTime,
        );
      });

      it("should set the azure SDK properties", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.INTERNAL,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          "az.namespace": "Microsoft.EventHub",
        });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const readableSpan = spanToReadableSpan(span);
        const expectedTime = hrTimeToDate(readableSpan.startTime);
        const expectedTags: Tags = {
          [KnownContextTagKeys.AiOperationId]: readableSpan.spanContext().traceId,
        };
        const expectedProperties = {
          "az.namespace": "Microsoft.EventHub",
        };
        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: `${span.spanContext().spanId}`,
          name: "span",
          success: true,
          resultCode: "0",
          version: 2,
          type: "InProc | Microsoft.EventHub",
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(readableSpan, "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
          expectedTime,
        );
      });

      it("should create a Dependency Envelope for Client Spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.CLIENT,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          "extra.attribute": "foo",
        });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const readableSpan = spanToReadableSpan(span);
        const expectedTags: Tags = {
          [KnownContextTagKeys.AiOperationId]: span.spanContext().traceId,
        };
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: `${span.spanContext().spanId}`,
          success: true,
          resultCode: "0",
          type: "Dependency",
          name: `${readableSpan.name}`,
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
    });

    describe("HTTP", () => {
      it("(HTTP) should create a Request Envelope for Server Spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.SERVER,
          links: [{ context: { traceId: "traceId", spanId: "spanId", traceFlags: 0 } }],
        };
        const parentSpan = tracer.startSpan("parent span", spanOptions, ROOT_CONTEXT);
        const ctx = trace.setSpan(OTelContext.active(), parentSpan);
        const childSpan = tracer.startSpan("child span", spanOptions, ctx);
        childSpan.setAttributes({
          [SEMATTRS_HTTP_METHOD]: "GET",
          [SEMATTRS_HTTP_ROUTE]: "/api/example",
          [SEMATTRS_HTTP_URL]: "https://example.com/api/example",
          [SEMATTRS_HTTP_STATUS_CODE]: 200,
          [SEMATTRS_HTTP_SCHEME]: "https",
          "extra.attribute": "foo",
        });
        childSpan.setStatus({
          code: SpanStatusCode.OK,
        });
        childSpan.end();
        parentSpan.end();
        const readableSpan = spanToReadableSpan(childSpan);
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = readableSpan.spanContext().traceId;
        expectedTags[KnownContextTagKeys.AiOperationParentId] =
          readableSpan.parentSpanContext?.spanId || "";
        expectedTags[KnownContextTagKeys.AiOperationName] = "GET /api/example";
        const expectedProperties = {
          "extra.attribute": "foo",
          "_MS.links": JSON.stringify([{ operation_Id: "traceId", id: "spanId" }]),
        };

        const expectedBaseData: Partial<RequestData> = {
          id: `${childSpan.spanContext().spanId}`,
          success: true,
          responseCode: "200",
          url: "https://example.com/api/example",
          name: expectedTags[KnownContextTagKeys.AiOperationName],
          version: 2,
          source: undefined,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(readableSpan, "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.Request",
          100,
          "RequestData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("(HTTP) [new sem conv] should create a Request Envelope for Server Spans", () => {
        const spanOptions: SpanOptions = {
          links: [{ context: { traceId: "traceid", spanId: "spanId", traceFlags: 0 } }],
          kind: SpanKind.SERVER,
        };
        const span = tracer.startSpan("parent span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          [ATTR_HTTP_REQUEST_METHOD]: "GET",
          [ATTR_HTTP_ROUTE]: "/api/example",
          [ATTR_URL_FULL]: "https://example.com/api/example",
          [ATTR_HTTP_RESPONSE_STATUS_CODE]: 200,
          [ATTR_CLIENT_ADDRESS]: "10.1.2.80",
          [ATTR_USER_AGENT_ORIGINAL]: "test",
          "extra.attribute": "foo",
        });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
        expectedTags[KnownContextTagKeys.AiOperationName] = "GET /api/example";
        expectedTags[KnownContextTagKeys.AiLocationIp] = "10.1.2.80";
        expectedTags["ai.user.userAgent"] = "test";
        const expectedProperties = {
          "extra.attribute": "foo",
          "_MS.links": JSON.stringify([{ operation_Id: "traceid", id: "spanId" }]),
        };

        const expectedBaseData: Partial<RequestData> = {
          id: `${span.spanContext().spanId}`,
          success: true,
          responseCode: "200",
          url: "https://example.com/api/example",
          name: expectedTags[KnownContextTagKeys.AiOperationName],
          version: 2,
          source: undefined,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.Request",
          100,
          "RequestData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("should set AiOperationName when only httpUrl is set", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.SERVER,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          [SEMATTRS_HTTP_METHOD]: "GET",
          [SEMATTRS_HTTP_URL]: "https://example.com/api/example",
          [SEMATTRS_HTTP_STATUS_CODE]: 200,
          [SEMATTRS_NET_PEER_IP]: "192.168.123.132",
          "extra.attribute": "foo",
        });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
        expectedTags[KnownContextTagKeys.AiOperationName] = "GET /api/example";
        expectedTags[KnownContextTagKeys.AiLocationIp] = "192.168.123.132";

        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RequestData> = {
          id: `${span.spanContext().spanId}`,
          success: true,
          responseCode: "200",
          url: "https://example.com/api/example",
          name: expectedTags[KnownContextTagKeys.AiOperationName],
          version: 2,
          source: undefined,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.Request",
          100,
          "RequestData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("[new sem conv] should set AiOperationName when only httpUrl is set", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.SERVER,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          [ATTR_HTTP_REQUEST_METHOD]: "GET",
          [ATTR_URL_FULL]: "https://example.com/api/example",
          [ATTR_HTTP_RESPONSE_STATUS_CODE]: 200,
          [ATTR_NETWORK_PEER_ADDRESS]: "192.168.123.132",
          "extra.attribute": "foo",
        });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
        expectedTags[KnownContextTagKeys.AiOperationName] = "GET /api/example";
        expectedTags[KnownContextTagKeys.AiLocationIp] = "192.168.123.132";

        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RequestData> = {
          id: `${span.spanContext().spanId}`,
          success: true,
          responseCode: "200",
          url: "https://example.com/api/example",
          name: expectedTags[KnownContextTagKeys.AiOperationName],
          version: 2,
          source: undefined,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.Request",
          100,
          "RequestData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("should set AiLocationIp when httpMethod not set and netPeerIp is", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.SERVER,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          [SEMATTRS_HTTP_URL]: "https://example.com/api/example",
          [SEMATTRS_HTTP_STATUS_CODE]: 200,
          [SEMATTRS_NET_PEER_IP]: "192.168.123.132",
          "extra.attribute": "foo",
        });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
        expectedTags[KnownContextTagKeys.AiOperationName] = "span";
        expectedTags[KnownContextTagKeys.AiLocationIp] = "192.168.123.132";

        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RequestData> = {
          id: `${span.spanContext().spanId}`,
          success: true,
          responseCode: "0",
          name: expectedTags[KnownContextTagKeys.AiOperationName],
          version: 2,
          source: undefined,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.Request",
          100,
          "RequestData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("[new sem conv] should set AiLocationIp when httpMethod not set and netPeerIp is", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.SERVER,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          [ATTR_URL_FULL]: "https://example.com/api/example",
          [ATTR_HTTP_RESPONSE_STATUS_CODE]: 200,
          [ATTR_NETWORK_PEER_ADDRESS]: "192.168.123.132",
          "extra.attribute": "foo",
        });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
        expectedTags[KnownContextTagKeys.AiOperationName] = "span";
        expectedTags[KnownContextTagKeys.AiLocationIp] = "192.168.123.132";

        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RequestData> = {
          id: `${span.spanContext().spanId}`,
          success: true,
          responseCode: "0",
          name: expectedTags[KnownContextTagKeys.AiOperationName],
          version: 2,
          source: undefined,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.Request",
          100,
          "RequestData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("should create a Dependency Envelope for Client Spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.CLIENT,
        };
        const parentSpan = tracer.startSpan("parent span", spanOptions, ROOT_CONTEXT);
        // Get the parent span context to assign to the child span
        const ctx = trace.setSpan(OTelContext.active(), parentSpan);
        const childSpan = tracer.startSpan("child span", {}, ctx);
        childSpan.setAttributes({
          [SEMATTRS_HTTP_METHOD]: "GET",
          [SEMATTRS_HTTP_URL]: "https://example.com/api/example",
          [SEMATTRS_PEER_SERVICE]: "https://someotherexample.com/api/example",
          [SEMATTRS_HTTP_STATUS_CODE]: 200,
          [SEMATTRS_HTTP_SCHEME]: "https",
          "extra.attribute": "foo",
        });
        childSpan.setStatus({
          code: SpanStatusCode.OK,
        });
        childSpan.end();
        parentSpan.end();
        const readableSpan = spanToReadableSpan(childSpan);
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = readableSpan.spanContext().traceId;
        expectedTags[KnownContextTagKeys.AiOperationParentId] =
          readableSpan.parentSpanContext?.spanId || "";
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: readableSpan.spanContext().spanId,
          success: true,
          resultCode: "200",
          type: "Http",
          target: "https://someotherexample.com/api/example",
          data: "https://example.com/api/example",
          name: `GET /api/example`,
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(readableSpan, "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("[new sem conv] should create a Dependency Envelope for Client Spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.CLIENT,
        };
        const parentSpan = tracer.startSpan("parent span", spanOptions, ROOT_CONTEXT);
        const ctx = trace.setSpan(OTelContext.active(), parentSpan);
        const childSpan = tracer.startSpan("child span", {}, ctx);
        childSpan.setAttributes({
          [ATTR_HTTP_REQUEST_METHOD]: "GET",
          [ATTR_URL_FULL]: "https://example.com/api/example",
          [SEMATTRS_PEER_SERVICE]: "https://someotherexample.com/api/example",
          [ATTR_HTTP_RESPONSE_STATUS_CODE]: 200,
          "extra.attribute": "foo",
        });
        childSpan.setStatus({
          code: SpanStatusCode.OK,
        });
        childSpan.end();
        parentSpan.end();
        const readableSpan = spanToReadableSpan(childSpan);
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = readableSpan.spanContext().traceId;
        expectedTags[KnownContextTagKeys.AiOperationParentId] =
          readableSpan.parentSpanContext?.spanId || "";
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: readableSpan.spanContext().spanId,
          success: true,
          resultCode: "200",
          type: "Http",
          target: "https://someotherexample.com/api/example",
          data: "https://example.com/api/example",
          name: `GET /api/example`,
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(readableSpan, "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("Request Envelope success value should be set to false if HTTP > 400 with SpanStatus to UNSET", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.SERVER,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);

        span.setAttributes({ [ATTR_HTTP_RESPONSE_STATUS_CODE]: 404 });
        span.setStatus({
          code: SpanStatusCode.UNSET,
        });
        span.end();
        const readableSpan = spanToReadableSpan(span);

        const envelope = readableSpanToEnvelope(readableSpan, "ikey");
        const requestData = (envelope as any).data?.baseData;
        if (!requestData || !("responseCode" in requestData)) {
          assert.fail("Expected RequestData");
        }
        assert.strictEqual(requestData.success, false);
      });
      it("Request Envelope should not override user set SpanStatus", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.SERVER,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);

        span.setAttributes({ [ATTR_HTTP_RESPONSE_STATUS_CODE]: 404 });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const readableSpan = spanToReadableSpan(span);
        const envelope = readableSpanToEnvelope(readableSpan, "ikey");
        const requestData = (envelope as any).data?.baseData;
        if (!requestData || !("responseCode" in requestData)) {
          assert.fail("Expected RequestData");
        }
        assert.strictEqual(requestData.success, true);
      });
    });

    describe("createDepenedencyData", () => {
      it("should create a Dependency Envelope for Producer Spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.PRODUCER,
        };
        const parentSpan = tracer.startSpan("parent span", spanOptions, ROOT_CONTEXT);
        const ctx = trace.setSpan(OTelContext.active(), parentSpan);
        const childSpan = tracer.startSpan("child span", spanOptions, ctx);
        childSpan.setAttributes({
          "extra.attribute": "foo",
        });
        childSpan.end();
        parentSpan.end();
        const readableSpan = spanToReadableSpan(childSpan);
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = readableSpan.spanContext().traceId;
        expectedTags[KnownContextTagKeys.AiOperationParentId] =
          readableSpan.parentSpanContext?.spanId || "";
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: readableSpan.spanContext().spanId,
          success: true,
          resultCode: "0",
          type: "Queue Message",
          name: "child span",
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(readableSpan, "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("should create a Dependency Envelope for Internal Spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.INTERNAL,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          "extra.attribute": "foo",
        });
        span.end();
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: span.spanContext().spanId,
          success: true,
          resultCode: "0",
          type: "InProc",
          name: "span",
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("should remove default port if target is defined", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.INTERNAL,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          [SEMATTRS_HTTP_METHOD]: "GET",
          [SEMATTRS_HTTP_HOST]: "http://test:80",
          "extra.attribute": "foo",
        });
        span.end();
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: `${span.spanContext().spanId}`,
          success: true,
          resultCode: "0",
          type: "Http",
          name: "span",
          version: 2,
          properties: expectedProperties,
          measurements: {},
          target: "http://test",
          data: "",
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
    });

    describe("DB", () => {
      function createDatabaseEnvelope(
        attributes: Attributes,
        kind: SpanKind = SpanKind.CLIENT,
      ): Envelope {
        const span = tracer.startSpan("operation collection", {
          kind,
          attributes,
        });
        span.end();
        return readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
      }

      it.each([
        { system: "mongodb", namespace: "testapp", query: '{"a":"?"}', port: 27017 },
        { system: "mysql", namespace: "testdb", query: "SELECT * FROM Test", port: 3306 },
        { system: "postgresql", namespace: "testdb", query: "SELECT * FROM Test", port: 5432 },
        { system: "redis", namespace: "0", query: "SET key ?", port: 6379 },
      ])("should map stable $system dependencies", ({ system, namespace, query, port }) => {
        const attributes: Attributes = {
          [ATTR_DB_SYSTEM_NAME]: system,
          [ATTR_DB_NAMESPACE]: namespace,
          [ATTR_DB_QUERY_TEXT]: query,
          [ATTR_DB_OPERATION_NAME]: "operation",
          [ATTR_DB_COLLECTION_NAME]: "collection",
          [ATTR_SERVER_ADDRESS]: "localhost",
          [ATTR_SERVER_PORT]: port,
        };
        const envelope = createDatabaseEnvelope(attributes);
        const dependency = envelope.data?.baseData as RemoteDependencyData;

        assert.strictEqual(envelope.data?.baseType, "RemoteDependencyData");
        assert.strictEqual(dependency.type, system);
        assert.strictEqual(dependency.target, `localhost|${namespace}`);
        assert.strictEqual(dependency.data, query);
        assert.strictEqual(dependency.name, "operation collection");
        assert.isTrue(dependency.success);
        assert.deepStrictEqual(dependency.properties, {
          [ATTR_DB_COLLECTION_NAME]: "collection",
          [ATTR_SERVER_ADDRESS]: "localhost",
          [ATTR_SERVER_PORT]: String(port),
        });
      });

      it.each([SpanKind.CLIENT, SpanKind.PRODUCER, SpanKind.INTERNAL])(
        "should omit mapped database properties for span kind %s with either system attribute",
        (kind) => {
          for (const systemKey of [ATTR_DB_SYSTEM_NAME, SEMATTRS_DB_SYSTEM]) {
            const envelope = createDatabaseEnvelope(
              {
                [systemKey]: "mongodb",
                [ATTR_DB_NAMESPACE]: "testapp",
                [ATTR_DB_OPERATION_NAME]: "find",
                [ATTR_DB_COLLECTION_NAME]: "collection",
                [ATTR_SERVER_ADDRESS]: "db-host",
                [ATTR_SERVER_PORT]: 27017,
                "extra.attribute": "value",
              },
              kind,
            );
            const dependency = envelope.data?.baseData as RemoteDependencyData;
            assert.strictEqual(envelope.data?.baseType, "RemoteDependencyData");
            assert.strictEqual(dependency.type, "mongodb");
            assert.strictEqual(dependency.target, "db-host|testapp");
            assert.strictEqual(dependency.data, "find");
            assert.deepStrictEqual(dependency.properties, {
              [ATTR_DB_COLLECTION_NAME]: "collection",
              [ATTR_SERVER_ADDRESS]: "db-host",
              [ATTR_SERVER_PORT]: "27017",
              "extra.attribute": "value",
            });
          }
        },
      );

      it("should preserve database fields when no database system is provided", () => {
        const attributes = {
          [ATTR_DB_NAMESPACE]: "testapp",
          [ATTR_DB_QUERY_TEXT]: "query",
          [ATTR_DB_OPERATION_NAME]: "find",
        };
        const dependency = createDatabaseEnvelope(attributes).data
          ?.baseData as RemoteDependencyData;
        assert.strictEqual(dependency.type, "Dependency");
        assert.isUndefined(dependency.data);
        assert.deepStrictEqual(dependency.properties, attributes);
      });

      it.each([
        "db2",
        "derby",
        "mariadb",
        "mssql",
        "oracle",
        "sqlite",
        "other_sql",
        "hsqldb",
        "h2",
      ])("should preserve SQL dependency type for %s with either system attribute", (system) => {
        for (const key of [ATTR_DB_SYSTEM_NAME, SEMATTRS_DB_SYSTEM]) {
          const envelope = createDatabaseEnvelope({ [key]: system });
          const dependency = envelope.data?.baseData as RemoteDependencyData;
          assert.strictEqual(dependency.type, "SQL");
          assert.strictEqual(dependency.target, system);
        }
      });

      it.each(["custom.database", "ibm.db2", "microsoft.sql_server"])(
        "should preserve unclassified database system %s with either system attribute",
        (system) => {
          for (const key of [ATTR_DB_SYSTEM_NAME, SEMATTRS_DB_SYSTEM]) {
            const envelope = createDatabaseEnvelope({ [key]: system });
            const dependency = envelope.data?.baseData as RemoteDependencyData;
            assert.strictEqual(dependency.type, system);
            assert.strictEqual(dependency.target, system);
            assert.isUndefined(dependency.data);
          }
        },
      );

      it("should prefer stable fields while retaining query text ahead of operation names", () => {
        const attributes: Attributes = {
          [ATTR_DB_SYSTEM_NAME]: "mongodb",
          [SEMATTRS_DB_SYSTEM]: "mysql",
          [ATTR_DB_NAMESPACE]: "stable-db",
          [SEMATTRS_DB_NAME]: "legacy-db",
          [ATTR_DB_QUERY_TEXT]: "stable query",
          [SEMATTRS_DB_STATEMENT]: "legacy query",
          [ATTR_DB_OPERATION_NAME]: "stable operation",
          [SEMATTRS_DB_OPERATION]: "legacy operation",
          [ATTR_SERVER_ADDRESS]: "stable-host",
          [SEMATTRS_NET_PEER_NAME]: "legacy-host",
        };
        let dependency = createDatabaseEnvelope(attributes).data?.baseData as RemoteDependencyData;
        assert.strictEqual(dependency.type, "mongodb");
        assert.strictEqual(dependency.target, "stable-host|stable-db");
        assert.strictEqual(dependency.data, "stable query");

        delete attributes[ATTR_DB_QUERY_TEXT];
        dependency = createDatabaseEnvelope(attributes).data?.baseData as RemoteDependencyData;
        assert.strictEqual(dependency.data, "legacy query");

        delete attributes[SEMATTRS_DB_STATEMENT];
        dependency = createDatabaseEnvelope(attributes).data?.baseData as RemoteDependencyData;
        assert.strictEqual(dependency.data, "stable operation");

        delete attributes[ATTR_DB_OPERATION_NAME];
        dependency = createDatabaseEnvelope(attributes).data?.baseData as RemoteDependencyData;
        assert.strictEqual(dependency.data, "legacy operation");
      });

      it.each([undefined, ""])(
        "should fall back to legacy fields when stable fields are %s",
        (stableValue) => {
          const envelope = createDatabaseEnvelope({
            [ATTR_DB_SYSTEM_NAME]: stableValue,
            [SEMATTRS_DB_SYSTEM]: "mongodb",
            [ATTR_DB_NAMESPACE]: stableValue,
            [SEMATTRS_DB_NAME]: "legacy-db",
            [ATTR_DB_QUERY_TEXT]: stableValue,
            [SEMATTRS_DB_STATEMENT]: "legacy query",
            [ATTR_DB_OPERATION_NAME]: stableValue,
            [SEMATTRS_DB_OPERATION]: "legacy operation",
            [ATTR_SERVER_ADDRESS]: stableValue,
            [SEMATTRS_NET_PEER_NAME]: "legacy-host",
            [SEMATTRS_NET_PEER_PORT]: 27017,
          });
          const dependency = envelope.data?.baseData as RemoteDependencyData;
          assert.strictEqual(dependency.type, "mongodb");
          assert.strictEqual(dependency.target, "legacy-host|legacy-db");
          assert.strictEqual(dependency.data, "legacy query");
        },
      );

      it.each([
        {
          attributes: { [ATTR_SERVER_ADDRESS]: "db-host", [ATTR_SERVER_PORT]: 27018 },
          target: "db-host|testapp",
        },
        {
          attributes: { [ATTR_SERVER_ADDRESS]: "2001:db8::1", [ATTR_SERVER_PORT]: 27017 },
          target: "2001:db8::1|testapp",
        },
        {
          attributes: { [ATTR_SERVER_ADDRESS]: "/tmp/mongodb.sock" },
          target: "/tmp/mongodb.sock|testapp",
        },
        {
          attributes: {
            [SEMATTRS_PEER_SERVICE]: "database-service",
            [ATTR_SERVER_ADDRESS]: "db-host",
            [ATTR_SERVER_PORT]: 27017,
          },
          target: "database-service|testapp",
        },
        {
          attributes: { [SEMATTRS_NET_PEER_NAME]: "legacy-host" },
          target: "legacy-host|testapp",
        },
        {
          attributes: { [ATTR_NETWORK_PEER_ADDRESS]: "192.0.2.1" },
          target: "192.0.2.1|testapp",
        },
        {
          attributes: { [SEMATTRS_NET_PEER_IP]: "192.0.2.2" },
          target: "192.0.2.2|testapp",
        },
        {
          attributes: { [ATTR_SERVER_PORT]: 27017 },
          target: "testapp",
        },
        {
          attributes: { [ATTR_DB_NAMESPACE]: undefined, [ATTR_SERVER_ADDRESS]: "db-host" },
          target: "db-host",
        },
      ])(
        "should map database target $target without appending a port",
        ({ attributes, target }) => {
          const envelope = createDatabaseEnvelope({
            [ATTR_DB_SYSTEM_NAME]: "mongodb",
            [ATTR_DB_NAMESPACE]: "testapp",
            ...attributes,
          });
          const dependency = envelope.data?.baseData as RemoteDependencyData;
          assert.strictEqual(dependency.target, target);
          for (const key of [ATTR_SERVER_ADDRESS, ATTR_SERVER_PORT]) {
            if (attributes[key] !== undefined) {
              assert.strictEqual(dependency.properties?.[key], String(attributes[key]));
            }
          }
        },
      );

      it.each([SpanKind.SERVER, SpanKind.CONSUMER])(
        "should preserve stable database fields on request span kind %s",
        (kind) => {
          const attributes = {
            [ATTR_DB_SYSTEM_NAME]: "mongodb",
            [ATTR_DB_NAMESPACE]: "testapp",
            [ATTR_DB_QUERY_TEXT]: "query",
            [ATTR_DB_OPERATION_NAME]: "find",
            [ATTR_SERVER_ADDRESS]: "db-host",
            [ATTR_SERVER_PORT]: 27017,
          };
          const span = tracer.startSpan("database server", { kind, attributes });
          span.end();
          const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
          const request = envelope.data?.baseData as RequestData;
          assert.strictEqual(envelope.data?.baseType, "RequestData");
          assert.deepStrictEqual(request.properties, {
            ...attributes,
            [ATTR_SERVER_PORT]: "27017",
          });
        },
      );

      it("should keep HTTP mapping ahead of database mapping", () => {
        const envelope = createDatabaseEnvelope({
          [ATTR_HTTP_REQUEST_METHOD]: "GET",
          [ATTR_URL_FULL]: "https://example.com/query",
          [ATTR_SERVER_ADDRESS]: "example.com",
          [ATTR_SERVER_PORT]: 443,
          [ATTR_DB_SYSTEM_NAME]: "mongodb",
          [ATTR_DB_NAMESPACE]: "testapp",
          [ATTR_DB_QUERY_TEXT]: "query",
          [ATTR_DB_OPERATION_NAME]: "find",
        });
        const dependency = envelope.data?.baseData as RemoteDependencyData;
        assert.strictEqual(dependency.type, "Http");
        assert.strictEqual(dependency.target, "example.com");
        assert.strictEqual(dependency.data, "https://example.com/query");
        assert.strictEqual(dependency.name, "GET /query");
        assert.isUndefined(dependency.properties?.[ATTR_SERVER_ADDRESS]);
        assert.isUndefined(dependency.properties?.[ATTR_SERVER_PORT]);
        assert.deepStrictEqual(dependency.properties, {
          [ATTR_DB_SYSTEM_NAME]: "mongodb",
          [ATTR_DB_NAMESPACE]: "testapp",
          [ATTR_DB_QUERY_TEXT]: "query",
          [ATTR_DB_OPERATION_NAME]: "find",
        });
      });

      it("should create a Dependency Envelope for Client Spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.CLIENT,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          [SEMATTRS_DB_SYSTEM]: DBSYSTEMVALUES_MYSQL,
          [SEMATTRS_DB_STATEMENT]: "SELECT * FROM Test",
          "extra.attribute": "foo",
        });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const readableSpan = spanToReadableSpan(span);
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: `${span.spanContext().spanId}`,
          success: true,
          resultCode: "0",
          type: "mysql",
          target: "mysql",
          data: "SELECT * FROM Test",
          name: readableSpan.name,
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("should create a Dependency Envelope for PostgreSQL spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.CLIENT,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          [SEMATTRS_DB_SYSTEM]: DBSYSTEMVALUES_POSTGRESQL,
          [SEMATTRS_DB_STATEMENT]: "SELECT * FROM Test",
          "extra.attribute": "foo",
        });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const readableSpan = spanToReadableSpan(span);
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: `${span.spanContext().spanId}`,
          success: true,
          resultCode: "0",
          type: "postgresql",
          target: "postgresql",
          data: "SELECT * FROM Test",
          name: readableSpan.name,
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("should create a Dependency Envelope for MongoDB spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.CLIENT,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          [SEMATTRS_DB_SYSTEM]: DBSYSTEMVALUES_MONGODB,
          [SEMATTRS_DB_STATEMENT]: "SELECT * FROM Test",
          "extra.attribute": "foo",
        });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const readableSpan = spanToReadableSpan(span);
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: `${span.spanContext().spanId}`,
          success: true,
          resultCode: "0",
          type: "mongodb",
          target: "mongodb",
          data: "SELECT * FROM Test",
          name: `${readableSpan.name}`,
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("should create a Dependency Envelope for Redis spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.CLIENT,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          [SEMATTRS_DB_SYSTEM]: DBSYSTEMVALUES_REDIS,
          [SEMATTRS_DB_STATEMENT]: "SELECT * FROM Test",
          "extra.attribute": "foo",
        });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const readableSpan = spanToReadableSpan(span);
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: `${span.spanContext().spanId}`,
          success: true,
          resultCode: "0",
          type: "redis",
          target: "redis",
          data: "SELECT * FROM Test",
          name: `${readableSpan.name}`,
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("should create a Dependency Envelope for SQL spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.CLIENT,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          [SEMATTRS_DB_SYSTEM]: DBSYSTEMVALUES_SQLITE,
          [SEMATTRS_DB_STATEMENT]: "SELECT * FROM Test",
          "extra.attribute": "foo",
        });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const readableSpan = spanToReadableSpan(span);
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: `${span.spanContext().spanId}`,
          success: true,
          resultCode: "0",
          type: "SQL",
          target: "sqlite",
          data: "SELECT * FROM Test",
          name: `${readableSpan.name}`,
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
      it("should create a Dependency Envelope for other database spans", () => {
        const spanOptions: SpanOptions = {
          kind: SpanKind.CLIENT,
        };
        const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
        span.setAttributes({
          [SEMATTRS_DB_SYSTEM]: DBSYSTEMVALUES_HIVE,
          [SEMATTRS_DB_OPERATION]: "SELECT * FROM Test",
          [SEMATTRS_PEER_SERVICE]: "test",
          [SEMATTRS_DB_NAME]: "test2",
          "extra.attribute": "foo",
        });
        span.setStatus({
          code: SpanStatusCode.OK,
        });
        span.end();
        const readableSpan = spanToReadableSpan(span);
        const expectedTags: Tags = {};
        expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
        const expectedProperties = {
          "extra.attribute": "foo",
        };

        const expectedBaseData: Partial<RemoteDependencyData> = {
          id: `${span.spanContext().spanId}`,
          success: true,
          resultCode: "0",
          type: "hive",
          target: "test|test2",
          data: "SELECT * FROM Test",
          name: `${readableSpan.name}`,
          version: 2,
          properties: expectedProperties,
          measurements: {},
        };

        const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");
        assertEnvelope(
          envelope,
          "Microsoft.ApplicationInsights.RemoteDependency",
          100,
          "RemoteDependencyData",
          expectedTags,
          expectedProperties,
          emptyMeasurements,
          expectedBaseData,
        );
      });
    });
  });
  describe("#spanEventsToEnvelopes", () => {
    it.each(["test event", "exception"])(
      "should preserve stable database attributes on %s",
      (eventName) => {
        const attributes = {
          [ATTR_DB_SYSTEM_NAME]: "mongodb",
          [ATTR_DB_NAMESPACE]: "testapp",
          [ATTR_DB_QUERY_TEXT]: "query",
          [ATTR_DB_OPERATION_NAME]: "find",
          [ATTR_DB_COLLECTION_NAME]: "collection",
          [ATTR_SERVER_ADDRESS]: "db-host",
          [ATTR_SERVER_PORT]: 27017,
        };
        const span = tracer.startSpan("database operation", {
          kind: SpanKind.CLIENT,
          attributes,
        });
        span.addEvent(eventName, attributes);
        span.end();
        const envelopes = spanEventsToEnvelopes(spanToReadableSpan(span), "ikey");
        assert.strictEqual(envelopes.length, 1);
        const eventData = envelopes[0].data?.baseData as MessageData | TelemetryExceptionData;
        assert.deepStrictEqual(eventData.properties, {
          ...attributes,
          [ATTR_SERVER_PORT]: "27017",
        });
      },
    );

    it("should create exception envelope for remote exception events", () => {
      const testError = new Error("test error");
      const span = tracer.startSpan("parent span", {}, ROOT_CONTEXT);
      span.recordException(testError);
      span.end();
      const envelopes = spanEventsToEnvelopes(spanToReadableSpan(span), "ikey");

      const expectedTags: Tags = {};
      expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
      expectedTags[KnownContextTagKeys.AiOperationParentId] = span.spanContext().spanId;
      const expectedProperties = {};
      const testErrorStack = testError.stack;
      const expectedBaseData: Partial<TelemetryExceptionData> = {
        exceptions: [
          {
            hasFullStack: true,
            message: "test error",
            stack: testErrorStack,
            typeName: "Error",
          },
        ],
        version: 2,
        properties: {},
      };

      assertEnvelope(
        envelopes[0],
        "Microsoft.ApplicationInsights.Exception",
        100,
        "ExceptionData",
        expectedTags,
        expectedProperties,
        undefined,
        expectedBaseData,
      );
    });

    it("should route custom measurements on span events to measurements", () => {
      const span = tracer.startSpan("parent span", {}, ROOT_CONTEXT);
      span.addEvent("test event", {
        [ApplicationInsightsCustomMeasurements]: '{"itemsProcessed":42}',
      });
      span.addEvent("exception", {
        [ATTR_EXCEPTION_TYPE]: "Error",
        [ATTR_EXCEPTION_MESSAGE]: "test error",
        [ApplicationInsightsCustomMeasurements]: '{"itemsProcessed":42}',
      });
      span.end();

      const envelopes = spanEventsToEnvelopes(spanToReadableSpan(span), "ikey");

      assert.strictEqual(envelopes.length, 2);
      const messageData = envelopes[0].data?.baseData as MessageData;
      const exceptionData = envelopes[1].data?.baseData as TelemetryExceptionData;
      assert.deepStrictEqual(messageData.measurements, {
        itemsProcessed: 42,
      });
      assert.deepStrictEqual(exceptionData.measurements, {
        itemsProcessed: 42,
      });
    });

    it("should prefer an event session ID and otherwise fall back to the span session ID", () => {
      const span = tracer.startSpan(
        "parent span",
        {
          attributes: {
            [experimentalOpenTelemetryValues.ATTR_SESSION_ID]: "span-session-id",
          },
        },
        ROOT_CONTEXT,
      );
      span.addEvent("exception", {
        [ATTR_EXCEPTION_TYPE]: "Error",
        [ATTR_EXCEPTION_MESSAGE]: "test error",
        [experimentalOpenTelemetryValues.ATTR_SESSION_ID]: "event-session-id",
        "session.previous_id": "test-previous-session-id",
      });
      span.addEvent("test event", {
        [experimentalOpenTelemetryValues.ATTR_SESSION_ID]: 42,
      });
      span.end();

      const envelopes = spanEventsToEnvelopes(spanToReadableSpan(span), "ikey");

      assert.strictEqual(envelopes[0].tags?.[KnownContextTagKeys.AiSessionId], "event-session-id");
      assert.deepStrictEqual((envelopes[0].data?.baseData as TelemetryExceptionData).properties, {
        "session.previous_id": "test-previous-session-id",
      });
      assert.strictEqual(envelopes[1].tags?.[KnownContextTagKeys.AiSessionId], "span-session-id");
      assert.deepStrictEqual((envelopes[1].data?.baseData as MessageData).properties, {});
    });
  });
  it("should create an envelope for internal exception span events", () => {
    const testError = new Error("test error");
    const spanOptions: SpanOptions = {
      kind: SpanKind.INTERNAL,
    };
    const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
    span.recordException(testError);
    span.end();
    const envelopes = spanEventsToEnvelopes(spanToReadableSpan(span), "ikey");

    const expectedTags: Tags = {};
    expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
    assert.equal(envelopes.length, 1);
  });
  it("should create message envelope for span events", () => {
    const spanOptions: SpanOptions = {
      kind: SpanKind.SERVER,
    };
    const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
    span.addEvent("test event");
    span.end();
    const envelopes = spanEventsToEnvelopes(spanToReadableSpan(span), "ikey");

    const expectedTags: Tags = {};
    expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
    expectedTags[KnownContextTagKeys.AiOperationParentId] = span.spanContext().spanId;
    const expectedProperties = {};
    const expectedBaseData: Partial<MessageData> = {
      message: "test event",
      properties: expectedProperties,
      version: 2,
    };

    assertEnvelope(
      envelopes[0],
      "Microsoft.ApplicationInsights.Message",
      100,
      "MessageData",
      expectedTags,
      expectedProperties,
      undefined,
      expectedBaseData,
    );
  });
  it("should truncate span event messages without splitting a surrogate pair", () => {
    const prefix = "a".repeat(MaxPropertyLengths.FIFTEEN_BIT - 1);
    const message = prefix + "\u{1f600}";
    const spanOptions: SpanOptions = {
      kind: SpanKind.SERVER,
    };
    const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
    span.addEvent(message);
    span.end();
    const envelopes = spanEventsToEnvelopes(spanToReadableSpan(span), "ikey");

    const expectedTags: Tags = {};
    expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
    expectedTags[KnownContextTagKeys.AiOperationParentId] = span.spanContext().spanId;
    const expectedProperties = {};
    const expectedBaseData: Partial<MessageData> = {
      message: prefix,
      properties: expectedProperties,
      version: 2,
    };

    assertEnvelope(
      envelopes[0],
      "Microsoft.ApplicationInsights.Message",
      100,
      "MessageData",
      expectedTags,
      expectedProperties,
      undefined,
      expectedBaseData,
    );
  });
  it("should truncate custom properties at 13-bit limit for spans", () => {
    // Create a property value that exceeds the 13-bit (8192 byte) limit
    const longPropertyValue = "a".repeat(MaxPropertyLengths.THIRTEEN_BIT + 1000);
    const spanOptions: SpanOptions = {
      kind: SpanKind.SERVER,
    };
    const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
    span.setAttributes({
      "custom.longProperty": longPropertyValue,
    });
    span.setStatus({
      code: SpanStatusCode.OK,
    });
    span.end();
    const readableSpan = spanToReadableSpan(span);
    const envelope = readableSpanToEnvelope(readableSpan, "ikey");

    // Verify the property value IS truncated to 8KB
    const resultValue = (envelope as any).data?.baseData?.properties?.["custom.longProperty"];
    assert.isTrue(
      Buffer.byteLength(resultValue, "utf-8") <= MaxPropertyLengths.THIRTEEN_BIT,
      "Custom properties should be truncated at 13-bit limit",
    );
  });
  it("should truncate custom properties at 13-bit limit for span events", () => {
    // Create a property value that exceeds the 13-bit (8192 byte) limit
    const longPropertyValue = "b".repeat(MaxPropertyLengths.THIRTEEN_BIT + 500);
    const spanOptions: SpanOptions = {
      kind: SpanKind.SERVER,
    };
    const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
    span.addEvent("test-event", {
      "custom.longEventProperty": longPropertyValue,
    });
    span.end();
    const envelopes = spanEventsToEnvelopes(spanToReadableSpan(span), "ikey");

    // Verify the property value IS truncated to 8KB
    const resultValue = (envelopes[0].data?.baseData as MessageData)?.properties?.[
      "custom.longEventProperty"
    ];
    assert.isTrue(
      Buffer.byteLength(resultValue!, "utf-8") <= MaxPropertyLengths.THIRTEEN_BIT,
      "Custom properties on span events should be truncated at 13-bit limit",
    );
  });
  it("should map session.id to span tags and exclude it from properties", () => {
    const span = tracer.startSpan(
      "span",
      {
        kind: SpanKind.SERVER,
        attributes: {
          [experimentalOpenTelemetryValues.ATTR_SESSION_ID]: "test-session-id",
          "session.previous_id": "test-previous-session-id",
        },
      },
      ROOT_CONTEXT,
    );
    span.end();

    const envelope = readableSpanToEnvelope(spanToReadableSpan(span), "ikey");

    assert.strictEqual(envelope.tags?.[KnownContextTagKeys.AiSessionId], "test-session-id");
    assert.deepStrictEqual((envelope.data?.baseData as RequestData).properties, {
      "session.previous_id": "test-previous-session-id",
    });
  });

  it("should ensure ATTR_ENDUSER_ID is not included in properties", () => {
    const spanOptions: SpanOptions = {
      kind: SpanKind.SERVER,
    };
    const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
    span.setAttributes({
      [experimentalOpenTelemetryValues.ATTR_ENDUSER_ID]: "test-user-id",
      "extra.attribute": "foo",
    });
    span.setStatus({
      code: SpanStatusCode.OK,
    });
    span.end();
    const readableSpan = spanToReadableSpan(span);
    const expectedTags: Tags = {};
    expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
    expectedTags[KnownContextTagKeys.AiUserAuthUserId] = "test-user-id";
    expectedTags[KnownContextTagKeys.AiOperationName] = "span";

    const expectedProperties = {
      "extra.attribute": "foo",
    };

    const expectedBaseData: Partial<RequestData> = {
      id: `${span.spanContext().spanId}`,
      success: true,
      responseCode: "0",
      name: `span`,
      version: 2,
      source: undefined,
      properties: expectedProperties,
      measurements: {},
    };

    const envelope = readableSpanToEnvelope(readableSpan, "ikey");
    assertEnvelope(
      envelope,
      "Microsoft.ApplicationInsights.Request",
      100,
      "RequestData",
      expectedTags,
      expectedProperties,
      emptyMeasurements,
      expectedBaseData,
    );

    // Specifically verify that ATTR_ENDUSER_ID is not in properties
    assert.ok(
      !(envelope as any).data?.baseData?.properties?.[
        experimentalOpenTelemetryValues.ATTR_ENDUSER_ID
      ],
      "ATTR_ENDUSER_ID should not be included in properties",
    );
  });

  it("should ensure ATTR_ENDUSER_PSEUDO_ID is mapped to ai.user.id and not included in properties", () => {
    const spanOptions: SpanOptions = {
      kind: SpanKind.SERVER,
    };
    const span = tracer.startSpan("span", spanOptions, ROOT_CONTEXT);
    span.setAttributes({
      [experimentalOpenTelemetryValues.ATTR_ENDUSER_PSEUDO_ID]: "test-pseudo-user-id",
      "extra.attribute": "foo",
    });
    span.setStatus({
      code: SpanStatusCode.OK,
    });
    span.end();
    const readableSpan = spanToReadableSpan(span);
    const expectedTags: Tags = {};
    expectedTags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
    expectedTags[KnownContextTagKeys.AiUserId] = "test-pseudo-user-id";
    expectedTags[KnownContextTagKeys.AiOperationName] = "span";

    const expectedProperties = {
      "extra.attribute": "foo",
    };

    const expectedBaseData: Partial<RequestData> = {
      id: `${span.spanContext().spanId}`,
      success: true,
      responseCode: "0",
      name: `span`,
      version: 2,
      source: undefined,
      properties: expectedProperties,
      measurements: {},
    };

    const envelope = readableSpanToEnvelope(readableSpan, "ikey");
    assertEnvelope(
      envelope,
      "Microsoft.ApplicationInsights.Request",
      100,
      "RequestData",
      expectedTags,
      expectedProperties,
      emptyMeasurements,
      expectedBaseData,
    );

    // Specifically verify that ATTR_ENDUSER_PSEUDO_ID is not in properties
    assert.ok(
      !(envelope as any).data?.baseData?.properties?.[
        experimentalOpenTelemetryValues.ATTR_ENDUSER_PSEUDO_ID
      ],
      "ATTR_ENDUSER_PSEUDO_ID should not be included in properties",
    );
  });
});
