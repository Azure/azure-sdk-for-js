// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  ATTR_CLIENT_ADDRESS,
  ATTR_CLIENT_PORT,
  ATTR_ERROR_TYPE,
  ATTR_EXCEPTION_MESSAGE,
  ATTR_EXCEPTION_STACKTRACE,
  ATTR_EXCEPTION_TYPE,
  ATTR_HTTP_REQUEST_METHOD,
  ATTR_HTTP_RESPONSE_STATUS_CODE,
  ATTR_HTTP_ROUTE,
  ATTR_NETWORK_LOCAL_ADDRESS,
  ATTR_NETWORK_LOCAL_PORT,
  ATTR_NETWORK_PEER_ADDRESS,
  ATTR_NETWORK_PEER_PORT,
  ATTR_NETWORK_PROTOCOL_NAME,
  ATTR_NETWORK_PROTOCOL_VERSION,
  ATTR_NETWORK_TRANSPORT,
  ATTR_RPC_STATUS_CODE,
  ATTR_RPC_SYSTEM_NAME,
  ATTR_SERVER_ADDRESS,
  ATTR_SERVER_PORT,
  ATTR_URL_FULL,
  ATTR_URL_PATH,
  ATTR_URL_QUERY,
  ATTR_URL_SCHEME,
  ATTR_USER_AGENT_ORIGINAL,
} from "@opentelemetry/semantic-conventions";
import type { ContextTagKeys } from "./generated/index.js";

/**
 * Azure Monitor envelope tags.
 * @internal
 */
export type Tags = { [key in ContextTagKeys]: string };
/**
 * Azure Monitor envelope property type.
 * @internal
 */
export type PropertyType = string | number | boolean | object | Array<PropertyType>;
/**
 * Azure Monitor envelope properties.
 * @internal
 */
export type Properties = Record<string, string>;
/**
 * Azure Monitor envelope links.
 * @internal
 */
export interface MSLink {
  operation_Id: string;
  id: string;
}
/**
 * Azure Monitor envelope measurements.
 * @internal
 */
export type Measurements = Record<string, number>;
/**
 * Exporter sender result.
 * @internal
 */
export type SenderResult = {
  statusCode: number | undefined;
  result: string;
  retryAfterMs?: number;
};

/**
 * Exporter persistent storage.
 * @internal
 */
export interface PersistentStorage {
  readonly isEnabled: boolean;
  shift(): Promise<unknown>;
  push(value: unknown[]): Promise<boolean>;
  /** Restore a dequeued batch or its retryable subset using the original batch's capacity. */
  restore(value: unknown[], originalValue?: unknown[]): Promise<boolean>;
  /** Release the capacity reserved by a completed replay. */
  release(value: unknown[]): void;
  cleanExpiredFiles(): Promise<void>;
  shutdown(): void;
}

/** @internal */
export interface StoragePartition {
  /** Outermost exporter-owned directory, above the shared routing root. */
  exporterRoot: string;
  root: string;
  name: string;
}

/**
 * Performance Counter OpenTelemetry compliant names.
 * @internal
 */
export enum OTelPerformanceCounterNames {
  PRIVATE_BYTES = "Private_Bytes",
  AVAILABLE_BYTES = "Available_Bytes",
  PROCESSOR_TIME = "Processor_Time",
  PROCESS_TIME_STANDARD = "Process_Time_Standard",
  REQUEST_RATE = "Request_Rate",
  REQUEST_DURATION = "Request_Execution_Time",
  PROCESS_TIME_NORMALIZED = "Process_Time_Normalized",
  EXCEPTION_RATE = "Exception_Rate",
}

/**
 * Breeze Performance Counter names.
 * @internal
 */
export enum BreezePerformanceCounterNames {
  PRIVATE_BYTES = "\\Process(??APP_WIN32_PROC??)\\Private Bytes",
  AVAILABLE_BYTES = "\\Memory\\Available Bytes",
  PROCESSOR_TIME = "\\Processor(_Total)\\% Processor Time",
  PROCESS_TIME_STANDARD = "\\Process(??APP_WIN32_PROC??)\\% Processor Time",
  REQUEST_RATE = "\\ASP.NET Applications(??APP_W3SVC_PROC??)\\Requests/Sec",
  REQUEST_DURATION = "\\ASP.NET Applications(??APP_W3SVC_PROC??)\\Request Execution Time",
  PROCESS_TIME_NORMALIZED = "\\Process(??APP_WIN32_PROC??)\\% Processor Time Normalized",
  EXCEPTION_RATE = "\\.NET CLR Exceptions(??APP_CLR_PROC??)\\# of Exceps Thrown / sec",
}

/**
 * Property Max Lengths
 * @internal
 */
export enum MaxPropertyLengths {
  NINE_BIT = 512,
  TEN_BIT = 1024,
  THIRTEEN_BIT = 8192,
  FIFTEEN_BIT = 32768,
  SIXTEEN_BIT = 65536,
  EIGHTEEN_BIT = 262144,
  TWENTY_TWO_BIT = 4194304,
}

/**
 * Experimental OpenTelemetry semantic convention values
 * @internal
 */
export enum experimentalOpenTelemetryValues {
  SYNTHETIC_TYPE = "user_agent.synthetic.type",
  ATTR_USER_HASH = "user.hash",
  ATTR_USER_ID = "user.id",
  ATTR_SERVER_SERVICE_NAME = "server.service.name",
  ATTR_MESSAGING_DESTINATION_NAME = "messaging.destination.name",
  ATTR_SESSION_ID = "session.id",
}

/**
 * Attributes not copied into custom dimensions.
 * @internal
 */
export const excludedSemanticAttributes = new Set<string>([
  ATTR_CLIENT_ADDRESS,
  ATTR_CLIENT_PORT,
  ATTR_SERVER_ADDRESS,
  ATTR_SERVER_PORT,
  ATTR_URL_FULL,
  ATTR_URL_PATH,
  ATTR_URL_QUERY,
  ATTR_URL_SCHEME,
  ATTR_ERROR_TYPE,
  ATTR_NETWORK_LOCAL_ADDRESS,
  ATTR_NETWORK_LOCAL_PORT,
  ATTR_NETWORK_PROTOCOL_NAME,
  ATTR_NETWORK_PEER_ADDRESS,
  ATTR_NETWORK_PEER_PORT,
  ATTR_NETWORK_PROTOCOL_VERSION,
  ATTR_NETWORK_TRANSPORT,
  ATTR_USER_AGENT_ORIGINAL,
  ATTR_HTTP_REQUEST_METHOD,
  ATTR_HTTP_RESPONSE_STATUS_CODE,
  ATTR_HTTP_ROUTE,
  ATTR_RPC_SYSTEM_NAME,
  ATTR_RPC_STATUS_CODE,
  ATTR_EXCEPTION_TYPE,
  ATTR_EXCEPTION_MESSAGE,
  ATTR_EXCEPTION_STACKTRACE,
  experimentalOpenTelemetryValues.ATTR_USER_ID,
  experimentalOpenTelemetryValues.ATTR_USER_HASH,
  experimentalOpenTelemetryValues.ATTR_SERVER_SERVICE_NAME,
  experimentalOpenTelemetryValues.ATTR_SESSION_ID,
  experimentalOpenTelemetryValues.SYNTHETIC_TYPE,
  // Removing legacy mappings must not start exporting old URLs, queries or user IDs as custom dimensions.
  "db.name",
  "db.operation",
  "db.statement",
  "db.system",
  "enduser.id",
  "enduser.pseudo.id",
  "exception.escaped",
  "http.client_ip",
  "http.flavor",
  "http.host",
  "http.method",
  "http.scheme",
  "http.status_code",
  "http.status_text",
  "http.target",
  "http.url",
  "http.user_agent",
  "net.host.ip",
  "net.host.name",
  "net.host.port",
  "net.peer.ip",
  "net.peer.name",
  "net.peer.port",
  "net.transport",
  "peer.service",
  "rpc.grpc.status_code",
  "rpc.system",
  "message_bus.destination",
  "peer.address",
]);

/**
 * Internal Microsoft attributes
 * @internal
 */
export const internalMicrosoftAttributes = ["_MS.ProcessedByMetricExtractors"];

/**
 * Microsoft-namespaced span attributes that are allowed through to
 * customDimensions despite the generic `microsoft.*` filter.
 * @internal
 */
export const allowedMicrosoftAttributes = [
  "microsoft.gen_ai.main_agent.name",
  "microsoft.gen_ai.main_agent.id",
  "microsoft.gen_ai.main_agent.version",
  "microsoft.gen_ai.main_agent.conversation_id",
];
