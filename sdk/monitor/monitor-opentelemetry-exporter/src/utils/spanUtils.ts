// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  ATTR_AZ_NAMESPACE,
  ATTR_SERVER_SERVICE_NAME,
  ATTR_SESSION_ID,
  ATTR_USER_HASH,
  ATTR_USER_ID,
} from "../semconv.js";

import type { ReadableSpan, TimedEvent } from "@opentelemetry/sdk-trace";
import { hrTimeToMilliseconds } from "@opentelemetry/core";
import type { Link, Attributes } from "@opentelemetry/api";
import { diag, SpanKind, SpanStatusCode } from "@opentelemetry/api";
import {
  ATTR_CLIENT_ADDRESS,
  ATTR_DB_NAMESPACE,
  ATTR_DB_OPERATION_NAME,
  ATTR_DB_QUERY_TEXT,
  ATTR_DB_SYSTEM_NAME,
  ATTR_EXCEPTION_MESSAGE,
  ATTR_EXCEPTION_STACKTRACE,
  ATTR_EXCEPTION_TYPE,
  ATTR_HTTP_REQUEST_METHOD,
  ATTR_HTTP_RESPONSE_STATUS_CODE,
  ATTR_HTTP_ROUTE,
  ATTR_NETWORK_PEER_ADDRESS,
  ATTR_RPC_STATUS_CODE,
  ATTR_RPC_SYSTEM_NAME,
  ATTR_SERVER_ADDRESS,
  ATTR_SERVER_PORT,
  ATTR_URL_FULL,
  ATTR_USER_AGENT_ORIGINAL,
  EVENT_EXCEPTION,
  RPC_SYSTEM_NAME_VALUE_GRPC,
} from "@opentelemetry/semantic-conventions";

import {
  createCustomMeasurements,
  createTagsFromResource,
  getDependencyTarget,
  getUrl,
  hrTimeToDate,
  isSqlDB,
  isSyntheticSource,
  serializeAttribute,
  truncateCustomDimensions,
} from "./common.js";
import type { Tags, Properties, MSLink, Measurements } from "../types.js";
import {
  excludedSemanticAttributes,
  internalMicrosoftAttributes,
  allowedMicrosoftAttributes,
  MaxPropertyLengths,
} from "../types.js";
import { parseEventHubSpan } from "./eventhub.js";
import {
  AzureMonitorSampleRate,
  ApplicationInsightsCustomMeasurements,
  DEFAULT_BREEZE_DATA_VERSION,
  DependencyTypes,
  MicrosoftClientIp,
  MS_LINKS,
} from "./constants/applicationinsights.js";
import { MicrosoftEventHub } from "./constants/span/azAttributes.js";
import type {
  TelemetryExceptionData,
  MessageData,
  RemoteDependencyData,
  RequestData,
  TelemetryItem as Envelope,
  TelemetryExceptionDetails,
} from "../generated/index.js";
import { KnownContextTagKeys } from "../generated/index.js";
import { msToTimeSpan } from "./breezeUtils.js";

function createTagsFromSpan(span: ReadableSpan): Tags {
  const tags: Tags = createTagsFromResource(span.resource);
  tags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
  if (span.parentSpanContext?.spanId) {
    tags[KnownContextTagKeys.AiOperationParentId] = span.parentSpanContext.spanId;
  }

  // Map the authenticated user and the anonymized user identifier separately.
  const endUserId = span.attributes[ATTR_USER_ID];
  if (endUserId) {
    tags[KnownContextTagKeys.AiUserAuthUserId] = String(endUserId);
  }

  const endUserPseudoId = span.attributes[ATTR_USER_HASH];
  if (endUserPseudoId) {
    tags[KnownContextTagKeys.AiUserId] = String(endUserPseudoId);
  }

  const sessionId = span.attributes[ATTR_SESSION_ID];
  if (typeof sessionId === "string") {
    tags[KnownContextTagKeys.AiSessionId] = sessionId;
  }

  const httpUserAgent = span.attributes[ATTR_USER_AGENT_ORIGINAL];
  if (httpUserAgent) {
    // TODO: Not exposed in Swagger, need to update def
    tags["ai.user.userAgent"] = String(httpUserAgent);
  }
  if (isSyntheticSource(span.attributes)) {
    tags[KnownContextTagKeys.AiOperationSyntheticSource] = "True";
  }

  // Check for microsoft.client.ip first - this takes precedence over all other IP logic
  const microsoftClientIp = span.attributes[MicrosoftClientIp];
  if (microsoftClientIp) {
    tags[KnownContextTagKeys.AiLocationIp] = String(microsoftClientIp);
  }

  if (span.kind === SpanKind.SERVER) {
    const httpMethod = span.attributes[ATTR_HTTP_REQUEST_METHOD];
    // Only use the fallback IP logic for server spans if microsoft.client.ip is not set
    if (!microsoftClientIp) {
      const locationIp =
        span.attributes[ATTR_CLIENT_ADDRESS] || span.attributes[ATTR_NETWORK_PEER_ADDRESS];
      if (locationIp) {
        tags[KnownContextTagKeys.AiLocationIp] = String(locationIp);
      }
    }
    if (httpMethod) {
      const httpRoute = span.attributes[ATTR_HTTP_ROUTE];
      const httpUrl = span.attributes[ATTR_URL_FULL];
      tags[KnownContextTagKeys.AiOperationName] = span.name; // Default
      if (httpRoute) {
        // AiOperationName max length is 1024
        // https://github.com/MohanGsk/ApplicationInsights-Home/blob/master/EndpointSpecs/Schemas/Bond/ContextTagKeys.bond
        tags[KnownContextTagKeys.AiOperationName] = String(
          `${httpMethod as string} ${httpRoute as string}`,
        ).substring(0, MaxPropertyLengths.TEN_BIT);
      } else if (httpUrl) {
        try {
          const url = new URL(String(httpUrl));
          tags[KnownContextTagKeys.AiOperationName] = String(
            `${httpMethod} ${url.pathname}`,
          ).substring(0, MaxPropertyLengths.TEN_BIT);
        } catch {
          /* no-op */
        }
      }
    } else {
      tags[KnownContextTagKeys.AiOperationName] = span.name;
    }
  } else {
    if (span.attributes[KnownContextTagKeys.AiOperationName]) {
      tags[KnownContextTagKeys.AiOperationName] = span.attributes[
        KnownContextTagKeys.AiOperationName
      ] as string;
    }
  }
  // TODO: Location IP TBD for non server spans

  return tags;
}

function createPropertiesFromSpanAttributes(
  attributes?: Attributes,
  spanKind?: SpanKind,
): {
  [propertyName: string]: string;
} {
  const properties: { [propertyName: string]: string } = {};
  if (attributes) {
    const isDatabase = !attributes[ATTR_HTTP_REQUEST_METHOD] && !!attributes[ATTR_DB_SYSTEM_NAME];
    const isDatabaseDependency =
      isDatabase &&
      (spanKind === SpanKind.CLIENT ||
        spanKind === SpanKind.PRODUCER ||
        spanKind === SpanKind.INTERNAL);
    for (const key of Object.keys(attributes)) {
      // Avoid duplication ignoring fields already mapped.
      if (
        // We need to not ignore the _MS.ProcessedByMetricExtractors key as it's used to identify standard metrics
        !(
          key === ApplicationInsightsCustomMeasurements ||
          (key.startsWith("_MS.") && !internalMicrosoftAttributes.includes(key as any)) ||
          (key.startsWith("microsoft.") && !allowedMicrosoftAttributes.includes(key)) ||
          (isDatabaseDependency &&
            (key === ATTR_DB_SYSTEM_NAME ||
              key === ATTR_DB_NAMESPACE ||
              key === ATTR_DB_QUERY_TEXT ||
              key === ATTR_DB_OPERATION_NAME)) ||
          (excludedSemanticAttributes.has(key) &&
            // Database targets omit ports and may use a logical service name instead of the address.
            !(isDatabase && (key === ATTR_SERVER_ADDRESS || key === ATTR_SERVER_PORT))) ||
          key === (KnownContextTagKeys.AiOperationName as string)
        )
      ) {
        properties[key] = serializeAttribute(attributes[key]);
      }
    }
  }
  return properties;
}

function createPropertiesFromSpan(span: ReadableSpan): [Properties, Measurements] {
  const properties: Properties = createPropertiesFromSpanAttributes(span.attributes, span.kind);
  const measurements = createCustomMeasurements(span.attributes);

  const links: MSLink[] = span.links.map((link: Link) => ({
    operation_Id: link.context.traceId,
    id: link.context.spanId,
  }));
  if (links.length > 0) {
    properties[MS_LINKS] = JSON.stringify(links);
  }
  return [properties, measurements];
}

function createDependencyData(span: ReadableSpan): RemoteDependencyData {
  const remoteDependencyData: RemoteDependencyData = {
    kind: "RemoteDependencyData",
    name: span.name, // Default
    id: `${span.spanContext().spanId}`,
    success: span.status?.code !== SpanStatusCode.ERROR,
    resultCode: "0",
    type: "Dependency",
    duration: msToTimeSpan(hrTimeToMilliseconds(span.duration)),
    version: DEFAULT_BREEZE_DATA_VERSION,
  };
  if (span.kind === SpanKind.PRODUCER) {
    remoteDependencyData.type = DependencyTypes.QueueMessage;
  }
  if (span.kind === SpanKind.INTERNAL && span.parentSpanContext) {
    remoteDependencyData.type = DependencyTypes.InProc;
  }

  const httpMethod = span.attributes[ATTR_HTTP_REQUEST_METHOD];
  const dbSystem = span.attributes[ATTR_DB_SYSTEM_NAME];
  const rpcSystem = span.attributes[ATTR_RPC_SYSTEM_NAME];
  // HTTP Dependency
  if (httpMethod) {
    const httpUrl = span.attributes[ATTR_URL_FULL];
    if (httpUrl) {
      try {
        const dependencyUrl = new URL(String(httpUrl));
        remoteDependencyData.name = `${httpMethod} ${dependencyUrl.pathname}`;
      } catch {
        /* no-op */
      }
    }
    remoteDependencyData.type = DependencyTypes.Http;
    remoteDependencyData.data = getUrl(span.attributes);
    const httpStatusCode = span.attributes[ATTR_HTTP_RESPONSE_STATUS_CODE];
    if (httpStatusCode) {
      remoteDependencyData.resultCode = String(httpStatusCode);
    }
    let target = getDependencyTarget(span.attributes);
    if (target) {
      try {
        // Remove default port
        const portRegex = new RegExp(/(https?)(:\/\/.*)(:\d+)(\S*)/);
        const res = portRegex.exec(target);
        if (res !== null) {
          const protocol = res[1];
          const port = res[3];
          if (
            (protocol === "https" && port === ":443") ||
            (protocol === "http" && port === ":80")
          ) {
            // Drop port
            target = res[1] + res[2] + res[4];
          }
        }
      } catch {
        /* no-op */
      }
      remoteDependencyData.target = `${target}`;
    }
  }
  // DB Dependency
  else if (dbSystem) {
    // TODO: Remove special logic when Azure UX supports OpenTelemetry dbSystem
    remoteDependencyData.type = isSqlDB(String(dbSystem)) ? DependencyTypes.Sql : String(dbSystem);
    const dbStatement = span.attributes[ATTR_DB_QUERY_TEXT];
    const dbOperation = span.attributes[ATTR_DB_OPERATION_NAME];
    if (dbStatement) {
      remoteDependencyData.data = String(dbStatement);
    } else if (dbOperation) {
      remoteDependencyData.data = String(dbOperation);
    }
    const target = getDependencyTarget(span.attributes);
    const dbName = span.attributes[ATTR_DB_NAMESPACE];
    if (target) {
      remoteDependencyData.target = dbName ? `${target}|${dbName}` : `${target}`;
    } else {
      remoteDependencyData.target = dbName ? `${dbName}` : `${dbSystem}`;
    }
  }
  // grpc Dependency
  else if (rpcSystem) {
    remoteDependencyData.type =
      rpcSystem === RPC_SYSTEM_NAME_VALUE_GRPC ? DependencyTypes.Grpc : String(rpcSystem);
    const rpcStatusCode = span.attributes[ATTR_RPC_STATUS_CODE];
    if (rpcStatusCode !== undefined) {
      remoteDependencyData.resultCode = String(rpcStatusCode);
    }
    const target = getDependencyTarget(span.attributes);
    if (target) {
      remoteDependencyData.target = `${target}`;
    } else if (rpcSystem) {
      remoteDependencyData.target = String(rpcSystem);
    }
  }
  return remoteDependencyData;
}

function createRequestData(span: ReadableSpan): RequestData {
  const requestData: RequestData = {
    kind: "RequestData",
    id: `${span.spanContext().spanId}`,
    success:
      span.status.code !== SpanStatusCode.UNSET
        ? span.status.code === SpanStatusCode.OK
        : (Number(span.attributes[ATTR_HTTP_RESPONSE_STATUS_CODE]) || 0) < 400,
    responseCode: "0",
    duration: msToTimeSpan(hrTimeToMilliseconds(span.duration)),
    version: DEFAULT_BREEZE_DATA_VERSION,
    source: undefined,
  };
  const httpMethod = span.attributes[ATTR_HTTP_REQUEST_METHOD];
  const rpcStatusCode = span.attributes[ATTR_RPC_STATUS_CODE];
  if (httpMethod) {
    requestData.url = getUrl(span.attributes);
    const httpStatusCode = span.attributes[ATTR_HTTP_RESPONSE_STATUS_CODE];
    if (httpStatusCode) {
      requestData.responseCode = String(httpStatusCode);
    }
  } else if (rpcStatusCode !== undefined) {
    requestData.responseCode = String(rpcStatusCode);
  }
  return requestData;
}

function removeMappedRpcProperties(
  attributes: Attributes,
  data: RemoteDependencyData | RequestData,
  properties: Properties,
): void {
  const http = attributes[ATTR_HTTP_REQUEST_METHOD];
  if (data.kind === "RemoteDependencyData") {
    const service = properties[ATTR_SERVER_SERVICE_NAME];
    const namespace = attributes[ATTR_DB_NAMESPACE];
    if (
      service &&
      (data.target === service || (namespace && data.target === `${service}|${namespace}`))
    ) {
      delete properties[ATTR_SERVER_SERVICE_NAME];
    }

    const system = properties[ATTR_RPC_SYSTEM_NAME];
    if (http || attributes[ATTR_DB_SYSTEM_NAME] || !system) {
      return;
    }
    // Azure-specific mappings can replace the RPC dependency type or target.
    if (
      data.type === (system === RPC_SYSTEM_NAME_VALUE_GRPC ? DependencyTypes.Grpc : system) ||
      data.target === system
    ) {
      delete properties[ATTR_RPC_SYSTEM_NAME];
    }
  } else if (http) {
    return;
  }
  delete properties[ATTR_RPC_STATUS_CODE];
}

/**
 * Span to Azure envelope parsing.
 * @internal
 */
export function readableSpanToEnvelope(
  span: ReadableSpan,
  ikey: string,
  increaseGenAiMessageLimit = false,
): Envelope {
  let name: string;
  let baseType: "RemoteDependencyData" | "RequestData";
  let baseData: RemoteDependencyData | RequestData;

  const time = hrTimeToDate(span.startTime);
  const instrumentationKey = ikey;
  const tags = createTagsFromSpan(span);
  const [properties, measurements] = createPropertiesFromSpan(span);
  switch (span.kind) {
    case SpanKind.CLIENT:
    case SpanKind.PRODUCER:
    case SpanKind.INTERNAL:
      name = "Microsoft.ApplicationInsights.RemoteDependency";
      baseType = "RemoteDependencyData";
      baseData = createDependencyData(span);
      break;
    case SpanKind.SERVER:
    case SpanKind.CONSUMER:
      name = "Microsoft.ApplicationInsights.Request";
      baseType = "RequestData";
      baseData = createRequestData(span);
      baseData.name = tags[KnownContextTagKeys.AiOperationName];
      break;
    default:
      // never
      diag.error(`Unsupported span kind ${span.kind}`);
      throw new Error(`Unsupported span kind ${span.kind}`);
  }

  let sampleRate = 100;
  if (span.attributes[AzureMonitorSampleRate]) {
    sampleRate = Number(span.attributes[AzureMonitorSampleRate]);
  }

  // Azure SDK
  if (span.attributes[ATTR_AZ_NAMESPACE]) {
    if (span.kind === SpanKind.INTERNAL && baseData && "resultCode" in baseData) {
      (baseData as RemoteDependencyData).type =
        `${DependencyTypes.InProc} | ${span.attributes[ATTR_AZ_NAMESPACE]}`;
    }
    if (span.attributes[ATTR_AZ_NAMESPACE] === MicrosoftEventHub) {
      parseEventHubSpan(span, baseData);
    }
  }

  removeMappedRpcProperties(span.attributes, baseData, properties);

  // Truncate properties
  if (baseData.id) {
    baseData.id = baseData.id.substring(0, MaxPropertyLengths.NINE_BIT);
  }
  if (baseData.name) {
    baseData.name = baseData.name.substring(0, MaxPropertyLengths.TEN_BIT);
  }
  if (baseData && "resultCode" in baseData) {
    const dependencyData = baseData as RemoteDependencyData;
    if (dependencyData.resultCode) {
      dependencyData.resultCode = String(dependencyData.resultCode).substring(
        0,
        MaxPropertyLengths.TEN_BIT,
      );
    }
    if (dependencyData.data) {
      dependencyData.data = String(dependencyData.data).substring(
        0,
        MaxPropertyLengths.THIRTEEN_BIT,
      );
    }
    if (dependencyData.type) {
      dependencyData.type = String(dependencyData.type).substring(0, MaxPropertyLengths.TEN_BIT);
    }
    if (dependencyData.target) {
      dependencyData.target = String(dependencyData.target).substring(
        0,
        MaxPropertyLengths.TEN_BIT,
      );
    }
  }
  baseData.properties = truncateCustomDimensions(properties, increaseGenAiMessageLimit);
  baseData.measurements = {
    ...measurements,
    ...baseData.measurements,
  };

  return {
    name,
    sampleRate,
    time,
    instrumentationKey,
    tags,
    version: 1,
    data: {
      baseType,
      baseData: baseData,
    },
  };
}

/**
 * Span Events to Azure envelopes parsing.
 * @internal
 */
export function spanEventsToEnvelopes(
  span: ReadableSpan,
  ikey: string,
  increaseGenAiMessageLimit = false,
): Envelope[] {
  const envelopes: Envelope[] = [];
  if (span.events) {
    span.events.forEach((event: TimedEvent) => {
      let baseType: "ExceptionData" | "MessageData";
      const time = hrTimeToDate(event.time);
      let name: string;
      let baseData: TelemetryExceptionData | MessageData;
      const properties = createPropertiesFromSpanAttributes(event.attributes);
      const measurements = createCustomMeasurements(event.attributes);
      const measurementFields = Object.keys(measurements).length > 0 ? { measurements } : {};

      const tags: Tags = createTagsFromResource(span.resource);
      tags[KnownContextTagKeys.AiOperationId] = span.spanContext().traceId;
      const spanId = span.spanContext().spanId;
      if (spanId) {
        tags[KnownContextTagKeys.AiOperationParentId] = spanId;
      }
      const eventSessionId = event.attributes?.[ATTR_SESSION_ID];
      const sessionId =
        typeof eventSessionId === "string" ? eventSessionId : span.attributes[ATTR_SESSION_ID];
      if (typeof sessionId === "string") {
        tags[KnownContextTagKeys.AiSessionId] = sessionId;
      }

      // Only generate exception telemetry for incoming requests
      if (event.name === EVENT_EXCEPTION) {
        name = "Microsoft.ApplicationInsights.Exception";
        baseType = "ExceptionData";
        let typeName = "";
        let message = "Exception";
        let stack = "";
        let hasFullStack = false;
        if (event.attributes) {
          typeName = String(event.attributes[ATTR_EXCEPTION_TYPE]);
          stack = String(event.attributes[ATTR_EXCEPTION_STACKTRACE]);
          if (stack) {
            hasFullStack = true;
          }
          const exceptionMsg = event.attributes[ATTR_EXCEPTION_MESSAGE];
          if (exceptionMsg) {
            message = String(exceptionMsg);
          }
        }
        const exceptionDetails: TelemetryExceptionDetails = {
          typeName: typeName,
          message: message,
          stack: stack,
          hasFullStack: hasFullStack,
        };
        const exceptionData: TelemetryExceptionData = {
          kind: "ExceptionData",
          exceptions: [exceptionDetails],
          version: DEFAULT_BREEZE_DATA_VERSION,
          properties: truncateCustomDimensions(properties, increaseGenAiMessageLimit),
          ...measurementFields,
        };
        baseData = exceptionData;
      } else {
        name = "Microsoft.ApplicationInsights.Message";
        baseType = "MessageData";
        const messageData: MessageData = {
          kind: "MessageData",
          message: event.name,
          version: DEFAULT_BREEZE_DATA_VERSION,
          properties: truncateCustomDimensions(properties, increaseGenAiMessageLimit),
          ...measurementFields,
        };
        baseData = messageData;
      }
      let sampleRate = 100;
      if (span.attributes[AzureMonitorSampleRate]) {
        sampleRate = Number(span.attributes[AzureMonitorSampleRate]);
      }
      // Truncate properties
      if (baseData && "message" in baseData && baseData.message) {
        (baseData as MessageData).message = String(baseData.message).substring(
          0,
          MaxPropertyLengths.FIFTEEN_BIT,
        );
      }
      const env: Envelope = {
        name: name,
        time: time,
        instrumentationKey: ikey,
        version: 1,
        sampleRate: sampleRate,
        data: {
          baseType: baseType,
          baseData: baseData,
        },
        tags: tags,
      };
      envelopes.push(env);
    });
  }
  return envelopes;
}
