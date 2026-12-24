// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  ATTR_GEN_AI_EVALUATION_EXPLANATION,
  ATTR_GEN_AI_INPUT_MESSAGES,
  ATTR_GEN_AI_OUTPUT_MESSAGES,
  ATTR_GEN_AI_SYSTEM_INSTRUCTIONS,
  ATTR_GEN_AI_TOOL_CALL_ARGUMENTS,
  ATTR_GEN_AI_TOOL_CALL_RESULT,
  ATTR_GEN_AI_TOOL_DEFINITIONS,
} from "../semconv.js";

/**
 * Azure service API version.
 */
export enum ServiceApiVersion {
  /**
   * V2 Version
   */
  V2 = "2020-09-15_Preview",
}

/**
 * Operation Name attribute name.
 */
export const AI_OPERATION_NAME = "ai.operation.name";

/**
 * Default Breeze endpoint.
 * @internal
 */
export const DEFAULT_BREEZE_ENDPOINT = "https://dc.services.visualstudio.com";
/**
 * Default Breeze API version.
 * @internal
 */
export const DEFAULT_BREEZE_API_VERSION = ServiceApiVersion.V2;
/**
 * Default Live Metrics endpoint.
 * @internal
 */
export const DEFAULT_LIVEMETRICS_ENDPOINT = "https://rt.services.visualstudio.com";
/**
 * Default Live Metrics host.
 * @internal
 */
export const DEFAULT_LIVEMETRICS_HOST = "rt.services.visualstudio.com";
/**
 * Allowed domain suffixes for redirect targets. A 30x `Location` header is followed only when the
 * current ingestion host and the redirect target either match exactly or both live under trusted
 * Azure Monitor / Application Insights suffixes in the same cloud. This prevents an
 * attacker-controlled redirect from causing the bearer auth policy to attach a fresh AAD token (and
 * the telemetry body) to an unrelated host or a different sovereign cloud.
 * @internal
 */
export const ALLOWED_REDIRECT_DOMAIN_SUFFIX_GROUPS: readonly (readonly string[])[] = [
  [
    ".livediagnostics.monitor.azure.com",
    ".monitor.azure.com",
    ".services.visualstudio.com",
    ".applicationinsights.azure.com",
  ],
  [".monitor.azure.us", ".applicationinsights.azure.us"],
  [".monitor.azure.cn", ".applicationinsights.azure.cn"],
];

/**
 * Connection string environment variable name.
 * @internal
 */
export const ENV_CONNECTION_STRING = "APPLICATIONINSIGHTS_CONNECTION_STRING";
/**
 * Instrumentation key environment variable name.
 * @internal
 */
export const ENV_INSTRUMENTATION_KEY = "APPINSIGHTS_INSTRUMENTATIONKEY";
/**
 * Disable Statsbeat environment variable name.
 * @internal
 */
export const ENV_DISABLE_STATSBEAT = "APPLICATIONINSIGHTS_STATSBEAT_DISABLED";
/**
 * Legacy disable Statsbeat environment variable name.
 * @internal
 */
export const LEGACY_ENV_DISABLE_STATSBEAT = "APPLICATION_INSIGHTS_NO_STATSBEAT";
/**
 * Disable OpenTelemetry Resource Metric.
 * @internal
 */
export const ENV_OPENTELEMETRY_RESOURCE_METRIC_DISABLED =
  "APPLICATIONINSIGHTS_OPENTELEMETRY_RESOURCE_METRIC_DISABLED";
/**
 * OTLP Metrics Endpoint.
 * @internal
 */
export const ENV_OTLP_METRICS_ENDPOINT = "OTEL_EXPORTER_OTLP_METRICS_ENDPOINT";
/**
 * OTel Metrics Exporter.
 * @internal
 */
export const ENV_OTEL_METRICS_EXPORTER = "OTEL_METRICS_EXPORTER";
/**
 * Determine if exporter was initialized in an auto-attach scenario.
 * @internal
 */
export const ENV_AZURE_MONITOR_AUTO_ATTACH = "AZURE_MONITOR_AUTO_ATTACH";
/**
 * Determines if custom metrics should be sent to Breeze.
 * @internal
 */
export const ENV_APPLICATIONINSIGHTS_METRICS_TO_LOGANALYTICS_ENABLED =
  "APPLICATIONINSIGHTS_METRICS_TO_LOGANALYTICS_ENABLED";

/**
 * Checks if an environment variable is set to "true" (case-insensitive, trimmed).
 * @internal
 */
export function isEnvVarTrue(envVarName: string): boolean {
  return process.env[envVarName]?.trim().toLowerCase() === "true";
}

/**
 * REST error types for failed requests that can be retried.
 * @internal
 */
export enum RetriableRestErrorTypes {
  REQUEST_SEND_ERROR = "REQUEST_SEND_ERROR",
  DNS_LOOKUP_TIMEOUT = "EAI_AGAIN",
  CONNECTION_TIMEOUT = "ETIMEDOUT",
  SOCKET_TIMEOUT = "ESOCKETTIMEDOUT",
  CONNECTION_REFUSED = "ECONNREFUSED",
  CONNECTION_RESET = "ECONNRESET",
  DNS_LOOKUP_FAILED = "ENOTFOUND",
  FILE_NOT_FOUND = "ENOENT",
  BROKEN_PIPE = "EPIPE",
}

/**
 * The `name` an aborted/timed-out operation error carries. This value is fixed by the
 * WHATWG `DOMException` contract and mirrored by `@azure/abort-controller` and the
 * `@typespec/ts-http-runtime` transport (all set `error.name = "AbortError"`)
 * @internal
 */
export const ABORT_ERROR_NAME = "AbortError";
/**
 * Application Insights shim version.
 * @internal
 */
export const ENV_APPLICATIONINSIGHTS_SHIM_VERSION = "APPLICATION_INSIGHTS_SHIM_VERSION";
/**
 * Azure Monitor version prefix.
 * @internal
 */
export const ENV_AZURE_MONITOR_PREFIX = "AZURE_MONITOR_PREFIX";
/**
 * Azure Monitor Distro version.
 * @internal
 */
export const ENV_AZURE_MONITOR_DISTRO_VERSION = "AZURE_MONITOR_DISTRO_VERSION";
/**
 * Microsoft OpenTelemetry version.
 * @internal
 */
export const ENV_MICROSOFT_OPENTELEMETRY_VERSION = "MICROSOFT_OPENTELEMETRY_VERSION";

/**
 * Resource attribute used for Application Insights correlation when specified.
 * @internal
 */
export const APPLICATION_ID_RESOURCE_KEY = "microsoft.applicationId";

/**
 * Disables customer-facing SDK Stats metrics.
 * @internal
 */
export const ENV_DISABLE_SDKSTATS = "APPLICATIONINSIGHTS_SDKSTATS_DISABLED";

/**
 * Sets the export interval for customer-facing SDK Stats in seconds.
 * @internal
 */
export const ENV_APPLICATIONINSIGHTS_SDKSTATS_EXPORT_INTERVAL =
  "APPLICATIONINSIGHTS_SDKSTATS_EXPORT_INTERVAL";

/**
 * Enable verbose statsbeat logging and surfacing failures.
 * @internal
 */
export const ENV_APPLICATIONINSIGHTS_SDK_STATS_LOGGING = "APPLICATIONINSIGHTS_SDK_STATS_LOGGING";

/**
 * Comma-separated experimental feature names.
 * @internal
 */
export const ENV_APPLICATIONINSIGHTS_EXPERIMENTAL_FEATURES =
  "APPLICATIONINSIGHTS_EXPERIMENTAL_FEATURES";

/** Microsoft Entra audience for multi-endpoint exports only. @internal */
export const ENV_MULTI_ENDPOINT_AAD_AUDIENCE = "APPLICATIONINSIGHTS_MULTI_ENDPOINT_AAD_AUDIENCE";

/**
 * Gen AI message properties eligible for the opt-in 4 MiB limit.
 * @internal
 */
export const CUSTOM_DIMENSIONS_GENAI_MESSAGE_KEYS: ReadonlySet<string> = new Set([
  ATTR_GEN_AI_INPUT_MESSAGES,
  ATTR_GEN_AI_OUTPUT_MESSAGES,
]);

/**
 * Gen AI property keys that use a higher 256 KiB truncation limit for custom dimensions
 * instead of the standard 8 KiB limit.
 * @internal
 */
export const CUSTOM_DIMENSIONS_GENAI_KEYS: ReadonlySet<string> = new Set([
  ...CUSTOM_DIMENSIONS_GENAI_MESSAGE_KEYS,
  ATTR_GEN_AI_SYSTEM_INSTRUCTIONS,
  ATTR_GEN_AI_TOOL_DEFINITIONS,
  ATTR_GEN_AI_TOOL_CALL_ARGUMENTS,
  ATTR_GEN_AI_TOOL_CALL_RESULT,
  ATTR_GEN_AI_EVALUATION_EXPLANATION,
]);

/**
 * QuickPulse metric counter names.
 * @internal
 */
export enum QuickPulseCounter {
  // Memory
  COMMITTED_BYTES = "\\Memory\\Committed Bytes",

  // CPU
  PROCESSOR_TIME = "\\Processor(_Total)\\% Processor Time",

  // Request
  REQUEST_RATE = "\\ApplicationInsights\\Requests/Sec",
  REQUEST_FAILURE_RATE = "\\ApplicationInsights\\Requests Failed/Sec",
  REQUEST_DURATION = "\\ApplicationInsights\\Request Duration",

  // Dependency
  DEPENDENCY_RATE = "\\ApplicationInsights\\Dependency Calls/Sec",
  DEPENDENCY_FAILURE_RATE = "\\ApplicationInsights\\Dependency Calls Failed/Sec",
  DEPENDENCY_DURATION = "\\ApplicationInsights\\Dependency Call Duration",

  // Exception
  EXCEPTION_RATE = "\\ApplicationInsights\\Exceptions/Sec",
}

/**
 * Performance metric counter names.
 * @internal
 */
export enum PerformanceCounter {
  // Memory
  PRIVATE_BYTES = "\\Process(??APP_WIN32_PROC??)\\Private Bytes",
  AVAILABLE_BYTES = "\\Memory\\Available Bytes",

  // CPU
  PROCESSOR_TIME = "\\Processor(_Total)\\% Processor Time",
  PROCESS_TIME_STANDARD = "\\Process(??APP_WIN32_PROC??)\\% Processor Time",
  PROCESS_TIME_NORMALIZED = "\\Process(??APP_WIN32_PROC??)\\% Processor Time Normalized",

  // Requests
  REQUEST_RATE = "\\ASP.NET Applications(??APP_W3SVC_PROC??)\\Requests/Sec",
  REQUEST_DURATION = "\\ASP.NET Applications(??APP_W3SVC_PROC??)\\Request Execution Time",

  // Exception
  EXCEPTION_RATE = "\\.NET CLR Exceptions(??APP_CLR_PROC??)\\# of Exceps Thrown / sec",
  // I/O
  IO_RATE = "\\Process(??APP_WIN32_PROC??)\\IO Data Bytes/sec",
}

/**
 * Map a PerformanceCounter/QuickPulseCounter to a QuickPulseCounter. If no mapping exists, mapping is *undefined*
 * @internal
 */
export const PerformanceToQuickPulseCounter: { [key: string]: QuickPulseCounter } = {
  [PerformanceCounter.PROCESSOR_TIME]: QuickPulseCounter.PROCESSOR_TIME,
  [PerformanceCounter.REQUEST_RATE]: QuickPulseCounter.REQUEST_RATE,
  [PerformanceCounter.REQUEST_DURATION]: QuickPulseCounter.REQUEST_DURATION,

  // Remap quick pulse only counters
  [QuickPulseCounter.COMMITTED_BYTES]: QuickPulseCounter.COMMITTED_BYTES,
  [QuickPulseCounter.REQUEST_FAILURE_RATE]: QuickPulseCounter.REQUEST_FAILURE_RATE,
  [QuickPulseCounter.DEPENDENCY_RATE]: QuickPulseCounter.DEPENDENCY_RATE,
  [QuickPulseCounter.DEPENDENCY_FAILURE_RATE]: QuickPulseCounter.DEPENDENCY_FAILURE_RATE,
  [QuickPulseCounter.DEPENDENCY_DURATION]: QuickPulseCounter.DEPENDENCY_DURATION,
  [QuickPulseCounter.EXCEPTION_RATE]: QuickPulseCounter.EXCEPTION_RATE,
};

/**
 * QuickPulse document types.
 * @internal
 */
export type QuickPulseDocumentType =
  "Event" | "Exception" | "Trace" | "Metric" | "Request" | "RemoteDependency" | "Availability";
/**
 * QuickPulse telemetry types.
 * @internal
 */
export type QuickPulseType =
  | "EventTelemetryDocument"
  | "ExceptionTelemetryDocument"
  | "TraceTelemetryDocument"
  | "MetricTelemetryDocument"
  | "RequestTelemetryDocument"
  | "DependencyTelemetryDocument"
  | "AvailabilityTelemetryDocument";

/**
 * OneSettings control-plane hostname.
 *
 * OneSettings is the Azure Monitor control plane that lets the ingestion team dynamically toggle
 * SDK features (e.g. SDK stats) and swap ingestion endpoints at runtime.
 * @internal
 */
export const ONE_SETTINGS_CNAME = "https://settings.sdk.monitor.azure.com";
/**
 * OneSettings configuration (e1) endpoint — returns the full settings payload.
 * @internal
 */
export const ONE_SETTINGS_CONFIG_URL = ONE_SETTINGS_CNAME + "/AzMonSDKDynamicConfiguration";
/**
 * OneSettings change-detection (e2) endpoint — cheap ETag poll used to detect changes.
 * @internal
 */
export const ONE_SETTINGS_CHANGE_URL = ONE_SETTINGS_CNAME + "/AzMonSDKDynamicConfigurationChanges";
/**
 * Default refresh interval between OneSettings polls, in milliseconds (1 hour).
 * Milliseconds are used because JS timers (`setTimeout`) are millisecond-based.
 * @internal
 */
export const ONE_SETTINGS_DEFAULT_REFRESH_INTERVAL_MS = 3600 * 1000;
/**
 * Maximum refresh interval between OneSettings polls, in milliseconds (24 hours).
 * @internal
 */
export const ONE_SETTINGS_MAX_REFRESH_INTERVAL_MS = 24 * 60 * 60 * 1000;
/**
 * Base interval, in milliseconds, for exponential backoff after transient OneSettings errors.
 * @internal
 */
export const ONE_SETTINGS_BACKOFF_BASE_MS = 3600 * 1000;
/**
 * OneSettings feature key that gates internal SDK stats.
 * @internal
 */
export const ONE_SETTINGS_FEATURE_SDK_STATS = "FEATURE_SDK_STATS";
/**
 * OneSettings feature key that independently gates customer-facing SDK stats.
 * @internal
 */
export const ONE_SETTINGS_FEATURE_CUSTOMER_SDK_STATS = "FEATURE_CUSTOMER_SDK_STATS";
/**
 * OneSettings feature key that gates offline telemetry storage and replay.
 * @internal
 */
export const ONE_SETTINGS_FEATURE_LOCAL_STORAGE = "FEATURE_LOCAL_STORAGE";
/**
 * Namespace targeting sent with OneSettings requests to select the Node.js configuration bucket.
 * @internal
 */
export const ONE_SETTINGS_NODEJS_TARGETING: Readonly<Record<string, string>> = {
  namespaces: "nodejs",
};
/**
 * HTTP status codes for which a failed OneSettings request should be retried with backoff.
 * @internal
 */
export const ONE_SETTINGS_RETRYABLE_STATUS_CODES: readonly number[] = [
  401, // Unauthorized
  403, // Forbidden
  408, // Request Timeout
  429, // Too Many Requests
  500, // Internal Server Error
  502, // Bad Gateway
  503, // Service Unavailable
  504, // Gateway Timeout
];
