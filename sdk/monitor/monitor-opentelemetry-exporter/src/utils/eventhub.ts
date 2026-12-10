// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SpanKind } from "@opentelemetry/api";
import { hrTimeToMilliseconds } from "@opentelemetry/core";
import { ATTR_SERVER_ADDRESS } from "@opentelemetry/semantic-conventions";
import { experimentalOpenTelemetryValues } from "../types.js";
import type { ReadableSpan } from "@opentelemetry/sdk-trace";
import type { MonitorDomain, RemoteDependencyData, RequestData } from "../generated/index.js";
import { TIME_SINCE_ENQUEUED, ENQUEUED_TIME } from "./constants/applicationinsights.js";
import type { MicrosoftEventHub } from "./constants/span/azAttributes.js";
import { AzNamespace } from "./constants/span/azAttributes.js";

/**
 * Average span.links[].attributes.enqueuedTime
 */
const getTimeSinceEnqueued = (span: ReadableSpan): number => {
  let countEnqueueDiffs = 0;
  let sumEnqueueDiffs = 0;
  const startTimeMs = hrTimeToMilliseconds(span.startTime);

  span.links.forEach(({ attributes }) => {
    const enqueuedTime = attributes?.[ENQUEUED_TIME] as string | number;
    if (enqueuedTime) {
      countEnqueueDiffs += 1;
      sumEnqueueDiffs += startTimeMs - (parseFloat(enqueuedTime.toString()) || 0);
    }
  });

  return Math.max(sumEnqueueDiffs / (countEnqueueDiffs || 1), 0);
};

/**
 * Implementation of Mapping to Azure Monitor
 *
 * https://gist.github.com/lmolkova/e4215c0f44a49ef824983382762e6b92#mapping-to-azure-monitor-application-insights-telemetry
 * @internal
 */
export const parseEventHubSpan = (span: ReadableSpan, baseData: MonitorDomain): void => {
  const namespace = span.attributes[AzNamespace] as typeof MicrosoftEventHub;
  const peerAddress = String(span.attributes[ATTR_SERVER_ADDRESS] || "unknown").replace(/\/$/g, "");
  const messageBusDestination = String(
    span.attributes[experimentalOpenTelemetryValues.ATTR_MESSAGING_DESTINATION_NAME] || "unknown",
  );

  switch (span.kind) {
    case SpanKind.CLIENT:
      (baseData as RemoteDependencyData).type = namespace;
      (baseData as RemoteDependencyData).target = `${peerAddress}/${messageBusDestination}`;
      break;
    case SpanKind.PRODUCER:
      (baseData as RemoteDependencyData).type = `Queue Message | ${namespace}`;
      (baseData as RemoteDependencyData).target = `${peerAddress}/${messageBusDestination}`;
      break;
    case SpanKind.CONSUMER:
      (baseData as RequestData).source = `${peerAddress}/${messageBusDestination}`;
      (baseData as RequestData).measurements = {
        ...((baseData as RequestData).measurements || {}),
        [TIME_SINCE_ENQUEUED]: getTimeSinceEnqueued(span),
      };
      break;
    default: // no op
  }
};
