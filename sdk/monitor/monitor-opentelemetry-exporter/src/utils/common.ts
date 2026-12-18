// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  ATTR_DEVICE_ID,
  ATTR_DEVICE_MODEL_NAME,
  ATTR_SERVER_SERVICE_NAME,
  ATTR_USER_AGENT_SYNTHETIC_TYPE,
  DB_SYSTEM_NAME_VALUE_DERBY,
  DB_SYSTEM_NAME_VALUE_H2DATABASE,
  DB_SYSTEM_NAME_VALUE_HSQLDB,
  DB_SYSTEM_NAME_VALUE_IBM_DB2,
  DB_SYSTEM_NAME_VALUE_ORACLE_DB,
  DB_SYSTEM_NAME_VALUE_OTHER_SQL,
  DB_SYSTEM_NAME_VALUE_SQLITE,
} from "../semconv.js";

import os from "node:os";
import { stringToUint8Array, uint8ArrayToString } from "@azure/core-util";
import {
  ATTR_CLIENT_ADDRESS,
  ATTR_CLIENT_PORT,
  ATTR_K8S_CRONJOB_NAME,
  ATTR_K8S_DAEMONSET_NAME,
  ATTR_K8S_DEPLOYMENT_NAME,
  ATTR_K8S_JOB_NAME,
  ATTR_K8S_POD_NAME,
  ATTR_K8S_REPLICASET_NAME,
  ATTR_K8S_STATEFULSET_NAME,
  ATTR_NETWORK_PEER_ADDRESS,
  ATTR_SERVER_ADDRESS,
  ATTR_SERVER_PORT,
  ATTR_SERVICE_INSTANCE_ID,
  ATTR_SERVICE_NAME,
  ATTR_SERVICE_NAMESPACE,
  ATTR_SERVICE_VERSION,
  ATTR_TELEMETRY_SDK_LANGUAGE,
  ATTR_TELEMETRY_SDK_NAME,
  ATTR_TELEMETRY_SDK_VERSION,
  ATTR_URL_FULL,
  ATTR_URL_PATH,
  ATTR_URL_QUERY,
  ATTR_URL_SCHEME,
  DB_SYSTEM_NAME_VALUE_MARIADB,
  DB_SYSTEM_NAME_VALUE_MICROSOFT_SQL_SERVER,
} from "@opentelemetry/semantic-conventions";
import { MaxPropertyLengths, type Measurements, type Tags } from "../types.js";
import { getInstance } from "../platform/index.js";
import type { TelemetryItem as Envelope, MetricsData } from "../generated/index.js";
import { KnownContextTagKeys } from "../generated/index.js";
import { type Resource } from "@opentelemetry/resources";
import { diag } from "@opentelemetry/api";
import type { AnyValue, Attributes, HrTime } from "@opentelemetry/api";
import { hrTimeToNanoseconds } from "@opentelemetry/core";
import {
  APPLICATION_ID_RESOURCE_KEY,
  CUSTOM_DIMENSIONS_GENAI_KEYS,
  CUSTOM_DIMENSIONS_GENAI_MESSAGE_KEYS,
  ENV_OPENTELEMETRY_RESOURCE_METRIC_DISABLED,
  isEnvVarTrue,
} from "../Declarations/Constants.js";
import {
  ApplicationInsightsCustomMeasurements,
  DEFAULT_BREEZE_DATA_VERSION,
} from "./constants/applicationinsights.js";

export function hrTimeToDate(hrTime: HrTime): Date {
  return new Date(hrTimeToNanoseconds(hrTime) / 1000000);
}

export function createTagsFromResource(resource: Resource): Tags {
  const context = getInstance();
  const tags: Tags = { ...context.tags };
  const attributes = resource?.attributes;
  if (attributes) {
    tags[KnownContextTagKeys.AiCloudRole] = getCloudRole(resource);
    tags[KnownContextTagKeys.AiCloudRoleInstance] = getCloudRoleInstance(resource);
    if (attributes[ATTR_DEVICE_ID]) {
      tags[KnownContextTagKeys.AiDeviceId] = String(attributes[ATTR_DEVICE_ID]);
    }
    if (attributes[ATTR_DEVICE_MODEL_NAME]) {
      tags[KnownContextTagKeys.AiDeviceModel] = String(attributes[ATTR_DEVICE_MODEL_NAME]);
    }
    if (attributes[ATTR_SERVICE_VERSION]) {
      tags[KnownContextTagKeys.AiApplicationVer] = String(attributes[ATTR_SERVICE_VERSION]);
    }
  }
  return tags;
}

function getCloudRole(resource: Resource): string {
  let cloudRole = "";
  // Service attributes
  const serviceName = resource.attributes[ATTR_SERVICE_NAME];
  const serviceNamespace = resource.attributes[ATTR_SERVICE_NAMESPACE];
  if (serviceName) {
    // Custom Service name provided by customer is highest precedence
    if (!String(serviceName).startsWith("unknown_service")) {
      if (serviceNamespace) {
        return `${serviceNamespace}.${serviceName}`;
      } else {
        return String(serviceName);
      }
    } else {
      // Service attributes will be only used if K8S attributes are not present
      if (serviceNamespace) {
        cloudRole = `${serviceNamespace}.${serviceName}`;
      } else {
        cloudRole = String(serviceName);
      }
    }
  }
  // Kubernetes attributes should take precedence
  const kubernetesDeploymentName = resource.attributes[ATTR_K8S_DEPLOYMENT_NAME];
  if (kubernetesDeploymentName) {
    return String(kubernetesDeploymentName);
  }
  const kuberneteReplicasetName = resource.attributes[ATTR_K8S_REPLICASET_NAME];
  if (kuberneteReplicasetName) {
    return String(kuberneteReplicasetName);
  }
  const kubernetesStatefulSetName = resource.attributes[ATTR_K8S_STATEFULSET_NAME];
  if (kubernetesStatefulSetName) {
    return String(kubernetesStatefulSetName);
  }
  const kubernetesJobName = resource.attributes[ATTR_K8S_JOB_NAME];
  if (kubernetesJobName) {
    return String(kubernetesJobName);
  }
  const kubernetesCronjobName = resource.attributes[ATTR_K8S_CRONJOB_NAME];
  if (kubernetesCronjobName) {
    return String(kubernetesCronjobName);
  }
  const kubernetesDaemonsetName = resource.attributes[ATTR_K8S_DAEMONSET_NAME];
  if (kubernetesDaemonsetName) {
    return String(kubernetesDaemonsetName);
  }
  return cloudRole;
}

function getCloudRoleInstance(resource: Resource): string {
  // Kubernetes attributes should take precedence
  const kubernetesPodName = resource.attributes[ATTR_K8S_POD_NAME];
  if (kubernetesPodName) {
    return String(kubernetesPodName);
  }
  // Service attributes
  const serviceInstanceId = resource.attributes[ATTR_SERVICE_INSTANCE_ID];
  if (serviceInstanceId) {
    return String(serviceInstanceId);
  }
  // Default
  return os && os.hostname();
}

const sqlSystems = new Set<string>([
  DB_SYSTEM_NAME_VALUE_IBM_DB2,
  DB_SYSTEM_NAME_VALUE_DERBY,
  DB_SYSTEM_NAME_VALUE_MARIADB,
  DB_SYSTEM_NAME_VALUE_MICROSOFT_SQL_SERVER,
  DB_SYSTEM_NAME_VALUE_ORACLE_DB,
  DB_SYSTEM_NAME_VALUE_SQLITE,
  DB_SYSTEM_NAME_VALUE_OTHER_SQL,
  DB_SYSTEM_NAME_VALUE_HSQLDB,
  DB_SYSTEM_NAME_VALUE_H2DATABASE,
]);

export function isSqlDB(dbSystem: string): boolean {
  return sqlSystems.has(dbSystem);
}

export function getUrl(attributes: Attributes): string {
  if (attributes[ATTR_URL_FULL]) {
    return String(attributes[ATTR_URL_FULL]);
  }
  const scheme = attributes[ATTR_URL_SCHEME];
  const host = attributes[ATTR_SERVER_ADDRESS];
  const target = attributes[ATTR_URL_PATH] || attributes[ATTR_URL_QUERY];
  if (!scheme || !target) {
    return "";
  }
  if (host) {
    return `${scheme}://${host}${target}`;
  }
  const peer = attributes[ATTR_CLIENT_ADDRESS] || attributes[ATTR_NETWORK_PEER_ADDRESS];
  const port = attributes[ATTR_CLIENT_PORT] || attributes[ATTR_SERVER_PORT];
  return peer && port ? `${scheme}://${peer}:${port}${target}` : "";
}

export function getDependencyTarget(attributes: Attributes): string {
  return String(
    attributes[ATTR_SERVER_SERVICE_NAME] ||
      attributes[ATTR_SERVER_ADDRESS] ||
      attributes[ATTR_URL_FULL] ||
      attributes[ATTR_CLIENT_ADDRESS] ||
      attributes[ATTR_NETWORK_PEER_ADDRESS] ||
      "",
  );
}

export function createResourceMetricEnvelope(
  resource: Resource,
  instrumentationKey: string,
  applicationId?: string,
  increaseGenAiMessageLimit = false,
): Envelope | undefined {
  const attributes = resource.attributes;
  if (attributes) {
    const tags = createTagsFromResource(resource);
    const resourceAttributes: { [propertyName: string]: string } = {};

    if (applicationId && !attributes[APPLICATION_ID_RESOURCE_KEY]) {
      resourceAttributes[APPLICATION_ID_RESOURCE_KEY] = applicationId;
    }

    for (const key of Object.keys(attributes)) {
      // Avoid duplication ignoring fields already mapped.
      if (!(
        key.startsWith("_MS.") ||
        key === ATTR_TELEMETRY_SDK_VERSION ||
        key === ATTR_TELEMETRY_SDK_LANGUAGE ||
        key === ATTR_TELEMETRY_SDK_NAME
      )) {
        resourceAttributes[key] = attributes[key] as string;
      }
    }
    // Only send event when resource attributes are available
    if (Object.keys(resourceAttributes).length > 0) {
      const baseData: MetricsData = {
        kind: "MetricsData",
        version: DEFAULT_BREEZE_DATA_VERSION,
        metrics: [{ name: "_OTELRESOURCE_", value: 1 }],
        properties: truncateCustomDimensions(resourceAttributes, increaseGenAiMessageLimit),
      };
      const envelope: Envelope = {
        name: "Microsoft.ApplicationInsights.Metric",
        time: new Date(),
        sampleRate: 100, // Metrics are never sampled
        instrumentationKey: instrumentationKey,
        version: 1,
        data: {
          baseType: "MetricData",
          baseData: baseData,
        },
        tags: tags,
      };
      return envelope;
    }
  }
  return;
}

export function serializeAttribute(value: AnyValue): string {
  if (typeof value === "object") {
    if (value instanceof Error) {
      try {
        return JSON.stringify(value, Object.getOwnPropertyNames(value));
      } catch (err: unknown) {
        // Failed to serialize, return string cast
        return String(value);
      }
    } else if (value instanceof Uint8Array) {
      return String(value);
    } else {
      try {
        return JSON.stringify(value);
      } catch (err: unknown) {
        // Failed to serialize, return string cast
        return String(value);
      }
    }
  }
  // Return scalar and undefined values
  return String(value);
}

export function shouldCreateResourceMetric(): boolean {
  return !isEnvVarTrue(ENV_OPENTELEMETRY_RESOURCE_METRIC_DISABLED);
}

export function isSyntheticSource(attributes: Attributes): boolean {
  return !!attributes[ATTR_USER_AGENT_SYNTHETIC_TYPE];
}

const MAX_CUSTOM_MEASUREMENT_KEY_LENGTH = 150;
const MIN_MEASUREMENT_SUFFIX_LENGTH = 3;

/** Limits UTF-16 code units without splitting a surrogate pair at the boundary. */
export function truncateUtf16(value: string, maxLength: number): string {
  if (value.length <= maxLength) {
    return value;
  }
  const splitsPair = value.codePointAt(maxLength - 1)! > 0xffff;
  return value.slice(0, splitsPair ? maxLength - 1 : maxLength);
}

/**
 * Extracts finite numeric custom measurements from OpenTelemetry attributes.
 * @internal
 */
export function createCustomMeasurements(
  attributes?: Readonly<Record<string, unknown>>,
): Measurements {
  const measurements: Measurements = {};
  let customMeasurements = attributes?.[ApplicationInsightsCustomMeasurements];
  if (typeof customMeasurements === "string") {
    try {
      customMeasurements = JSON.parse(customMeasurements);
    } catch (error) {
      if (error instanceof SyntaxError || error instanceof RangeError) {
        return measurements;
      }
      throw error;
    }
  }
  if (
    customMeasurements === null ||
    typeof customMeasurements !== "object" ||
    Array.isArray(customMeasurements)
  ) {
    return measurements;
  }

  const entries =
    customMeasurements instanceof Map
      ? customMeasurements.entries()
      : Object.entries(customMeasurements);
  const oversizedEntries: [string, number][] = [];
  for (const [key, value] of entries) {
    if (
      typeof key === "string" &&
      key.length > 0 &&
      typeof value === "number" &&
      Number.isFinite(value)
    ) {
      if (key.length <= MAX_CUSTOM_MEASUREMENT_KEY_LENGTH) {
        measurements[key] = value;
      } else {
        oversizedEntries.push([key, value]);
      }
    }
  }

  if (oversizedEntries.length === 0) {
    return measurements;
  }

  // Break ties by the original key, not the order measurements arrived in.
  oversizedEntries.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  const collisions: [string, number][] = [];
  for (const [originalKey, value] of oversizedEntries) {
    const key = truncateUtf16(originalKey, MAX_CUSTOM_MEASUREMENT_KEY_LENGTH);
    if (Object.hasOwn(measurements, key)) {
      collisions.push([key, value]);
    } else {
      measurements[key] = value;
    }
  }

  // Generate suffixes only after every natural truncated name is taken.
  const nextSuffixByPrefix = new Map<string, number>();
  for (const [key, value] of collisions) {
    const prefix = truncateUtf16(
      key,
      MAX_CUSTOM_MEASUREMENT_KEY_LENGTH - MIN_MEASUREMENT_SUFFIX_LENGTH,
    );
    let nextSuffix = nextSuffixByPrefix.get(prefix) ?? 1;
    let candidate: string;
    do {
      const suffix = String(nextSuffix++).padStart(MIN_MEASUREMENT_SUFFIX_LENGTH, "0");
      candidate = truncateUtf16(prefix, MAX_CUSTOM_MEASUREMENT_KEY_LENGTH - suffix.length) + suffix;
    } while (Object.hasOwn(measurements, candidate));
    nextSuffixByPrefix.set(prefix, nextSuffix);
    measurements[candidate] = value;
  }
  return measurements;
}

/**
 * Truncates each custom dimension value individually.
 * Gen AI properties use a 256 KiB UTF-8 limit, with an opt-in 4 MiB limit for
 * input/output messages. All other properties use an 8 KiB limit.
 * @internal
 */
export function truncateCustomDimensions(
  properties: Record<string, unknown>,
  increaseGenAiMessageLimit = false,
): {
  [propertyName: string]: string;
} {
  const defaultMaxSize = MaxPropertyLengths.THIRTEEN_BIT;
  const genaiMaxSize = MaxPropertyLengths.EIGHTEEN_BIT;
  const result: { [propertyName: string]: string } = {};
  let truncated = false;

  for (const key of Object.keys(properties)) {
    let value =
      typeof properties[key] === "string"
        ? (properties[key] as string)
        : serializeAttribute(properties[key] as AnyValue);

    const maxSize =
      increaseGenAiMessageLimit && CUSTOM_DIMENSIONS_GENAI_MESSAGE_KEYS.has(key)
        ? MaxPropertyLengths.TWENTY_TWO_BIT
        : CUSTOM_DIMENSIONS_GENAI_KEYS.has(key)
          ? genaiMaxSize
          : defaultMaxSize;
    const valueBytes = stringToUint8Array(value, "utf-8");
    if (valueBytes.byteLength > maxSize) {
      let end = maxSize;
      // Exclude a partial UTF-8 character rather than decoding it as a replacement character.
      while ((valueBytes[end] & 0xc0) === 0x80) {
        end--;
      }
      value = uint8ArrayToString(valueBytes.subarray(0, end), "utf-8");
      truncated = true;
    }

    result[key] = value;
  }

  if (truncated) {
    diag.debug("Custom dimension value exceeded size limit. Property value has been truncated.");
  }

  return result;
}
