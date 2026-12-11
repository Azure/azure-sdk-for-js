// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type {
  AvailabilityData,
  TelemetryItem as Envelope,
  MessageData,
  PageViewData,
  TelemetryEventData,
  TelemetryExceptionData,
  TelemetryExceptionDetails,
} from "../generated/index.js";
import { KnownContextTagKeys, KnownSeverityLevel } from "../generated/index.js";
import {
  createCustomMeasurements,
  createTagsFromResource,
  hrTimeToDate,
  isSyntheticSource,
  serializeAttribute,
  truncateCustomDimensions,
  truncateUtf16,
} from "./common.js";
import type { ReadableLogRecord } from "@opentelemetry/sdk-logs";
import {
  ATTR_EXCEPTION_MESSAGE,
  ATTR_EXCEPTION_STACKTRACE,
  ATTR_EXCEPTION_TYPE,
} from "@opentelemetry/semantic-conventions";
import { experimentalOpenTelemetryValues } from "../types.js";
import type { Measurements, Properties, Tags } from "../types.js";
import { httpSemanticValues, legacySemanticValues, MaxPropertyLengths } from "../types.js";
import type { Attributes } from "@opentelemetry/api";
import { diag } from "@opentelemetry/api";
import {
  ApplicationInsightsAvailabilityDuration,
  ApplicationInsightsAvailabilityId,
  ApplicationInsightsAvailabilityBaseType,
  ApplicationInsightsAvailabilityMessage,
  ApplicationInsightsAvailabilityName,
  ApplicationInsightsAvailabilityNameAttribute,
  ApplicationInsightsAvailabilityRunLocation,
  ApplicationInsightsAvailabilitySuccess,
  ApplicationInsightsBaseType,
  ApplicationInsightsCustomEventName,
  ApplicationInsightsCustomMeasurements,
  ApplicationInsightsEventBaseType,
  ApplicationInsightsEventName,
  ApplicationInsightsExceptionBaseType,
  ApplicationInsightsExceptionName,
  ApplicationInsightsMessageBaseType,
  ApplicationInsightsMessageName,
  ApplicationInsightsPageViewBaseType,
  ApplicationInsightsPageViewName,
  AzureMonitorSampleRate,
  DEFAULT_BREEZE_DATA_VERSION,
  DEFAULT_LOG_MESSAGE,
  MicrosoftClientIp,
} from "./constants/applicationinsights.js";

// The distro puts its sampling decision on the record, outside the user's attribute quota.
const logSampleRateKey = Symbol.for(AzureMonitorSampleRate);

/**
 * Log to Azure envelope parsing.
 * @internal
 */
export function logToEnvelope(
  log: ReadableLogRecord,
  ikey: string,
  increaseGenAiMessageLimit = false,
): Envelope | undefined {
  const time = hrTimeToDate(log.hrTime);
  const sampleRate =
    logSampleRateKey in log ? log[logSampleRateKey] : log.attributes[AzureMonitorSampleRate];
  const instrumentationKey = ikey;
  const tags = createTagsFromLog(log);
  // eslint-disable-next-line prefer-const
  let [properties, measurements] = createPropertiesFromLog(log);
  let name: string;
  let baseType: string;
  let baseData:
    TelemetryEventData | TelemetryExceptionData | MessageData | AvailabilityData | PageViewData;

  const exceptionStacktrace = log.attributes[ATTR_EXCEPTION_STACKTRACE];
  const exceptionType = log.attributes[ATTR_EXCEPTION_TYPE];
  const isExceptionType: boolean = !!(exceptionType && exceptionStacktrace) || false;
  const availabilityData = getAvailabilityData(log);
  const isMessageType: boolean =
    !log.attributes[ApplicationInsightsBaseType] &&
    !log.attributes[ApplicationInsightsCustomEventName] &&
    !exceptionType;
  if (isExceptionType) {
    const exceptionMessage = log.attributes[ATTR_EXCEPTION_MESSAGE];
    name = ApplicationInsightsExceptionName;
    baseType = ApplicationInsightsExceptionBaseType;
    const exceptionDetails: TelemetryExceptionDetails = {
      typeName: String(exceptionType),
      message: String(exceptionMessage),
      hasFullStack: exceptionStacktrace ? true : false,
      stack: String(exceptionStacktrace),
    };
    const exceptionData: TelemetryExceptionData = {
      kind: "ExceptionData",
      exceptions: [exceptionDetails],
      severityLevel: getSeverity(log.severityNumber),
      version: DEFAULT_BREEZE_DATA_VERSION,
    };
    baseData = exceptionData;
  } else if (log.attributes[ApplicationInsightsCustomEventName]) {
    name = ApplicationInsightsEventName;
    baseType = ApplicationInsightsEventBaseType;
    const eventData: TelemetryEventData = {
      kind: "EventData",
      name: String(log.attributes[ApplicationInsightsCustomEventName]),
      version: DEFAULT_BREEZE_DATA_VERSION,
    };
    baseData = eventData;
    measurements = {
      ...getLegacyApplicationInsightsMeasurements(log),
      ...measurements,
    };
  } else if (availabilityData) {
    name = ApplicationInsightsAvailabilityName;
    baseType = ApplicationInsightsAvailabilityBaseType;
    baseData = availabilityData;
  } else if (isMessageType) {
    name = ApplicationInsightsMessageName;
    baseType = ApplicationInsightsMessageBaseType;
    const message = log.body == null ? undefined : serializeAttribute(log.body);
    const messageData: MessageData = {
      kind: "MessageData",
      message: message || DEFAULT_LOG_MESSAGE,
      severityLevel: getSeverity(log.severityNumber),
      version: DEFAULT_BREEZE_DATA_VERSION,
    };
    baseData = messageData;
  } else {
    // If Legacy Application Insights Log
    baseType = String(log.attributes[ApplicationInsightsBaseType]);
    name = getLegacyApplicationInsightsName(log);
    const legacyBaseData = getLegacyApplicationInsightsBaseData(log);
    if (!legacyBaseData) {
      // Failed to parse log
      return;
    }
    const legacyMeasurements = getLegacyApplicationInsightsMeasurements(log);
    measurements =
      baseType === ApplicationInsightsExceptionBaseType ||
      baseType === ApplicationInsightsMessageBaseType ||
      baseType === ApplicationInsightsEventBaseType
        ? { ...legacyMeasurements, ...measurements }
        : legacyMeasurements;
    baseData = legacyBaseData;
  }
  // Truncate properties
  if (baseData && "message" in baseData && baseData.message) {
    baseData.message = truncateUtf16(String(baseData.message), MaxPropertyLengths.FIFTEEN_BIT);
  }
  baseData.properties = truncateCustomDimensions(properties, increaseGenAiMessageLimit);
  baseData.measurements = measurements;

  return {
    name,
    sampleRate:
      typeof sampleRate === "number" && sampleRate > 0 && sampleRate <= 100 ? sampleRate : 100,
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

function getAvailabilityData(log: ReadableLogRecord): AvailabilityData | undefined {
  if (
    log.attributes[ApplicationInsightsBaseType] ||
    log.attributes[ApplicationInsightsAvailabilityNameAttribute] === undefined
  ) {
    return;
  }

  const id = getAttributeString(log, ApplicationInsightsAvailabilityId);
  const name = getAttributeString(log, ApplicationInsightsAvailabilityNameAttribute);
  const duration = getAttributeString(log, ApplicationInsightsAvailabilityDuration);
  const success = getAttributeString(log, ApplicationInsightsAvailabilitySuccess);
  if (!id || !name || !duration || !success) {
    return;
  }

  return {
    kind: "AvailabilityData",
    version: DEFAULT_BREEZE_DATA_VERSION,
    id,
    name,
    duration,
    success: success.toLowerCase() === "true",
    runLocation: getAttributeString(log, ApplicationInsightsAvailabilityRunLocation),
    message:
      getAttributeString(log, ApplicationInsightsAvailabilityMessage) ??
      (log.body === undefined ? undefined : serializeAttribute(log.body)),
  };
}

function getAttributeString(log: ReadableLogRecord, attributeName: string): string | undefined {
  const value = log.attributes[attributeName];
  return value === undefined ? undefined : String(value);
}

function createTagsFromLog(log: ReadableLogRecord): Tags {
  const tags: Tags = createTagsFromResource(log.resource);
  if (log.spanContext?.traceId) {
    tags[KnownContextTagKeys.AiOperationId] = log.spanContext.traceId;
  }
  if (log.spanContext?.spanId) {
    tags[KnownContextTagKeys.AiOperationParentId] = log.spanContext.spanId;
  }
  if (log.attributes[KnownContextTagKeys.AiOperationName]) {
    tags[KnownContextTagKeys.AiOperationName] = log.attributes[
      KnownContextTagKeys.AiOperationName
    ] as string;
  }
  if (isSyntheticSource(log.attributes as Attributes)) {
    tags[KnownContextTagKeys.AiOperationSyntheticSource] = "True";
  }

  // Set ai.location.ip from microsoft.client.ip if it exists
  const microsoftClientIp = log.attributes?.[MicrosoftClientIp];
  if (microsoftClientIp) {
    tags[KnownContextTagKeys.AiLocationIp] = String(microsoftClientIp);
  }

  // Map user ID attributes
  const attributes = log.attributes as Attributes;
  if (attributes[experimentalOpenTelemetryValues.ATTR_ENDUSER_ID]) {
    const endUserId = String(attributes[experimentalOpenTelemetryValues.ATTR_ENDUSER_ID]);
    if (endUserId && endUserId.length > 0) {
      tags[KnownContextTagKeys.AiUserAuthUserId] = endUserId;
    }
  }
  if (attributes[experimentalOpenTelemetryValues.ATTR_ENDUSER_PSEUDO_ID]) {
    const endUserPseudoId = String(
      attributes[experimentalOpenTelemetryValues.ATTR_ENDUSER_PSEUDO_ID],
    );
    if (endUserPseudoId && endUserPseudoId.length > 0) {
      tags[KnownContextTagKeys.AiUserId] = endUserPseudoId;
    }
  }
  const sessionId = attributes[experimentalOpenTelemetryValues.ATTR_SESSION_ID];
  if (typeof sessionId === "string") {
    tags[KnownContextTagKeys.AiSessionId] = sessionId;
  }

  return tags;
}

function createPropertiesFromLog(log: ReadableLogRecord): [Properties, Measurements] {
  const measurements = createCustomMeasurements(log.attributes);
  const properties: { [propertyName: string]: string } = {};
  if (log.attributes) {
    for (const key of Object.keys(log.attributes)) {
      // Avoid duplication ignoring fields already mapped.
      if (!(
        key === ApplicationInsightsCustomMeasurements ||
        key.startsWith("_MS.") ||
        key.startsWith("microsoft") ||
        legacySemanticValues.includes(key) ||
        httpSemanticValues.includes(key as any) ||
        key === (KnownContextTagKeys.AiOperationName as string)
      )) {
        properties[key] = serializeAttribute(log.attributes[key]);
      }
    }
  }
  return [properties, measurements];
}

// https://github.com/open-telemetry/opentelemetry-specification/blob/main/specification/logs/data-model.md#field-severitynumber
function getSeverity(severityNumber: number | undefined): KnownSeverityLevel | undefined {
  if (severityNumber) {
    if (severityNumber > 0 && severityNumber < 9) {
      return KnownSeverityLevel.Verbose;
    } else if (severityNumber >= 9 && severityNumber < 13) {
      return KnownSeverityLevel.Information;
    } else if (severityNumber >= 13 && severityNumber < 17) {
      return KnownSeverityLevel.Warning;
    } else if (severityNumber >= 17 && severityNumber < 21) {
      return KnownSeverityLevel.Error;
    } else if (severityNumber >= 21 && severityNumber < 25) {
      return KnownSeverityLevel.Critical;
    }
  }
  return;
}

function getLegacyApplicationInsightsName(log: ReadableLogRecord): string {
  let name = "";
  switch (log.attributes[ApplicationInsightsBaseType]) {
    case ApplicationInsightsAvailabilityBaseType:
      name = ApplicationInsightsAvailabilityName;
      break;
    case ApplicationInsightsExceptionBaseType:
      name = ApplicationInsightsExceptionName;
      break;
    case ApplicationInsightsMessageBaseType:
      name = ApplicationInsightsMessageName;
      break;
    case ApplicationInsightsPageViewBaseType:
      name = ApplicationInsightsPageViewName;
      break;
    case ApplicationInsightsEventBaseType:
      name = ApplicationInsightsEventName;
      break;
  }
  return name;
}

function getLegacyApplicationInsightsMeasurements(log: ReadableLogRecord): Measurements {
  const measurements: Measurements = {};
  const body = log.body;
  if (body && typeof body === "object" && !Array.isArray(body) && "measurements" in body) {
    const bodyMeasurements = (body as Record<string, unknown>).measurements;
    if (
      bodyMeasurements &&
      typeof bodyMeasurements === "object" &&
      !Array.isArray(bodyMeasurements)
    ) {
      for (const [key, value] of Object.entries(bodyMeasurements as Record<string, unknown>)) {
        if (typeof value === "number" && Number.isFinite(value)) {
          measurements[key] = value;
        }
      }
    }
  }
  return measurements;
}

function getLegacyApplicationInsightsBaseData(
  log: ReadableLogRecord,
):
  | AvailabilityData
  | TelemetryExceptionData
  | MessageData
  | PageViewData
  | TelemetryEventData
  | undefined {
  let baseData:
    | AvailabilityData
    | TelemetryExceptionData
    | MessageData
    | PageViewData
    | TelemetryEventData
    | undefined;
  if (log.body) {
    try {
      switch (log.attributes[ApplicationInsightsBaseType]) {
        case ApplicationInsightsAvailabilityBaseType:
          baseData = {
            ...(log.body as unknown as AvailabilityData),
            kind: "AvailabilityData",
          };
          break;
        case ApplicationInsightsExceptionBaseType:
          baseData = {
            ...(log.body as unknown as TelemetryExceptionData),
            kind: "ExceptionData",
          };
          break;
        case ApplicationInsightsMessageBaseType:
          baseData = {
            ...(log.body as unknown as MessageData),
            kind: "MessageData",
          };
          if (typeof baseData.message === "object") {
            baseData.message = serializeAttribute(baseData.message);
          }
          break;
        case ApplicationInsightsPageViewBaseType:
          baseData = {
            ...(log.body as unknown as PageViewData),
            kind: "PageViewData",
          };
          break;
        case ApplicationInsightsEventBaseType:
          baseData = {
            ...(log.body as unknown as TelemetryEventData),
            kind: "EventData",
          };
          break;
      }
      if (baseData && baseData.version === undefined) {
        baseData.version = DEFAULT_BREEZE_DATA_VERSION;
      }
    } catch (err) {
      diag.error("AzureMonitorLogExporter failed to parse Application Insights Telemetry");
    }
  }
  return baseData;
}
