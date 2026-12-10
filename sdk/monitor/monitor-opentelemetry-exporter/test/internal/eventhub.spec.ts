// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  ATTR_AZ_NAMESPACE,
  ATTR_MESSAGING_DESTINATION_NAME,
} from "@opentelemetry/semantic-conventions/incubating";

import { ATTR_SERVER_ADDRESS } from "@opentelemetry/semantic-conventions";

import type { Attributes, HrTime, SpanContext, SpanOptions } from "@opentelemetry/api";
import { SpanKind, ROOT_CONTEXT } from "@opentelemetry/api";
import { timeInputToHrTime } from "@opentelemetry/core";
import { TracerProvider } from "@opentelemetry/sdk-trace";
import {
  ENQUEUED_TIME,
  TIME_SINCE_ENQUEUED,
} from "../../src/utils/constants/applicationinsights.js";
import { MicrosoftEventHub } from "../../src/utils/constants/span/azAttributes.js";
import { parseEventHubSpan } from "../../src/utils/eventhub.js";
import type {
  RemoteDependencyData,
  TelemetryItem as Envelope,
  RequestData,
} from "../../src/generated/index.js";
import { describe, it, assert } from "vitest";
import { spanToReadableSpan } from "../utils/spanToReadableSpan.js";

const tracer = new TracerProvider().getTracer("default");

describe("#parseEventHubSpan(...)", () => {
  const peerAddress = "example.servicebus.windows.net";
  const destination = "test123";
  const attributes: Attributes = {
    [ATTR_AZ_NAMESPACE]: MicrosoftEventHub,
    [ATTR_SERVER_ADDRESS]: peerAddress,
    [ATTR_MESSAGING_DESTINATION_NAME]: destination,
  };

  it("does not use legacy host and destination attributes", () => {
    const span = tracer.startSpan("publish", {
      kind: SpanKind.PRODUCER,
      attributes: {
        [ATTR_AZ_NAMESPACE]: MicrosoftEventHub,
        "net.peer.name": peerAddress,
        "peer.address": peerAddress,
        "message_bus.destination": destination,
      },
    });
    span.end();
    const data = {} as RemoteDependencyData;
    parseEventHubSpan(spanToReadableSpan(span), data);
    assert.strictEqual(data.target, "unknown/unknown");
  });

  it("should correctly parse SpanKind.CLIENT", () => {
    const envelope = { data: { baseData: {} } } as Envelope;
    const spanOptions = {
      kind: SpanKind.CLIENT,
    };
    const span = tracer.startSpan("test span", spanOptions, ROOT_CONTEXT);
    span.setAttributes(attributes);

    const baseData = envelope.data?.baseData as RemoteDependencyData;
    parseEventHubSpan(spanToReadableSpan(span), baseData);

    assert.strictEqual(baseData.type, attributes[ATTR_AZ_NAMESPACE]);
    assert.strictEqual(baseData.target, `${peerAddress}/${destination}`);

    assert.strictEqual((baseData as any).source, undefined);
    assert.strictEqual(baseData.measurements, undefined);
  });

  it("should correctly parse SpanKind.PRODUCER", () => {
    const envelope = { data: { baseData: {} } } as Envelope;
    const spanOptions: SpanOptions = {
      kind: SpanKind.PRODUCER,
    };
    const span = tracer.startSpan("test span", spanOptions, ROOT_CONTEXT);
    span.setAttributes(attributes);

    const baseData = envelope.data?.baseData as RemoteDependencyData;
    parseEventHubSpan(spanToReadableSpan(span), baseData);

    assert.strictEqual(baseData.type, `Queue Message | ${attributes[ATTR_AZ_NAMESPACE]}`);
    assert.strictEqual(baseData.target, `${peerAddress}/${destination}`);

    assert.strictEqual((baseData as any).source, undefined);
    assert.strictEqual(baseData.measurements, undefined);
  });

  it("should correctly parse SpanKind.CONSUMER", () => {
    const startTime = Date.now();
    const envelope = { data: { baseData: {} } } as Envelope;
    const spanOptions: SpanOptions = {
      kind: SpanKind.CONSUMER,
      links: [
        {
          context: null as unknown as SpanContext,
          attributes: { [ENQUEUED_TIME]: startTime - 111 },
        },
        {
          context: null as unknown as SpanContext,
          attributes: { [ENQUEUED_TIME]: startTime - 222 },
        },
        {
          context: null as unknown as SpanContext,
          attributes: { [ENQUEUED_TIME]: startTime - 111 },
        },
      ],
    };

    const span = tracer.startSpan("test span", spanOptions, ROOT_CONTEXT);

    // cast since startTime is readonly
    (spanToReadableSpan(span) as { startTime: HrTime }).startTime = timeInputToHrTime(startTime);
    span.setAttributes(attributes);

    const baseData = envelope.data?.baseData as RequestData;
    parseEventHubSpan(spanToReadableSpan(span), baseData);
    assert.strictEqual((baseData as any).source, `${peerAddress}/${destination}`);
    assert.isAtLeast(baseData.measurements?.[TIME_SINCE_ENQUEUED] as unknown as number, 148);
  });
});
