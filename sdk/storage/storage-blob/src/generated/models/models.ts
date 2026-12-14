// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/*
 * This file contains only generated model types and their (de)serializers.
 * Disable the following rules for internal models with '_' prefix and deserializers which require 'any' for raw JSON input.
 */
/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { FileContents } from "../static-helpers/multipartHelpers.js";
import { serializeRecord } from "../static-helpers/serialization/serialize-record.js";
import {
  XmlPropertyMetadata,
  XmlPropertyDeserializeMetadata,
  serializeToXml,
  deserializeFromXml,
  deserializeXmlObject,
  XmlSerializedObject,
} from "../static-helpers/serialization/xml-helpers.js";
import { NodeReadableStream } from "@azure/core-rest-pipeline";
import { uint8ArrayToString, stringToUint8Array } from "@azure/core-util";

/** The blob service properties. */
export interface BlobServiceProperties {
  /** The logging properties. */
  blobAnalyticsLogging?: Logging;
  /** The hour metrics properties. */
  hourMetrics?: Metrics;
  /** The minute metrics properties. */
  minuteMetrics?: Metrics;
  /** The CORS properties. */
  cors?: CorsRule[];
  /** The default service version. */
  defaultServiceVersion?: string;
  /** The delete retention policy. */
  deleteRetentionPolicy?: RetentionPolicy;
  /** The static website properties. */
  staticWebsite?: StaticWebsite;
}

export function blobServicePropertiesSerializer(item: BlobServiceProperties): any {
  return {
    blobAnalyticsLogging: !item["blobAnalyticsLogging"]
      ? item["blobAnalyticsLogging"]
      : loggingSerializer(item["blobAnalyticsLogging"]),
    hourMetrics: !item["hourMetrics"]
      ? item["hourMetrics"]
      : metricsSerializer(item["hourMetrics"]),
    minuteMetrics: !item["minuteMetrics"]
      ? item["minuteMetrics"]
      : metricsSerializer(item["minuteMetrics"]),
    cors: !item["cors"] ? item["cors"] : corsRuleArraySerializer(item["cors"]),
    defaultServiceVersion: item["defaultServiceVersion"],
    deleteRetentionPolicy: !item["deleteRetentionPolicy"]
      ? item["deleteRetentionPolicy"]
      : retentionPolicySerializer(item["deleteRetentionPolicy"]),
    staticWebsite: !item["staticWebsite"]
      ? item["staticWebsite"]
      : staticWebsiteSerializer(item["staticWebsite"]),
  };
}

export function blobServicePropertiesDeserializer(item: any): BlobServiceProperties {
  return {
    blobAnalyticsLogging: !item["blobAnalyticsLogging"]
      ? item["blobAnalyticsLogging"]
      : loggingDeserializer(item["blobAnalyticsLogging"]),
    hourMetrics: !item["hourMetrics"]
      ? item["hourMetrics"]
      : metricsDeserializer(item["hourMetrics"]),
    minuteMetrics: !item["minuteMetrics"]
      ? item["minuteMetrics"]
      : metricsDeserializer(item["minuteMetrics"]),
    cors: !item["cors"] ? item["cors"] : corsRuleArrayDeserializer(item["cors"]),
    defaultServiceVersion: item["defaultServiceVersion"],
    deleteRetentionPolicy: !item["deleteRetentionPolicy"]
      ? item["deleteRetentionPolicy"]
      : retentionPolicyDeserializer(item["deleteRetentionPolicy"]),
    staticWebsite: !item["staticWebsite"]
      ? item["staticWebsite"]
      : staticWebsiteDeserializer(item["staticWebsite"]),
  };
}

export function blobServicePropertiesXmlSerializer(item: BlobServiceProperties): string {
  const properties: XmlPropertyMetadata[] = [
    {
      propertyName: "blobAnalyticsLogging",
      xmlOptions: { name: "Logging" },
      type: "object",
      serializer: loggingXmlObjectSerializer,
    },
    {
      propertyName: "hourMetrics",
      xmlOptions: { name: "HourMetrics" },
      type: "object",
      serializer: metricsXmlObjectSerializer,
    },
    {
      propertyName: "minuteMetrics",
      xmlOptions: { name: "MinuteMetrics" },
      type: "object",
      serializer: metricsXmlObjectSerializer,
    },
    {
      propertyName: "cors",
      xmlOptions: { name: "Cors", itemsName: "CorsRule" },
      type: "array",
      serializer: corsRuleXmlObjectSerializer,
    },
    {
      propertyName: "defaultServiceVersion",
      xmlOptions: { name: "DefaultServiceVersion" },
      type: "primitive",
    },
    {
      propertyName: "deleteRetentionPolicy",
      xmlOptions: { name: "DeleteRetentionPolicy" },
      type: "object",
      serializer: retentionPolicyXmlObjectSerializer,
    },
    {
      propertyName: "staticWebsite",
      xmlOptions: { name: "StaticWebsite" },
      type: "object",
      serializer: staticWebsiteXmlObjectSerializer,
    },
  ];
  return serializeToXml(item, properties, "StorageServiceProperties");
}

export function blobServicePropertiesXmlDeserializer(xmlString: string): BlobServiceProperties {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "blobAnalyticsLogging",
      xmlOptions: { name: "Logging" },
      type: "object",
      deserializer: loggingXmlObjectDeserializer,
    },
    {
      propertyName: "hourMetrics",
      xmlOptions: { name: "HourMetrics" },
      type: "object",
      deserializer: metricsXmlObjectDeserializer,
    },
    {
      propertyName: "minuteMetrics",
      xmlOptions: { name: "MinuteMetrics" },
      type: "object",
      deserializer: metricsXmlObjectDeserializer,
    },
    {
      propertyName: "cors",
      xmlOptions: { name: "Cors", itemsName: "CorsRule" },
      type: "array",
      deserializer: corsRuleXmlObjectDeserializer,
    },
    {
      propertyName: "defaultServiceVersion",
      xmlOptions: { name: "DefaultServiceVersion" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "deleteRetentionPolicy",
      xmlOptions: { name: "DeleteRetentionPolicy" },
      type: "object",
      deserializer: retentionPolicyXmlObjectDeserializer,
    },
    {
      propertyName: "staticWebsite",
      xmlOptions: { name: "StaticWebsite" },
      type: "object",
      deserializer: staticWebsiteXmlObjectDeserializer,
    },
  ];
  return deserializeFromXml<BlobServiceProperties>(
    xmlString,
    properties,
    "StorageServiceProperties",
  );
}

/** Azure Analytics logging settings. */
export interface Logging {
  /** The version of the logging properties. */
  version: string;
  /** Whether delete operation is logged. */
  deleteProperty: boolean;
  /** Whether read operation is logged. */
  read: boolean;
  /** Whether write operation is logged. */
  write: boolean;
  /** The retention policy of the logs. */
  retentionPolicy: RetentionPolicy;
}

export function loggingSerializer(item: Logging): any {
  return {
    version: item["version"],
    deleteProperty: item["deleteProperty"],
    read: item["read"],
    write: item["write"],
    retentionPolicy: retentionPolicySerializer(item["retentionPolicy"]),
  };
}

export function loggingDeserializer(item: any): Logging {
  return {
    version: item["version"],
    deleteProperty: item["deleteProperty"],
    read: item["read"],
    write: item["write"],
    retentionPolicy: retentionPolicyDeserializer(item["retentionPolicy"]),
  };
}

export function loggingXmlSerializer(item: Logging): string {
  const properties: XmlPropertyMetadata[] = [
    { propertyName: "version", xmlOptions: { name: "Version" }, type: "primitive" },
    { propertyName: "deleteProperty", xmlOptions: { name: "Delete" }, type: "primitive" },
    { propertyName: "read", xmlOptions: { name: "Read" }, type: "primitive" },
    { propertyName: "write", xmlOptions: { name: "Write" }, type: "primitive" },
    {
      propertyName: "retentionPolicy",
      xmlOptions: { name: "RetentionPolicy" },
      type: "object",
      serializer: retentionPolicyXmlObjectSerializer,
    },
  ];
  return serializeToXml(item, properties, "Logging");
}

export function loggingXmlDeserializer(xmlString: string): Logging {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "version",
      xmlOptions: { name: "Version" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "deleteProperty",
      xmlOptions: { name: "Delete" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "read",
      xmlOptions: { name: "Read" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "write",
      xmlOptions: { name: "Write" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "retentionPolicy",
      xmlOptions: { name: "RetentionPolicy" },
      type: "object",
      deserializer: retentionPolicyXmlObjectDeserializer,
    },
  ];
  return deserializeFromXml<Logging>(xmlString, properties, "Logging");
}

export function loggingXmlObjectSerializer(item: Logging): XmlSerializedObject {
  return {
    Version: item["version"],
    Delete: item["deleteProperty"],
    Read: item["read"],
    Write: item["write"],
    RetentionPolicy:
      item["retentionPolicy"] !== undefined
        ? retentionPolicyXmlObjectSerializer(item["retentionPolicy"])
        : undefined,
  };
}

export function loggingXmlObjectDeserializer(xmlObject: Record<string, unknown>): Logging {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "version",
      xmlOptions: { name: "Version" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "deleteProperty",
      xmlOptions: { name: "Delete" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "read",
      xmlOptions: { name: "Read" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "write",
      xmlOptions: { name: "Write" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "retentionPolicy",
      xmlOptions: { name: "RetentionPolicy" },
      type: "object",
      deserializer: retentionPolicyXmlObjectDeserializer,
    },
  ];
  return deserializeXmlObject<Logging>(xmlObject, properties);
}

/** The retention policy. */
export interface RetentionPolicy {
  /** Whether the policy is enabled. */
  enabled: boolean;
  /** The number of days to retain the logs. */
  days?: number;
}

export function retentionPolicySerializer(item: RetentionPolicy): any {
  return { enabled: item["enabled"], days: item["days"] };
}

export function retentionPolicyDeserializer(item: any): RetentionPolicy {
  return {
    enabled: item["enabled"],
    days: item["days"],
  };
}

export function retentionPolicyXmlSerializer(item: RetentionPolicy): string {
  const properties: XmlPropertyMetadata[] = [
    { propertyName: "enabled", xmlOptions: { name: "Enabled" }, type: "primitive" },
    { propertyName: "days", xmlOptions: { name: "Days" }, type: "primitive" },
  ];
  return serializeToXml(item, properties, "RetentionPolicy");
}

export function retentionPolicyXmlDeserializer(xmlString: string): RetentionPolicy {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "enabled",
      xmlOptions: { name: "Enabled" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "days",
      xmlOptions: { name: "Days" },
      type: "primitive",
      primitiveSubtype: "number",
    },
  ];
  return deserializeFromXml<RetentionPolicy>(xmlString, properties, "RetentionPolicy");
}

export function retentionPolicyXmlObjectSerializer(item: RetentionPolicy): XmlSerializedObject {
  return { Enabled: item["enabled"], Days: item["days"] };
}

export function retentionPolicyXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): RetentionPolicy {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "enabled",
      xmlOptions: { name: "Enabled" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "days",
      xmlOptions: { name: "Days" },
      type: "primitive",
      primitiveSubtype: "number",
    },
  ];
  return deserializeXmlObject<RetentionPolicy>(xmlObject, properties);
}

/** The metrics properties. */
export interface Metrics {
  /** The version of the metrics properties. */
  version?: string;
  /** Whether the metrics are enabled. */
  enabled: boolean;
  /** Whether to include API in the metrics. */
  includeAPIs?: boolean;
  /** The retention policy of the metrics. */
  retentionPolicy?: RetentionPolicy;
}

export function metricsSerializer(item: Metrics): any {
  return {
    version: item["version"],
    enabled: item["enabled"],
    includeAPIs: item["includeAPIs"],
    retentionPolicy: !item["retentionPolicy"]
      ? item["retentionPolicy"]
      : retentionPolicySerializer(item["retentionPolicy"]),
  };
}

export function metricsDeserializer(item: any): Metrics {
  return {
    version: item["version"],
    enabled: item["enabled"],
    includeAPIs: item["includeAPIs"],
    retentionPolicy: !item["retentionPolicy"]
      ? item["retentionPolicy"]
      : retentionPolicyDeserializer(item["retentionPolicy"]),
  };
}

export function metricsXmlSerializer(item: Metrics): string {
  const properties: XmlPropertyMetadata[] = [
    { propertyName: "version", xmlOptions: { name: "Version" }, type: "primitive" },
    { propertyName: "enabled", xmlOptions: { name: "Enabled" }, type: "primitive" },
    { propertyName: "includeAPIs", xmlOptions: { name: "IncludeAPIs" }, type: "primitive" },
    {
      propertyName: "retentionPolicy",
      xmlOptions: { name: "RetentionPolicy" },
      type: "object",
      serializer: retentionPolicyXmlObjectSerializer,
    },
  ];
  return serializeToXml(item, properties, "Metrics");
}

export function metricsXmlDeserializer(xmlString: string): Metrics {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "version",
      xmlOptions: { name: "Version" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "enabled",
      xmlOptions: { name: "Enabled" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "includeAPIs",
      xmlOptions: { name: "IncludeAPIs" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "retentionPolicy",
      xmlOptions: { name: "RetentionPolicy" },
      type: "object",
      deserializer: retentionPolicyXmlObjectDeserializer,
    },
  ];
  return deserializeFromXml<Metrics>(xmlString, properties, "Metrics");
}

export function metricsXmlObjectSerializer(item: Metrics): XmlSerializedObject {
  return {
    Version: item["version"],
    Enabled: item["enabled"],
    IncludeAPIs: item["includeAPIs"],
    RetentionPolicy:
      item["retentionPolicy"] !== undefined
        ? retentionPolicyXmlObjectSerializer(item["retentionPolicy"])
        : undefined,
  };
}

export function metricsXmlObjectDeserializer(xmlObject: Record<string, unknown>): Metrics {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "version",
      xmlOptions: { name: "Version" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "enabled",
      xmlOptions: { name: "Enabled" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "includeAPIs",
      xmlOptions: { name: "IncludeAPIs" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "retentionPolicy",
      xmlOptions: { name: "RetentionPolicy" },
      type: "object",
      deserializer: retentionPolicyXmlObjectDeserializer,
    },
  ];
  return deserializeXmlObject<Metrics>(xmlObject, properties);
}

export function corsRuleArraySerializer(result: Array<CorsRule>): any[] {
  return result.map((item) => {
    return corsRuleSerializer(item);
  });
}

export function corsRuleArrayDeserializer(result: Array<CorsRule>): any[] {
  return result.map((item) => {
    return corsRuleDeserializer(item);
  });
}

/** A Cross-Origin Resource Sharing (CORS) rule. */
export interface CorsRule {
  /** The allowed origins. */
  allowedOrigins: string;
  /** The allowed methods. */
  allowedMethods: string;
  /** The allowed headers. */
  allowedHeaders: string;
  /** The exposed headers. */
  exposedHeaders: string;
  /** The maximum age in seconds. */
  maxAgeInSeconds: number;
}

export function corsRuleSerializer(item: CorsRule): any {
  return {
    allowedOrigins: item["allowedOrigins"],
    allowedMethods: item["allowedMethods"],
    allowedHeaders: item["allowedHeaders"],
    exposedHeaders: item["exposedHeaders"],
    maxAgeInSeconds: item["maxAgeInSeconds"],
  };
}

export function corsRuleDeserializer(item: any): CorsRule {
  return {
    allowedOrigins: item["allowedOrigins"],
    allowedMethods: item["allowedMethods"],
    allowedHeaders: item["allowedHeaders"],
    exposedHeaders: item["exposedHeaders"],
    maxAgeInSeconds: item["maxAgeInSeconds"],
  };
}

export function corsRuleXmlSerializer(item: CorsRule): string {
  const properties: XmlPropertyMetadata[] = [
    { propertyName: "allowedOrigins", xmlOptions: { name: "AllowedOrigins" }, type: "primitive" },
    { propertyName: "allowedMethods", xmlOptions: { name: "AllowedMethods" }, type: "primitive" },
    { propertyName: "allowedHeaders", xmlOptions: { name: "AllowedHeaders" }, type: "primitive" },
    { propertyName: "exposedHeaders", xmlOptions: { name: "ExposedHeaders" }, type: "primitive" },
    { propertyName: "maxAgeInSeconds", xmlOptions: { name: "MaxAgeInSeconds" }, type: "primitive" },
  ];
  return serializeToXml(item, properties, "CorsRule");
}

export function corsRuleXmlDeserializer(xmlString: string): CorsRule {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "allowedOrigins",
      xmlOptions: { name: "AllowedOrigins" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "allowedMethods",
      xmlOptions: { name: "AllowedMethods" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "allowedHeaders",
      xmlOptions: { name: "AllowedHeaders" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "exposedHeaders",
      xmlOptions: { name: "ExposedHeaders" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "maxAgeInSeconds",
      xmlOptions: { name: "MaxAgeInSeconds" },
      type: "primitive",
      primitiveSubtype: "number",
    },
  ];
  return deserializeFromXml<CorsRule>(xmlString, properties, "CorsRule");
}

export function corsRuleXmlObjectSerializer(item: CorsRule): XmlSerializedObject {
  return {
    AllowedOrigins: item["allowedOrigins"],
    AllowedMethods: item["allowedMethods"],
    AllowedHeaders: item["allowedHeaders"],
    ExposedHeaders: item["exposedHeaders"],
    MaxAgeInSeconds: item["maxAgeInSeconds"],
  };
}

export function corsRuleXmlObjectDeserializer(xmlObject: Record<string, unknown>): CorsRule {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "allowedOrigins",
      xmlOptions: { name: "AllowedOrigins" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "allowedMethods",
      xmlOptions: { name: "AllowedMethods" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "allowedHeaders",
      xmlOptions: { name: "AllowedHeaders" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "exposedHeaders",
      xmlOptions: { name: "ExposedHeaders" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "maxAgeInSeconds",
      xmlOptions: { name: "MaxAgeInSeconds" },
      type: "primitive",
      primitiveSubtype: "number",
    },
  ];
  return deserializeXmlObject<CorsRule>(xmlObject, properties);
}

/** The properties that enable an account to host a static website. */
export interface StaticWebsite {
  /** Indicates whether this account is hosting a static website. */
  enabled: boolean;
  /** The index document. */
  indexDocument?: string;
  /** The error document. */
  errorDocument404Path?: string;
  /** Absolute path of the default index page. */
  defaultIndexDocumentPath?: string;
}

export function staticWebsiteSerializer(item: StaticWebsite): any {
  return {
    enabled: item["enabled"],
    indexDocument: item["indexDocument"],
    errorDocument404Path: item["errorDocument404Path"],
    defaultIndexDocumentPath: item["defaultIndexDocumentPath"],
  };
}

export function staticWebsiteDeserializer(item: any): StaticWebsite {
  return {
    enabled: item["enabled"],
    indexDocument: item["indexDocument"],
    errorDocument404Path: item["errorDocument404Path"],
    defaultIndexDocumentPath: item["defaultIndexDocumentPath"],
  };
}

export function staticWebsiteXmlSerializer(item: StaticWebsite): string {
  const properties: XmlPropertyMetadata[] = [
    { propertyName: "enabled", xmlOptions: { name: "Enabled" }, type: "primitive" },
    { propertyName: "indexDocument", xmlOptions: { name: "IndexDocument" }, type: "primitive" },
    {
      propertyName: "errorDocument404Path",
      xmlOptions: { name: "ErrorDocument404Path" },
      type: "primitive",
    },
    {
      propertyName: "defaultIndexDocumentPath",
      xmlOptions: { name: "DefaultIndexDocumentPath" },
      type: "primitive",
    },
  ];
  return serializeToXml(item, properties, "StaticWebsite");
}

export function staticWebsiteXmlDeserializer(xmlString: string): StaticWebsite {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "enabled",
      xmlOptions: { name: "Enabled" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "indexDocument",
      xmlOptions: { name: "IndexDocument" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "errorDocument404Path",
      xmlOptions: { name: "ErrorDocument404Path" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "defaultIndexDocumentPath",
      xmlOptions: { name: "DefaultIndexDocumentPath" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeFromXml<StaticWebsite>(xmlString, properties, "StaticWebsite");
}

export function staticWebsiteXmlObjectSerializer(item: StaticWebsite): XmlSerializedObject {
  return {
    Enabled: item["enabled"],
    IndexDocument: item["indexDocument"],
    ErrorDocument404Path: item["errorDocument404Path"],
    DefaultIndexDocumentPath: item["defaultIndexDocumentPath"],
  };
}

export function staticWebsiteXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): StaticWebsite {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "enabled",
      xmlOptions: { name: "Enabled" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "indexDocument",
      xmlOptions: { name: "IndexDocument" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "errorDocument404Path",
      xmlOptions: { name: "ErrorDocument404Path" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "defaultIndexDocumentPath",
      xmlOptions: { name: "DefaultIndexDocumentPath" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeXmlObject<StaticWebsite>(xmlObject, properties);
}

/**
 * The error response.
 *
 * This defines the wire format only. Language SDKs wrap this in idiomatic error types.
 */
export interface ErrorModel {
  /** The error code. */
  code?: StorageErrorCode;
  /** The error message. */
  message?: string;
  /** The copy source status code. */
  copySourceStatusCode?: number;
  /** The copy source error code. */
  copySourceErrorCode?: string;
  /** The copy source error message. */
  copySourceErrorMessage?: string;
  errorCode?: string;
}

export function errorDeserializer(item: any): ErrorModel {
  return {
    code: item["code"],
    message: item["message"],
    copySourceStatusCode: item["copySourceStatusCode"],
    copySourceErrorCode: item["copySourceErrorCode"],
    copySourceErrorMessage: item["copySourceErrorMessage"],
  };
}

export function errorXmlDeserializer(xmlString: string): ErrorModel {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "code",
      xmlOptions: { name: "Code" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "message",
      xmlOptions: { name: "Message" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "copySourceStatusCode",
      xmlOptions: { name: "CopySourceStatusCode" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "copySourceErrorCode",
      xmlOptions: { name: "CopySourceErrorCode" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "copySourceErrorMessage",
      xmlOptions: { name: "CopySourceErrorMessage" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeFromXml<ErrorModel>(xmlString, properties, "Error", undefined, undefined, {
    propertyName: "additionalProperties",
    excludeNames: [
      "Code",
      "Message",
      "CopySourceStatusCode",
      "CopySourceErrorCode",
      "CopySourceErrorMessage",
    ],
  });
}

/** Error codes returned by the Azure Blob Storage service. */
export type StorageErrorCode =
  | "AccountAlreadyExists"
  | "AccountBeingCreated"
  | "AccountIsDisabled"
  | "AuthenticationFailed"
  | "AuthorizationFailure"
  | "BlobAccessPointConfigurationNameNotFound"
  | "BlobAccessPointConfigurationUniqueIdMismatch"
  | "ConditionHeadersNotSupported"
  | "ConditionNotMet"
  | "EmptyMetadataKey"
  | "IncrementalCopyOfEarlierSnapshotNotAllowed"
  | "InsufficientAccountPermissions"
  | "InternalError"
  | "InvalidAuthenticationInfo"
  | "InvalidHeaderValue"
  | "InvalidHttpVerb"
  | "InvalidInput"
  | "InvalidMd5"
  | "InvalidMetadata"
  | "InvalidQueryParameterValue"
  | "InvalidRange"
  | "InvalidRequestUrl"
  | "InvalidResourceName"
  | "InvalidUri"
  | "InvalidXmlDocument"
  | "InvalidXmlNodeValue"
  | "Md5Mismatch"
  | "MetadataTooLarge"
  | "MissingContentLengthHeader"
  | "MissingRequiredXmlNode"
  | "MissingRequiredHeader"
  | "MissingRequiredQueryParameter"
  | "MultipleConditionHeadersNotSupported"
  | "NoAuthenticationInformation"
  | "OperationNotSupportedForBlobAccessPoint"
  | "OperationTimedOut"
  | "OutOfRangeInput"
  | "OutOfRangeQueryParameterValue"
  | "RequestBodyTooLarge"
  | "ResourceTypeMismatch"
  | "RequestUrlFailedToParse"
  | "ResourceAlreadyExists"
  | "ResourceNotFound"
  | "ServerBusy"
  | "UnsupportedHeader"
  | "UnsupportedXmlNode"
  | "UnsupportedQueryParameter"
  | "UnsupportedHttpVerb"
  | "AppendPositionConditionNotMet"
  | "BlobAlreadyExists"
  | "BlobImmutableDueToPolicy"
  | "BlobNotFound"
  | "BlobOverwritten"
  | "BlobTierInadequateForContentLength"
  | "BlobUsesCustomerSpecifiedEncryption"
  | "BlockCountExceedsLimit"
  | "BlockListTooLong"
  | "CannotChangeToLowerTier"
  | "CannotVerifyCopySource"
  | "ContainerAlreadyExists"
  | "ContainerBeingDeleted"
  | "ContainerDisabled"
  | "ContainerNotFound"
  | "ContentLengthLargerThanTierLimit"
  | "CopyAcrossAccountsNotSupported"
  | "CopyIdMismatch"
  | "FeatureVersionMismatch"
  | "FeatureNotEnabled"
  | "IncrementalCopyBlobMismatch"
  | "IncrementalCopyOfEarlierVersionSnapshotNotAllowed"
  | "IncrementalCopySourceMustBeSnapshot"
  | "InfiniteLeaseDurationRequired"
  | "InvalidBlobOrBlock"
  | "InvalidBlobTier"
  | "InvalidBlobType"
  | "InvalidBlockId"
  | "InvalidBlockList"
  | "InvalidOperation"
  | "InvalidPageRange"
  | "InvalidSourceBlobType"
  | "InvalidSourceBlobUrl"
  | "InvalidVersionForPageBlobOperation"
  | "LeaseAlreadyPresent"
  | "LeaseAlreadyBroken"
  | "LeaseIdMismatchWithBlobOperation"
  | "LeaseIdMismatchWithContainerOperation"
  | "LeaseIdMismatchWithLeaseOperation"
  | "LeaseIdMissing"
  | "LeaseIsBreakingAndCannotBeAcquired"
  | "LeaseIsBreakingAndCannotBeChanged"
  | "LeaseIsBrokenAndCannotBeRenewed"
  | "LeaseLost"
  | "LeaseNotPresentWithBlobOperation"
  | "LeaseNotPresentWithContainerOperation"
  | "LeaseNotPresentWithLeaseOperation"
  | "MaxBlobSizeConditionNotMet"
  | "NoPendingCopyOperation"
  | "OperationNotAllowedOnIncrementalCopyBlob"
  | "PendingCopyOperation"
  | "PreviousSnapshotNotFound"
  | "PreviousSnapshotOperationNotSupported"
  | "PreviousSnapshotCannotBeNewer"
  | "SequenceNumberConditionNotMet"
  | "SequenceNumberIncrementTooLarge"
  | "SnapshotCountExceeded"
  | "SnapshotOperationRateExceeded"
  | "SnapshotsPresent"
  | "SourceConditionNotMet"
  | "SystemInUse"
  | "TargetConditionNotMet"
  | "UnauthorizedBlobOverwrite"
  | "BlobBeingRehydrated"
  | "BlobArchived"
  | "BlobNotArchived"
  | "AuthorizationSourceIPMismatch"
  | "AuthorizationProtocolMismatch"
  | "AuthorizationPermissionMismatch"
  | "AuthorizationServiceMismatch"
  | "AuthorizationResourceTypeMismatch"
  | "BlobAccessTierNotSupportedForAccountType";

/** Stats for the storage service. */
export interface StorageServiceStats {
  /** The geo-replication stats. */
  geoReplication?: GeoReplication;
}

export function storageServiceStatsDeserializer(item: any): StorageServiceStats {
  return {
    geoReplication: !item["geoReplication"]
      ? item["geoReplication"]
      : geoReplicationDeserializer(item["geoReplication"]),
  };
}

export function storageServiceStatsXmlDeserializer(xmlString: string): StorageServiceStats {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "geoReplication",
      xmlOptions: { name: "GeoReplication" },
      type: "object",
      deserializer: geoReplicationXmlObjectDeserializer,
    },
  ];
  return deserializeFromXml<StorageServiceStats>(xmlString, properties, "StorageServiceStats");
}

/** Geo-replication information for the secondary storage service. */
export interface GeoReplication {
  /** The status of the secondary location. */
  status: GeoReplicationStatusType;
  /** A date-time value that indicates where all primary writes preceding this value are guaranteed to be available for read operations at the secondary. Primary writes after this point in time may or may not be available for reads. */
  lastSyncOn: Date;
}

export function geoReplicationDeserializer(item: any): GeoReplication {
  return {
    status: item["status"],
    lastSyncOn: new Date(item["lastSyncOn"]),
  };
}

export function geoReplicationXmlDeserializer(xmlString: string): GeoReplication {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "status",
      xmlOptions: { name: "Status" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "lastSyncOn",
      xmlOptions: { name: "LastSyncTime" },
      type: "date",
      dateEncoding: "rfc7231",
    },
  ];
  return deserializeFromXml<GeoReplication>(xmlString, properties, "GeoReplication");
}

export function geoReplicationXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): GeoReplication {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "status",
      xmlOptions: { name: "Status" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "lastSyncOn",
      xmlOptions: { name: "LastSyncTime" },
      type: "date",
      dateEncoding: "rfc7231",
    },
  ];
  return deserializeXmlObject<GeoReplication>(xmlObject, properties);
}

/** The geo-replication status. */
export type GeoReplicationStatusType = "live" | "bootstrap" | "unavailable";

/** The result of the List Containers API. */
export interface ListContainersSegmentResponse {
  /** The service endpoint. */
  serviceEndpoint: string;
  /** The prefix of the containers. */
  prefix?: string;
  /** An opaque string value that identifies the portion of the result set returned with this operation. */
  marker?: string;
  /** The maximum number of containers to be returned with this operation. */
  maxPageSize?: number;
  /** The list of containers. */
  containerItems: ContainerItem[];
  /** An opaque string value that identifies the portion of the result set to be returned with the next operation. Use this value in the next request to continue the listing operation. */
  continuationToken?: string;
}

export function listContainersSegmentResponseDeserializer(
  item: any,
): ListContainersSegmentResponse {
  return {
    serviceEndpoint: item["serviceEndpoint"],
    prefix: item["prefix"],
    marker: item["marker"],
    maxPageSize: item["maxPageSize"],
    containerItems: containerItemArrayDeserializer(item["containerItems"]),
    continuationToken: item["continuationToken"],
  };
}

export function listContainersSegmentResponseXmlDeserializer(
  xmlString: string,
): ListContainersSegmentResponse {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "serviceEndpoint",
      xmlOptions: { name: "ServiceEndpoint", attribute: true },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "prefix",
      xmlOptions: { name: "Prefix" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "marker",
      xmlOptions: { name: "Marker" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "maxPageSize",
      xmlOptions: { name: "MaxResults" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "containerItems",
      xmlOptions: { name: "Containers", itemsName: "Container" },
      type: "array",
      deserializer: containerItemXmlObjectDeserializer,
    },
    {
      propertyName: "continuationToken",
      xmlOptions: { name: "NextMarker" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeFromXml<ListContainersSegmentResponse>(
    xmlString,
    properties,
    "EnumerationResults",
  );
}

export function containerItemArrayDeserializer(result: Array<ContainerItem>): any[] {
  return result.map((item) => {
    return containerItemDeserializer(item);
  });
}

/** Represents a container. */
export interface ContainerItem {
  /** The name of the container. */
  name: string;
  /** Whether the container is soft-deleted. */
  deleted?: boolean;
  /** The version of the container. */
  version?: string;
  /** The properties of the container. */
  properties: ContainerProperties;
  /** The metadata of the container. */
  metadata?: Record<string, string>;
}

export function containerItemDeserializer(item: any): ContainerItem {
  return {
    name: item["name"],
    deleted: item["deleted"],
    version: item["version"],
    properties: containerPropertiesDeserializer(item["properties"]),
    metadata: !item["metadata"]
      ? item["metadata"]
      : Object.fromEntries(Object.entries(item["metadata"]).map(([k, p]: [string, any]) => [k, p])),
  };
}

export function containerItemXmlDeserializer(xmlString: string): ContainerItem {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "name",
      xmlOptions: { name: "Name" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "deleted",
      xmlOptions: { name: "Deleted" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "version",
      xmlOptions: { name: "Version" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "properties",
      xmlOptions: { name: "Properties" },
      type: "object",
      deserializer: containerPropertiesXmlObjectDeserializer,
    },
    { propertyName: "metadata", xmlOptions: { name: "Metadata" }, type: "dict" },
  ];
  return deserializeFromXml<ContainerItem>(xmlString, properties, "Container");
}

export function containerItemXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): ContainerItem {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "name",
      xmlOptions: { name: "Name" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "deleted",
      xmlOptions: { name: "Deleted" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "version",
      xmlOptions: { name: "Version" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "properties",
      xmlOptions: { name: "Properties" },
      type: "object",
      deserializer: containerPropertiesXmlObjectDeserializer,
    },
    { propertyName: "metadata", xmlOptions: { name: "Metadata" }, type: "dict" },
  ];
  return deserializeXmlObject<ContainerItem>(xmlObject, properties);
}

/** The properties of a container. */
export interface ContainerProperties {
  /** The date-time that the container was last modified. */
  lastModified: Date;
  /** The ETag of the container. */
  etag: string;
  /** The lease status of the container. */
  leaseStatus?: LeaseStatus;
  /** The lease state of the container. */
  leaseState?: LeaseState;
  /** The lease duration of the container. */
  leaseDuration?: LeaseDuration;
  /** The public access type of the container. */
  publicAccess?: PublicAccessType;
  /** Whether the container has an immutability policy. */
  hasImmutabilityPolicy?: boolean;
  /** Whether the container has a legal hold. */
  hasLegalHold?: boolean;
  /** The default encryption scope of the container. */
  defaultEncryptionScope?: string;
  /** Whether to prevent encryption scope override. */
  preventEncryptionScopeOverride?: boolean;
  /** The date-time the container was deleted. */
  deletedOn?: Date;
  /** The remaining retention days of the container. */
  remainingRetentionDays?: number;
  /** Whether immutable storage with versioning is enabled. */
  isImmutableStorageWithVersioningEnabled?: boolean;
  /** Indicates whether this is a Blob Access Point container. Omitted for ordinary containers. */
  isBlobAccessPointContainer?: boolean;
  /** The name of the Blob Access Point configuration bound to the container. Omitted for ordinary containers. */
  blobAccessPointConfigurationName?: string;
  /** The unique ID of the Blob Access Point configuration bound to the container. Omitted for ordinary containers. */
  blobAccessPointConfigurationUniqueId?: string;
}

export function containerPropertiesDeserializer(item: any): ContainerProperties {
  return {
    lastModified: new Date(item["lastModified"]),
    etag: item["etag"],
    leaseStatus: item["leaseStatus"],
    leaseState: item["leaseState"],
    leaseDuration: item["leaseDuration"],
    publicAccess: item["publicAccess"],
    hasImmutabilityPolicy: item["hasImmutabilityPolicy"],
    hasLegalHold: item["hasLegalHold"],
    defaultEncryptionScope: item["defaultEncryptionScope"],
    preventEncryptionScopeOverride: item["preventEncryptionScopeOverride"],
    deletedOn: !item["deletedOn"] ? item["deletedOn"] : new Date(item["deletedOn"]),
    remainingRetentionDays: item["remainingRetentionDays"],
    isImmutableStorageWithVersioningEnabled: item["isImmutableStorageWithVersioningEnabled"],
    isBlobAccessPointContainer: item["isBlobAccessPointContainer"],
    blobAccessPointConfigurationName: item["blobAccessPointConfigurationName"],
    blobAccessPointConfigurationUniqueId: item["blobAccessPointConfigurationUniqueId"],
  };
}

export function containerPropertiesXmlDeserializer(xmlString: string): ContainerProperties {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "lastModified",
      xmlOptions: { name: "Last-Modified" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "etag",
      xmlOptions: { name: "Etag" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "leaseStatus",
      xmlOptions: { name: "LeaseStatus" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "leaseState",
      xmlOptions: { name: "LeaseState" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "leaseDuration",
      xmlOptions: { name: "LeaseDuration" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "publicAccess",
      xmlOptions: { name: "PublicAccess" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "hasImmutabilityPolicy",
      xmlOptions: { name: "HasImmutabilityPolicy" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "hasLegalHold",
      xmlOptions: { name: "HasLegalHold" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "defaultEncryptionScope",
      xmlOptions: { name: "DefaultEncryptionScope" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "preventEncryptionScopeOverride",
      xmlOptions: { name: "DenyEncryptionScopeOverride" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "deletedOn",
      xmlOptions: { name: "DeletedTime" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "remainingRetentionDays",
      xmlOptions: { name: "RemainingRetentionDays" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "isImmutableStorageWithVersioningEnabled",
      xmlOptions: { name: "ImmutableStorageWithVersioningEnabled" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "isBlobAccessPointContainer",
      xmlOptions: { name: "IsBlobAccessPointContainer" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "blobAccessPointConfigurationName",
      xmlOptions: { name: "BlobAccessPointConfigurationName" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "blobAccessPointConfigurationUniqueId",
      xmlOptions: { name: "BlobAccessPointConfigurationUniqueId" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeFromXml<ContainerProperties>(xmlString, properties, "ContainerProperties");
}

export function containerPropertiesXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): ContainerProperties {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "lastModified",
      xmlOptions: { name: "Last-Modified" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "etag",
      xmlOptions: { name: "Etag" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "leaseStatus",
      xmlOptions: { name: "LeaseStatus" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "leaseState",
      xmlOptions: { name: "LeaseState" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "leaseDuration",
      xmlOptions: { name: "LeaseDuration" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "publicAccess",
      xmlOptions: { name: "PublicAccess" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "hasImmutabilityPolicy",
      xmlOptions: { name: "HasImmutabilityPolicy" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "hasLegalHold",
      xmlOptions: { name: "HasLegalHold" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "defaultEncryptionScope",
      xmlOptions: { name: "DefaultEncryptionScope" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "preventEncryptionScopeOverride",
      xmlOptions: { name: "DenyEncryptionScopeOverride" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "deletedOn",
      xmlOptions: { name: "DeletedTime" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "remainingRetentionDays",
      xmlOptions: { name: "RemainingRetentionDays" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "isImmutableStorageWithVersioningEnabled",
      xmlOptions: { name: "ImmutableStorageWithVersioningEnabled" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "isBlobAccessPointContainer",
      xmlOptions: { name: "IsBlobAccessPointContainer" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "blobAccessPointConfigurationName",
      xmlOptions: { name: "BlobAccessPointConfigurationName" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "blobAccessPointConfigurationUniqueId",
      xmlOptions: { name: "BlobAccessPointConfigurationUniqueId" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeXmlObject<ContainerProperties>(xmlObject, properties);
}

/** The lease status. */
export type LeaseStatus = "unlocked" | "locked";

/** The lease state. */
export type LeaseState = "available" | "leased" | "expired" | "breaking" | "broken";

/** The lease duration. */
export type LeaseDuration = "infinite" | "fixed";

/** The public access type. */
export type PublicAccessType = "blob" | "container";

/** Key information. */
export interface KeyInfo {
  /** The date-time the key is active. */
  startsOn: string;
  /** The date-time the key expires. */
  expiresOn: string;
  /** The delegated user tenant ID in Entra ID. */
  delegatedUserTid?: string;
}

export function keyInfoSerializer(item: KeyInfo): any {
  return {
    startsOn: item["startsOn"],
    expiresOn: item["expiresOn"],
    delegatedUserTid: item["delegatedUserTid"],
  };
}

export function keyInfoXmlSerializer(item: KeyInfo): string {
  const properties: XmlPropertyMetadata[] = [
    { propertyName: "startsOn", xmlOptions: { name: "Start" }, type: "primitive" },
    { propertyName: "expiresOn", xmlOptions: { name: "Expiry" }, type: "primitive" },
    {
      propertyName: "delegatedUserTid",
      xmlOptions: { name: "DelegatedUserTid" },
      type: "primitive",
    },
  ];
  return serializeToXml(item, properties, "KeyInfo");
}

/** A user delegation key. */
export interface UserDelegationKey {
  /** The Entra ID object ID in GUID format. */
  signedObjectId: string;
  /** The Entra ID tenant ID in GUID format. */
  signedTenantId: string;
  /** The date-time the key is active. */
  signedStartsOn: string;
  /** The date-time the key expires. */
  signedExpiresOn: string;
  /** Abbreviation of the Azure Storage service that accepts the key. */
  signedService: string;
  /** The service version that created the key. */
  signedVersion: string;
  /** The delegated user tenant ID in Entra ID. Returned if DelegatedUserTid is specified. */
  signedDelegatedUserTid?: string;
  /** The base64 encoded key value. */
  value: Uint8Array;
}

export function userDelegationKeyDeserializer(item: any): UserDelegationKey {
  return {
    signedObjectId: item["signedObjectId"],
    signedTenantId: item["signedTenantId"],
    signedStartsOn: item["signedStartsOn"],
    signedExpiresOn: item["signedExpiresOn"],
    signedService: item["signedService"],
    signedVersion: item["signedVersion"],
    signedDelegatedUserTid: item["signedDelegatedUserTid"],
    value:
      typeof item["value"] === "string"
        ? stringToUint8Array(item["value"], "base64")
        : item["value"],
  };
}

export function userDelegationKeyXmlDeserializer(xmlString: string): UserDelegationKey {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "signedObjectId",
      xmlOptions: { name: "SignedOid" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "signedTenantId",
      xmlOptions: { name: "SignedTid" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "signedStartsOn",
      xmlOptions: { name: "SignedStart" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "signedExpiresOn",
      xmlOptions: { name: "SignedExpiry" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "signedService",
      xmlOptions: { name: "SignedService" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "signedVersion",
      xmlOptions: { name: "SignedVersion" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "signedDelegatedUserTid",
      xmlOptions: { name: "SignedDelegatedUserTid" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "value",
      xmlOptions: { name: "Value" },
      type: "bytes",
      bytesEncoding: "base64",
    },
  ];
  return deserializeFromXml<UserDelegationKey>(xmlString, properties, "UserDelegationKey");
}

/** model interface _SubmitBatchResponse */
export interface _SubmitBatchResponse {
  body: FileContents | { contents: FileContents; contentType?: string; filename?: string };
}

export function _submitBatchResponseDeserializer(item: any): _SubmitBatchResponse {
  return {
    body: item["body"],
  };
}

/** The result of the Find Blobs by Tags API. */
export interface FilterBlobSegment {
  /** The service endpoint. */
  serviceEndpoint: string;
  /** The filter expression for the blobs. */
  where: string;
  /** The list of filtered blobs. */
  blobs: FilterBlobItem[];
  /** An opaque string value that identifies the portion of the result set to be returned with the next operation. Use this value in the next request to continue the listing operation. */
  continuationToken?: string;
}

export function filterBlobSegmentDeserializer(item: any): FilterBlobSegment {
  return {
    serviceEndpoint: item["serviceEndpoint"],
    where: item["where"],
    blobs: filterBlobItemArrayDeserializer(item["blobs"]),
    continuationToken: item["continuationToken"],
  };
}

export function filterBlobSegmentXmlDeserializer(xmlString: string): FilterBlobSegment {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "serviceEndpoint",
      xmlOptions: { name: "ServiceEndpoint", attribute: true },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "where",
      xmlOptions: { name: "Where" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "blobs",
      xmlOptions: { name: "Blobs", itemsName: "Blob" },
      type: "array",
      deserializer: filterBlobItemXmlObjectDeserializer,
    },
    {
      propertyName: "continuationToken",
      xmlOptions: { name: "NextMarker" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeFromXml<FilterBlobSegment>(xmlString, properties, "EnumerationResults");
}

export function filterBlobItemArrayDeserializer(result: Array<FilterBlobItem>): any[] {
  return result.map((item) => {
    return filterBlobItemDeserializer(item);
  });
}

/** The filtered blob item. */
export interface FilterBlobItem {
  /** The name of the blob. */
  name: string;
  /** The name of the container. */
  containerName: string;
  /** The tags of the blob. */
  tags?: BlobTags;
  /** The version ID of the blob. */
  versionId?: string;
  /** Whether it is the current version of the blob. */
  isCurrentVersion?: boolean;
}

export function filterBlobItemDeserializer(item: any): FilterBlobItem {
  return {
    name: item["name"],
    containerName: item["containerName"],
    tags: !item["tags"] ? item["tags"] : blobTagsDeserializer(item["tags"]),
    versionId: item["versionId"],
    isCurrentVersion: item["isCurrentVersion"],
  };
}

export function filterBlobItemXmlDeserializer(xmlString: string): FilterBlobItem {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "name",
      xmlOptions: { name: "Name" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "containerName",
      xmlOptions: { name: "ContainerName" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "tags",
      xmlOptions: { name: "Tags" },
      type: "object",
      deserializer: blobTagsXmlObjectDeserializer,
    },
    {
      propertyName: "versionId",
      xmlOptions: { name: "VersionId" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "isCurrentVersion",
      xmlOptions: { name: "IsCurrentVersion" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
  ];
  return deserializeFromXml<FilterBlobItem>(xmlString, properties, "Blob");
}

export function filterBlobItemXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): FilterBlobItem {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "name",
      xmlOptions: { name: "Name" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "containerName",
      xmlOptions: { name: "ContainerName" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "tags",
      xmlOptions: { name: "Tags" },
      type: "object",
      deserializer: blobTagsXmlObjectDeserializer,
    },
    {
      propertyName: "versionId",
      xmlOptions: { name: "VersionId" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "isCurrentVersion",
      xmlOptions: { name: "IsCurrentVersion" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
  ];
  return deserializeXmlObject<FilterBlobItem>(xmlObject, properties);
}

/** A list of blob tags. */
export interface BlobTags {
  /** A list of blob tags. */
  blobTagSet: BlobTag[];
}

export function blobTagsSerializer(item: BlobTags): any {
  return { blobTagSet: blobTagArraySerializer(item["blobTagSet"]) };
}

export function blobTagsDeserializer(item: any): BlobTags {
  return {
    blobTagSet: blobTagArrayDeserializer(item["blobTagSet"]),
  };
}

export function blobTagsXmlSerializer(item: BlobTags): string {
  const properties: XmlPropertyMetadata[] = [
    {
      propertyName: "blobTagSet",
      xmlOptions: { name: "TagSet", itemsName: "Tag" },
      type: "array",
      serializer: blobTagXmlObjectSerializer,
    },
  ];
  return serializeToXml(item, properties, "Tags");
}

export function blobTagsXmlDeserializer(xmlString: string): BlobTags {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "blobTagSet",
      xmlOptions: { name: "TagSet", itemsName: "Tag" },
      type: "array",
      deserializer: blobTagXmlObjectDeserializer,
    },
  ];
  return deserializeFromXml<BlobTags>(xmlString, properties, "Tags");
}

export function blobTagsXmlObjectSerializer(item: BlobTags): XmlSerializedObject {
  return { TagSet: { Tag: item["blobTagSet"]?.map((i: any) => blobTagXmlObjectSerializer(i)) } };
}

export function blobTagsXmlObjectDeserializer(xmlObject: Record<string, unknown>): BlobTags {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "blobTagSet",
      xmlOptions: { name: "TagSet", itemsName: "Tag" },
      type: "array",
      deserializer: blobTagXmlObjectDeserializer,
    },
  ];
  return deserializeXmlObject<BlobTags>(xmlObject, properties);
}

export function blobTagArraySerializer(result: Array<BlobTag>): any[] {
  return result.map((item) => {
    return blobTagSerializer(item);
  });
}

export function blobTagArrayDeserializer(result: Array<BlobTag>): any[] {
  return result.map((item) => {
    return blobTagDeserializer(item);
  });
}

/** A key-value pair associated with a blob. */
export interface BlobTag {
  /** The key of the tag. */
  key: string;
  /** The value of the tag. */
  value: string;
}

export function blobTagSerializer(item: BlobTag): any {
  return { key: item["key"], value: item["value"] };
}

export function blobTagDeserializer(item: any): BlobTag {
  return {
    key: item["key"],
    value: item["value"],
  };
}

export function blobTagXmlSerializer(item: BlobTag): string {
  const properties: XmlPropertyMetadata[] = [
    { propertyName: "key", xmlOptions: { name: "Key" }, type: "primitive" },
    { propertyName: "value", xmlOptions: { name: "Value" }, type: "primitive" },
  ];
  return serializeToXml(item, properties, "Tag");
}

export function blobTagXmlDeserializer(xmlString: string): BlobTag {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "key",
      xmlOptions: { name: "Key" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "value",
      xmlOptions: { name: "Value" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeFromXml<BlobTag>(xmlString, properties, "Tag");
}

export function blobTagXmlObjectSerializer(item: BlobTag): XmlSerializedObject {
  return { Key: item["key"], Value: item["value"] };
}

export function blobTagXmlObjectDeserializer(xmlObject: Record<string, unknown>): BlobTag {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "key",
      xmlOptions: { name: "Key" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "value",
      xmlOptions: { name: "Value" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeXmlObject<BlobTag>(xmlObject, properties);
}

/** List of signed identifiers. */
export interface SignedIdentifiers {
  /** The list of signed identifiers. */
  items: SignedIdentifier[];
}

export function signedIdentifiersSerializer(item: SignedIdentifiers): any {
  return { items: signedIdentifierArraySerializer(item["items"]) };
}

export function signedIdentifiersDeserializer(item: any): SignedIdentifiers {
  return {
    items: signedIdentifierArrayDeserializer(item["items"]),
  };
}

export function signedIdentifiersXmlSerializer(item: SignedIdentifiers): string {
  const properties: XmlPropertyMetadata[] = [
    {
      propertyName: "items",
      xmlOptions: { name: "SignedIdentifier", unwrapped: true, itemsName: "SignedIdentifier" },
      type: "array",
      serializer: signedIdentifierXmlObjectSerializer,
    },
  ];
  return serializeToXml(item, properties, "SignedIdentifiers");
}

export function signedIdentifiersXmlDeserializer(xmlString: string): SignedIdentifiers {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "items",
      xmlOptions: { name: "SignedIdentifier", unwrapped: true, itemsName: "SignedIdentifier" },
      type: "array",
      deserializer: signedIdentifierXmlObjectDeserializer,
    },
  ];
  return deserializeFromXml<SignedIdentifiers>(xmlString, properties, "SignedIdentifiers");
}

export function signedIdentifierArraySerializer(result: Array<SignedIdentifier>): any[] {
  return result.map((item) => {
    return signedIdentifierSerializer(item);
  });
}

export function signedIdentifierArrayDeserializer(result: Array<SignedIdentifier>): any[] {
  return result.map((item) => {
    return signedIdentifierDeserializer(item);
  });
}

/** A signed identifier. */
export interface SignedIdentifier {
  /** The unique ID for the signed identifier. */
  id: string;
  /** The access policy for the signed identifier. */
  accessPolicy?: AccessPolicy;
}

export function signedIdentifierSerializer(item: SignedIdentifier): any {
  return {
    id: item["id"],
    accessPolicy: !item["accessPolicy"]
      ? item["accessPolicy"]
      : accessPolicySerializer(item["accessPolicy"]),
  };
}

export function signedIdentifierDeserializer(item: any): SignedIdentifier {
  return {
    id: item["id"],
    accessPolicy: !item["accessPolicy"]
      ? item["accessPolicy"]
      : accessPolicyDeserializer(item["accessPolicy"]),
  };
}

export function signedIdentifierXmlSerializer(item: SignedIdentifier): string {
  const properties: XmlPropertyMetadata[] = [
    { propertyName: "id", xmlOptions: { name: "Id" }, type: "primitive" },
    {
      propertyName: "accessPolicy",
      xmlOptions: { name: "AccessPolicy" },
      type: "object",
      serializer: accessPolicyXmlObjectSerializer,
    },
  ];
  return serializeToXml(item, properties, "SignedIdentifier");
}

export function signedIdentifierXmlDeserializer(xmlString: string): SignedIdentifier {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "id",
      xmlOptions: { name: "Id" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "accessPolicy",
      xmlOptions: { name: "AccessPolicy" },
      type: "object",
      deserializer: accessPolicyXmlObjectDeserializer,
    },
  ];
  return deserializeFromXml<SignedIdentifier>(xmlString, properties, "SignedIdentifier");
}

export function signedIdentifierXmlObjectSerializer(item: SignedIdentifier): XmlSerializedObject {
  return {
    Id: item["id"],
    AccessPolicy:
      item["accessPolicy"] !== undefined
        ? accessPolicyXmlObjectSerializer(item["accessPolicy"])
        : undefined,
  };
}

export function signedIdentifierXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): SignedIdentifier {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "id",
      xmlOptions: { name: "Id" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "accessPolicy",
      xmlOptions: { name: "AccessPolicy" },
      type: "object",
      deserializer: accessPolicyXmlObjectDeserializer,
    },
  ];
  return deserializeXmlObject<SignedIdentifier>(xmlObject, properties);
}

/** Represents an access policy. */
export interface AccessPolicy {
  /** The date-time the policy is active. */
  startsOn?: string;
  /** The date-time the policy expires. */
  expiresOn?: string;
  /** The permissions for the policy. */
  permissions?: string;
}

export function accessPolicySerializer(item: AccessPolicy): any {
  return {
    startsOn: item["startsOn"],
    expiresOn: item["expiresOn"],
    permissions: item["permissions"],
  };
}

export function accessPolicyDeserializer(item: any): AccessPolicy {
  return {
    startsOn: item["startsOn"],
    expiresOn: item["expiresOn"],
    permissions: item["permissions"],
  };
}

export function accessPolicyXmlSerializer(item: AccessPolicy): string {
  const properties: XmlPropertyMetadata[] = [
    { propertyName: "startsOn", xmlOptions: { name: "Start" }, type: "primitive" },
    { propertyName: "expiresOn", xmlOptions: { name: "Expiry" }, type: "primitive" },
    { propertyName: "permissions", xmlOptions: { name: "Permission" }, type: "primitive" },
  ];
  return serializeToXml(item, properties, "AccessPolicy");
}

export function accessPolicyXmlDeserializer(xmlString: string): AccessPolicy {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "startsOn",
      xmlOptions: { name: "Start" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "expiresOn",
      xmlOptions: { name: "Expiry" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "permissions",
      xmlOptions: { name: "Permission" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeFromXml<AccessPolicy>(xmlString, properties, "AccessPolicy");
}

export function accessPolicyXmlObjectSerializer(item: AccessPolicy): XmlSerializedObject {
  return { Start: item["startsOn"], Expiry: item["expiresOn"], Permission: item["permissions"] };
}

export function accessPolicyXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): AccessPolicy {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "startsOn",
      xmlOptions: { name: "Start" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "expiresOn",
      xmlOptions: { name: "Expiry" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "permissions",
      xmlOptions: { name: "Permission" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeXmlObject<AccessPolicy>(xmlObject, properties);
}

/** The configuration used to create a session. */
export interface CreateSessionConfiguration {
  /** The type of authentication required to create the session. The only type currently supported is HMAC. */
  authenticationType: AuthenticationType;
}

export function createSessionConfigurationSerializer(item: CreateSessionConfiguration): any {
  return { authenticationType: item["authenticationType"] };
}

export function createSessionConfigurationXmlSerializer(item: CreateSessionConfiguration): string {
  const properties: XmlPropertyMetadata[] = [
    {
      propertyName: "authenticationType",
      xmlOptions: { name: "AuthenticationType" },
      type: "primitive",
    },
  ];
  return serializeToXml(item, properties, "CreateSessionRequest");
}

/** The type of authentication required to create the session. The only type currently supported is HMAC. */
export type AuthenticationType = "HMAC";

/** The response of the Create Session API. */
export interface CreateSessionResponse {
  /** A unique identifier for the created session. */
  id?: string;
  /** The time when the session will expire. */
  expiration?: Date;
  /** The type of authentication required to create the session. The only type currently supported is HMAC. */
  authenticationType?: AuthenticationType;
  /** The credentials used to authorize subsequent requests in the session. */
  credentials?: SessionCredentials;
}

export function createSessionResponseDeserializer(item: any): CreateSessionResponse {
  return {
    id: item["id"],
    expiration: !item["expiration"] ? item["expiration"] : new Date(item["expiration"]),
    authenticationType: item["authenticationType"],
    credentials: !item["credentials"]
      ? item["credentials"]
      : sessionCredentialsDeserializer(item["credentials"]),
  };
}

export function createSessionResponseXmlDeserializer(xmlString: string): CreateSessionResponse {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "id",
      xmlOptions: { name: "Id" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "expiration",
      xmlOptions: { name: "Expiration" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "authenticationType",
      xmlOptions: { name: "AuthenticationType" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "credentials",
      xmlOptions: { name: "Credentials" },
      type: "object",
      deserializer: sessionCredentialsXmlObjectDeserializer,
    },
  ];
  return deserializeFromXml<CreateSessionResponse>(xmlString, properties, "CreateSessionResult");
}

/** The credentials associated with a session. */
export interface SessionCredentials {
  /** An opaque token used to authorize subsequent requests in the session. Must be treated as a security credential. */
  sessionToken?: string;
  /** Only returned when AuthenticationType is HMAC. A symmetric encryption key used to sign requests in the session using the Shared Key protocol. */
  sessionKey?: string;
}

export function sessionCredentialsDeserializer(item: any): SessionCredentials {
  return {
    sessionToken: item["sessionToken"],
    sessionKey: item["sessionKey"],
  };
}

export function sessionCredentialsXmlDeserializer(xmlString: string): SessionCredentials {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "sessionToken",
      xmlOptions: { name: "SessionToken" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "sessionKey",
      xmlOptions: { name: "SessionKey" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeFromXml<SessionCredentials>(xmlString, properties, "Credentials");
}

export function sessionCredentialsXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): SessionCredentials {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "sessionToken",
      xmlOptions: { name: "SessionToken" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "sessionKey",
      xmlOptions: { name: "SessionKey" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeXmlObject<SessionCredentials>(xmlObject, properties);
}

/** The result of the List Blobs API. */
export interface ListBlobsResponse {
  /** The service endpoint. */
  serviceEndpoint: string;
  /** The container name. */
  containerName: string;
  /** The prefix of the list operation. */
  prefix?: string;
  /** An opaque string value that identifies the portion of the result set returned with this operation. */
  marker?: string;
  /** The maximum number of blobs to be returned with this operation. */
  maxPageSize?: number;
  /** The list of blobs. */
  blobItems: BlobItem[];
  /** An opaque string value that identifies the portion of the result set to be returned with the next operation. Use this value in the next request to continue the listing operation. */
  continuationToken?: string;
}

export function listBlobsResponseDeserializer(item: any): ListBlobsResponse {
  return {
    serviceEndpoint: item["serviceEndpoint"],
    containerName: item["containerName"],
    prefix: item["prefix"],
    marker: item["marker"],
    maxPageSize: item["maxPageSize"],
    blobItems: blobItemArrayDeserializer(item["blobItems"]),
    continuationToken: item["continuationToken"],
  };
}

export function listBlobsResponseXmlDeserializer(xmlString: string): ListBlobsResponse {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "serviceEndpoint",
      xmlOptions: { name: "ServiceEndpoint", attribute: true },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "containerName",
      xmlOptions: { name: "ContainerName", attribute: true },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "prefix",
      xmlOptions: { name: "Prefix" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "marker",
      xmlOptions: { name: "Marker" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "maxPageSize",
      xmlOptions: { name: "MaxResults" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "blobItems",
      xmlOptions: { name: "Blobs", itemsName: "Blob" },
      type: "array",
      deserializer: blobItemXmlObjectDeserializer,
    },
    {
      propertyName: "continuationToken",
      xmlOptions: { name: "NextMarker" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeFromXml<ListBlobsResponse>(xmlString, properties, "EnumerationResults");
}

export function blobItemArrayDeserializer(result: Array<BlobItem>): any[] {
  return result.map((item) => {
    return blobItemDeserializer(item);
  });
}

/** Represents a blob. */
export interface BlobItem {
  /** The name of the blob. */
  name: BlobName;
  /** Whether the blob is deleted. */
  deleted: boolean;
  /** The snapshot of the blob. */
  snapshot: string;
  /** The version ID of the blob. */
  versionId?: string;
  /** Whether the blob is the current version. */
  isCurrentVersion?: boolean;
  /** The properties of the blob. */
  properties: BlobProperties;
  /** The metadata of the blob. */
  metadata?: BlobMetadata;
  /** The tags of the blob. */
  blobTags?: BlobTags;
  /** The object replication metadata of the blob. */
  objectReplicationMetadata?: ObjectReplicationMetadata;
  /** Whether the blob has versions only. */
  hasVersionsOnly?: boolean;
}

export function blobItemDeserializer(item: any): BlobItem {
  return {
    name: blobNameDeserializer(item["name"]),
    deleted: item["deleted"],
    snapshot: item["snapshot"],
    versionId: item["versionId"],
    isCurrentVersion: item["isCurrentVersion"],
    properties: blobPropertiesDeserializer(item["properties"]),
    metadata: !item["metadata"] ? item["metadata"] : blobMetadataDeserializer(item["metadata"]),
    blobTags: !item["blobTags"] ? item["blobTags"] : blobTagsDeserializer(item["blobTags"]),
    objectReplicationMetadata: !item["objectReplicationMetadata"]
      ? item["objectReplicationMetadata"]
      : objectReplicationMetadataDeserializer(item["objectReplicationMetadata"]),
    hasVersionsOnly: item["hasVersionsOnly"],
  };
}

export function blobItemXmlDeserializer(xmlString: string): BlobItem {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "name",
      xmlOptions: { name: "Name" },
      type: "object",
      deserializer: blobNameXmlObjectDeserializer,
    },
    {
      propertyName: "deleted",
      xmlOptions: { name: "Deleted" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "snapshot",
      xmlOptions: { name: "Snapshot" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "versionId",
      xmlOptions: { name: "VersionId" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "isCurrentVersion",
      xmlOptions: { name: "IsCurrentVersion" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "properties",
      xmlOptions: { name: "Properties" },
      type: "object",
      deserializer: blobPropertiesXmlObjectDeserializer,
    },
    {
      propertyName: "metadata",
      xmlOptions: { name: "Metadata" },
      type: "object",
      deserializer: blobMetadataXmlObjectDeserializer,
    },
    {
      propertyName: "blobTags",
      xmlOptions: { name: "Tags" },
      type: "object",
      deserializer: blobTagsXmlObjectDeserializer,
    },
    {
      propertyName: "objectReplicationMetadata",
      xmlOptions: { name: "OrMetadata" },
      type: "object",
      deserializer: objectReplicationMetadataXmlObjectDeserializer,
    },
    {
      propertyName: "hasVersionsOnly",
      xmlOptions: { name: "HasVersionsOnly" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
  ];
  return deserializeFromXml<BlobItem>(xmlString, properties, "Blob");
}

export function blobItemXmlObjectDeserializer(xmlObject: Record<string, unknown>): BlobItem {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "name",
      xmlOptions: { name: "Name" },
      type: "object",
      deserializer: blobNameXmlObjectDeserializer,
    },
    {
      propertyName: "deleted",
      xmlOptions: { name: "Deleted" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "snapshot",
      xmlOptions: { name: "Snapshot" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "versionId",
      xmlOptions: { name: "VersionId" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "isCurrentVersion",
      xmlOptions: { name: "IsCurrentVersion" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "properties",
      xmlOptions: { name: "Properties" },
      type: "object",
      deserializer: blobPropertiesXmlObjectDeserializer,
    },
    {
      propertyName: "metadata",
      xmlOptions: { name: "Metadata" },
      type: "object",
      deserializer: blobMetadataXmlObjectDeserializer,
    },
    {
      propertyName: "blobTags",
      xmlOptions: { name: "Tags" },
      type: "object",
      deserializer: blobTagsXmlObjectDeserializer,
    },
    {
      propertyName: "objectReplicationMetadata",
      xmlOptions: { name: "OrMetadata" },
      type: "object",
      deserializer: objectReplicationMetadataXmlObjectDeserializer,
    },
    {
      propertyName: "hasVersionsOnly",
      xmlOptions: { name: "HasVersionsOnly" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
  ];
  return deserializeXmlObject<BlobItem>(xmlObject, properties);
}

/** Represents a blob name. */
export interface BlobName {
  /** Whether the blob name is encoded. */
  encoded?: boolean;
  /** The blob name. */
  content?: string;
}

export function blobNameDeserializer(item: any): BlobName {
  return {
    encoded: item["encoded"],
    content: item["content"],
  };
}

export function blobNameXmlDeserializer(xmlString: string): BlobName {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "encoded",
      xmlOptions: { name: "Encoded", attribute: true },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "content",
      xmlOptions: { name: "content", unwrapped: true },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeFromXml<BlobName>(xmlString, properties, "BlobName");
}

export function blobNameXmlObjectDeserializer(xmlObject: Record<string, unknown>): BlobName {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "encoded",
      xmlOptions: { name: "Encoded", attribute: true },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "content",
      xmlOptions: { name: "content", unwrapped: true },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeXmlObject<BlobName>(xmlObject, properties);
}

/** The properties of a blob. */
export interface BlobProperties {
  /** The date-time the blob was created. */
  createdOn?: Date;
  /** The date-time the blob was last modified. */
  lastModified: Date;
  /** The blob ETag. */
  etag: string;
  /** The content length of the blob. */
  contentLength?: number;
  /** The content type of the blob. */
  contentType?: string;
  /** The content encoding of the blob. */
  contentEncoding?: string;
  /** The content language of the blob. */
  contentLanguage?: string;
  /** The content MD5 of the blob. */
  contentMd5?: Uint8Array;
  /** The content disposition of the blob. */
  contentDisposition?: string;
  /** The cache control of the blob. */
  cacheControl?: string;
  /** The sequence number of the blob. */
  blobSequenceNumber?: number;
  /** The blob type. */
  blobType?: BlobType;
  /** The lease status of the blob. */
  leaseStatus?: LeaseStatus;
  /** The lease state of the blob. */
  leaseState?: LeaseState;
  /** The lease duration of the blob. */
  leaseDuration?: LeaseDuration;
  /** The copy ID of the blob. */
  copyId?: string;
  /** The copy status of the blob. */
  copyStatus?: CopyStatus;
  /** The copy source of the blob. */
  copySource?: string;
  /** The copy progress of the blob. */
  copyProgress?: string;
  /** The copy completion date-time of the blob. */
  copyCompletedOn?: Date;
  /** The copy status description of the blob. */
  copyStatusDescription?: string;
  /** Whether the blob is encrypted on the server. */
  serverEncrypted?: boolean;
  /** Whether the blob is an incremental copy. */
  incrementalCopy?: boolean;
  /** The name of the destination snapshot. */
  destinationSnapshot?: string;
  /** The date-time the blob was deleted. */
  deletedOn?: Date;
  /** The remaining retention days of the blob. */
  remainingRetentionDays?: number;
  /** The access tier of the blob. */
  accessTier?: AccessTier;
  /** Whether the access tier is inferred. */
  accessTierInferred?: boolean;
  /** The archive status of the blob. */
  archiveStatus?: ArchiveStatus;
  /** The smart access tier of the blob. */
  smartAccessTier?: AccessTier;
  /** The SHA-256 hash of the blob's encryption key, if provided. */
  customerProvidedKeySha256?: string;
  /** The encryption scope of the blob. */
  encryptionScope?: string;
  /** The date-time that the access tier of the blob changed. */
  accessTierChangedOn?: Date;
  /** The number of tags for the blob. */
  tagCount?: number;
  /** The expiry time of the blob. */
  expiresOn?: Date;
  /** Whether the blob is sealed. */
  isSealed?: boolean;
  /** The rehydrate priority of the blob. */
  rehydratePriority?: RehydratePriority;
  /** The date-time the blob was last accessed. */
  lastAccessedOn?: Date;
  /** The date-time the immutability policy of the blob expires. */
  immutabilityPolicyExpiresOn?: Date;
  /** The immutability policy mode of the blob. */
  immutabilityPolicyMode?: ImmutabilityPolicyMode;
  /** Whether the blob is under legal hold. */
  legalHold?: boolean;
}

export function blobPropertiesDeserializer(item: any): BlobProperties {
  return {
    createdOn: !item["createdOn"] ? item["createdOn"] : new Date(item["createdOn"]),
    lastModified: new Date(item["lastModified"]),
    etag: item["etag"],
    contentLength: item["contentLength"],
    contentType: item["contentType"],
    contentEncoding: item["contentEncoding"],
    contentLanguage: item["contentLanguage"],
    contentMd5: !item["contentMd5"]
      ? item["contentMd5"]
      : typeof item["contentMd5"] === "string"
        ? stringToUint8Array(item["contentMd5"], "base64")
        : item["contentMd5"],
    contentDisposition: item["contentDisposition"],
    cacheControl: item["cacheControl"],
    blobSequenceNumber: item["blobSequenceNumber"],
    blobType: item["blobType"],
    leaseStatus: item["leaseStatus"],
    leaseState: item["leaseState"],
    leaseDuration: item["leaseDuration"],
    copyId: item["copyId"],
    copyStatus: item["copyStatus"],
    copySource: item["copySource"],
    copyProgress: item["copyProgress"],
    copyCompletedOn: !item["copyCompletedOn"]
      ? item["copyCompletedOn"]
      : new Date(item["copyCompletedOn"]),
    copyStatusDescription: item["copyStatusDescription"],
    serverEncrypted: item["serverEncrypted"],
    incrementalCopy: item["incrementalCopy"],
    destinationSnapshot: item["destinationSnapshot"],
    deletedOn: !item["deletedOn"] ? item["deletedOn"] : new Date(item["deletedOn"]),
    remainingRetentionDays: item["remainingRetentionDays"],
    accessTier: item["accessTier"],
    accessTierInferred: item["accessTierInferred"],
    archiveStatus: item["archiveStatus"],
    smartAccessTier: item["smartAccessTier"],
    customerProvidedKeySha256: item["customerProvidedKeySha256"],
    encryptionScope: item["encryptionScope"],
    accessTierChangedOn: !item["accessTierChangedOn"]
      ? item["accessTierChangedOn"]
      : new Date(item["accessTierChangedOn"]),
    tagCount: item["tagCount"],
    expiresOn: !item["expiresOn"] ? item["expiresOn"] : new Date(item["expiresOn"]),
    isSealed: item["isSealed"],
    rehydratePriority: item["rehydratePriority"],
    lastAccessedOn: !item["lastAccessedOn"]
      ? item["lastAccessedOn"]
      : new Date(item["lastAccessedOn"]),
    immutabilityPolicyExpiresOn: !item["immutabilityPolicyExpiresOn"]
      ? item["immutabilityPolicyExpiresOn"]
      : new Date(item["immutabilityPolicyExpiresOn"]),
    immutabilityPolicyMode: item["immutabilityPolicyMode"],
    legalHold: item["legalHold"],
  };
}

export function blobPropertiesXmlDeserializer(xmlString: string): BlobProperties {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "createdOn",
      xmlOptions: { name: "Creation-Time" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "lastModified",
      xmlOptions: { name: "Last-Modified" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "etag",
      xmlOptions: { name: "Etag" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "contentLength",
      xmlOptions: { name: "Content-Length" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "contentType",
      xmlOptions: { name: "Content-Type" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "contentEncoding",
      xmlOptions: { name: "Content-Encoding" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "contentLanguage",
      xmlOptions: { name: "Content-Language" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "contentMd5",
      xmlOptions: { name: "Content-MD5" },
      type: "bytes",
      bytesEncoding: "base64",
    },
    {
      propertyName: "contentDisposition",
      xmlOptions: { name: "Content-Disposition" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "cacheControl",
      xmlOptions: { name: "Cache-Control" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "blobSequenceNumber",
      xmlOptions: { name: "x-ms-blob-sequence-number" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "blobType",
      xmlOptions: { name: "BlobType" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "leaseStatus",
      xmlOptions: { name: "LeaseStatus" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "leaseState",
      xmlOptions: { name: "LeaseState" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "leaseDuration",
      xmlOptions: { name: "LeaseDuration" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "copyId",
      xmlOptions: { name: "CopyId" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "copyStatus",
      xmlOptions: { name: "CopyStatus" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "copySource",
      xmlOptions: { name: "CopySource" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "copyProgress",
      xmlOptions: { name: "CopyProgress" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "copyCompletedOn",
      xmlOptions: { name: "CopyCompletionTime" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "copyStatusDescription",
      xmlOptions: { name: "CopyStatusDescription" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "serverEncrypted",
      xmlOptions: { name: "ServerEncrypted" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "incrementalCopy",
      xmlOptions: { name: "IncrementalCopy" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "destinationSnapshot",
      xmlOptions: { name: "DestinationSnapshot" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "deletedOn",
      xmlOptions: { name: "DeletedTime" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "remainingRetentionDays",
      xmlOptions: { name: "RemainingRetentionDays" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "accessTier",
      xmlOptions: { name: "AccessTier" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "accessTierInferred",
      xmlOptions: { name: "AccessTierInferred" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "archiveStatus",
      xmlOptions: { name: "ArchiveStatus" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "smartAccessTier",
      xmlOptions: { name: "SmartAccessTier" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "customerProvidedKeySha256",
      xmlOptions: { name: "CustomerProvidedKeySha256" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "encryptionScope",
      xmlOptions: { name: "EncryptionScope" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "accessTierChangedOn",
      xmlOptions: { name: "AccessTierChangeTime" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "tagCount",
      xmlOptions: { name: "TagCount" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "expiresOn",
      xmlOptions: { name: "Expiry-Time" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "isSealed",
      xmlOptions: { name: "Sealed" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "rehydratePriority",
      xmlOptions: { name: "RehydratePriority" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "lastAccessedOn",
      xmlOptions: { name: "LastAccessTime" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "immutabilityPolicyExpiresOn",
      xmlOptions: { name: "ImmutabilityPolicyUntilDate" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "immutabilityPolicyMode",
      xmlOptions: { name: "ImmutabilityPolicyMode" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "legalHold",
      xmlOptions: { name: "LegalHold" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
  ];
  return deserializeFromXml<BlobProperties>(xmlString, properties, "Properties");
}

export function blobPropertiesXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): BlobProperties {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "createdOn",
      xmlOptions: { name: "Creation-Time" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "lastModified",
      xmlOptions: { name: "Last-Modified" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "etag",
      xmlOptions: { name: "Etag" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "contentLength",
      xmlOptions: { name: "Content-Length" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "contentType",
      xmlOptions: { name: "Content-Type" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "contentEncoding",
      xmlOptions: { name: "Content-Encoding" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "contentLanguage",
      xmlOptions: { name: "Content-Language" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "contentMd5",
      xmlOptions: { name: "Content-MD5" },
      type: "bytes",
      bytesEncoding: "base64",
    },
    {
      propertyName: "contentDisposition",
      xmlOptions: { name: "Content-Disposition" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "cacheControl",
      xmlOptions: { name: "Cache-Control" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "blobSequenceNumber",
      xmlOptions: { name: "x-ms-blob-sequence-number" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "blobType",
      xmlOptions: { name: "BlobType" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "leaseStatus",
      xmlOptions: { name: "LeaseStatus" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "leaseState",
      xmlOptions: { name: "LeaseState" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "leaseDuration",
      xmlOptions: { name: "LeaseDuration" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "copyId",
      xmlOptions: { name: "CopyId" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "copyStatus",
      xmlOptions: { name: "CopyStatus" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "copySource",
      xmlOptions: { name: "CopySource" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "copyProgress",
      xmlOptions: { name: "CopyProgress" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "copyCompletedOn",
      xmlOptions: { name: "CopyCompletionTime" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "copyStatusDescription",
      xmlOptions: { name: "CopyStatusDescription" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "serverEncrypted",
      xmlOptions: { name: "ServerEncrypted" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "incrementalCopy",
      xmlOptions: { name: "IncrementalCopy" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "destinationSnapshot",
      xmlOptions: { name: "DestinationSnapshot" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "deletedOn",
      xmlOptions: { name: "DeletedTime" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "remainingRetentionDays",
      xmlOptions: { name: "RemainingRetentionDays" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "accessTier",
      xmlOptions: { name: "AccessTier" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "accessTierInferred",
      xmlOptions: { name: "AccessTierInferred" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "archiveStatus",
      xmlOptions: { name: "ArchiveStatus" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "smartAccessTier",
      xmlOptions: { name: "SmartAccessTier" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "customerProvidedKeySha256",
      xmlOptions: { name: "CustomerProvidedKeySha256" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "encryptionScope",
      xmlOptions: { name: "EncryptionScope" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "accessTierChangedOn",
      xmlOptions: { name: "AccessTierChangeTime" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "tagCount",
      xmlOptions: { name: "TagCount" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "expiresOn",
      xmlOptions: { name: "Expiry-Time" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "isSealed",
      xmlOptions: { name: "Sealed" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
    {
      propertyName: "rehydratePriority",
      xmlOptions: { name: "RehydratePriority" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "lastAccessedOn",
      xmlOptions: { name: "LastAccessTime" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "immutabilityPolicyExpiresOn",
      xmlOptions: { name: "ImmutabilityPolicyUntilDate" },
      type: "date",
      dateEncoding: "rfc7231",
    },
    {
      propertyName: "immutabilityPolicyMode",
      xmlOptions: { name: "ImmutabilityPolicyMode" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "legalHold",
      xmlOptions: { name: "LegalHold" },
      type: "primitive",
      primitiveSubtype: "boolean",
    },
  ];
  return deserializeXmlObject<BlobProperties>(xmlObject, properties);
}

/** The blob type. */
export type BlobType = "BlockBlob" | "PageBlob" | "AppendBlob";

/** The copy status. */
export type CopyStatus = "pending" | "success" | "failed" | "aborted";

/** The access tiers. */
export type AccessTier =
  | "P4"
  | "P6"
  | "P10"
  | "P15"
  | "P20"
  | "P30"
  | "P40"
  | "P50"
  | "P60"
  | "P70"
  | "P80"
  | "Hot"
  | "Cool"
  | "Archive"
  | "Premium"
  | "Cold"
  | "Smart";

/** The archive status. */
export type ArchiveStatus =
  | "rehydrate-pending-to-hot"
  | "rehydrate-pending-to-cool"
  | "rehydrate-pending-to-cold"
  | "rehydrate-pending-to-smart";

/** The priority of the rehydrate operation. */
export type RehydratePriority = "High" | "Standard";

/** The immutability policy mode. */
export type ImmutabilityPolicyMode = "mutable" | "locked" | "unlocked";

/** The blob metadata. */
export interface BlobMetadata {
  /** Whether the blob metadata is encrypted. */
  encrypted?: string;
  /** Additional properties */
  additionalProperties?: Record<string, string>;
}

export function blobMetadataDeserializer(item: any): BlobMetadata {
  return {
    additionalProperties: serializeRecord(item, ["encrypted"]),
    encrypted: item["encrypted"],
  };
}

export function blobMetadataXmlDeserializer(xmlString: string): BlobMetadata {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "encrypted",
      xmlOptions: { name: "Encrypted", attribute: true },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeFromXml<BlobMetadata>(
    xmlString,
    properties,
    "BlobMetadata",
    undefined,
    undefined,
    { propertyName: "additionalProperties", excludeNames: ["Encrypted"] },
  );
}

export function blobMetadataXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): BlobMetadata {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "encrypted",
      xmlOptions: { name: "Encrypted", attribute: true },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeXmlObject<BlobMetadata>(xmlObject, properties, {
    propertyName: "additionalProperties",
    excludeNames: ["Encrypted"],
  });
}

/** The object replication metadata. */
export interface ObjectReplicationMetadata {
  /** Additional properties */
  additionalProperties?: Record<string, string>;
}

export function objectReplicationMetadataDeserializer(item: any): ObjectReplicationMetadata {
  return {
    additionalProperties: serializeRecord(item, []),
  };
}

export function objectReplicationMetadataXmlDeserializer(
  xmlString: string,
): ObjectReplicationMetadata {
  const properties: XmlPropertyDeserializeMetadata[] = [];
  return deserializeFromXml<ObjectReplicationMetadata>(
    xmlString,
    properties,
    "OrMetadata",
    undefined,
    undefined,
    { propertyName: "additionalProperties", excludeNames: [] },
  );
}

export function objectReplicationMetadataXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): ObjectReplicationMetadata {
  const properties: XmlPropertyDeserializeMetadata[] = [];
  return deserializeXmlObject<ObjectReplicationMetadata>(xmlObject, properties, {
    propertyName: "additionalProperties",
    excludeNames: [],
  });
}

/** The result of the List Blobs Hierarchical API. */
export interface ListBlobsHierarchicalResponse {
  /** The service endpoint. */
  serviceEndpoint: string;
  /** The container name. */
  containerName: string;
  /** The delimiter of the blobs. */
  delimiter?: string;
  /** The prefix of the blobs. */
  prefix?: string;
  /** An opaque string value that identifies the portion of the result set returned with this operation. */
  marker?: string;
  /** The maximum number of blobs to be returned with this operation. */
  maxPageSize?: number;
  /** The list of hierarchical blobs. */
  hierarchicalList: BlobHierarchyList;
  /** An opaque string value that identifies the portion of the result set to be returned with the next operation. Use this value in the next request to continue the listing operation. */
  continuationToken?: string;
}

export function listBlobsHierarchicalResponseDeserializer(
  item: any,
): ListBlobsHierarchicalResponse {
  return {
    serviceEndpoint: item["serviceEndpoint"],
    containerName: item["containerName"],
    delimiter: item["delimiter"],
    prefix: item["prefix"],
    marker: item["marker"],
    maxPageSize: item["maxPageSize"],
    hierarchicalList: blobHierarchyListDeserializer(item["hierarchicalList"]),
    continuationToken: item["continuationToken"],
  };
}

export function listBlobsHierarchicalResponseXmlDeserializer(
  xmlString: string,
): ListBlobsHierarchicalResponse {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "serviceEndpoint",
      xmlOptions: { name: "ServiceEndpoint", attribute: true },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "containerName",
      xmlOptions: { name: "ContainerName", attribute: true },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "delimiter",
      xmlOptions: { name: "Delimiter" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "prefix",
      xmlOptions: { name: "Prefix" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "marker",
      xmlOptions: { name: "Marker" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "maxPageSize",
      xmlOptions: { name: "MaxResults" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "hierarchicalList",
      xmlOptions: { name: "Blobs" },
      type: "object",
      deserializer: blobHierarchyListXmlObjectDeserializer,
    },
    {
      propertyName: "continuationToken",
      xmlOptions: { name: "NextMarker" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeFromXml<ListBlobsHierarchicalResponse>(
    xmlString,
    properties,
    "EnumerationResults",
  );
}

/** Represents an array of blobs. */
export interface BlobHierarchyList {
  /** The blob items. */
  blobItems: BlobItem[];
  /** The blob prefixes. */
  blobPrefixes?: BlobPrefix[];
}

export function blobHierarchyListDeserializer(item: any): BlobHierarchyList {
  return {
    blobItems: blobItemArrayDeserializer(item["blobItems"]),
    blobPrefixes: !item["blobPrefixes"]
      ? item["blobPrefixes"]
      : blobPrefixArrayDeserializer(item["blobPrefixes"]),
  };
}

export function blobHierarchyListXmlDeserializer(xmlString: string): BlobHierarchyList {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "blobItems",
      xmlOptions: { name: "Blob", unwrapped: true, itemsName: "Blob" },
      type: "array",
      deserializer: blobItemXmlObjectDeserializer,
    },
    {
      propertyName: "blobPrefixes",
      xmlOptions: { name: "BlobPrefix", unwrapped: true, itemsName: "BlobPrefix" },
      type: "array",
      deserializer: blobPrefixXmlObjectDeserializer,
    },
  ];
  return deserializeFromXml<BlobHierarchyList>(xmlString, properties, "BlobHierarchyList");
}

export function blobHierarchyListXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): BlobHierarchyList {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "blobItems",
      xmlOptions: { name: "Blob", unwrapped: true, itemsName: "Blob" },
      type: "array",
      deserializer: blobItemXmlObjectDeserializer,
    },
    {
      propertyName: "blobPrefixes",
      xmlOptions: { name: "BlobPrefix", unwrapped: true, itemsName: "BlobPrefix" },
      type: "array",
      deserializer: blobPrefixXmlObjectDeserializer,
    },
  ];
  return deserializeXmlObject<BlobHierarchyList>(xmlObject, properties);
}

export function blobPrefixArrayDeserializer(result: Array<BlobPrefix>): any[] {
  return result.map((item) => {
    return blobPrefixDeserializer(item);
  });
}

/** Represents a blob prefix. */
export interface BlobPrefix {
  /** The blob name. */
  name: BlobName;
}

export function blobPrefixDeserializer(item: any): BlobPrefix {
  return {
    name: blobNameDeserializer(item["name"]),
  };
}

export function blobPrefixXmlDeserializer(xmlString: string): BlobPrefix {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "name",
      xmlOptions: { name: "Name" },
      type: "object",
      deserializer: blobNameXmlObjectDeserializer,
    },
  ];
  return deserializeFromXml<BlobPrefix>(xmlString, properties, "BlobPrefix");
}

export function blobPrefixXmlObjectDeserializer(xmlObject: Record<string, unknown>): BlobPrefix {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "name",
      xmlOptions: { name: "Name" },
      type: "object",
      deserializer: blobNameXmlObjectDeserializer,
    },
  ];
  return deserializeXmlObject<BlobPrefix>(xmlObject, properties);
}

/** The result of the Get Blob Layout API. */
export interface BlobLayout {
  /** The ranges that make up the blob. */
  ranges?: BlobLayoutRanges;
  /** The endpoints that serve the ranges of the blob. */
  endpoints?: BlobLayoutEndpoints;
  /** The continuation marker used for this request. */
  marker?: string;
  /** If the number of ranges exceeds MaxResults, a NextMarker is returned for use in subsequent requests to continue listing. */
  nextMarker?: string;
  /** The maximum number of ranges to return per request. */
  maxResults?: number;
}

export function blobLayoutDeserializer(item: any): BlobLayout {
  return {
    ranges: !item["ranges"] ? item["ranges"] : blobLayoutRangesDeserializer(item["ranges"]),
    endpoints: !item["endpoints"]
      ? item["endpoints"]
      : blobLayoutEndpointsDeserializer(item["endpoints"]),
    marker: item["marker"],
    nextMarker: item["nextMarker"],
    maxResults: item["maxResults"],
  };
}

export function blobLayoutXmlDeserializer(xmlString: string): BlobLayout {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "ranges",
      xmlOptions: { name: "Ranges" },
      type: "object",
      deserializer: blobLayoutRangesXmlObjectDeserializer,
    },
    {
      propertyName: "endpoints",
      xmlOptions: { name: "Endpoints" },
      type: "object",
      deserializer: blobLayoutEndpointsXmlObjectDeserializer,
    },
    {
      propertyName: "marker",
      xmlOptions: { name: "Marker" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "nextMarker",
      xmlOptions: { name: "NextMarker" },
      type: "primitive",
      primitiveSubtype: "string",
    },
    {
      propertyName: "maxResults",
      xmlOptions: { name: "MaxResults" },
      type: "primitive",
      primitiveSubtype: "number",
    },
  ];
  return deserializeFromXml<BlobLayout>(xmlString, properties, "BlobLayout");
}

/** The ranges that make up a blob. */
export interface BlobLayoutRanges {
  /** The list of ranges. */
  range?: BlobLayoutRange[];
}

export function blobLayoutRangesDeserializer(item: any): BlobLayoutRanges {
  return {
    range: !item["range"] ? item["range"] : blobLayoutRangeArrayDeserializer(item["range"]),
  };
}

export function blobLayoutRangesXmlDeserializer(xmlString: string): BlobLayoutRanges {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "range",
      xmlOptions: { name: "Range", unwrapped: true, itemsName: "Range" },
      type: "array",
      deserializer: blobLayoutRangeXmlObjectDeserializer,
    },
  ];
  return deserializeFromXml<BlobLayoutRanges>(xmlString, properties, "Ranges");
}

export function blobLayoutRangesXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): BlobLayoutRanges {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "range",
      xmlOptions: { name: "Range", unwrapped: true, itemsName: "Range" },
      type: "array",
      deserializer: blobLayoutRangeXmlObjectDeserializer,
    },
  ];
  return deserializeXmlObject<BlobLayoutRanges>(xmlObject, properties);
}

export function blobLayoutRangeArrayDeserializer(result: Array<BlobLayoutRange>): any[] {
  return result.map((item) => {
    return blobLayoutRangeDeserializer(item);
  });
}

/** A range of a blob, and the endpoint that serves it. */
export interface BlobLayoutRange {
  /** The start byte offset of the range. */
  start: number;
  /** The end byte offset of the range. */
  end: number;
  /** Index into the Endpoints array indicating which endpoint serves this range. */
  endpointIndex: number;
}

export function blobLayoutRangeDeserializer(item: any): BlobLayoutRange {
  return {
    start: item["start"],
    end: item["end"],
    endpointIndex: item["endpointIndex"],
  };
}

export function blobLayoutRangeXmlDeserializer(xmlString: string): BlobLayoutRange {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "start",
      xmlOptions: { name: "Start", attribute: true },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "end",
      xmlOptions: { name: "End", attribute: true },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "endpointIndex",
      xmlOptions: { name: "EndpointIndex", attribute: true },
      type: "primitive",
      primitiveSubtype: "number",
    },
  ];
  return deserializeFromXml<BlobLayoutRange>(xmlString, properties, "Range");
}

export function blobLayoutRangeXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): BlobLayoutRange {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "start",
      xmlOptions: { name: "Start", attribute: true },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "end",
      xmlOptions: { name: "End", attribute: true },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "endpointIndex",
      xmlOptions: { name: "EndpointIndex", attribute: true },
      type: "primitive",
      primitiveSubtype: "number",
    },
  ];
  return deserializeXmlObject<BlobLayoutRange>(xmlObject, properties);
}

/** The endpoints that serve the ranges of a blob. */
export interface BlobLayoutEndpoints {
  /** The list of endpoints. */
  endpoint?: BlobLayoutEndpoint[];
}

export function blobLayoutEndpointsDeserializer(item: any): BlobLayoutEndpoints {
  return {
    endpoint: !item["endpoint"]
      ? item["endpoint"]
      : blobLayoutEndpointArrayDeserializer(item["endpoint"]),
  };
}

export function blobLayoutEndpointsXmlDeserializer(xmlString: string): BlobLayoutEndpoints {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "endpoint",
      xmlOptions: { name: "Endpoint", unwrapped: true, itemsName: "Endpoint" },
      type: "array",
      deserializer: blobLayoutEndpointXmlObjectDeserializer,
    },
  ];
  return deserializeFromXml<BlobLayoutEndpoints>(xmlString, properties, "Endpoints");
}

export function blobLayoutEndpointsXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): BlobLayoutEndpoints {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "endpoint",
      xmlOptions: { name: "Endpoint", unwrapped: true, itemsName: "Endpoint" },
      type: "array",
      deserializer: blobLayoutEndpointXmlObjectDeserializer,
    },
  ];
  return deserializeXmlObject<BlobLayoutEndpoints>(xmlObject, properties);
}

export function blobLayoutEndpointArrayDeserializer(result: Array<BlobLayoutEndpoint>): any[] {
  return result.map((item) => {
    return blobLayoutEndpointDeserializer(item);
  });
}

/** An endpoint that serves ranges of a blob. */
export interface BlobLayoutEndpoint {
  /** The index of the endpoint, referenced by Range elements. */
  index: number;
  /** The host:port of the endpoint. */
  value: string;
}

export function blobLayoutEndpointDeserializer(item: any): BlobLayoutEndpoint {
  return {
    index: item["index"],
    value: item["value"],
  };
}

export function blobLayoutEndpointXmlDeserializer(xmlString: string): BlobLayoutEndpoint {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "index",
      xmlOptions: { name: "Index", attribute: true },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "value",
      xmlOptions: { name: "Value", attribute: true },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeFromXml<BlobLayoutEndpoint>(xmlString, properties, "Endpoint");
}

export function blobLayoutEndpointXmlObjectDeserializer(
  xmlObject: Record<string, unknown>,
): BlobLayoutEndpoint {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "index",
      xmlOptions: { name: "Index", attribute: true },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "value",
      xmlOptions: { name: "Value", attribute: true },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeXmlObject<BlobLayoutEndpoint>(xmlObject, properties);
}

/** The block lookup list. */
export interface BlockLookupList {
  /** The committed blocks. */
  committed?: Uint8Array[];
  /** The uncommitted blocks. */
  uncommitted?: Uint8Array[];
  /** The latest blocks. */
  latest?: Uint8Array[];
}

export function blockLookupListSerializer(item: BlockLookupList): any {
  return {
    committed: !item["committed"]
      ? item["committed"]
      : item["committed"].map((p: any) => {
          return uint8ArrayToString(p, "base64");
        }),
    uncommitted: !item["uncommitted"]
      ? item["uncommitted"]
      : item["uncommitted"].map((p: any) => {
          return uint8ArrayToString(p, "base64");
        }),
    latest: !item["latest"]
      ? item["latest"]
      : item["latest"].map((p: any) => {
          return uint8ArrayToString(p, "base64");
        }),
  };
}

export function blockLookupListXmlSerializer(item: BlockLookupList): string {
  const properties: XmlPropertyMetadata[] = [
    {
      propertyName: "committed",
      xmlOptions: { name: "Committed", unwrapped: true, itemsName: "Committed" },
      type: "array",
      bytesEncoding: "base64",
      itemType: "bytes",
    },
    {
      propertyName: "uncommitted",
      xmlOptions: { name: "Uncommitted", unwrapped: true, itemsName: "Uncommitted" },
      type: "array",
      bytesEncoding: "base64",
      itemType: "bytes",
    },
    {
      propertyName: "latest",
      xmlOptions: { name: "Latest", unwrapped: true, itemsName: "Latest" },
      type: "array",
      bytesEncoding: "base64",
      itemType: "bytes",
    },
  ];
  return serializeToXml(item, properties, "BlockList");
}

/** Contains the committed and uncommitted blocks in a block blob. */
export interface BlockList {
  /** The list of committed blocks. */
  committedBlocks?: Block[];
  /** The list of uncommitted blocks. */
  uncommittedBlocks?: Block[];
}

export function blockListDeserializer(item: any): BlockList {
  return {
    committedBlocks: !item["committedBlocks"]
      ? item["committedBlocks"]
      : blockArrayDeserializer(item["committedBlocks"]),
    uncommittedBlocks: !item["uncommittedBlocks"]
      ? item["uncommittedBlocks"]
      : blockArrayDeserializer(item["uncommittedBlocks"]),
  };
}

export function blockListXmlDeserializer(xmlString: string): BlockList {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "committedBlocks",
      xmlOptions: { name: "CommittedBlocks", itemsName: "Block" },
      type: "array",
      deserializer: blockXmlObjectDeserializer,
    },
    {
      propertyName: "uncommittedBlocks",
      xmlOptions: { name: "UncommittedBlocks", itemsName: "Block" },
      type: "array",
      deserializer: blockXmlObjectDeserializer,
    },
  ];
  return deserializeFromXml<BlockList>(xmlString, properties, "BlockList");
}

export function blockArrayDeserializer(result: Array<Block>): any[] {
  return result.map((item) => {
    return blockDeserializer(item);
  });
}

/** Represents a single block in a block blob. */
export interface Block {
  /** The base64 encoded block ID. */
  name: Uint8Array;
  /** The block size in bytes. */
  size: number;
}

export function blockDeserializer(item: any): Block {
  return {
    name:
      typeof item["name"] === "string" ? stringToUint8Array(item["name"], "base64") : item["name"],
    size: item["size"],
  };
}

export function blockXmlDeserializer(xmlString: string): Block {
  const properties: XmlPropertyDeserializeMetadata[] = [
    { propertyName: "name", xmlOptions: { name: "Name" }, type: "bytes", bytesEncoding: "base64" },
    {
      propertyName: "size",
      xmlOptions: { name: "Size" },
      type: "primitive",
      primitiveSubtype: "number",
    },
  ];
  return deserializeFromXml<Block>(xmlString, properties, "Block");
}

export function blockXmlObjectDeserializer(xmlObject: Record<string, unknown>): Block {
  const properties: XmlPropertyDeserializeMetadata[] = [
    { propertyName: "name", xmlOptions: { name: "Name" }, type: "bytes", bytesEncoding: "base64" },
    {
      propertyName: "size",
      xmlOptions: { name: "Size" },
      type: "primitive",
      primitiveSubtype: "number",
    },
  ];
  return deserializeXmlObject<Block>(xmlObject, properties);
}

/** Groups the set of query request settings. */
export interface QueryRequest {
  /** Required. The type of the provided query expression. */
  queryType: QueryRequestType;
  /** The query expression. The maximum size of the query expression is 256KiB. */
  expression: string;
  /** The input serialization settings. */
  inputSerialization?: QuerySerialization;
  /** The output serialization settings. */
  outputSerialization?: QuerySerialization;
}

export function queryRequestSerializer(item: QueryRequest): any {
  return {
    queryType: item["queryType"],
    expression: item["expression"],
    inputSerialization: !item["inputSerialization"]
      ? item["inputSerialization"]
      : querySerializationSerializer(item["inputSerialization"]),
    outputSerialization: !item["outputSerialization"]
      ? item["outputSerialization"]
      : querySerializationSerializer(item["outputSerialization"]),
  };
}

export function queryRequestXmlSerializer(item: QueryRequest): string {
  const properties: XmlPropertyMetadata[] = [
    { propertyName: "queryType", xmlOptions: { name: "QueryType" }, type: "primitive" },
    { propertyName: "expression", xmlOptions: { name: "Expression" }, type: "primitive" },
    {
      propertyName: "inputSerialization",
      xmlOptions: { name: "InputSerialization" },
      type: "object",
      serializer: querySerializationXmlObjectSerializer,
    },
    {
      propertyName: "outputSerialization",
      xmlOptions: { name: "OutputSerialization" },
      type: "object",
      serializer: querySerializationXmlObjectSerializer,
    },
  ];
  return serializeToXml(item, properties, "QueryRequest");
}

/** The query request type. */
export type QueryRequestType = "SQL";

/** The query serialization settings. */
export interface QuerySerialization {
  /** The query format. */
  format: QueryFormat;
}

export function querySerializationSerializer(item: QuerySerialization): any {
  return { format: queryFormatSerializer(item["format"]) };
}

export function querySerializationXmlSerializer(item: QuerySerialization): string {
  const properties: XmlPropertyMetadata[] = [
    {
      propertyName: "format",
      xmlOptions: { name: "Format" },
      type: "object",
      serializer: queryFormatXmlObjectSerializer,
    },
  ];
  return serializeToXml(item, properties, "QuerySerialization");
}

export function querySerializationXmlObjectSerializer(
  item: QuerySerialization,
): XmlSerializedObject {
  return {
    Format:
      item["format"] !== undefined ? queryFormatXmlObjectSerializer(item["format"]) : undefined,
  };
}

/** The query format settings. */
export interface QueryFormat {
  /** The query type. */
  type: QueryType;
  /** The delimited text configuration. */
  delimitedTextConfiguration?: DelimitedTextConfiguration;
  /** The JSON text configuration. */
  jsonTextConfiguration?: JsonTextConfiguration;
  /** The Apache Arrow configuration. */
  arrowConfiguration?: ArrowConfiguration;
  /** The Parquet configuration. */
  parquetTextConfiguration?: ParquetConfiguration;
}

export function queryFormatSerializer(item: QueryFormat): any {
  return {
    type: item["type"],
    delimitedTextConfiguration: !item["delimitedTextConfiguration"]
      ? item["delimitedTextConfiguration"]
      : delimitedTextConfigurationSerializer(item["delimitedTextConfiguration"]),
    jsonTextConfiguration: !item["jsonTextConfiguration"]
      ? item["jsonTextConfiguration"]
      : jsonTextConfigurationSerializer(item["jsonTextConfiguration"]),
    arrowConfiguration: !item["arrowConfiguration"]
      ? item["arrowConfiguration"]
      : arrowConfigurationSerializer(item["arrowConfiguration"]),
    parquetTextConfiguration: !item["parquetTextConfiguration"]
      ? item["parquetTextConfiguration"]
      : parquetConfigurationSerializer(item["parquetTextConfiguration"]),
  };
}

export function queryFormatXmlSerializer(item: QueryFormat): string {
  const properties: XmlPropertyMetadata[] = [
    { propertyName: "type", xmlOptions: { name: "Type" }, type: "primitive" },
    {
      propertyName: "delimitedTextConfiguration",
      xmlOptions: { name: "DelimitedTextConfiguration" },
      type: "object",
      serializer: delimitedTextConfigurationXmlObjectSerializer,
    },
    {
      propertyName: "jsonTextConfiguration",
      xmlOptions: { name: "JsonTextConfiguration" },
      type: "object",
      serializer: jsonTextConfigurationXmlObjectSerializer,
    },
    {
      propertyName: "arrowConfiguration",
      xmlOptions: { name: "ArrowConfiguration" },
      type: "object",
      serializer: arrowConfigurationXmlObjectSerializer,
    },
    {
      propertyName: "parquetTextConfiguration",
      xmlOptions: { name: "ParquetTextConfiguration" },
      type: "object",
      serializer: parquetConfigurationXmlObjectSerializer,
    },
  ];
  return serializeToXml(item, properties, "QueryFormat");
}

export function queryFormatXmlObjectSerializer(item: QueryFormat): XmlSerializedObject {
  return {
    Type: item["type"],
    DelimitedTextConfiguration:
      item["delimitedTextConfiguration"] !== undefined
        ? delimitedTextConfigurationXmlObjectSerializer(item["delimitedTextConfiguration"])
        : undefined,
    JsonTextConfiguration:
      item["jsonTextConfiguration"] !== undefined
        ? jsonTextConfigurationXmlObjectSerializer(item["jsonTextConfiguration"])
        : undefined,
    ArrowConfiguration:
      item["arrowConfiguration"] !== undefined
        ? arrowConfigurationXmlObjectSerializer(item["arrowConfiguration"])
        : undefined,
    ParquetTextConfiguration:
      item["parquetTextConfiguration"] !== undefined
        ? parquetConfigurationXmlObjectSerializer(item["parquetTextConfiguration"])
        : undefined,
  };
}

/** The query format type. */
export type QueryType = "delimited" | "json" | "arrow" | "parquet";

/** Represents the delimited text configuration. */
export interface DelimitedTextConfiguration {
  /** The string used to separate columns. */
  columnSeparator?: string;
  /** The string used to quote a specific field. */
  fieldQuote?: string;
  /** The string used to separate records. */
  recordSeparator?: string;
  /** The string used to escape a quote character in a field. */
  escapeChar?: string;
  /** Represents whether the data has headers. */
  headersPresent?: boolean;
}

export function delimitedTextConfigurationSerializer(item: DelimitedTextConfiguration): any {
  return {
    columnSeparator: item["columnSeparator"],
    fieldQuote: item["fieldQuote"],
    recordSeparator: item["recordSeparator"],
    escapeChar: item["escapeChar"],
    headersPresent: item["headersPresent"],
  };
}

export function delimitedTextConfigurationXmlSerializer(item: DelimitedTextConfiguration): string {
  const properties: XmlPropertyMetadata[] = [
    { propertyName: "columnSeparator", xmlOptions: { name: "ColumnSeparator" }, type: "primitive" },
    { propertyName: "fieldQuote", xmlOptions: { name: "FieldQuote" }, type: "primitive" },
    { propertyName: "recordSeparator", xmlOptions: { name: "RecordSeparator" }, type: "primitive" },
    { propertyName: "escapeChar", xmlOptions: { name: "EscapeChar" }, type: "primitive" },
    { propertyName: "headersPresent", xmlOptions: { name: "HasHeaders" }, type: "primitive" },
  ];
  return serializeToXml(item, properties, "DelimitedTextConfiguration");
}

export function delimitedTextConfigurationXmlObjectSerializer(
  item: DelimitedTextConfiguration,
): XmlSerializedObject {
  return {
    ColumnSeparator: item["columnSeparator"],
    FieldQuote: item["fieldQuote"],
    RecordSeparator: item["recordSeparator"],
    EscapeChar: item["escapeChar"],
    HasHeaders: item["headersPresent"],
  };
}

/** Represents the JSON text configuration. */
export interface JsonTextConfiguration {
  /** The string used to separate records. */
  recordSeparator?: string;
}

export function jsonTextConfigurationSerializer(item: JsonTextConfiguration): any {
  return { recordSeparator: item["recordSeparator"] };
}

export function jsonTextConfigurationXmlSerializer(item: JsonTextConfiguration): string {
  const properties: XmlPropertyMetadata[] = [
    { propertyName: "recordSeparator", xmlOptions: { name: "RecordSeparator" }, type: "primitive" },
  ];
  return serializeToXml(item, properties, "JsonTextConfiguration");
}

export function jsonTextConfigurationXmlObjectSerializer(
  item: JsonTextConfiguration,
): XmlSerializedObject {
  return { RecordSeparator: item["recordSeparator"] };
}

/** Represents the Apache Arrow configuration. */
export interface ArrowConfiguration {
  /** The Apache Arrow schema. */
  schema: ArrowField[];
}

export function arrowConfigurationSerializer(item: ArrowConfiguration): any {
  return { schema: arrowFieldArraySerializer(item["schema"]) };
}

export function arrowConfigurationXmlSerializer(item: ArrowConfiguration): string {
  const properties: XmlPropertyMetadata[] = [
    {
      propertyName: "schema",
      xmlOptions: { name: "Schema", itemsName: "Field" },
      type: "array",
      serializer: arrowFieldXmlObjectSerializer,
    },
  ];
  return serializeToXml(item, properties, "ArrowConfiguration");
}

export function arrowConfigurationXmlObjectSerializer(
  item: ArrowConfiguration,
): XmlSerializedObject {
  return { Schema: { Field: item["schema"]?.map((i: any) => arrowFieldXmlObjectSerializer(i)) } };
}

export function arrowFieldArraySerializer(result: Array<ArrowField>): any[] {
  return result.map((item) => {
    return arrowFieldSerializer(item);
  });
}

/** Represents an Apache Arrow field. */
export interface ArrowField {
  /** The arrow field type. */
  type: string;
  /** The arrow field name. */
  name?: string;
  /** The arrow field precision. */
  precision?: number;
  /** The arrow field scale. */
  scale?: number;
}

export function arrowFieldSerializer(item: ArrowField): any {
  return {
    type: item["type"],
    name: item["name"],
    precision: item["precision"],
    scale: item["scale"],
  };
}

export function arrowFieldXmlSerializer(item: ArrowField): string {
  const properties: XmlPropertyMetadata[] = [
    { propertyName: "type", xmlOptions: { name: "Type" }, type: "primitive" },
    { propertyName: "name", xmlOptions: { name: "Name" }, type: "primitive" },
    { propertyName: "precision", xmlOptions: { name: "Precision" }, type: "primitive" },
    { propertyName: "scale", xmlOptions: { name: "Scale" }, type: "primitive" },
  ];
  return serializeToXml(item, properties, "Field");
}

export function arrowFieldXmlObjectSerializer(item: ArrowField): XmlSerializedObject {
  return {
    Type: item["type"],
    Name: item["name"],
    Precision: item["precision"],
    Scale: item["scale"],
  };
}

/** Represents the Parquet configuration. */
export interface ParquetConfiguration {
  /** Additional properties */
  additionalProperties?: Record<string, any>;
}

export function parquetConfigurationSerializer(item: ParquetConfiguration): any {
  return { ...serializeRecord(item.additionalProperties ?? {}) };
}

export function parquetConfigurationXmlSerializer(item: ParquetConfiguration): string {
  const properties: XmlPropertyMetadata[] = [];
  return serializeToXml(item, properties, "ParquetConfiguration", undefined, undefined, {
    propertyName: "additionalProperties",
    excludeNames: [],
  });
}

export function parquetConfigurationXmlObjectSerializer(
  item: ParquetConfiguration,
): XmlSerializedObject {
  return { ...item["additionalProperties"] } as XmlSerializedObject;
}

/** The result of the Get Pages API. */
export interface PageList {
  /** The page ranges. */
  pageRange?: PageRange[];
  /** The clear ranges. */
  clearRange?: ClearRange[];
  /** An opaque string value that identifies the portion of the result set to be returned with the next operation. Use this value in the next request to continue the listing operation. */
  continuationToken?: string;
}

export function pageListDeserializer(item: any): PageList {
  return {
    pageRange: !item["pageRange"]
      ? item["pageRange"]
      : pageRangeArrayDeserializer(item["pageRange"]),
    clearRange: !item["clearRange"]
      ? item["clearRange"]
      : clearRangeArrayDeserializer(item["clearRange"]),
    continuationToken: item["continuationToken"],
  };
}

export function pageListXmlDeserializer(xmlString: string): PageList {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "pageRange",
      xmlOptions: { name: "PageRange", unwrapped: true, itemsName: "PageRange" },
      type: "array",
      deserializer: pageRangeXmlObjectDeserializer,
    },
    {
      propertyName: "clearRange",
      xmlOptions: { name: "ClearRange", unwrapped: true, itemsName: "ClearRange" },
      type: "array",
      deserializer: clearRangeXmlObjectDeserializer,
    },
    {
      propertyName: "continuationToken",
      xmlOptions: { name: "NextMarker" },
      type: "primitive",
      primitiveSubtype: "string",
    },
  ];
  return deserializeFromXml<PageList>(xmlString, properties, "PageList");
}

export function pageRangeArrayDeserializer(result: Array<PageRange>): any[] {
  return result.map((item) => {
    return pageRangeDeserializer(item);
  });
}

/** A page range. */
export interface PageRange {
  /** The start of the byte range. */
  start: number;
  /** The end of the byte range. */
  end: number;
}

export function pageRangeDeserializer(item: any): PageRange {
  return {
    start: item["start"],
    end: item["end"],
  };
}

export function pageRangeXmlDeserializer(xmlString: string): PageRange {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "start",
      xmlOptions: { name: "Start" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "end",
      xmlOptions: { name: "End" },
      type: "primitive",
      primitiveSubtype: "number",
    },
  ];
  return deserializeFromXml<PageRange>(xmlString, properties, "PageRange");
}

export function pageRangeXmlObjectDeserializer(xmlObject: Record<string, unknown>): PageRange {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "start",
      xmlOptions: { name: "Start" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "end",
      xmlOptions: { name: "End" },
      type: "primitive",
      primitiveSubtype: "number",
    },
  ];
  return deserializeXmlObject<PageRange>(xmlObject, properties);
}

export function clearRangeArrayDeserializer(result: Array<ClearRange>): any[] {
  return result.map((item) => {
    return clearRangeDeserializer(item);
  });
}

/** A clear range. */
export interface ClearRange {
  /** The start of the byte range. */
  start: number;
  /** The end of the byte range. */
  end: number;
}

export function clearRangeDeserializer(item: any): ClearRange {
  return {
    start: item["start"],
    end: item["end"],
  };
}

export function clearRangeXmlDeserializer(xmlString: string): ClearRange {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "start",
      xmlOptions: { name: "Start" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "end",
      xmlOptions: { name: "End" },
      type: "primitive",
      primitiveSubtype: "number",
    },
  ];
  return deserializeFromXml<ClearRange>(xmlString, properties, "ClearRange");
}

export function clearRangeXmlObjectDeserializer(xmlObject: Record<string, unknown>): ClearRange {
  const properties: XmlPropertyDeserializeMetadata[] = [
    {
      propertyName: "start",
      xmlOptions: { name: "Start" },
      type: "primitive",
      primitiveSubtype: "number",
    },
    {
      propertyName: "end",
      xmlOptions: { name: "End" },
      type: "primitive",
      primitiveSubtype: "number",
    },
  ];
  return deserializeXmlObject<ClearRange>(xmlObject, properties);
}

/** Specifies what additional information should be returned as part of the list operation. */
export type ListContainersIncludeType = "metadata" | "deleted" | "system";

/** The account SKU. */
export type SkuName =
  | "Standard_LRS"
  | "Standard_GRS"
  | "Standard_RAGRS"
  | "Standard_ZRS"
  | "Premium_LRS"
  | "Standard_GZRS"
  | "Premium_ZRS"
  | "Standard_RAGZRS";

/** The account kind. */
export type AccountKind =
  "Storage" | "BlobStorage" | "StorageV2" | "FileStorage" | "BlockBlobStorage";

/** Specifies what type of blobs should be returned as part of the filter operation. */
export type FilterBlobsIncludeItem = "none" | "versions";

/** Specifies additional datasets to include when listing blobs in a container. */
export type ListBlobsIncludeItem =
  | "copy"
  | "deleted"
  | "metadata"
  | "snapshots"
  | "uncommittedblobs"
  | "versions"
  | "tags"
  | "immutabilitypolicy"
  | "legalhold"
  | "deletedwithversions";

/** The algorithm used to produce the encryption key hash. */
export type EncryptionAlgorithmType = "AES256";

/** The download hint for a blob. */
export type DownloadHint = "layout";

/** Specifies the delete behavior of blob snapshots. */
export type DeleteSnapshotsOptionType = "only" | "include";

/** The type of blob deletions. */
export type BlobDeleteType = "Permanent";

/** The blob expiry options. */
export type BlobExpiryOptions = "NeverExpire" | "RelativeToCreation" | "RelativeToNow" | "Absolute";

/** The blob copy source tags types. */
export type BlobCopySourceTags = "REPLACE" | "COPY";

/** The file share token intent types. */
export type FileShareTokenIntent = "backup";

/** The block list types. */
export type BlockListType = "committed" | "uncommitted" | "all";

/** The premium page blob access tier types. */
export type PremiumPageBlobAccessTier =
  "P4" | "P6" | "P10" | "P15" | "P20" | "P30" | "P40" | "P50" | "P60" | "P70" | "P80";

/** The sequence number actions. */
export type SequenceNumberActionType = "increment" | "max" | "update";

/** The Azure.Storage.Blob service versions. */
export enum KnownVersions {
  /** The 2025-11-05 version of the Azure.Storage.Blob service. */
  V20251105 = "2025-11-05",
  /** The 2026-02-06 version of the Azure.Storage.Blob service. */
  V20260206 = "2026-02-06",
  /** The 2026-04-06 version of the Azure.Storage.Blob service. */
  V20260406 = "2026-04-06",
  /** The 2026-06-06 version of the Azure.Storage.Blob service. */
  V20260606 = "2026-06-06",
  /** The 2026-10-06 version of the Azure.Storage.Blob service. */
  V20261006 = "2026-10-06",
  /** The 2026-12-06 version of the Azure.Storage.Blob service. */
  V20261206 = "2026-12-06",
  /** The 2027-03-07 version of the Azure.Storage.Blob service. */
  V20270307 = "2027-03-07",
  /** The 2027-05-07 version of the Azure.Storage.Blob service. */
  V20270507 = "2027-05-07",
}

/** The response for the query operation. */
export type BlockBlobQueryResponse = {
  /**
   * BROWSER ONLY
   *
   * The response body as a browser Blob.
   * Always `undefined` in node.js.
   */
  blobBody?: Promise<Blob>;
  /**
   * NODEJS ONLY
   *
   * The response body as a node.js Readable stream.
   * Always `undefined` in the browser.
   */
  readableStreamBody?: NodeReadableStream;
};

/** The response for the download operation. */
export type BlobDownloadResponse = {
  /**
   * BROWSER ONLY
   *
   * The response body as a browser Blob.
   * Always `undefined` in node.js.
   */
  blobBody?: Promise<Blob>;
  /**
   * NODEJS ONLY
   *
   * The response body as a node.js Readable stream.
   * Always `undefined` in the browser.
   */
  readableStreamBody?: NodeReadableStream;
};

/** The response for the listBlobHierarchySegmentApacheArrow operation. */
export type ContainerListBlobHierarchySegmentApacheArrowResponse = {
  /**
   * BROWSER ONLY
   *
   * The response body as a browser Blob.
   * Always `undefined` in node.js.
   */
  blobBody?: Promise<Blob>;
  /**
   * NODEJS ONLY
   *
   * The response body as a node.js Readable stream.
   * Always `undefined` in the browser.
   */
  readableStreamBody?: NodeReadableStream;
};

/** The response for the listBlobFlatSegmentApacheArrow operation. */
export type ContainerListBlobFlatSegmentApacheArrowResponse = {
  /**
   * BROWSER ONLY
   *
   * The response body as a browser Blob.
   * Always `undefined` in node.js.
   */
  blobBody?: Promise<Blob>;
  /**
   * NODEJS ONLY
   *
   * The response body as a node.js Readable stream.
   * Always `undefined` in the browser.
   */
  readableStreamBody?: NodeReadableStream;
};
