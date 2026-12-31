// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/*
 * This file contains only generated model types and their (de)serializers.
 * Disable the following rules for internal models with '_' prefix and deserializers which require 'any' for raw JSON input.
 */
/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { areAllPropsUndefined } from "../static-helpers/serialization/check-prop-undefined.js";
import type { VnetInjectionDetails } from "./liftrBase/models.js";
import {
  vnetInjectionDetailsSerializer,
  vnetInjectionDetailsDeserializer,
} from "./liftrBase/models.js";

/**
 * A monitor that defines the Confluent environment, cluster, and topic to which
 * selected Azure logs are sent.
 */
export interface MonitorResource extends TrackedResource {
  /** The configured Confluent log destination and current status of the monitor. */
  properties: MonitorProperties;
}

export function monitorResourceSerializer(item: MonitorResource): any {
  return {
    tags: item["tags"],
    location: item["location"],
    properties: monitorPropertiesSerializer(item["properties"]),
  };
}

export function monitorResourceDeserializer(item: any): MonitorResource {
  return {
    tags: !item["tags"]
      ? item["tags"]
      : Object.fromEntries(Object.entries(item["tags"]).map(([k, p]: [string, any]) => [k, p])),
    location: item["location"],
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: monitorPropertiesDeserializer(item["properties"]),
  };
}

/** The Confluent log destination and current status of a monitor. */
export interface MonitorProperties {
  /**
   * The identifier of the Confluent organization that contains the destination
   * environment.
   */
  organizationId?: string;
  /**
   * The identifier of the Confluent environment that contains the destination
   * cluster.
   */
  environmentId: string;
  /**
   * The display name of the Confluent environment that contains the destination
   * cluster.
   */
  environmentName?: string;
  /** The identifier of the Confluent cluster containing the destination topic. */
  clusterId: string;
  /** The display name of the Confluent cluster containing the destination topic. */
  clusterName?: string;
  /** The identifier of the Confluent topic that receives the selected Azure logs. */
  topicId?: string;
  /** The name of the Confluent topic that receives the selected Azure logs. */
  topicName: string;
  /** Additional key-value information associated with the monitor. */
  dictionary?: KeyValuePair[];
  /** The status of the most recent operation performed on the monitor. */
  readonly provisioningState?: ProvisionState;
  /** Indicates whether the monitor is currently sending Azure logs to Confluent. */
  readonly monitoringStatus?: MonitoringStatus;
}

export function monitorPropertiesSerializer(item: MonitorProperties): any {
  return {
    organizationId: item["organizationId"],
    environmentId: item["environmentId"],
    environmentName: item["environmentName"],
    clusterId: item["clusterId"],
    clusterName: item["clusterName"],
    topicId: item["topicId"],
    topicName: item["topicName"],
    dictionary: !item["dictionary"]
      ? item["dictionary"]
      : keyValuePairArraySerializer(item["dictionary"]),
  };
}

export function monitorPropertiesDeserializer(item: any): MonitorProperties {
  return {
    organizationId: item["organizationId"],
    environmentId: item["environmentId"],
    environmentName: item["environmentName"],
    clusterId: item["clusterId"],
    clusterName: item["clusterName"],
    topicId: item["topicId"],
    topicName: item["topicName"],
    dictionary: !item["dictionary"]
      ? item["dictionary"]
      : keyValuePairArrayDeserializer(item["dictionary"]),
    provisioningState: item["provisioningState"],
    monitoringStatus: item["monitoringStatus"],
  };
}

export function keyValuePairArraySerializer(result: Array<KeyValuePair>): any[] {
  return result.map((item) => {
    return keyValuePairSerializer(item);
  });
}

export function keyValuePairArrayDeserializer(result: Array<KeyValuePair>): any[] {
  return result.map((item) => {
    return keyValuePairDeserializer(item);
  });
}

/** A key-value pair for extensibility. */
export interface KeyValuePair {
  /** The key. */
  key: string;
  /** The value. */
  value: string;
}

export function keyValuePairSerializer(item: KeyValuePair): any {
  return { key: item["key"], value: item["value"] };
}

export function keyValuePairDeserializer(item: any): KeyValuePair {
  return {
    key: item["key"],
    value: item["value"],
  };
}

/** Provision states for confluent RP */
export enum KnownProvisionState {
  /** Accepted */
  Accepted = "Accepted",
  /** Creating */
  Creating = "Creating",
  /** Updating */
  Updating = "Updating",
  /** Deleting */
  Deleting = "Deleting",
  /** Succeeded */
  Succeeded = "Succeeded",
  /** Failed */
  Failed = "Failed",
  /** Canceled */
  Canceled = "Canceled",
  /** Deleted */
  Deleted = "Deleted",
  /** NotSpecified */
  NotSpecified = "NotSpecified",
}

/**
 * Provision states for confluent RP \
 * {@link KnownProvisionState} can be used interchangeably with ProvisionState,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Accepted** \
 * **Creating** \
 * **Updating** \
 * **Deleting** \
 * **Succeeded** \
 * **Failed** \
 * **Canceled** \
 * **Deleted** \
 * **NotSpecified**
 */
export type ProvisionState = string;

/**
 * Indicates whether a monitor is currently sending Azure logs to its configured
 * Confluent topic.
 */
export enum KnownMonitoringStatus {
  /** The monitor is sending logs selected by its configured rule sets. */
  Enabled = "Enabled",
  /** The monitor is not currently sending Azure logs. */
  Disabled = "Disabled",
}

/**
 * Indicates whether a monitor is currently sending Azure logs to its configured
 * Confluent topic. \
 * {@link KnownMonitoringStatus} can be used interchangeably with MonitoringStatus,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Enabled**: The monitor is sending logs selected by its configured rule sets. \
 * **Disabled**: The monitor is not currently sending Azure logs.
 */
export type MonitoringStatus = string;

/** The resource model definition for an Azure Resource Manager tracked top level resource which has 'tags' and a 'location' */
export interface TrackedResource extends Resource {
  /** Resource tags. */
  tags?: Record<string, string>;
  /** The geo-location where the resource lives */
  location: string;
}

export function trackedResourceSerializer(item: TrackedResource): any {
  return { tags: item["tags"], location: item["location"] };
}

export function trackedResourceDeserializer(item: any): TrackedResource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    tags: !item["tags"]
      ? item["tags"]
      : Object.fromEntries(Object.entries(item["tags"]).map(([k, p]: [string, any]) => [k, p])),
    location: item["location"],
  };
}

/** Common fields that are returned in the response for all Azure Resource Manager resources */
export interface Resource {
  /** Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName} */
  readonly id?: string;
  /** The name of the resource */
  readonly name?: string;
  /** The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts" */
  readonly type?: string;
  /** Azure Resource Manager metadata containing createdBy and modifiedBy information. */
  readonly systemData?: SystemData;
}

export function resourceSerializer(_item: Resource): any {
  return {};
}

export function resourceDeserializer(item: any): Resource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
  };
}

/** Metadata pertaining to creation and last modification of the resource. */
export interface SystemData {
  /** The identity that created the resource. */
  createdBy?: string;
  /** The type of identity that created the resource. */
  createdByType?: CreatedByType;
  /** The timestamp of resource creation (UTC). */
  createdAt?: Date;
  /** The identity that last modified the resource. */
  lastModifiedBy?: string;
  /** The type of identity that last modified the resource. */
  lastModifiedByType?: CreatedByType;
  /** The timestamp of resource last modification (UTC) */
  lastModifiedAt?: Date;
}

export function systemDataDeserializer(item: any): SystemData {
  return {
    createdBy: item["createdBy"],
    createdByType: item["createdByType"],
    createdAt: !item["createdAt"] ? item["createdAt"] : new Date(item["createdAt"]),
    lastModifiedBy: item["lastModifiedBy"],
    lastModifiedByType: item["lastModifiedByType"],
    lastModifiedAt: !item["lastModifiedAt"]
      ? item["lastModifiedAt"]
      : new Date(item["lastModifiedAt"]),
  };
}

/** The kind of entity that created the resource. */
export enum KnownCreatedByType {
  /** The entity was created by a user. */
  User = "User",
  /** The entity was created by an application. */
  Application = "Application",
  /** The entity was created by a managed identity. */
  ManagedIdentity = "ManagedIdentity",
  /** The entity was created by a key. */
  Key = "Key",
}

/**
 * The kind of entity that created the resource. \
 * {@link KnownCreatedByType} can be used interchangeably with CreatedByType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **User**: The entity was created by a user. \
 * **Application**: The entity was created by an application. \
 * **ManagedIdentity**: The entity was created by a managed identity. \
 * **Key**: The entity was created by a key.
 */
export type CreatedByType = string;

/** Default error response for resource provider */
export interface ResourceProviderDefaultErrorResponse {
  /** Response body of Error */
  readonly error?: ErrorResponseBody;
}

export function resourceProviderDefaultErrorResponseDeserializer(
  item: any,
): ResourceProviderDefaultErrorResponse {
  return {
    error: !item["error"] ? item["error"] : errorResponseBodyDeserializer(item["error"]),
  };
}

/** Response body of Error */
export interface ErrorResponseBody {
  /** Error code */
  readonly code?: string;
  /** Error message */
  readonly message?: string;
  /** Error target */
  readonly target?: string;
  /** Error detail */
  readonly details?: ErrorResponseBody[];
}

export function errorResponseBodyDeserializer(item: any): ErrorResponseBody {
  return {
    code: item["code"],
    message: item["message"],
    target: item["target"],
    details: !item["details"]
      ? item["details"]
      : errorResponseBodyArrayDeserializer(item["details"]),
  };
}

export function errorResponseBodyArrayDeserializer(result: Array<ErrorResponseBody>): any[] {
  return result.map((item) => {
    return errorResponseBodyDeserializer(item);
  });
}

/** Common error response for all Azure Resource Manager APIs to return error details for failed operations. */
export interface ErrorResponse {
  /** The error object. */
  error?: ErrorDetail;
}

export function errorResponseDeserializer(item: any): ErrorResponse {
  return {
    error: !item["error"] ? item["error"] : errorDetailDeserializer(item["error"]),
  };
}

/** The error detail. */
export interface ErrorDetail {
  /** The error code. */
  readonly code?: string;
  /** The error message. */
  readonly message?: string;
  /** The error target. */
  readonly target?: string;
  /** The error details. */
  readonly details?: ErrorDetail[];
  /** The error additional info. */
  readonly additionalInfo?: ErrorAdditionalInfo[];
}

export function errorDetailDeserializer(item: any): ErrorDetail {
  return {
    code: item["code"],
    message: item["message"],
    target: item["target"],
    details: !item["details"] ? item["details"] : errorDetailArrayDeserializer(item["details"]),
    additionalInfo: !item["additionalInfo"]
      ? item["additionalInfo"]
      : errorAdditionalInfoArrayDeserializer(item["additionalInfo"]),
  };
}

export function errorDetailArrayDeserializer(result: Array<ErrorDetail>): any[] {
  return result.map((item) => {
    return errorDetailDeserializer(item);
  });
}

export function errorAdditionalInfoArrayDeserializer(result: Array<ErrorAdditionalInfo>): any[] {
  return result.map((item) => {
    return errorAdditionalInfoDeserializer(item);
  });
}

/** The resource management error additional info. */
export interface ErrorAdditionalInfo {
  /** The additional info type. */
  readonly type?: string;
  /** The additional info. */
  readonly info?: any;
}

export function errorAdditionalInfoDeserializer(item: any): ErrorAdditionalInfo {
  return {
    type: item["type"],
    info: item["info"],
  };
}

/** The parameters for updating the Azure resource tags of a Confluent monitor. */
export interface MonitorResourceUpdateParameters {
  /** Resource tags. */
  tags?: Record<string, string>;
}

export function monitorResourceUpdateParametersSerializer(
  item: MonitorResourceUpdateParameters,
): any {
  return { tags: item["tags"] };
}

/** The response of a MonitorResource list operation. */
export interface _MonitorResourceListResult {
  /** The MonitorResource items on this page */
  value: MonitorResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _monitorResourceListResultDeserializer(item: any): _MonitorResourceListResult {
  return {
    value: monitorResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function monitorResourceArraySerializer(result: Array<MonitorResource>): any[] {
  return result.map((item) => {
    return monitorResourceSerializer(item);
  });
}

export function monitorResourceArrayDeserializer(result: Array<MonitorResource>): any[] {
  return result.map((item) => {
    return monitorResourceDeserializer(item);
  });
}

/**
 * A rule set that specifies which Azure logs are sent to a monitor's configured
 * Confluent topic.
 */
export interface MonitorTagRule extends ProxyResource {
  /** The rules that select Azure logs and the current status of the rule set. */
  properties?: MonitorTagRuleProperties;
}

export function monitorTagRuleSerializer(item: MonitorTagRule): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : monitorTagRulePropertiesSerializer(item["properties"]),
  };
}

export function monitorTagRuleDeserializer(item: any): MonitorTagRule {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : monitorTagRulePropertiesDeserializer(item["properties"]),
  };
}

/** The Azure log-selection rules and current status of a monitor rule set. */
export interface MonitorTagRuleProperties {
  /** The status of the most recent operation performed on the rule set. */
  readonly provisioningState?: ProvisionState;
  /**
   * Rules that specify which Azure logs are sent to the monitor's configured
   * Confluent topic.
   */
  logRules?: LogRules;
}

export function monitorTagRulePropertiesSerializer(item: MonitorTagRuleProperties): any {
  return { logRules: !item["logRules"] ? item["logRules"] : logRulesSerializer(item["logRules"]) };
}

export function monitorTagRulePropertiesDeserializer(item: any): MonitorTagRuleProperties {
  return {
    provisioningState: item["provisioningState"],
    logRules: !item["logRules"] ? item["logRules"] : logRulesDeserializer(item["logRules"]),
  };
}

/**
 * Rules that select Azure log categories and Azure resources whose logs are
 * sent to the monitor's configured Confluent topic.
 */
export interface LogRules {
  /** Specifies whether Microsoft Entra ID logs are sent to Confluent. */
  sendAadLogs?: boolean;
  /** Specifies whether Azure subscription logs are sent to Confluent. */
  sendSubscriptionLogs?: boolean;
  /** Specifies whether activity logs from Azure resources are sent to Confluent. */
  sendActivityLogs?: boolean;
  /**
   * Azure resource-tag filters applied when activity logs are enabled. If only
   * exclusion filters are present, logs from all resources except matching
   * resources are sent. If any inclusion filter is present, logs are sent only
   * from matching resources. Exclusion filters take precedence over inclusion
   * filters.
   */
  filteringTags?: FilteringTag[];
}

export function logRulesSerializer(item: LogRules): any {
  return {
    sendAadLogs: item["sendAadLogs"],
    sendSubscriptionLogs: item["sendSubscriptionLogs"],
    sendActivityLogs: item["sendActivityLogs"],
    filteringTags: !item["filteringTags"]
      ? item["filteringTags"]
      : filteringTagArraySerializer(item["filteringTags"]),
  };
}

export function logRulesDeserializer(item: any): LogRules {
  return {
    sendAadLogs: item["sendAadLogs"],
    sendSubscriptionLogs: item["sendSubscriptionLogs"],
    sendActivityLogs: item["sendActivityLogs"],
    filteringTags: !item["filteringTags"]
      ? item["filteringTags"]
      : filteringTagArrayDeserializer(item["filteringTags"]),
  };
}

export function filteringTagArraySerializer(result: Array<FilteringTag>): any[] {
  return result.map((item) => {
    return filteringTagSerializer(item);
  });
}

export function filteringTagArrayDeserializer(result: Array<FilteringTag>): any[] {
  return result.map((item) => {
    return filteringTagDeserializer(item);
  });
}

/**
 * A tag filter that includes or excludes activity logs from matching Azure
 * resources.
 */
export interface FilteringTag {
  /** The Azure resource tag name to match. */
  name: string;
  /**
   * The Azure resource tag value to match. When omitted, the filter matches any
   * value for the specified tag name.
   */
  value?: string;
  /**
   * Specifies whether logs from resources matching the tag filter are included
   * or excluded.
   */
  action: TagAction;
}

export function filteringTagSerializer(item: FilteringTag): any {
  return { name: item["name"], value: item["value"], action: item["action"] };
}

export function filteringTagDeserializer(item: any): FilteringTag {
  return {
    name: item["name"],
    value: item["value"],
    action: item["action"],
  };
}

/**
 * Specifies whether activity logs from Azure resources matching a tag are
 * included or excluded.
 */
export enum KnownTagAction {
  /** Includes activity logs from Azure resources matching the tag filter. */
  Include = "Include",
  /**
   * Excludes activity logs from Azure resources matching the tag filter.
   * Exclusion takes precedence over inclusion.
   */
  Exclude = "Exclude",
}

/**
 * Specifies whether activity logs from Azure resources matching a tag are
 * included or excluded. \
 * {@link KnownTagAction} can be used interchangeably with TagAction,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Include**: Includes activity logs from Azure resources matching the tag filter. \
 * **Exclude**: Excludes activity logs from Azure resources matching the tag filter.
 * Exclusion takes precedence over inclusion.
 */
export type TagAction = string;

/** The resource model definition for a Azure Resource Manager proxy resource. It will not have tags and a location */
export interface ProxyResource extends Resource {}

export function proxyResourceSerializer(_item: ProxyResource): any {
  return {};
}

export function proxyResourceDeserializer(item: any): ProxyResource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
  };
}

/** The response of a MonitorTagRule list operation. */
export interface _MonitorTagRuleListResult {
  /** The MonitorTagRule items on this page */
  value: MonitorTagRule[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _monitorTagRuleListResultDeserializer(item: any): _MonitorTagRuleListResult {
  return {
    value: monitorTagRuleArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function monitorTagRuleArraySerializer(result: Array<MonitorTagRule>): any[] {
  return result.map((item) => {
    return monitorTagRuleSerializer(item);
  });
}

export function monitorTagRuleArrayDeserializer(result: Array<MonitorTagRule>): any[] {
  return result.map((item) => {
    return monitorTagRuleDeserializer(item);
  });
}

/** Details of network gateway record */
export interface NetworkGatewayResource extends ProxyResource {
  /** Network Gateway Properties */
  properties?: NetworkGatewayProperties;
}

export function networkGatewayResourceSerializer(item: NetworkGatewayResource): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : networkGatewayPropertiesSerializer(item["properties"]),
  };
}

export function networkGatewayResourceDeserializer(item: any): NetworkGatewayResource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : networkGatewayPropertiesDeserializer(item["properties"]),
  };
}

/** Network Gateway Properties */
export interface NetworkGatewayProperties {
  /** Display name of the network gateway */
  networkGatewayName: string;
  /** The cloud service provider region for the network gateway */
  region: string;
  /** Metadata of the record */
  metadata?: SCMetadataEntity;
  /** Provisioning state of the network gateway */
  readonly provisioningState?: ProvisionState;
  /** Additional properties for extensibility */
  dictionary?: KeyValuePair[];
}

export function networkGatewayPropertiesSerializer(item: NetworkGatewayProperties): any {
  return {
    networkGatewayName: item["networkGatewayName"],
    region: item["region"],
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntitySerializer(item["metadata"]),
    dictionary: !item["dictionary"]
      ? item["dictionary"]
      : keyValuePairArraySerializer(item["dictionary"]),
  };
}

export function networkGatewayPropertiesDeserializer(item: any): NetworkGatewayProperties {
  return {
    networkGatewayName: item["networkGatewayName"],
    region: item["region"],
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntityDeserializer(item["metadata"]),
    provisioningState: item["provisioningState"],
    dictionary: !item["dictionary"]
      ? item["dictionary"]
      : keyValuePairArrayDeserializer(item["dictionary"]),
  };
}

/** Metadata of the data record */
export interface SCMetadataEntity {
  /** Self lookup url */
  self?: string;
  /** Resource name of the record */
  resourceName?: string;
  /** Created Date Time */
  createdTimestamp?: string;
  /** Updated Date time */
  updatedTimestamp?: string;
  /** Deleted Date time */
  deletedTimestamp?: string;
}

export function scMetadataEntitySerializer(item: SCMetadataEntity): any {
  return {
    self: item["self"],
    resourceName: item["resourceName"],
    createdTimestamp: item["createdTimestamp"],
    updatedTimestamp: item["updatedTimestamp"],
    deletedTimestamp: item["deletedTimestamp"],
  };
}

export function scMetadataEntityDeserializer(item: any): SCMetadataEntity {
  return {
    self: item["self"],
    resourceName: item["resourceName"],
    createdTimestamp: item["createdTimestamp"],
    updatedTimestamp: item["updatedTimestamp"],
    deletedTimestamp: item["deletedTimestamp"],
  };
}

/** The response of a NetworkGatewayResource list operation. */
export interface _NetworkGatewayResourceListResult {
  /** The NetworkGatewayResource items on this page */
  value: NetworkGatewayResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _networkGatewayResourceListResultDeserializer(
  item: any,
): _NetworkGatewayResourceListResult {
  return {
    value: networkGatewayResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function networkGatewayResourceArraySerializer(
  result: Array<NetworkGatewayResource>,
): any[] {
  return result.map((item) => {
    return networkGatewayResourceSerializer(item);
  });
}

export function networkGatewayResourceArrayDeserializer(
  result: Array<NetworkGatewayResource>,
): any[] {
  return result.map((item) => {
    return networkGatewayResourceDeserializer(item);
  });
}

/** Details of access point record */
export interface AccessPointResource extends ProxyResource {
  /** Access Point Properties */
  properties?: AccessPointProperties;
}

export function accessPointResourceSerializer(item: AccessPointResource): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : accessPointPropertiesSerializer(item["properties"]),
  };
}

export function accessPointResourceDeserializer(item: any): AccessPointResource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : accessPointPropertiesDeserializer(item["properties"]),
  };
}

/** Access Point Properties */
export interface AccessPointProperties {
  /** Display name of the access point */
  accessPointName: string;
  /** The cloud service provider region for the access point */
  region: string;
  /** VNet injection target (LiftrBase standard model). Contains the virtual network resource ID and the delegated subnet resource ID. */
  vnetInjection: VnetInjectionDetails;
  /** IP ranges to route through your virtual network instead of Confluent's default path. Required for Kafka clients in peered VNets or on-premises networks (e.g., 10.0.0.0/8, 172.16.0.0/12). */
  egressRoutes?: string[];
  /** Metadata of the record */
  metadata?: SCMetadataEntity;
  /** Provisioning state of the access point */
  readonly provisioningState?: ProvisionState;
  /** Additional properties for extensibility */
  dictionary?: KeyValuePair[];
}

export function accessPointPropertiesSerializer(item: AccessPointProperties): any {
  return {
    accessPointName: item["accessPointName"],
    region: item["region"],
    vnetInjection: vnetInjectionDetailsSerializer(item["vnetInjection"]),
    egressRoutes: !item["egressRoutes"]
      ? item["egressRoutes"]
      : item["egressRoutes"].map((p: any) => {
          return p;
        }),
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntitySerializer(item["metadata"]),
    dictionary: !item["dictionary"]
      ? item["dictionary"]
      : keyValuePairArraySerializer(item["dictionary"]),
  };
}

export function accessPointPropertiesDeserializer(item: any): AccessPointProperties {
  return {
    accessPointName: item["accessPointName"],
    region: item["region"],
    vnetInjection: vnetInjectionDetailsDeserializer(item["vnetInjection"]),
    egressRoutes: !item["egressRoutes"]
      ? item["egressRoutes"]
      : item["egressRoutes"].map((p: any) => {
          return p;
        }),
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntityDeserializer(item["metadata"]),
    provisioningState: item["provisioningState"],
    dictionary: !item["dictionary"]
      ? item["dictionary"]
      : keyValuePairArrayDeserializer(item["dictionary"]),
  };
}

/** The response of a AccessPointResource list operation. */
export interface _AccessPointResourceListResult {
  /** The AccessPointResource items on this page */
  value: AccessPointResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _accessPointResourceListResultDeserializer(
  item: any,
): _AccessPointResourceListResult {
  return {
    value: accessPointResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function accessPointResourceArraySerializer(result: Array<AccessPointResource>): any[] {
  return result.map((item) => {
    return accessPointResourceSerializer(item);
  });
}

export function accessPointResourceArrayDeserializer(result: Array<AccessPointResource>): any[] {
  return result.map((item) => {
    return accessPointResourceDeserializer(item);
  });
}

/** Result of GET request to list Confluent operations. */
export interface _OperationListResult {
  /** List of Confluent operations supported by the Microsoft.Confluent provider. */
  value: OperationResult[];
  /** URL to get the next set of operation list results if there are any. */
  nextLink?: string;
}

export function _operationListResultDeserializer(item: any): _OperationListResult {
  return {
    value: operationResultArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function operationResultArrayDeserializer(result: Array<OperationResult>): any[] {
  return result.map((item) => {
    return operationResultDeserializer(item);
  });
}

/** An Confluent REST API operation. */
export interface OperationResult {
  /** Operation name: {provider}/{resource}/{operation} */
  name?: string;
  /** The object that represents the operation. */
  display?: OperationDisplay;
  /** Indicates whether the operation is a data action */
  isDataAction?: boolean;
}

export function operationResultDeserializer(item: any): OperationResult {
  return {
    name: item["name"],
    display: !item["display"] ? item["display"] : operationDisplayDeserializer(item["display"]),
    isDataAction: item["isDataAction"],
  };
}

/** The object that represents the operation. */
export interface OperationDisplay {
  /** Service provider: Microsoft.Confluent */
  provider?: string;
  /** Type on which the operation is performed, e.g., 'clusters'. */
  resource?: string;
  /** Operation type, e.g., read, write, delete, etc. */
  operation?: string;
  /** Description of the operation, e.g., 'Write confluent'. */
  description?: string;
}

export function operationDisplayDeserializer(item: any): OperationDisplay {
  return {
    provider: item["provider"],
    resource: item["resource"],
    operation: item["operation"],
    description: item["description"],
  };
}

/** Details API key */
export interface APIKeyRecord {
  /** Type of api key */
  kind?: string;
  /** Id of the api key */
  id?: string;
  /** Metadata of the record */
  metadata?: SCMetadataEntity;
  /** Specification of the API Key */
  spec?: APIKeySpecEntity;
}

export function apiKeyRecordDeserializer(item: any): APIKeyRecord {
  return {
    kind: item["kind"],
    id: item["id"],
    ...(!item["properties"]
      ? item["properties"]
      : _apiKeyRecordPropertiesDeserializer(item["properties"])),
  };
}

/** API Key Properties */
export interface APIKeyProperties {
  /** Metadata of the record */
  metadata?: SCMetadataEntity;
  /** Specification of the API Key */
  spec?: APIKeySpecEntity;
}

export function apiKeyPropertiesDeserializer(item: any): APIKeyProperties {
  return {
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntityDeserializer(item["metadata"]),
    spec: !item["spec"] ? item["spec"] : apiKeySpecEntityDeserializer(item["spec"]),
  };
}

/** Spec of the API Key record */
export interface APIKeySpecEntity {
  /** The description of the API Key */
  description?: string;
  /** The name of the API Key */
  name?: string;
  /** API Key Secret */
  secret?: string;
  /** Specification of the cluster */
  resource?: APIKeyResourceEntity;
  /** Specification of the cluster */
  owner?: APIKeyOwnerEntity;
}

export function apiKeySpecEntityDeserializer(item: any): APIKeySpecEntity {
  return {
    description: item["description"],
    name: item["name"],
    secret: item["secret"],
    resource: !item["resource"]
      ? item["resource"]
      : apiKeyResourceEntityDeserializer(item["resource"]),
    owner: !item["owner"] ? item["owner"] : apiKeyOwnerEntityDeserializer(item["owner"]),
  };
}

/** API Key Resource details which can be kafka cluster or schema registry cluster */
export interface APIKeyResourceEntity {
  /** Id of the resource */
  id?: string;
  /** The environment of the api key */
  environment?: string;
  /** API URL for accessing or modifying the api key resource object */
  related?: string;
  /** CRN reference to the referred resource */
  resourceName?: string;
  /** Type of the owner which can be service or user account */
  kind?: string;
}

export function apiKeyResourceEntityDeserializer(item: any): APIKeyResourceEntity {
  return {
    id: item["id"],
    environment: item["environment"],
    related: item["related"],
    resourceName: item["resourceName"],
    kind: item["kind"],
  };
}

/** API Key Owner details which can be a user or service account */
export interface APIKeyOwnerEntity {
  /** API Key owner id */
  id?: string;
  /** API URL for accessing or modifying the referred object */
  related?: string;
  /** CRN reference to the referred resource */
  resourceName?: string;
  /** Type of the owner service or user account */
  kind?: string;
}

export function apiKeyOwnerEntityDeserializer(item: any): APIKeyOwnerEntity {
  return {
    id: item["id"],
    related: item["related"],
    resourceName: item["resourceName"],
    kind: item["kind"],
  };
}

/** Organization resource. */
export interface OrganizationResource extends TrackedResource {
  /** The creation time of the resource. */
  readonly createdTime?: Date;
  /** Provision states for confluent RP */
  readonly provisioningState?: ProvisionState;
  /** Id of the Confluent organization. */
  readonly organizationId?: string;
  /** SSO url for the Confluent organization. */
  readonly ssoUrl?: string;
  /** Confluent offer detail */
  offerDetail: OfferDetail;
  /** Subscriber detail */
  userDetail: UserDetail;
  /** Link an existing Confluent organization */
  linkOrganization?: LinkOrganization;
}

export function organizationResourceSerializer(item: OrganizationResource): any {
  return {
    tags: item["tags"],
    location: item["location"],
    properties: _organizationResourcePropertiesSerializer(item),
  };
}

export function organizationResourceDeserializer(item: any): OrganizationResource {
  return {
    tags: !item["tags"]
      ? item["tags"]
      : Object.fromEntries(Object.entries(item["tags"]).map(([k, p]: [string, any]) => [k, p])),
    location: item["location"],
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    ..._organizationResourcePropertiesDeserializer(item["properties"]),
  };
}

/** Organization resource property */
export interface OrganizationResourceProperties {
  /** The creation time of the resource. */
  readonly createdTime?: Date;
  /** Provision states for confluent RP */
  readonly provisioningState?: ProvisionState;
  /** Id of the Confluent organization. */
  readonly organizationId?: string;
  /** SSO url for the Confluent organization. */
  readonly ssoUrl?: string;
  /** Confluent offer detail */
  offerDetail: OfferDetail;
  /** Subscriber detail */
  userDetail: UserDetail;
  /** Link an existing Confluent organization */
  linkOrganization?: LinkOrganization;
}

export function organizationResourcePropertiesSerializer(
  item: OrganizationResourceProperties,
): any {
  return {
    offerDetail: offerDetailSerializer(item["offerDetail"]),
    userDetail: userDetailSerializer(item["userDetail"]),
    linkOrganization: !item["linkOrganization"]
      ? item["linkOrganization"]
      : linkOrganizationSerializer(item["linkOrganization"]),
  };
}

export function organizationResourcePropertiesDeserializer(
  item: any,
): OrganizationResourceProperties {
  return {
    createdTime: !item["createdTime"] ? item["createdTime"] : new Date(item["createdTime"]),
    provisioningState: item["provisioningState"],
    organizationId: item["organizationId"],
    ssoUrl: item["ssoUrl"],
    offerDetail: offerDetailDeserializer(item["offerDetail"]),
    userDetail: userDetailDeserializer(item["userDetail"]),
    linkOrganization: !item["linkOrganization"]
      ? item["linkOrganization"]
      : linkOrganizationDeserializer(item["linkOrganization"]),
  };
}

/** Confluent Offer detail */
export interface OfferDetail {
  /** Publisher Id */
  publisherId: string;
  /** Offer Id */
  id: string;
  /** Offer Plan Id */
  planId: string;
  /** Offer Plan Name */
  planName: string;
  /** Offer Plan Term unit */
  termUnit: string;
  /** Offer Plan Term Id */
  termId?: string;
  /** Private Offer Id */
  privateOfferId?: string;
  /** Array of Private Offer Ids */
  privateOfferIds?: string[];
  /** SaaS Offer Status */
  status?: SaaSOfferStatus;
  /** ARM SaaS resource id */
  saasResourceId?: string;
}

export function offerDetailSerializer(item: OfferDetail): any {
  return {
    publisherId: item["publisherId"],
    id: item["id"],
    planId: item["planId"],
    planName: item["planName"],
    termUnit: item["termUnit"],
    termId: item["termId"],
    privateOfferId: item["privateOfferId"],
    privateOfferIds: !item["privateOfferIds"]
      ? item["privateOfferIds"]
      : item["privateOfferIds"].map((p: any) => {
          return p;
        }),
    status: item["status"],
    saasResourceId: item["saasResourceId"],
  };
}

export function offerDetailDeserializer(item: any): OfferDetail {
  return {
    publisherId: item["publisherId"],
    id: item["id"],
    planId: item["planId"],
    planName: item["planName"],
    termUnit: item["termUnit"],
    termId: item["termId"],
    privateOfferId: item["privateOfferId"],
    privateOfferIds: !item["privateOfferIds"]
      ? item["privateOfferIds"]
      : item["privateOfferIds"].map((p: any) => {
          return p;
        }),
    status: item["status"],
    saasResourceId: item["saasResourceId"],
  };
}

/** SaaS Offer Status for confluent RP */
export enum KnownSaaSOfferStatus {
  /** Started */
  Started = "Started",
  /** PendingFulfillmentStart */
  PendingFulfillmentStart = "PendingFulfillmentStart",
  /** InProgress */
  InProgress = "InProgress",
  /** Subscribed */
  Subscribed = "Subscribed",
  /** Suspended */
  Suspended = "Suspended",
  /** Reinstated */
  Reinstated = "Reinstated",
  /** Succeeded */
  Succeeded = "Succeeded",
  /** Failed */
  Failed = "Failed",
  /** Unsubscribed */
  Unsubscribed = "Unsubscribed",
  /** Updating */
  Updating = "Updating",
}

/**
 * SaaS Offer Status for confluent RP \
 * {@link KnownSaaSOfferStatus} can be used interchangeably with SaaSOfferStatus,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Started** \
 * **PendingFulfillmentStart** \
 * **InProgress** \
 * **Subscribed** \
 * **Suspended** \
 * **Reinstated** \
 * **Succeeded** \
 * **Failed** \
 * **Unsubscribed** \
 * **Updating**
 */
export type SaaSOfferStatus = string;

/** Subscriber detail */
export interface UserDetail {
  /** First name */
  firstName?: string;
  /** Last name */
  lastName?: string;
  /** Email address */
  emailAddress: string;
  /** User principal name */
  userPrincipalName?: string;
  /** AAD email address */
  aadEmail?: string;
}

export function userDetailSerializer(item: UserDetail): any {
  return {
    firstName: item["firstName"],
    lastName: item["lastName"],
    emailAddress: item["emailAddress"],
    userPrincipalName: item["userPrincipalName"],
    aadEmail: item["aadEmail"],
  };
}

export function userDetailDeserializer(item: any): UserDetail {
  return {
    firstName: item["firstName"],
    lastName: item["lastName"],
    emailAddress: item["emailAddress"],
    userPrincipalName: item["userPrincipalName"],
    aadEmail: item["aadEmail"],
  };
}

/** Link an existing Confluent organization */
export interface LinkOrganization {
  /** User auth token */
  token: string;
}

export function linkOrganizationSerializer(item: LinkOrganization): any {
  return { token: item["token"] };
}

export function linkOrganizationDeserializer(item: any): LinkOrganization {
  return {
    token: item["token"],
  };
}

/** Organization Resource update */
export interface OrganizationResourceUpdate {
  /** ARM resource tags */
  tags?: Record<string, string>;
}

export function organizationResourceUpdateSerializer(item: OrganizationResourceUpdate): any {
  return { tags: item["tags"] };
}

/** The response of a OrganizationResource list operation. */
export interface _OrganizationResourceListResult {
  /** The OrganizationResource items on this page */
  value: OrganizationResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _organizationResourceListResultDeserializer(
  item: any,
): _OrganizationResourceListResult {
  return {
    value: organizationResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function organizationResourceArraySerializer(result: Array<OrganizationResource>): any[] {
  return result.map((item) => {
    return organizationResourceSerializer(item);
  });
}

export function organizationResourceArrayDeserializer(result: Array<OrganizationResource>): any[] {
  return result.map((item) => {
    return organizationResourceDeserializer(item);
  });
}

/** List Access Request Model */
export interface ListAccessRequestModel {
  /** Search filters for the request */
  searchFilters?: Record<string, string>;
}

export function listAccessRequestModelSerializer(item: ListAccessRequestModel): any {
  return { searchFilters: item["searchFilters"] };
}

/** Result of POST request to list regions supported by confluent */
export interface ListRegionsSuccessResponse {
  /** List of regions supported by confluent */
  data?: RegionRecord[];
}

export function listRegionsSuccessResponseDeserializer(item: any): ListRegionsSuccessResponse {
  return {
    data: !item["data"] ? item["data"] : regionRecordArrayDeserializer(item["data"]),
  };
}

export function regionRecordArrayDeserializer(result: Array<RegionRecord>): any[] {
  return result.map((item) => {
    return regionRecordDeserializer(item);
  });
}

/** Details of region record */
export interface RegionRecord {
  /** Kind of the cluster */
  kind?: string;
  /** Id of the cluster */
  id?: string;
  /** Metadata of the record */
  metadata?: SCMetadataEntity;
  /** Specification of the region */
  spec?: RegionSpecEntity;
}

export function regionRecordDeserializer(item: any): RegionRecord {
  return {
    kind: item["kind"],
    id: item["id"],
    ...(!item["properties"]
      ? item["properties"]
      : _regionRecordPropertiesDeserializer(item["properties"])),
  };
}

/** Region Properties */
export interface RegionProperties {
  /** Metadata of the record */
  metadata?: SCMetadataEntity;
  /** Specification of the region */
  spec?: RegionSpecEntity;
}

export function regionPropertiesDeserializer(item: any): RegionProperties {
  return {
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntityDeserializer(item["metadata"]),
    spec: !item["spec"] ? item["spec"] : regionSpecEntityDeserializer(item["spec"]),
  };
}

/** Region spec details */
export interface RegionSpecEntity {
  /** Display Name of the region */
  name?: string;
  /** Cloud provider name */
  cloud?: string;
  /** Region name */
  regionName?: string;
  packages?: string[];
}

export function regionSpecEntityDeserializer(item: any): RegionSpecEntity {
  return {
    name: item["name"],
    cloud: item["cloud"],
    regionName: item["regionName"],
    packages: !item["packages"]
      ? item["packages"]
      : item["packages"].map((p: any) => {
          return p;
        }),
  };
}

/** SaaS-related data properties */
export interface SaaSData {
  /** SaaS resource id */
  saaSResourceId?: string;
}

export function saaSDataSerializer(item: SaaSData): any {
  return { saaSResourceId: item["saaSResourceId"] };
}

/** Response of get latest linked SaaS resource operation */
export interface LatestLinkedSaaSResponse {
  /** SaaS resource id */
  saaSResourceId?: string;
  /** Flag indicating if the SaaS resource is hidden */
  isHiddenSaaS?: boolean;
}

export function latestLinkedSaaSResponseDeserializer(item: any): LatestLinkedSaaSResponse {
  return {
    saaSResourceId: item["saaSResourceId"],
    isHiddenSaaS: item["isHiddenSaaS"],
  };
}

/** SaaS guid & PublisherId for Activate and Validate SaaS Resource */
export interface ActivateSaaSParameterRequest {
  /** SaaS guid for Activate and Validate SaaS Resource */
  saasGuid: string;
  /** Publisher Id for Confluent resource */
  publisherId?: string;
}

export function activateSaaSParameterRequestSerializer(item: ActivateSaaSParameterRequest): any {
  return { saasGuid: item["saasGuid"], publisherId: item["publisherId"] };
}

/** Marketplace SaaS resource details. */
export interface SaaSResourceDetailsResponse extends Resource {
  /** Id of the Marketplace SaaS Resource */
  saasId?: string;
}

export function saaSResourceDetailsResponseDeserializer(item: any): SaaSResourceDetailsResponse {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    saasId: item["saasId"],
  };
}

/** Details about environment name, metadata and environment id of an environment */
export interface SCEnvironmentRecord extends ProxyResource {
  /** Type of environment */
  kind?: string;
  /** Stream governance configuration */
  streamGovernanceConfig?: StreamGovernanceConfig;
  /** Metadata of the record */
  metadata?: SCMetadataEntity;
}

export function scEnvironmentRecordSerializer(item: SCEnvironmentRecord): any {
  return {
    kind: item["kind"],
    properties: areAllPropsUndefined(item, ["streamGovernanceConfig", "metadata"])
      ? undefined
      : _scEnvironmentRecordPropertiesSerializer(item),
  };
}

export function scEnvironmentRecordDeserializer(item: any): SCEnvironmentRecord {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    kind: item["kind"],
    ...(!item["properties"]
      ? item["properties"]
      : _scEnvironmentRecordPropertiesDeserializer(item["properties"])),
  };
}

/** Environment resource property */
export interface EnvironmentProperties {
  /** Stream governance configuration */
  streamGovernanceConfig?: StreamGovernanceConfig;
  /** Metadata of the record */
  metadata?: SCMetadataEntity;
}

export function environmentPropertiesSerializer(item: EnvironmentProperties): any {
  return {
    streamGovernanceConfig: !item["streamGovernanceConfig"]
      ? item["streamGovernanceConfig"]
      : streamGovernanceConfigSerializer(item["streamGovernanceConfig"]),
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntitySerializer(item["metadata"]),
  };
}

export function environmentPropertiesDeserializer(item: any): EnvironmentProperties {
  return {
    streamGovernanceConfig: !item["streamGovernanceConfig"]
      ? item["streamGovernanceConfig"]
      : streamGovernanceConfigDeserializer(item["streamGovernanceConfig"]),
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntityDeserializer(item["metadata"]),
  };
}

/** Stream governance configuration */
export interface StreamGovernanceConfig {
  /** Stream governance configuration */
  package?: Package;
}

export function streamGovernanceConfigSerializer(item: StreamGovernanceConfig): any {
  return { package: item["package"] };
}

export function streamGovernanceConfigDeserializer(item: any): StreamGovernanceConfig {
  return {
    package: item["package"],
  };
}

/** Stream Governance Package. Supported values are ESSENTIALS and ADVANCED */
export enum KnownPackage {
  /** ESSENTIALS */
  Essentials = "ESSENTIALS",
  /** ADVANCED */
  Advanced = "ADVANCED",
}

/**
 * Stream Governance Package. Supported values are ESSENTIALS and ADVANCED \
 * {@link KnownPackage} can be used interchangeably with Package,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **ESSENTIALS** \
 * **ADVANCED**
 */
export type Package = string;

/** Result of GET request to list Confluent operations. */
export interface _GetEnvironmentsResponse {
  /** The SCEnvironmentRecord items on this page */
  value: SCEnvironmentRecord[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _getEnvironmentsResponseDeserializer(item: any): _GetEnvironmentsResponse {
  return {
    value: scEnvironmentRecordArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function scEnvironmentRecordArraySerializer(result: Array<SCEnvironmentRecord>): any[] {
  return result.map((item) => {
    return scEnvironmentRecordSerializer(item);
  });
}

export function scEnvironmentRecordArrayDeserializer(result: Array<SCEnvironmentRecord>): any[] {
  return result.map((item) => {
    return scEnvironmentRecordDeserializer(item);
  });
}

/** Result of GET request to list schema registry clusters in the environment of a confluent organization */
export interface _ListSchemaRegistryClustersResponse {
  /** The SchemaRegistryClusterRecord items on this page */
  value: SchemaRegistryClusterRecord[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _listSchemaRegistryClustersResponseDeserializer(
  item: any,
): _ListSchemaRegistryClustersResponse {
  return {
    value: schemaRegistryClusterRecordArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function schemaRegistryClusterRecordArrayDeserializer(
  result: Array<SchemaRegistryClusterRecord>,
): any[] {
  return result.map((item) => {
    return schemaRegistryClusterRecordDeserializer(item);
  });
}

/** Details of schema registry cluster record */
export interface SchemaRegistryClusterRecord {
  /** Kind of the cluster */
  kind?: string;
  /** Id of the cluster */
  id?: string;
  /** Metadata of the record */
  metadata?: SCMetadataEntity;
  /** Specification of the schema registry cluster */
  spec?: SchemaRegistryClusterSpecEntity;
  /** Specification of the cluster status */
  status?: SchemaRegistryClusterStatusEntity;
}

export function schemaRegistryClusterRecordDeserializer(item: any): SchemaRegistryClusterRecord {
  return {
    kind: item["kind"],
    id: item["id"],
    ...(!item["properties"]
      ? item["properties"]
      : _schemaRegistryClusterRecordPropertiesDeserializer(item["properties"])),
  };
}

/** Schema Registry Cluster Properties */
export interface SchemaRegistryClusterProperties {
  /** Metadata of the record */
  metadata?: SCMetadataEntity;
  /** Specification of the schema registry cluster */
  spec?: SchemaRegistryClusterSpecEntity;
  /** Specification of the cluster status */
  status?: SchemaRegistryClusterStatusEntity;
}

export function schemaRegistryClusterPropertiesDeserializer(
  item: any,
): SchemaRegistryClusterProperties {
  return {
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntityDeserializer(item["metadata"]),
    spec: !item["spec"] ? item["spec"] : schemaRegistryClusterSpecEntityDeserializer(item["spec"]),
    status: !item["status"]
      ? item["status"]
      : schemaRegistryClusterStatusEntityDeserializer(item["status"]),
  };
}

/** Details of schema registry cluster spec */
export interface SchemaRegistryClusterSpecEntity {
  /** Name of the schema registry cluster */
  name?: string;
  /** Http endpoint of the cluster */
  httpEndpoint?: string;
  /** Type of the cluster package Advanced, essentials */
  package?: string;
  /** Region details of the schema registry cluster */
  region?: SchemaRegistryClusterEnvironmentRegionEntity;
  /** Environment details of the schema registry cluster */
  environment?: SchemaRegistryClusterEnvironmentRegionEntity;
  /** The cloud service provider */
  cloud?: string;
}

export function schemaRegistryClusterSpecEntityDeserializer(
  item: any,
): SchemaRegistryClusterSpecEntity {
  return {
    name: item["name"],
    httpEndpoint: item["httpEndpoint"],
    package: item["package"],
    region: !item["region"]
      ? item["region"]
      : schemaRegistryClusterEnvironmentRegionEntityDeserializer(item["region"]),
    environment: !item["environment"]
      ? item["environment"]
      : schemaRegistryClusterEnvironmentRegionEntityDeserializer(item["environment"]),
    cloud: item["cloud"],
  };
}

/** The environment associated with this object */
export interface SchemaRegistryClusterEnvironmentRegionEntity {
  /** ID of the referred resource */
  id?: string;
  /** API URL for accessing or modifying the referred object */
  related?: string;
  /** CRN reference to the referred resource */
  resourceName?: string;
}

export function schemaRegistryClusterEnvironmentRegionEntityDeserializer(
  item: any,
): SchemaRegistryClusterEnvironmentRegionEntity {
  return {
    id: item["id"],
    related: item["related"],
    resourceName: item["resourceName"],
  };
}

/** Status of the schema registry cluster record */
export interface SchemaRegistryClusterStatusEntity {
  /** The lifecycle phase of the cluster */
  phase?: string;
}

export function schemaRegistryClusterStatusEntityDeserializer(
  item: any,
): SchemaRegistryClusterStatusEntity {
  return {
    phase: item["phase"],
  };
}

/** Details of cluster record */
export interface SCClusterRecord extends ProxyResource {
  /** Type of cluster */
  kind?: string;
  /** Metadata of the record */
  metadata?: SCMetadataEntity;
  /** Specification of the cluster */
  spec?: SCClusterSpecEntity;
  /** Specification of the cluster status */
  status?: ClusterStatusEntity;
}

export function scClusterRecordSerializer(item: SCClusterRecord): any {
  return {
    kind: item["kind"],
    properties: areAllPropsUndefined(item, ["metadata", "spec", "status"])
      ? undefined
      : _scClusterRecordPropertiesSerializer(item),
  };
}

export function scClusterRecordDeserializer(item: any): SCClusterRecord {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    kind: item["kind"],
    ...(!item["properties"]
      ? item["properties"]
      : _scClusterRecordPropertiesDeserializer(item["properties"])),
  };
}

/** Service Connector Cluster Properties */
export interface ClusterProperties {
  /** Metadata of the record */
  metadata?: SCMetadataEntity;
  /** Specification of the cluster */
  spec?: SCClusterSpecEntity;
  /** Specification of the cluster status */
  status?: ClusterStatusEntity;
}

export function clusterPropertiesSerializer(item: ClusterProperties): any {
  return {
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntitySerializer(item["metadata"]),
    spec: !item["spec"] ? item["spec"] : scClusterSpecEntitySerializer(item["spec"]),
    status: !item["status"] ? item["status"] : clusterStatusEntitySerializer(item["status"]),
  };
}

export function clusterPropertiesDeserializer(item: any): ClusterProperties {
  return {
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntityDeserializer(item["metadata"]),
    spec: !item["spec"] ? item["spec"] : scClusterSpecEntityDeserializer(item["spec"]),
    status: !item["status"] ? item["status"] : clusterStatusEntityDeserializer(item["status"]),
  };
}

/** Spec of the cluster record */
export interface SCClusterSpecEntity {
  /** The name of the cluster */
  name?: string;
  /** The availability zone configuration of the cluster */
  availability?: string;
  /** The cloud service provider */
  cloud?: string;
  /** type of zone availability */
  zone?: string;
  /** Stream governance configuration */
  package?: Package;
  /** The cloud service provider region */
  region?: string;
  /** The bootstrap endpoint used by Kafka clients to connect to the cluster */
  kafkaBootstrapEndpoint?: string;
  /** The cluster HTTP request URL. */
  httpEndpoint?: string;
  /** The Kafka API cluster endpoint */
  apiEndpoint?: string;
  /** Specification of the cluster configuration */
  config?: ClusterConfigEntity;
  /** Specification of the cluster environment */
  environment?: SCClusterNetworkEnvironmentEntity;
  /** Specification of the cluster network */
  network?: SCClusterNetworkEnvironmentEntity;
  /** Specification of the cluster byok */
  byok?: SCClusterByokEntity;
}

export function scClusterSpecEntitySerializer(item: SCClusterSpecEntity): any {
  return {
    name: item["name"],
    availability: item["availability"],
    cloud: item["cloud"],
    zone: item["zone"],
    package: item["package"],
    region: item["region"],
    kafkaBootstrapEndpoint: item["kafkaBootstrapEndpoint"],
    httpEndpoint: item["httpEndpoint"],
    apiEndpoint: item["apiEndpoint"],
    config: !item["config"] ? item["config"] : clusterConfigEntitySerializer(item["config"]),
    environment: !item["environment"]
      ? item["environment"]
      : scClusterNetworkEnvironmentEntitySerializer(item["environment"]),
    network: !item["network"]
      ? item["network"]
      : scClusterNetworkEnvironmentEntitySerializer(item["network"]),
    byok: !item["byok"] ? item["byok"] : scClusterByokEntitySerializer(item["byok"]),
  };
}

export function scClusterSpecEntityDeserializer(item: any): SCClusterSpecEntity {
  return {
    name: item["name"],
    availability: item["availability"],
    cloud: item["cloud"],
    zone: item["zone"],
    package: item["package"],
    region: item["region"],
    kafkaBootstrapEndpoint: item["kafkaBootstrapEndpoint"],
    httpEndpoint: item["httpEndpoint"],
    apiEndpoint: item["apiEndpoint"],
    config: !item["config"] ? item["config"] : clusterConfigEntityDeserializer(item["config"]),
    environment: !item["environment"]
      ? item["environment"]
      : scClusterNetworkEnvironmentEntityDeserializer(item["environment"]),
    network: !item["network"]
      ? item["network"]
      : scClusterNetworkEnvironmentEntityDeserializer(item["network"]),
    byok: !item["byok"] ? item["byok"] : scClusterByokEntityDeserializer(item["byok"]),
  };
}

/** The configuration of the Kafka cluster */
export interface ClusterConfigEntity {
  /** The lifecycle phase of the cluster */
  kind?: string;
}

export function clusterConfigEntitySerializer(item: ClusterConfigEntity): any {
  return { kind: item["kind"] };
}

export function clusterConfigEntityDeserializer(item: any): ClusterConfigEntity {
  return {
    kind: item["kind"],
  };
}

/** The environment or the network to which cluster belongs */
export interface SCClusterNetworkEnvironmentEntity {
  /** ID of the referred resource */
  id?: string;
  /** Environment of the referred resource */
  environment?: string;
  /** API URL for accessing or modifying the referred object */
  related?: string;
  /** CRN reference to the referred resource */
  resourceName?: string;
}

export function scClusterNetworkEnvironmentEntitySerializer(
  item: SCClusterNetworkEnvironmentEntity,
): any {
  return {
    id: item["id"],
    environment: item["environment"],
    related: item["related"],
    resourceName: item["resourceName"],
  };
}

export function scClusterNetworkEnvironmentEntityDeserializer(
  item: any,
): SCClusterNetworkEnvironmentEntity {
  return {
    id: item["id"],
    environment: item["environment"],
    related: item["related"],
    resourceName: item["resourceName"],
  };
}

/** The network associated with this object */
export interface SCClusterByokEntity {
  /** ID of the referred resource */
  id?: string;
  /** API URL for accessing or modifying the referred object */
  related?: string;
  /** CRN reference to the referred resource */
  resourceName?: string;
}

export function scClusterByokEntitySerializer(item: SCClusterByokEntity): any {
  return { id: item["id"], related: item["related"], resourceName: item["resourceName"] };
}

export function scClusterByokEntityDeserializer(item: any): SCClusterByokEntity {
  return {
    id: item["id"],
    related: item["related"],
    resourceName: item["resourceName"],
  };
}

/** Status of the cluster record */
export interface ClusterStatusEntity {
  /** The lifecycle phase of the cluster */
  phase?: string;
  /** The number of Confluent Kafka Units */
  cku?: number;
}

export function clusterStatusEntitySerializer(item: ClusterStatusEntity): any {
  return { phase: item["phase"], cku: item["cku"] };
}

export function clusterStatusEntityDeserializer(item: any): ClusterStatusEntity {
  return {
    phase: item["phase"],
    cku: item["cku"],
  };
}

/** Result of GET request to list clusters in the environment of a confluent organization */
export interface _ListClustersSuccessResponse {
  /** The SCClusterRecord items on this page */
  value: SCClusterRecord[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _listClustersSuccessResponseDeserializer(item: any): _ListClustersSuccessResponse {
  return {
    value: scClusterRecordArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function scClusterRecordArraySerializer(result: Array<SCClusterRecord>): any[] {
  return result.map((item) => {
    return scClusterRecordSerializer(item);
  });
}

export function scClusterRecordArrayDeserializer(result: Array<SCClusterRecord>): any[] {
  return result.map((item) => {
    return scClusterRecordDeserializer(item);
  });
}

/** Create API Key model */
export interface CreateAPIKeyModel {
  /** Name of the API Key */
  name?: string;
  /** Description of the API Key */
  description?: string;
}

export function createAPIKeyModelSerializer(item: CreateAPIKeyModel): any {
  return { name: item["name"], description: item["description"] };
}

/** List users success response */
export interface AccessListUsersSuccessResponse {
  /** Type of response */
  kind?: string;
  /** Metadata of the list */
  metadata?: ConfluentListMetadata;
  /** Data of the users list */
  data?: UserRecord[];
}

export function accessListUsersSuccessResponseDeserializer(
  item: any,
): AccessListUsersSuccessResponse {
  return {
    kind: item["kind"],
    metadata: !item["metadata"]
      ? item["metadata"]
      : confluentListMetadataDeserializer(item["metadata"]),
    data: !item["data"] ? item["data"] : userRecordArrayDeserializer(item["data"]),
  };
}

/** Metadata of the list */
export interface ConfluentListMetadata {
  /** First page of the list */
  first?: string;
  /** Last page of the list */
  last?: string;
  /** Previous page of the list */
  prev?: string;
  /** Next page of the list */
  next?: string;
  /** Total size of the list */
  totalSize?: number;
}

export function confluentListMetadataDeserializer(item: any): ConfluentListMetadata {
  return {
    first: item["first"],
    last: item["last"],
    prev: item["prev"],
    next: item["next"],
    totalSize: item["total_size"],
  };
}

export function userRecordArrayDeserializer(result: Array<UserRecord>): any[] {
  return result.map((item) => {
    return userRecordDeserializer(item);
  });
}

/** Record of the user */
export interface UserRecord {
  /** Type of account */
  kind?: string;
  /** Id of the user */
  id?: string;
  /** Metadata of the record */
  metadata?: MetadataEntity;
  /** Email of the user */
  email?: string;
  /** Name of the user */
  fullName?: string;
  /** Auth type of the user */
  authType?: string;
}

export function userRecordDeserializer(item: any): UserRecord {
  return {
    kind: item["kind"],
    id: item["id"],
    metadata: !item["metadata"] ? item["metadata"] : metadataEntityDeserializer(item["metadata"]),
    email: item["email"],
    fullName: item["full_name"],
    authType: item["auth_type"],
  };
}

/** Metadata of the data record */
export interface MetadataEntity {
  /** Self lookup url */
  self?: string;
  /** Resource name of the record */
  resourceName?: string;
  /** Created Date Time */
  createdAt?: string;
  /** Updated Date time */
  updatedAt?: string;
  /** Deleted Date time */
  deletedAt?: string;
}

export function metadataEntityDeserializer(item: any): MetadataEntity {
  return {
    self: item["self"],
    resourceName: item["resource_name"],
    createdAt: item["created_at"],
    updatedAt: item["updated_at"],
    deletedAt: item["deleted_at"],
  };
}

/** List service accounts success response */
export interface AccessListServiceAccountsSuccessResponse {
  /** Type of response */
  kind?: string;
  /** Metadata of the list */
  metadata?: ConfluentListMetadata;
  /** Data of the service accounts list */
  data?: ServiceAccountRecord[];
}

export function accessListServiceAccountsSuccessResponseDeserializer(
  item: any,
): AccessListServiceAccountsSuccessResponse {
  return {
    kind: item["kind"],
    metadata: !item["metadata"]
      ? item["metadata"]
      : confluentListMetadataDeserializer(item["metadata"]),
    data: !item["data"] ? item["data"] : serviceAccountRecordArrayDeserializer(item["data"]),
  };
}

export function serviceAccountRecordArrayDeserializer(result: Array<ServiceAccountRecord>): any[] {
  return result.map((item) => {
    return serviceAccountRecordDeserializer(item);
  });
}

/** Record of the service account */
export interface ServiceAccountRecord {
  /** Type of account */
  kind?: string;
  /** Id of the service account */
  id?: string;
  /** Metadata of the record */
  metadata?: MetadataEntity;
  /** Name of the service account */
  displayName?: string;
  /** Description of the service account */
  description?: string;
}

export function serviceAccountRecordDeserializer(item: any): ServiceAccountRecord {
  return {
    kind: item["kind"],
    id: item["id"],
    metadata: !item["metadata"] ? item["metadata"] : metadataEntityDeserializer(item["metadata"]),
    displayName: item["display_name"],
    description: item["description"],
  };
}

/** List invitations success response */
export interface AccessListInvitationsSuccessResponse {
  /** Type of response */
  kind?: string;
  /** Metadata of the list */
  metadata?: ConfluentListMetadata;
  /** Data of the invitations list */
  data?: InvitationRecord[];
}

export function accessListInvitationsSuccessResponseDeserializer(
  item: any,
): AccessListInvitationsSuccessResponse {
  return {
    kind: item["kind"],
    metadata: !item["metadata"]
      ? item["metadata"]
      : confluentListMetadataDeserializer(item["metadata"]),
    data: !item["data"] ? item["data"] : invitationRecordArrayDeserializer(item["data"]),
  };
}

export function invitationRecordArrayDeserializer(result: Array<InvitationRecord>): any[] {
  return result.map((item) => {
    return invitationRecordDeserializer(item);
  });
}

/** Record of the invitation */
export interface InvitationRecord {
  /** Type of account */
  kind?: string;
  /** Id of the invitation */
  id?: string;
  /** Metadata of the record */
  metadata?: MetadataEntity;
  /** Email of the user */
  email?: string;
  /** Auth type of the user */
  authType?: string;
  /** Status of the invitation */
  status?: string;
  /** Accepted date time of the invitation */
  acceptedAt?: string;
  /** Expiration date time of the invitation */
  expiresAt?: string;
}

export function invitationRecordDeserializer(item: any): InvitationRecord {
  return {
    kind: item["kind"],
    id: item["id"],
    metadata: !item["metadata"] ? item["metadata"] : metadataEntityDeserializer(item["metadata"]),
    email: item["email"],
    authType: item["auth_type"],
    status: item["status"],
    acceptedAt: item["accepted_at"],
    expiresAt: item["expires_at"],
  };
}

/** Invite User Account model */
export interface AccessInviteUserAccountModel {
  /** Id of the organization */
  organizationId?: string;
  /** Email of the logged in user */
  email?: string;
  /** Upn of the logged in user */
  upn?: string;
  /** Details of the user who is being invited */
  invitedUserDetails?: AccessInvitedUserDetails;
}

export function accessInviteUserAccountModelSerializer(item: AccessInviteUserAccountModel): any {
  return {
    organizationId: item["organizationId"],
    email: item["email"],
    upn: item["upn"],
    invitedUserDetails: !item["invitedUserDetails"]
      ? item["invitedUserDetails"]
      : accessInvitedUserDetailsSerializer(item["invitedUserDetails"]),
  };
}

/** Details of the user being invited */
export interface AccessInvitedUserDetails {
  /** UPN/Email of the user who is being invited */
  invitedEmail?: string;
  /** Auth type of the user */
  authType?: string;
}

export function accessInvitedUserDetailsSerializer(item: AccessInvitedUserDetails): any {
  return { invitedEmail: item["invitedEmail"], auth_type: item["authType"] };
}

/** Details of the environments returned on successful response */
export interface AccessListEnvironmentsSuccessResponse {
  /** Type of response */
  kind?: string;
  /** Metadata of the  environment list */
  metadata?: ConfluentListMetadata;
  /** Environment list data */
  data?: EnvironmentRecord[];
}

export function accessListEnvironmentsSuccessResponseDeserializer(
  item: any,
): AccessListEnvironmentsSuccessResponse {
  return {
    kind: item["kind"],
    metadata: !item["metadata"]
      ? item["metadata"]
      : confluentListMetadataDeserializer(item["metadata"]),
    data: !item["data"] ? item["data"] : environmentRecordArrayDeserializer(item["data"]),
  };
}

export function environmentRecordArrayDeserializer(result: Array<EnvironmentRecord>): any[] {
  return result.map((item) => {
    return environmentRecordDeserializer(item);
  });
}

/** Details about environment name, metadata and environment id of an environment */
export interface EnvironmentRecord {
  /** Type of environment */
  kind?: string;
  /** Id of the environment */
  id?: string;
  /** Metadata of the record */
  metadata?: MetadataEntity;
  /** Display name of the user */
  displayName?: string;
}

export function environmentRecordDeserializer(item: any): EnvironmentRecord {
  return {
    kind: item["kind"],
    id: item["id"],
    metadata: !item["metadata"] ? item["metadata"] : metadataEntityDeserializer(item["metadata"]),
    displayName: item["display_name"],
  };
}

/** Details of the clusters returned on successful response */
export interface AccessListClusterSuccessResponse {
  /** Type of response */
  kind?: string;
  /** Metadata of the list */
  metadata?: ConfluentListMetadata;
  /** List of clusters */
  data?: ClusterRecord[];
}

export function accessListClusterSuccessResponseDeserializer(
  item: any,
): AccessListClusterSuccessResponse {
  return {
    kind: item["kind"],
    metadata: !item["metadata"]
      ? item["metadata"]
      : confluentListMetadataDeserializer(item["metadata"]),
    data: !item["data"] ? item["data"] : clusterRecordArrayDeserializer(item["data"]),
  };
}

export function clusterRecordArrayDeserializer(result: Array<ClusterRecord>): any[] {
  return result.map((item) => {
    return clusterRecordDeserializer(item);
  });
}

/** Details of cluster record */
export interface ClusterRecord {
  /** Type of cluster */
  kind?: string;
  /** Id of the cluster */
  id?: string;
  /** Metadata of the record */
  metadata?: MetadataEntity;
  /** Display name of the cluster */
  displayName?: string;
  /** Specification of the cluster */
  spec?: ClusterSpecEntity;
  /** Specification of the cluster */
  status?: ClusterStatusEntity;
}

export function clusterRecordDeserializer(item: any): ClusterRecord {
  return {
    kind: item["kind"],
    id: item["id"],
    metadata: !item["metadata"] ? item["metadata"] : metadataEntityDeserializer(item["metadata"]),
    displayName: item["display_name"],
    spec: !item["spec"] ? item["spec"] : clusterSpecEntityDeserializer(item["spec"]),
    status: !item["status"] ? item["status"] : clusterStatusEntityDeserializer(item["status"]),
  };
}

/** Spec of the cluster record */
export interface ClusterSpecEntity {
  /** The name of the cluster */
  displayName?: string;
  /** The availability zone configuration of the cluster */
  availability?: string;
  /** The cloud service provider */
  cloud?: string;
  /** type of zone availability */
  zone?: string;
  /** The cloud service provider region */
  region?: string;
  /** The bootstrap endpoint used by Kafka clients to connect to the cluster */
  kafkaBootstrapEndpoint?: string;
  /** The cluster HTTP request URL. */
  httpEndpoint?: string;
  /** The Kafka API cluster endpoint */
  apiEndpoint?: string;
  /** Specification of the cluster */
  config?: ClusterConfigEntity;
  /** Specification of the cluster */
  environment?: ClusterEnvironmentEntity;
  /** Specification of the cluster */
  network?: ClusterNetworkEntity;
  /** Specification of the cluster */
  byok?: ClusterByokEntity;
}

export function clusterSpecEntityDeserializer(item: any): ClusterSpecEntity {
  return {
    displayName: item["display_name"],
    availability: item["availability"],
    cloud: item["cloud"],
    zone: item["zone"],
    region: item["region"],
    kafkaBootstrapEndpoint: item["kafka_bootstrap_endpoint"],
    httpEndpoint: item["http_endpoint"],
    apiEndpoint: item["api_endpoint"],
    config: !item["config"] ? item["config"] : clusterConfigEntityDeserializer(item["config"]),
    environment: !item["environment"]
      ? item["environment"]
      : clusterEnvironmentEntityDeserializer(item["environment"]),
    network: !item["network"] ? item["network"] : clusterNetworkEntityDeserializer(item["network"]),
    byok: !item["byok"] ? item["byok"] : clusterByokEntityDeserializer(item["byok"]),
  };
}

/** The environment to which cluster belongs */
export interface ClusterEnvironmentEntity {
  /** ID of the referred resource */
  id?: string;
  /** Environment of the referred resource */
  environment?: string;
  /** API URL for accessing or modifying the referred object */
  related?: string;
  /** CRN reference to the referred resource */
  resourceName?: string;
}

export function clusterEnvironmentEntityDeserializer(item: any): ClusterEnvironmentEntity {
  return {
    id: item["id"],
    environment: item["environment"],
    related: item["related"],
    resourceName: item["resource_name"],
  };
}

/** The network associated with this object */
export interface ClusterNetworkEntity {
  /** ID of the referred resource */
  id?: string;
  /** Environment of the referred resource */
  environment?: string;
  /** API URL for accessing or modifying the referred object */
  related?: string;
  /** CRN reference to the referred resource */
  resourceName?: string;
}

export function clusterNetworkEntityDeserializer(item: any): ClusterNetworkEntity {
  return {
    id: item["id"],
    environment: item["environment"],
    related: item["related"],
    resourceName: item["resource_name"],
  };
}

/** The network associated with this object */
export interface ClusterByokEntity {
  /** ID of the referred resource */
  id?: string;
  /** API URL for accessing or modifying the referred object */
  related?: string;
  /** CRN reference to the referred resource */
  resourceName?: string;
}

export function clusterByokEntityDeserializer(item: any): ClusterByokEntity {
  return {
    id: item["id"],
    related: item["related"],
    resourceName: item["resource_name"],
  };
}

/** Details of the role bindings returned on successful response */
export interface AccessListRoleBindingsSuccessResponse {
  /** Type of response */
  kind?: string;
  /** Metadata of the list */
  metadata?: ConfluentListMetadata;
  /** List of role binding */
  data?: RoleBindingRecord[];
}

export function accessListRoleBindingsSuccessResponseDeserializer(
  item: any,
): AccessListRoleBindingsSuccessResponse {
  return {
    kind: item["kind"],
    metadata: !item["metadata"]
      ? item["metadata"]
      : confluentListMetadataDeserializer(item["metadata"]),
    data: !item["data"] ? item["data"] : roleBindingRecordArrayDeserializer(item["data"]),
  };
}

export function roleBindingRecordArrayDeserializer(result: Array<RoleBindingRecord>): any[] {
  return result.map((item) => {
    return roleBindingRecordDeserializer(item);
  });
}

/** Details on principal, role name and crn pattern of a role binding */
export interface RoleBindingRecord {
  /** The type of the resource. */
  kind?: string;
  /** Id of the role binding */
  id?: string;
  /** Metadata of the record */
  metadata?: MetadataEntity;
  /** The principal User or Group to bind the role to */
  principal?: string;
  /** The name of the role to bind to the principal */
  roleName?: string;
  /** A CRN that specifies the scope and resource patterns necessary for the role to bind */
  crnPattern?: string;
}

export function roleBindingRecordDeserializer(item: any): RoleBindingRecord {
  return {
    kind: item["kind"],
    id: item["id"],
    metadata: !item["metadata"] ? item["metadata"] : metadataEntityDeserializer(item["metadata"]),
    principal: item["principal"],
    roleName: item["role_name"],
    crnPattern: item["crn_pattern"],
  };
}

/** Create role binding request model */
export interface AccessCreateRoleBindingRequestModel {
  /** The principal User or Group to bind the role to */
  principal?: string;
  /** The name of the role to bind to the principal */
  roleName?: string;
  /** A CRN that specifies the scope and resource patterns necessary for the role to bind */
  crnPattern?: string;
}

export function accessCreateRoleBindingRequestModelSerializer(
  item: AccessCreateRoleBindingRequestModel,
): any {
  return {
    principal: item["principal"],
    role_name: item["roleName"],
    crn_pattern: item["crnPattern"],
  };
}

/** Details of the role binding names returned on successful response */
export interface AccessRoleBindingNameListSuccessResponse {
  /** Type of response */
  kind?: string;
  /** Metadata of the list */
  metadata?: ConfluentListMetadata;
  /** List of role binding names */
  data?: string[];
}

export function accessRoleBindingNameListSuccessResponseDeserializer(
  item: any,
): AccessRoleBindingNameListSuccessResponse {
  return {
    kind: item["kind"],
    metadata: !item["metadata"]
      ? item["metadata"]
      : confluentListMetadataDeserializer(item["metadata"]),
    data: !item["data"]
      ? item["data"]
      : item["data"].map((p: any) => {
          return p;
        }),
  };
}

/** Details of connector record */
export interface ConnectorResource extends ProxyResource {
  /** Connector Info Base */
  connectorBasicInfo?: ConnectorInfoBase;
  /** Connector Service type info base properties. */
  connectorServiceTypeInfo?: ConnectorServiceTypeInfoBaseUnion;
  /** The connection information consumed by applications. */
  partnerConnectorInfo?: PartnerInfoBaseUnion;
}

export function connectorResourceSerializer(item: ConnectorResource): any {
  return { properties: _connectorResourcePropertiesSerializer(item) };
}

export function connectorResourceDeserializer(item: any): ConnectorResource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    ..._connectorResourcePropertiesDeserializer(item["properties"]),
  };
}

/** The resource properties of the Connector */
export interface ConnectorResourceProperties {
  /** Connector Info Base */
  connectorBasicInfo?: ConnectorInfoBase;
  /** Connector Service type info base properties. */
  connectorServiceTypeInfo?: ConnectorServiceTypeInfoBaseUnion;
  /** The connection information consumed by applications. */
  partnerConnectorInfo?: PartnerInfoBaseUnion;
}

export function connectorResourcePropertiesSerializer(item: ConnectorResourceProperties): any {
  return {
    connectorBasicInfo: !item["connectorBasicInfo"]
      ? item["connectorBasicInfo"]
      : connectorInfoBaseSerializer(item["connectorBasicInfo"]),
    connectorServiceTypeInfo: !item["connectorServiceTypeInfo"]
      ? item["connectorServiceTypeInfo"]
      : connectorServiceTypeInfoBaseUnionSerializer(item["connectorServiceTypeInfo"]),
    partnerConnectorInfo: !item["partnerConnectorInfo"]
      ? item["partnerConnectorInfo"]
      : partnerInfoBaseUnionSerializer(item["partnerConnectorInfo"]),
  };
}

export function connectorResourcePropertiesDeserializer(item: any): ConnectorResourceProperties {
  return {
    connectorBasicInfo: !item["connectorBasicInfo"]
      ? item["connectorBasicInfo"]
      : connectorInfoBaseDeserializer(item["connectorBasicInfo"]),
    connectorServiceTypeInfo: !item["connectorServiceTypeInfo"]
      ? item["connectorServiceTypeInfo"]
      : connectorServiceTypeInfoBaseUnionDeserializer(item["connectorServiceTypeInfo"]),
    partnerConnectorInfo: !item["partnerConnectorInfo"]
      ? item["partnerConnectorInfo"]
      : partnerInfoBaseUnionDeserializer(item["partnerConnectorInfo"]),
  };
}

/** Connector Info Base properties */
export interface ConnectorInfoBase {
  /** Connector Type */
  connectorType?: ConnectorType;
  /** Connector Class */
  connectorClass?: ConnectorClass;
  /** Connector Name */
  connectorName?: string;
  /** Connector Id */
  connectorId?: string;
  /** Connector Status */
  connectorState?: ConnectorStatus;
}

export function connectorInfoBaseSerializer(item: ConnectorInfoBase): any {
  return {
    connectorType: item["connectorType"],
    connectorClass: item["connectorClass"],
    connectorName: item["connectorName"],
    connectorId: item["connectorId"],
    connectorState: item["connectorState"],
  };
}

export function connectorInfoBaseDeserializer(item: any): ConnectorInfoBase {
  return {
    connectorType: item["connectorType"],
    connectorClass: item["connectorClass"],
    connectorName: item["connectorName"],
    connectorId: item["connectorId"],
    connectorState: item["connectorState"],
  };
}

/** Connector Type */
export enum KnownConnectorType {
  /** SINK */
  Sink = "SINK",
  /** SOURCE */
  Source = "SOURCE",
}

/**
 * Connector Type \
 * {@link KnownConnectorType} can be used interchangeably with ConnectorType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **SINK** \
 * **SOURCE**
 */
export type ConnectorType = string;

/** Connector Class */
export enum KnownConnectorClass {
  /** AZUREBLOBSOURCE */
  Azureblobsource = "AZUREBLOBSOURCE",
  /** AZUREBLOBSINK */
  Azureblobsink = "AZUREBLOBSINK",
  /** AZURECOSMOSV2SINK */
  Azurecosmosv2Sink = "AZURECOSMOSV2SINK",
  /** AZURECOSMOSV2SOURCE */
  Azurecosmosv2Source = "AZURECOSMOSV2SOURCE",
}

/**
 * Connector Class \
 * {@link KnownConnectorClass} can be used interchangeably with ConnectorClass,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **AZUREBLOBSOURCE** \
 * **AZUREBLOBSINK** \
 * **AZURECOSMOSV2SINK** \
 * **AZURECOSMOSV2SOURCE**
 */
export type ConnectorClass = string;

/** Connector Status */
export enum KnownConnectorStatus {
  /** PROVISIONING */
  Provisioning = "PROVISIONING",
  /** RUNNING */
  Running = "RUNNING",
  /** PAUSED */
  Paused = "PAUSED",
  /** FAILED */
  Failed = "FAILED",
}

/**
 * Connector Status \
 * {@link KnownConnectorStatus} can be used interchangeably with ConnectorStatus,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **PROVISIONING** \
 * **RUNNING** \
 * **PAUSED** \
 * **FAILED**
 */
export type ConnectorStatus = string;

/** The connector service type info */
export interface ConnectorServiceTypeInfoBase {
  /** The connector service type. */
  /** The discriminator possible values: AzureBlobStorageSinkConnector, AzureBlobStorageSourceConnector, AzureCosmosDBSinkConnector, AzureCosmosDBSourceConnector, AzureSynapseAnalyticsSinkConnector */
  connectorServiceType: ConnectorServiceType;
}

export function connectorServiceTypeInfoBaseSerializer(item: ConnectorServiceTypeInfoBase): any {
  return { connectorServiceType: item["connectorServiceType"] };
}

export function connectorServiceTypeInfoBaseDeserializer(item: any): ConnectorServiceTypeInfoBase {
  return {
    connectorServiceType: item["connectorServiceType"],
  };
}

/** Alias for ConnectorServiceTypeInfoBaseUnion */
export type ConnectorServiceTypeInfoBaseUnion =
  | AzureBlobStorageSinkConnectorServiceInfo
  | AzureBlobStorageSourceConnectorServiceInfo
  | AzureCosmosDBSinkConnectorServiceInfo
  | AzureCosmosDBSourceConnectorServiceInfo
  | AzureSynapseAnalyticsSinkConnectorServiceInfo
  | ConnectorServiceTypeInfoBase;

export function connectorServiceTypeInfoBaseUnionSerializer(
  item: ConnectorServiceTypeInfoBaseUnion,
): any {
  switch (item.connectorServiceType) {
    case "AzureBlobStorageSinkConnector":
      return azureBlobStorageSinkConnectorServiceInfoSerializer(
        item as AzureBlobStorageSinkConnectorServiceInfo,
      );

    case "AzureBlobStorageSourceConnector":
      return azureBlobStorageSourceConnectorServiceInfoSerializer(
        item as AzureBlobStorageSourceConnectorServiceInfo,
      );

    case "AzureCosmosDBSinkConnector":
      return azureCosmosDBSinkConnectorServiceInfoSerializer(
        item as AzureCosmosDBSinkConnectorServiceInfo,
      );

    case "AzureCosmosDBSourceConnector":
      return azureCosmosDBSourceConnectorServiceInfoSerializer(
        item as AzureCosmosDBSourceConnectorServiceInfo,
      );

    case "AzureSynapseAnalyticsSinkConnector":
      return azureSynapseAnalyticsSinkConnectorServiceInfoSerializer(
        item as AzureSynapseAnalyticsSinkConnectorServiceInfo,
      );

    default:
      return connectorServiceTypeInfoBaseSerializer(item);
  }
}

export function connectorServiceTypeInfoBaseUnionDeserializer(
  item: any,
): ConnectorServiceTypeInfoBaseUnion {
  switch (item["connectorServiceType"]) {
    case "AzureBlobStorageSinkConnector":
      return azureBlobStorageSinkConnectorServiceInfoDeserializer(
        item as AzureBlobStorageSinkConnectorServiceInfo,
      );

    case "AzureBlobStorageSourceConnector":
      return azureBlobStorageSourceConnectorServiceInfoDeserializer(
        item as AzureBlobStorageSourceConnectorServiceInfo,
      );

    case "AzureCosmosDBSinkConnector":
      return azureCosmosDBSinkConnectorServiceInfoDeserializer(
        item as AzureCosmosDBSinkConnectorServiceInfo,
      );

    case "AzureCosmosDBSourceConnector":
      return azureCosmosDBSourceConnectorServiceInfoDeserializer(
        item as AzureCosmosDBSourceConnectorServiceInfo,
      );

    case "AzureSynapseAnalyticsSinkConnector":
      return azureSynapseAnalyticsSinkConnectorServiceInfoDeserializer(
        item as AzureSynapseAnalyticsSinkConnectorServiceInfo,
      );

    default:
      return connectorServiceTypeInfoBaseDeserializer(item);
  }
}

/** The connector service type. */
export enum KnownConnectorServiceType {
  /** AzureBlobStorageSinkConnector */
  AzureBlobStorageSinkConnector = "AzureBlobStorageSinkConnector",
  /** AzureBlobStorageSourceConnector */
  AzureBlobStorageSourceConnector = "AzureBlobStorageSourceConnector",
  /** AzureCosmosDBSinkConnector */
  AzureCosmosDBSinkConnector = "AzureCosmosDBSinkConnector",
  /** AzureCosmosDBSourceConnector */
  AzureCosmosDBSourceConnector = "AzureCosmosDBSourceConnector",
  /** AzureSynapseAnalyticsSinkConnector */
  AzureSynapseAnalyticsSinkConnector = "AzureSynapseAnalyticsSinkConnector",
}

/**
 * The connector service type. \
 * {@link KnownConnectorServiceType} can be used interchangeably with ConnectorServiceType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **AzureBlobStorageSinkConnector** \
 * **AzureBlobStorageSourceConnector** \
 * **AzureCosmosDBSinkConnector** \
 * **AzureCosmosDBSourceConnector** \
 * **AzureSynapseAnalyticsSinkConnector**
 */
export type ConnectorServiceType = string;

/** The authentication info when auth_type is azureBlobStorageSinkConnector */
export interface AzureBlobStorageSinkConnectorServiceInfo extends ConnectorServiceTypeInfoBase {
  /** Azure Blob Storage Account Name */
  storageAccountName?: string;
  /** Azure Blob Storage Account Key */
  storageAccountKey?: string;
  /** Azure Blob Storage Account Container Name */
  storageContainerName?: string;
  /** The connector service type. */
  connectorServiceType: "AzureBlobStorageSinkConnector";
}

export function azureBlobStorageSinkConnectorServiceInfoSerializer(
  item: AzureBlobStorageSinkConnectorServiceInfo,
): any {
  return {
    connectorServiceType: item["connectorServiceType"],
    storageAccountName: item["storageAccountName"],
    storageAccountKey: item["storageAccountKey"],
    storageContainerName: item["storageContainerName"],
  };
}

export function azureBlobStorageSinkConnectorServiceInfoDeserializer(
  item: any,
): AzureBlobStorageSinkConnectorServiceInfo {
  return {
    connectorServiceType: item["connectorServiceType"],
    storageAccountName: item["storageAccountName"],
    storageAccountKey: item["storageAccountKey"],
    storageContainerName: item["storageContainerName"],
  };
}

/** The connector service type is AzureBlobStorageSourceConnector */
export interface AzureBlobStorageSourceConnectorServiceInfo extends ConnectorServiceTypeInfoBase {
  /** Azure Blob Storage Account Name */
  storageAccountName?: string;
  /** Azure Blob Storage Account Key */
  storageAccountKey?: string;
  /** Azure Blob Storage Account Container Name */
  storageContainerName?: string;
  /** The connector service type. */
  connectorServiceType: "AzureBlobStorageSourceConnector";
}

export function azureBlobStorageSourceConnectorServiceInfoSerializer(
  item: AzureBlobStorageSourceConnectorServiceInfo,
): any {
  return {
    connectorServiceType: item["connectorServiceType"],
    storageAccountName: item["storageAccountName"],
    storageAccountKey: item["storageAccountKey"],
    storageContainerName: item["storageContainerName"],
  };
}

export function azureBlobStorageSourceConnectorServiceInfoDeserializer(
  item: any,
): AzureBlobStorageSourceConnectorServiceInfo {
  return {
    connectorServiceType: item["connectorServiceType"],
    storageAccountName: item["storageAccountName"],
    storageAccountKey: item["storageAccountKey"],
    storageContainerName: item["storageContainerName"],
  };
}

/** The authentication info when auth_type is AzureCosmosDBSinkConnector */
export interface AzureCosmosDBSinkConnectorServiceInfo extends ConnectorServiceTypeInfoBase {
  /** Azure Cosmos Database Name */
  cosmosDatabaseName?: string;
  /** Azure Cosmos Database Master Key */
  cosmosMasterKey?: string;
  /** Azure Cosmos Database Connection Endpoint */
  cosmosConnectionEndpoint?: string;
  /** Azure Cosmos Database Containers Topic Mapping */
  cosmosContainersTopicMapping?: string;
  /** Azure Cosmos Database Id Strategy */
  cosmosIdStrategy?: string;
  /** Azure Cosmos write config details */
  cosmosWriteDetails?: string;
  /** The connector service type. */
  connectorServiceType: "AzureCosmosDBSinkConnector";
}

export function azureCosmosDBSinkConnectorServiceInfoSerializer(
  item: AzureCosmosDBSinkConnectorServiceInfo,
): any {
  return {
    connectorServiceType: item["connectorServiceType"],
    cosmosDatabaseName: item["cosmosDatabaseName"],
    cosmosMasterKey: item["cosmosMasterKey"],
    cosmosConnectionEndpoint: item["cosmosConnectionEndpoint"],
    cosmosContainersTopicMapping: item["cosmosContainersTopicMapping"],
    cosmosIdStrategy: item["cosmosIdStrategy"],
    cosmosWriteDetails: item["cosmosWriteDetails"],
  };
}

export function azureCosmosDBSinkConnectorServiceInfoDeserializer(
  item: any,
): AzureCosmosDBSinkConnectorServiceInfo {
  return {
    connectorServiceType: item["connectorServiceType"],
    cosmosDatabaseName: item["cosmosDatabaseName"],
    cosmosMasterKey: item["cosmosMasterKey"],
    cosmosConnectionEndpoint: item["cosmosConnectionEndpoint"],
    cosmosContainersTopicMapping: item["cosmosContainersTopicMapping"],
    cosmosIdStrategy: item["cosmosIdStrategy"],
    cosmosWriteDetails: item["cosmosWriteDetails"],
  };
}

/** The authentication info when auth_type is AzureCosmosDBSourceConnector */
export interface AzureCosmosDBSourceConnectorServiceInfo extends ConnectorServiceTypeInfoBase {
  /** Azure Cosmos Database Name */
  cosmosDatabaseName?: string;
  /** Azure Cosmos Database Master Key */
  cosmosMasterKey?: string;
  /** Azure Cosmos Database Connection Endpoint */
  cosmosConnectionEndpoint?: string;
  /** Azure Cosmos Database Containers Topic Mapping */
  cosmosContainersTopicMapping?: string;
  /** Azure Cosmos Database Message Key Enabled */
  cosmosMessageKeyEnabled?: boolean;
  /** Azure Cosmos Database Message Key Field */
  cosmosMessageKeyField?: string;
  /** The connector service type. */
  connectorServiceType: "AzureCosmosDBSourceConnector";
  /** Azure Cosmos Database Include all the containers in the database. */
  cosmosIncludeAllContainers?: string;
}

export function azureCosmosDBSourceConnectorServiceInfoSerializer(
  item: AzureCosmosDBSourceConnectorServiceInfo,
): any {
  return {
    connectorServiceType: item["connectorServiceType"],
    cosmosDatabaseName: item["cosmosDatabaseName"],
    cosmosMasterKey: item["cosmosMasterKey"],
    cosmosConnectionEndpoint: item["cosmosConnectionEndpoint"],
    cosmosContainersTopicMapping: item["cosmosContainersTopicMapping"],
    cosmosMessageKeyEnabled: item["cosmosMessageKeyEnabled"],
    cosmosMessageKeyField: item["cosmosMessageKeyField"],
    cosmosIncludeAllContainers: item["cosmosIncludeAllContainers"],
  };
}

export function azureCosmosDBSourceConnectorServiceInfoDeserializer(
  item: any,
): AzureCosmosDBSourceConnectorServiceInfo {
  return {
    connectorServiceType: item["connectorServiceType"],
    cosmosDatabaseName: item["cosmosDatabaseName"],
    cosmosMasterKey: item["cosmosMasterKey"],
    cosmosConnectionEndpoint: item["cosmosConnectionEndpoint"],
    cosmosContainersTopicMapping: item["cosmosContainersTopicMapping"],
    cosmosMessageKeyEnabled: item["cosmosMessageKeyEnabled"],
    cosmosMessageKeyField: item["cosmosMessageKeyField"],
    cosmosIncludeAllContainers: item["cosmosIncludeAllContainers"],
  };
}

/** The authentication info when auth_type is AzureSynapseAnalyticsSinkConnector */
export interface AzureSynapseAnalyticsSinkConnectorServiceInfo extends ConnectorServiceTypeInfoBase {
  /** Azure Synapse Analytics SQL Server Name */
  synapseSqlServerName?: string;
  /** Azure Synapse SQL login details */
  synapseSqlUser?: string;
  /** Azure Synapse SQL login details */
  synapseSqlPassword?: string;
  /** Azure Synapse Dedicated SQL Pool Database Name */
  synapseSqlDatabaseName?: string;
  /** The connector service type. */
  connectorServiceType: "AzureSynapseAnalyticsSinkConnector";
}

export function azureSynapseAnalyticsSinkConnectorServiceInfoSerializer(
  item: AzureSynapseAnalyticsSinkConnectorServiceInfo,
): any {
  return {
    connectorServiceType: item["connectorServiceType"],
    synapseSqlServerName: item["synapseSqlServerName"],
    synapseSqlUser: item["synapseSqlUser"],
    synapseSqlPassword: item["synapseSqlPassword"],
    synapseSqlDatabaseName: item["synapseSqlDatabaseName"],
  };
}

export function azureSynapseAnalyticsSinkConnectorServiceInfoDeserializer(
  item: any,
): AzureSynapseAnalyticsSinkConnectorServiceInfo {
  return {
    connectorServiceType: item["connectorServiceType"],
    synapseSqlServerName: item["synapseSqlServerName"],
    synapseSqlUser: item["synapseSqlUser"],
    synapseSqlPassword: item["synapseSqlPassword"],
    synapseSqlDatabaseName: item["synapseSqlDatabaseName"],
  };
}

/** The partner info base */
export interface PartnerInfoBase {
  /** The partner connector type. */
  /** The discriminator possible values: KafkaAzureBlobStorageSink, KafkaAzureBlobStorageSource, KafkaAzureCosmosDBSink, KafkaAzureCosmosDBSource, KafkaAzureSynapseAnalyticsSink */
  partnerConnectorType: PartnerConnectorType;
}

export function partnerInfoBaseSerializer(item: PartnerInfoBase): any {
  return { partnerConnectorType: item["partnerConnectorType"] };
}

export function partnerInfoBaseDeserializer(item: any): PartnerInfoBase {
  return {
    partnerConnectorType: item["partnerConnectorType"],
  };
}

/** Alias for PartnerInfoBaseUnion */
export type PartnerInfoBaseUnion =
  | KafkaAzureBlobStorageSinkConnectorInfo
  | KafkaAzureBlobStorageSourceConnectorInfo
  | KafkaAzureCosmosDBSinkConnectorInfo
  | KafkaAzureCosmosDBSourceConnectorInfo
  | KafkaAzureSynapseAnalyticsSinkConnectorInfo
  | PartnerInfoBase;

export function partnerInfoBaseUnionSerializer(item: PartnerInfoBaseUnion): any {
  switch (item.partnerConnectorType) {
    case "KafkaAzureBlobStorageSink":
      return kafkaAzureBlobStorageSinkConnectorInfoSerializer(
        item as KafkaAzureBlobStorageSinkConnectorInfo,
      );

    case "KafkaAzureBlobStorageSource":
      return kafkaAzureBlobStorageSourceConnectorInfoSerializer(
        item as KafkaAzureBlobStorageSourceConnectorInfo,
      );

    case "KafkaAzureCosmosDBSink":
      return kafkaAzureCosmosDBSinkConnectorInfoSerializer(
        item as KafkaAzureCosmosDBSinkConnectorInfo,
      );

    case "KafkaAzureCosmosDBSource":
      return kafkaAzureCosmosDBSourceConnectorInfoSerializer(
        item as KafkaAzureCosmosDBSourceConnectorInfo,
      );

    case "KafkaAzureSynapseAnalyticsSink":
      return kafkaAzureSynapseAnalyticsSinkConnectorInfoSerializer(
        item as KafkaAzureSynapseAnalyticsSinkConnectorInfo,
      );

    default:
      return partnerInfoBaseSerializer(item);
  }
}

export function partnerInfoBaseUnionDeserializer(item: any): PartnerInfoBaseUnion {
  switch (item["partnerConnectorType"]) {
    case "KafkaAzureBlobStorageSink":
      return kafkaAzureBlobStorageSinkConnectorInfoDeserializer(
        item as KafkaAzureBlobStorageSinkConnectorInfo,
      );

    case "KafkaAzureBlobStorageSource":
      return kafkaAzureBlobStorageSourceConnectorInfoDeserializer(
        item as KafkaAzureBlobStorageSourceConnectorInfo,
      );

    case "KafkaAzureCosmosDBSink":
      return kafkaAzureCosmosDBSinkConnectorInfoDeserializer(
        item as KafkaAzureCosmosDBSinkConnectorInfo,
      );

    case "KafkaAzureCosmosDBSource":
      return kafkaAzureCosmosDBSourceConnectorInfoDeserializer(
        item as KafkaAzureCosmosDBSourceConnectorInfo,
      );

    case "KafkaAzureSynapseAnalyticsSink":
      return kafkaAzureSynapseAnalyticsSinkConnectorInfoDeserializer(
        item as KafkaAzureSynapseAnalyticsSinkConnectorInfo,
      );

    default:
      return partnerInfoBaseDeserializer(item);
  }
}

/** Partner Connector type. */
export enum KnownPartnerConnectorType {
  /** KafkaAzureBlobStorageSource */
  KafkaAzureBlobStorageSource = "KafkaAzureBlobStorageSource",
  /** KafkaAzureBlobStorageSink */
  KafkaAzureBlobStorageSink = "KafkaAzureBlobStorageSink",
  /** KafkaAzureCosmosDBSource */
  KafkaAzureCosmosDBSource = "KafkaAzureCosmosDBSource",
  /** KafkaAzureCosmosDBSink */
  KafkaAzureCosmosDBSink = "KafkaAzureCosmosDBSink",
  /** KafkaAzureSynapseAnalyticsSink */
  KafkaAzureSynapseAnalyticsSink = "KafkaAzureSynapseAnalyticsSink",
}

/**
 * Partner Connector type. \
 * {@link KnownPartnerConnectorType} can be used interchangeably with PartnerConnectorType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **KafkaAzureBlobStorageSource** \
 * **KafkaAzureBlobStorageSink** \
 * **KafkaAzureCosmosDBSource** \
 * **KafkaAzureCosmosDBSink** \
 * **KafkaAzureSynapseAnalyticsSink**
 */
export type PartnerConnectorType = string;

/** The partner connector type is KafkaAzureBlobStorageSink */
export interface KafkaAzureBlobStorageSinkConnectorInfo extends PartnerInfoBase {
  /** Kafka Auth Type */
  authType?: AuthType;
  /** Kafka Input Data Format Type */
  inputFormat?: DataFormatType;
  /** Kafka Output Data Format Type */
  outputFormat?: DataFormatType;
  /** Kafka API Key */
  apiKey?: string;
  /** Kafka API Key Secret */
  apiSecret?: string;
  /** Kafka Service Account Id */
  serviceAccountId?: string;
  /** Kafka Service Account Name */
  serviceAccountName?: string;
  /** Kafka topics list */
  topics?: string[];
  /** Kafka topics directory */
  topicsDir?: string;
  /** Flush size */
  flushSize?: string;
  /** Maximum Tasks */
  maxTasks?: string;
  /** Time Interval */
  timeInterval?: string;
  /** The partner connector type. */
  partnerConnectorType: "KafkaAzureBlobStorageSink";
}

export function kafkaAzureBlobStorageSinkConnectorInfoSerializer(
  item: KafkaAzureBlobStorageSinkConnectorInfo,
): any {
  return {
    partnerConnectorType: item["partnerConnectorType"],
    authType: item["authType"],
    inputFormat: item["inputFormat"],
    outputFormat: item["outputFormat"],
    apiKey: item["apiKey"],
    apiSecret: item["apiSecret"],
    serviceAccountId: item["serviceAccountId"],
    serviceAccountName: item["serviceAccountName"],
    topics: !item["topics"]
      ? item["topics"]
      : item["topics"].map((p: any) => {
          return p;
        }),
    topicsDir: item["topicsDir"],
    flushSize: item["flushSize"],
    maxTasks: item["maxTasks"],
    timeInterval: item["timeInterval"],
  };
}

export function kafkaAzureBlobStorageSinkConnectorInfoDeserializer(
  item: any,
): KafkaAzureBlobStorageSinkConnectorInfo {
  return {
    partnerConnectorType: item["partnerConnectorType"],
    authType: item["authType"],
    inputFormat: item["inputFormat"],
    outputFormat: item["outputFormat"],
    apiKey: item["apiKey"],
    apiSecret: item["apiSecret"],
    serviceAccountId: item["serviceAccountId"],
    serviceAccountName: item["serviceAccountName"],
    topics: !item["topics"]
      ? item["topics"]
      : item["topics"].map((p: any) => {
          return p;
        }),
    topicsDir: item["topicsDir"],
    flushSize: item["flushSize"],
    maxTasks: item["maxTasks"],
    timeInterval: item["timeInterval"],
  };
}

/** Kafka Connector Auth Type */
export enum KnownAuthType {
  /** SERVICE_ACCOUNT */
  ServiceAccount = "SERVICE_ACCOUNT",
  /** KAFKA_API_KEY */
  KafkaAPIKEY = "KAFKA_API_KEY",
}

/**
 * Kafka Connector Auth Type \
 * {@link KnownAuthType} can be used interchangeably with AuthType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **SERVICE_ACCOUNT** \
 * **KAFKA_API_KEY**
 */
export type AuthType = string;

/** Data Format Type */
export enum KnownDataFormatType {
  /** AVRO */
  Avro = "AVRO",
  /** JSON */
  Json = "JSON",
  /** STRING */
  String = "STRING",
  /** BYTES */
  Bytes = "BYTES",
  /** PROTOBUF */
  Protobuf = "PROTOBUF",
}

/**
 * Data Format Type \
 * {@link KnownDataFormatType} can be used interchangeably with DataFormatType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **AVRO** \
 * **JSON** \
 * **STRING** \
 * **BYTES** \
 * **PROTOBUF**
 */
export type DataFormatType = string;

/** The partner connector type is KafkaAzureBlobStorageSource */
export interface KafkaAzureBlobStorageSourceConnectorInfo extends PartnerInfoBase {
  /** Kafka Auth Type */
  authType?: AuthType;
  /** Kafka Input Data Format Type */
  inputFormat?: DataFormatType;
  /** Kafka Output Data Format Type */
  outputFormat?: DataFormatType;
  /** Kafka API Key */
  apiKey?: string;
  /** Kafka API Secret */
  apiSecret?: string;
  /** Kafka Service Account Id */
  serviceAccountId?: string;
  /** Kafka Service Account Name */
  serviceAccountName?: string;
  /** Kafka topics Regex pattern */
  topicRegex?: string;
  /** Kafka topics directory */
  topicsDir?: string;
  /** Maximum Tasks */
  maxTasks?: string;
  /** The partner connector type. */
  partnerConnectorType: "KafkaAzureBlobStorageSource";
}

export function kafkaAzureBlobStorageSourceConnectorInfoSerializer(
  item: KafkaAzureBlobStorageSourceConnectorInfo,
): any {
  return {
    partnerConnectorType: item["partnerConnectorType"],
    authType: item["authType"],
    inputFormat: item["inputFormat"],
    outputFormat: item["outputFormat"],
    apiKey: item["apiKey"],
    apiSecret: item["apiSecret"],
    serviceAccountId: item["serviceAccountId"],
    serviceAccountName: item["serviceAccountName"],
    topicRegex: item["topicRegex"],
    topicsDir: item["topicsDir"],
    maxTasks: item["maxTasks"],
  };
}

export function kafkaAzureBlobStorageSourceConnectorInfoDeserializer(
  item: any,
): KafkaAzureBlobStorageSourceConnectorInfo {
  return {
    partnerConnectorType: item["partnerConnectorType"],
    authType: item["authType"],
    inputFormat: item["inputFormat"],
    outputFormat: item["outputFormat"],
    apiKey: item["apiKey"],
    apiSecret: item["apiSecret"],
    serviceAccountId: item["serviceAccountId"],
    serviceAccountName: item["serviceAccountName"],
    topicRegex: item["topicRegex"],
    topicsDir: item["topicsDir"],
    maxTasks: item["maxTasks"],
  };
}

/** The partner connector type is KafkaAzureCosmosDBSink */
export interface KafkaAzureCosmosDBSinkConnectorInfo extends PartnerInfoBase {
  /** Kafka Auth Type */
  authType?: AuthType;
  /** Kafka Input Data Format Type */
  inputFormat?: DataFormatType;
  /** Kafka Output Data Format Type */
  outputFormat?: DataFormatType;
  /** Kafka API Key */
  apiKey?: string;
  /** Kafka API Key Secret */
  apiSecret?: string;
  /** Kafka Service Account Id */
  serviceAccountId?: string;
  /** Kafka Service Account Name */
  serviceAccountName?: string;
  /** Kafka topics list */
  topics?: string[];
  /** Kafka topics directory */
  topicsDir?: string;
  /** Flush size */
  flushSize?: string;
  /** Maximum Tasks */
  maxTasks?: string;
  /** Time Interval */
  timeInterval?: string;
  /** The partner connector type. */
  partnerConnectorType: "KafkaAzureCosmosDBSink";
}

export function kafkaAzureCosmosDBSinkConnectorInfoSerializer(
  item: KafkaAzureCosmosDBSinkConnectorInfo,
): any {
  return {
    partnerConnectorType: item["partnerConnectorType"],
    authType: item["authType"],
    inputFormat: item["inputFormat"],
    outputFormat: item["outputFormat"],
    apiKey: item["apiKey"],
    apiSecret: item["apiSecret"],
    serviceAccountId: item["serviceAccountId"],
    serviceAccountName: item["serviceAccountName"],
    topics: !item["topics"]
      ? item["topics"]
      : item["topics"].map((p: any) => {
          return p;
        }),
    topicsDir: item["topicsDir"],
    flushSize: item["flushSize"],
    maxTasks: item["maxTasks"],
    timeInterval: item["timeInterval"],
  };
}

export function kafkaAzureCosmosDBSinkConnectorInfoDeserializer(
  item: any,
): KafkaAzureCosmosDBSinkConnectorInfo {
  return {
    partnerConnectorType: item["partnerConnectorType"],
    authType: item["authType"],
    inputFormat: item["inputFormat"],
    outputFormat: item["outputFormat"],
    apiKey: item["apiKey"],
    apiSecret: item["apiSecret"],
    serviceAccountId: item["serviceAccountId"],
    serviceAccountName: item["serviceAccountName"],
    topics: !item["topics"]
      ? item["topics"]
      : item["topics"].map((p: any) => {
          return p;
        }),
    topicsDir: item["topicsDir"],
    flushSize: item["flushSize"],
    maxTasks: item["maxTasks"],
    timeInterval: item["timeInterval"],
  };
}

/** The partner connector type is KafkaAzureCosmosDBSource */
export interface KafkaAzureCosmosDBSourceConnectorInfo extends PartnerInfoBase {
  /** Kafka Auth Type */
  authType?: AuthType;
  /** Kafka Input Data Format Type */
  inputFormat?: DataFormatType;
  /** Kafka Output Data Format Type */
  outputFormat?: DataFormatType;
  /** Kafka API Key */
  apiKey?: string;
  /** Kafka API Secret */
  apiSecret?: string;
  /** Kafka Service Account Id */
  serviceAccountId?: string;
  /** Kafka Service Account Name */
  serviceAccountName?: string;
  /** Kafka topics Regex pattern */
  topicRegex?: string;
  /** Kafka topics directory */
  topicsDir?: string;
  /** Maximum Tasks */
  maxTasks?: string;
  /** The partner connector type. */
  partnerConnectorType: "KafkaAzureCosmosDBSource";
}

export function kafkaAzureCosmosDBSourceConnectorInfoSerializer(
  item: KafkaAzureCosmosDBSourceConnectorInfo,
): any {
  return {
    partnerConnectorType: item["partnerConnectorType"],
    authType: item["authType"],
    inputFormat: item["inputFormat"],
    outputFormat: item["outputFormat"],
    apiKey: item["apiKey"],
    apiSecret: item["apiSecret"],
    serviceAccountId: item["serviceAccountId"],
    serviceAccountName: item["serviceAccountName"],
    topicRegex: item["topicRegex"],
    topicsDir: item["topicsDir"],
    maxTasks: item["maxTasks"],
  };
}

export function kafkaAzureCosmosDBSourceConnectorInfoDeserializer(
  item: any,
): KafkaAzureCosmosDBSourceConnectorInfo {
  return {
    partnerConnectorType: item["partnerConnectorType"],
    authType: item["authType"],
    inputFormat: item["inputFormat"],
    outputFormat: item["outputFormat"],
    apiKey: item["apiKey"],
    apiSecret: item["apiSecret"],
    serviceAccountId: item["serviceAccountId"],
    serviceAccountName: item["serviceAccountName"],
    topicRegex: item["topicRegex"],
    topicsDir: item["topicsDir"],
    maxTasks: item["maxTasks"],
  };
}

/** The partner connector type is KafkaAzureSynapseAnalyticsSink */
export interface KafkaAzureSynapseAnalyticsSinkConnectorInfo extends PartnerInfoBase {
  /** Kafka Auth Type */
  authType?: AuthType;
  /** Kafka Input Data Format Type */
  inputFormat?: DataFormatType;
  /** Kafka Output Data Format Type */
  outputFormat?: DataFormatType;
  /** Kafka API Key */
  apiKey?: string;
  /** Kafka API Key Secret */
  apiSecret?: string;
  /** Kafka Service Account Id */
  serviceAccountId?: string;
  /** Kafka Service Account Name */
  serviceAccountName?: string;
  /** Kafka topics list */
  topics?: string[];
  /** Kafka topics directory */
  topicsDir?: string;
  /** Flush size */
  flushSize?: string;
  /** Maximum Tasks */
  maxTasks?: string;
  /** Time Interval */
  timeInterval?: string;
  /** The partner connector type. */
  partnerConnectorType: "KafkaAzureSynapseAnalyticsSink";
}

export function kafkaAzureSynapseAnalyticsSinkConnectorInfoSerializer(
  item: KafkaAzureSynapseAnalyticsSinkConnectorInfo,
): any {
  return {
    partnerConnectorType: item["partnerConnectorType"],
    authType: item["authType"],
    inputFormat: item["inputFormat"],
    outputFormat: item["outputFormat"],
    apiKey: item["apiKey"],
    apiSecret: item["apiSecret"],
    serviceAccountId: item["serviceAccountId"],
    serviceAccountName: item["serviceAccountName"],
    topics: !item["topics"]
      ? item["topics"]
      : item["topics"].map((p: any) => {
          return p;
        }),
    topicsDir: item["topicsDir"],
    flushSize: item["flushSize"],
    maxTasks: item["maxTasks"],
    timeInterval: item["timeInterval"],
  };
}

export function kafkaAzureSynapseAnalyticsSinkConnectorInfoDeserializer(
  item: any,
): KafkaAzureSynapseAnalyticsSinkConnectorInfo {
  return {
    partnerConnectorType: item["partnerConnectorType"],
    authType: item["authType"],
    inputFormat: item["inputFormat"],
    outputFormat: item["outputFormat"],
    apiKey: item["apiKey"],
    apiSecret: item["apiSecret"],
    serviceAccountId: item["serviceAccountId"],
    serviceAccountName: item["serviceAccountName"],
    topics: !item["topics"]
      ? item["topics"]
      : item["topics"].map((p: any) => {
          return p;
        }),
    topicsDir: item["topicsDir"],
    flushSize: item["flushSize"],
    maxTasks: item["maxTasks"],
    timeInterval: item["timeInterval"],
  };
}

/** Result of GET request to list connectors in the cluster of a confluent organization */
export interface _ListConnectorsSuccessResponse {
  /** The ConnectorResource items on this page */
  value: ConnectorResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _listConnectorsSuccessResponseDeserializer(
  item: any,
): _ListConnectorsSuccessResponse {
  return {
    value: connectorResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function connectorResourceArraySerializer(result: Array<ConnectorResource>): any[] {
  return result.map((item) => {
    return connectorResourceSerializer(item);
  });
}

export function connectorResourceArrayDeserializer(result: Array<ConnectorResource>): any[] {
  return result.map((item) => {
    return connectorResourceDeserializer(item);
  });
}

/** Details of topic record */
export interface TopicRecord extends ProxyResource {
  /** Type of topic */
  kind?: string;
  /** Topic Id returned by Confluent */
  topicId?: string;
  /** Metadata of the record */
  metadata?: TopicMetadataEntity;
  /** Partition Specification of the topic */
  partitions?: TopicsRelatedLink;
  /** Config Specification of the topic */
  configs?: TopicsRelatedLink;
  /** Input Config Specification of the topic */
  inputConfigs?: TopicsInputConfig[];
  /** Partition Reassignment Specification of the topic */
  partitionsReassignments?: TopicsRelatedLink;
  /** Partition count of the topic */
  partitionsCount?: string;
  /** Replication factor of the topic */
  replicationFactor?: string;
}

export function topicRecordSerializer(item: TopicRecord): any {
  return {
    properties: areAllPropsUndefined(item, [
      "kind",
      "topicId",
      "metadata",
      "partitions",
      "configs",
      "inputConfigs",
      "partitionsReassignments",
      "partitionsCount",
      "replicationFactor",
    ])
      ? undefined
      : _topicRecordPropertiesSerializer(item),
  };
}

export function topicRecordDeserializer(item: any): TopicRecord {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    ...(!item["properties"]
      ? item["properties"]
      : _topicRecordPropertiesDeserializer(item["properties"])),
  };
}

/** Topic Properties */
export interface TopicProperties {
  /** Type of topic */
  kind?: string;
  /** Topic Id returned by Confluent */
  topicId?: string;
  /** Metadata of the record */
  metadata?: TopicMetadataEntity;
  /** Partition Specification of the topic */
  partitions?: TopicsRelatedLink;
  /** Config Specification of the topic */
  configs?: TopicsRelatedLink;
  /** Input Config Specification of the topic */
  inputConfigs?: TopicsInputConfig[];
  /** Partition Reassignment Specification of the topic */
  partitionsReassignments?: TopicsRelatedLink;
  /** Partition count of the topic */
  partitionsCount?: string;
  /** Replication factor of the topic */
  replicationFactor?: string;
}

export function topicPropertiesSerializer(item: TopicProperties): any {
  return {
    kind: item["kind"],
    topicId: item["topicId"],
    metadata: !item["metadata"]
      ? item["metadata"]
      : topicMetadataEntitySerializer(item["metadata"]),
    partitions: !item["partitions"]
      ? item["partitions"]
      : topicsRelatedLinkSerializer(item["partitions"]),
    configs: !item["configs"] ? item["configs"] : topicsRelatedLinkSerializer(item["configs"]),
    inputConfigs: !item["inputConfigs"]
      ? item["inputConfigs"]
      : topicsInputConfigArraySerializer(item["inputConfigs"]),
    partitionsReassignments: !item["partitionsReassignments"]
      ? item["partitionsReassignments"]
      : topicsRelatedLinkSerializer(item["partitionsReassignments"]),
    partitionsCount: item["partitionsCount"],
    replicationFactor: item["replicationFactor"],
  };
}

export function topicPropertiesDeserializer(item: any): TopicProperties {
  return {
    kind: item["kind"],
    topicId: item["topicId"],
    metadata: !item["metadata"]
      ? item["metadata"]
      : topicMetadataEntityDeserializer(item["metadata"]),
    partitions: !item["partitions"]
      ? item["partitions"]
      : topicsRelatedLinkDeserializer(item["partitions"]),
    configs: !item["configs"] ? item["configs"] : topicsRelatedLinkDeserializer(item["configs"]),
    inputConfigs: !item["inputConfigs"]
      ? item["inputConfigs"]
      : topicsInputConfigArrayDeserializer(item["inputConfigs"]),
    partitionsReassignments: !item["partitionsReassignments"]
      ? item["partitionsReassignments"]
      : topicsRelatedLinkDeserializer(item["partitionsReassignments"]),
    partitionsCount: item["partitionsCount"],
    replicationFactor: item["replicationFactor"],
  };
}

/** Metadata of the data record */
export interface TopicMetadataEntity {
  /** Self lookup url */
  self?: string;
  /** Resource name of the record */
  resourceName?: string;
}

export function topicMetadataEntitySerializer(item: TopicMetadataEntity): any {
  return { self: item["self"], resourceName: item["resourceName"] };
}

export function topicMetadataEntityDeserializer(item: any): TopicMetadataEntity {
  return {
    self: item["self"],
    resourceName: item["resourceName"],
  };
}

/** Partition Config spec of the topic record */
export interface TopicsRelatedLink {
  /** Relationship of the topic */
  related?: string;
}

export function topicsRelatedLinkSerializer(item: TopicsRelatedLink): any {
  return { related: item["related"] };
}

export function topicsRelatedLinkDeserializer(item: any): TopicsRelatedLink {
  return {
    related: item["related"],
  };
}

export function topicsInputConfigArraySerializer(result: Array<TopicsInputConfig>): any[] {
  return result.map((item) => {
    return topicsInputConfigSerializer(item);
  });
}

export function topicsInputConfigArrayDeserializer(result: Array<TopicsInputConfig>): any[] {
  return result.map((item) => {
    return topicsInputConfigDeserializer(item);
  });
}

/** Topics input config */
export interface TopicsInputConfig {
  /** Name of the topic input config */
  name?: string;
  /** Value of the topic input config */
  value?: string;
}

export function topicsInputConfigSerializer(item: TopicsInputConfig): any {
  return { name: item["name"], value: item["value"] };
}

export function topicsInputConfigDeserializer(item: any): TopicsInputConfig {
  return {
    name: item["name"],
    value: item["value"],
  };
}

/** Result of GET request to list topics in the cluster of a confluent organization */
export interface _ListTopicsSuccessResponse {
  /** The TopicRecord items on this page */
  value: TopicRecord[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _listTopicsSuccessResponseDeserializer(item: any): _ListTopicsSuccessResponse {
  return {
    value: topicRecordArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function topicRecordArraySerializer(result: Array<TopicRecord>): any[] {
  return result.map((item) => {
    return topicRecordSerializer(item);
  });
}

export function topicRecordArrayDeserializer(result: Array<TopicRecord>): any[] {
  return result.map((item) => {
    return topicRecordDeserializer(item);
  });
}

/** Response of a list operation. */
export interface _ConfluentAgreementResourceListResponse {
  /** The ConfluentAgreementResource items on this page */
  value: ConfluentAgreementResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _confluentAgreementResourceListResponseDeserializer(
  item: any,
): _ConfluentAgreementResourceListResponse {
  return {
    value: confluentAgreementResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function confluentAgreementResourceArraySerializer(
  result: Array<ConfluentAgreementResource>,
): any[] {
  return result.map((item) => {
    return confluentAgreementResourceSerializer(item);
  });
}

export function confluentAgreementResourceArrayDeserializer(
  result: Array<ConfluentAgreementResource>,
): any[] {
  return result.map((item) => {
    return confluentAgreementResourceDeserializer(item);
  });
}

/** Agreement Terms definition */
export interface ConfluentAgreementResource {
  /** The ARM id of the resource. */
  readonly id?: string;
  /** The name of the agreement. */
  readonly name?: string;
  /** The type of the agreement. */
  readonly type?: string;
  /** Metadata pertaining to creation and last modification of the resource */
  readonly systemData?: SystemData;
  /** Publisher identifier string. */
  publisher?: string;
  /** Product identifier string. */
  product?: string;
  /** Plan identifier string. */
  plan?: string;
  /** Link to HTML with Microsoft and Publisher terms. */
  licenseTextLink?: string;
  /** Link to the privacy policy of the publisher. */
  privacyPolicyLink?: string;
  /** Date and time in UTC of when the terms were accepted. This is empty if Accepted is false. */
  retrieveDatetime?: Date;
  /** Terms signature. */
  signature?: string;
  /** If any version of the terms have been accepted, otherwise false. */
  accepted?: boolean;
}

export function confluentAgreementResourceSerializer(item: ConfluentAgreementResource): any {
  return {
    properties: areAllPropsUndefined(item, [
      "publisher",
      "product",
      "plan",
      "licenseTextLink",
      "privacyPolicyLink",
      "retrieveDatetime",
      "signature",
      "accepted",
    ])
      ? undefined
      : _confluentAgreementResourcePropertiesSerializer(item),
  };
}

export function confluentAgreementResourceDeserializer(item: any): ConfluentAgreementResource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    ...(!item["properties"]
      ? item["properties"]
      : _confluentAgreementResourcePropertiesDeserializer(item["properties"])),
  };
}

/** Terms properties for Marketplace and Confluent. */
export interface ConfluentAgreementProperties {
  /** Publisher identifier string. */
  publisher?: string;
  /** Product identifier string. */
  product?: string;
  /** Plan identifier string. */
  plan?: string;
  /** Link to HTML with Microsoft and Publisher terms. */
  licenseTextLink?: string;
  /** Link to the privacy policy of the publisher. */
  privacyPolicyLink?: string;
  /** Date and time in UTC of when the terms were accepted. This is empty if Accepted is false. */
  retrieveDatetime?: Date;
  /** Terms signature. */
  signature?: string;
  /** If any version of the terms have been accepted, otherwise false. */
  accepted?: boolean;
}

export function confluentAgreementPropertiesSerializer(item: ConfluentAgreementProperties): any {
  return {
    publisher: item["publisher"],
    product: item["product"],
    plan: item["plan"],
    licenseTextLink: item["licenseTextLink"],
    privacyPolicyLink: item["privacyPolicyLink"],
    retrieveDatetime: !item["retrieveDatetime"]
      ? item["retrieveDatetime"]
      : item["retrieveDatetime"].toISOString(),
    signature: item["signature"],
    accepted: item["accepted"],
  };
}

export function confluentAgreementPropertiesDeserializer(item: any): ConfluentAgreementProperties {
  return {
    publisher: item["publisher"],
    product: item["product"],
    plan: item["plan"],
    licenseTextLink: item["licenseTextLink"],
    privacyPolicyLink: item["privacyPolicyLink"],
    retrieveDatetime: !item["retrieveDatetime"]
      ? item["retrieveDatetime"]
      : new Date(item["retrieveDatetime"]),
    signature: item["signature"],
    accepted: item["accepted"],
  };
}

/** Validation response from the provider */
export interface ValidationResponse {
  /** Info from the response */
  info?: Record<string, string>;
}

export function validationResponseDeserializer(item: any): ValidationResponse {
  return {
    info: !item["info"]
      ? item["info"]
      : Object.fromEntries(Object.entries(item["info"]).map(([k, p]: [string, any]) => [k, p])),
  };
}

/** The available API versions. */
export enum KnownVersions {
  /** The 2024-07-01 API version. */
  V20240701 = "2024-07-01",
  /** The 2025-07-17-preview API version. */
  V20250717Preview = "2025-07-17-preview",
  /** The 2025-08-18-preview API version. */
  V20250818Preview = "2025-08-18-preview",
  /** The 2026-05-01-preview API version. */
  V20260501Preview = "2026-05-01-preview",
  /** The 2026-06-02-preview API version. */
  V20260602Preview = "2026-06-02-preview",
  /**
   * The 2026-10-21-preview API version adds monitors and rule sets for sending
   * Azure logs to Confluent.
   */
  V20261021Preview = "2026-10-21-preview",
  /** The 2026-12-10-preview API version adds the SaaS resource ID to offer details. */
  V20261210Preview = "2026-12-10-preview",
}

export function _apiKeyRecordPropertiesDeserializer(item: any) {
  return {
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntityDeserializer(item["metadata"]),
    spec: !item["spec"] ? item["spec"] : apiKeySpecEntityDeserializer(item["spec"]),
  };
}

export function _organizationResourcePropertiesSerializer(item: OrganizationResource): any {
  return {
    offerDetail: offerDetailSerializer(item["offerDetail"]),
    userDetail: userDetailSerializer(item["userDetail"]),
    linkOrganization: !item["linkOrganization"]
      ? item["linkOrganization"]
      : linkOrganizationSerializer(item["linkOrganization"]),
  };
}

export function _organizationResourcePropertiesDeserializer(item: any) {
  return {
    createdTime: !item["createdTime"] ? item["createdTime"] : new Date(item["createdTime"]),
    provisioningState: item["provisioningState"],
    organizationId: item["organizationId"],
    ssoUrl: item["ssoUrl"],
    offerDetail: offerDetailDeserializer(item["offerDetail"]),
    userDetail: userDetailDeserializer(item["userDetail"]),
    linkOrganization: !item["linkOrganization"]
      ? item["linkOrganization"]
      : linkOrganizationDeserializer(item["linkOrganization"]),
  };
}

export function _regionRecordPropertiesDeserializer(item: any) {
  return {
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntityDeserializer(item["metadata"]),
    spec: !item["spec"] ? item["spec"] : regionSpecEntityDeserializer(item["spec"]),
  };
}

export function _scEnvironmentRecordPropertiesSerializer(item: SCEnvironmentRecord): any {
  return {
    streamGovernanceConfig: !item["streamGovernanceConfig"]
      ? item["streamGovernanceConfig"]
      : streamGovernanceConfigSerializer(item["streamGovernanceConfig"]),
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntitySerializer(item["metadata"]),
  };
}

export function _scEnvironmentRecordPropertiesDeserializer(item: any) {
  return {
    streamGovernanceConfig: !item["streamGovernanceConfig"]
      ? item["streamGovernanceConfig"]
      : streamGovernanceConfigDeserializer(item["streamGovernanceConfig"]),
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntityDeserializer(item["metadata"]),
  };
}

export function _schemaRegistryClusterRecordPropertiesDeserializer(item: any) {
  return {
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntityDeserializer(item["metadata"]),
    spec: !item["spec"] ? item["spec"] : schemaRegistryClusterSpecEntityDeserializer(item["spec"]),
    status: !item["status"]
      ? item["status"]
      : schemaRegistryClusterStatusEntityDeserializer(item["status"]),
  };
}

export function _scClusterRecordPropertiesSerializer(item: SCClusterRecord): any {
  return {
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntitySerializer(item["metadata"]),
    spec: !item["spec"] ? item["spec"] : scClusterSpecEntitySerializer(item["spec"]),
    status: !item["status"] ? item["status"] : clusterStatusEntitySerializer(item["status"]),
  };
}

export function _scClusterRecordPropertiesDeserializer(item: any) {
  return {
    metadata: !item["metadata"] ? item["metadata"] : scMetadataEntityDeserializer(item["metadata"]),
    spec: !item["spec"] ? item["spec"] : scClusterSpecEntityDeserializer(item["spec"]),
    status: !item["status"] ? item["status"] : clusterStatusEntityDeserializer(item["status"]),
  };
}

export function _connectorResourcePropertiesSerializer(item: ConnectorResource): any {
  return {
    connectorBasicInfo: !item["connectorBasicInfo"]
      ? item["connectorBasicInfo"]
      : connectorInfoBaseSerializer(item["connectorBasicInfo"]),
    connectorServiceTypeInfo: !item["connectorServiceTypeInfo"]
      ? item["connectorServiceTypeInfo"]
      : connectorServiceTypeInfoBaseUnionSerializer(item["connectorServiceTypeInfo"]),
    partnerConnectorInfo: !item["partnerConnectorInfo"]
      ? item["partnerConnectorInfo"]
      : partnerInfoBaseUnionSerializer(item["partnerConnectorInfo"]),
  };
}

export function _connectorResourcePropertiesDeserializer(item: any) {
  return {
    connectorBasicInfo: !item["connectorBasicInfo"]
      ? item["connectorBasicInfo"]
      : connectorInfoBaseDeserializer(item["connectorBasicInfo"]),
    connectorServiceTypeInfo: !item["connectorServiceTypeInfo"]
      ? item["connectorServiceTypeInfo"]
      : connectorServiceTypeInfoBaseUnionDeserializer(item["connectorServiceTypeInfo"]),
    partnerConnectorInfo: !item["partnerConnectorInfo"]
      ? item["partnerConnectorInfo"]
      : partnerInfoBaseUnionDeserializer(item["partnerConnectorInfo"]),
  };
}

export function _topicRecordPropertiesSerializer(item: TopicRecord): any {
  return {
    kind: item["kind"],
    topicId: item["topicId"],
    metadata: !item["metadata"]
      ? item["metadata"]
      : topicMetadataEntitySerializer(item["metadata"]),
    partitions: !item["partitions"]
      ? item["partitions"]
      : topicsRelatedLinkSerializer(item["partitions"]),
    configs: !item["configs"] ? item["configs"] : topicsRelatedLinkSerializer(item["configs"]),
    inputConfigs: !item["inputConfigs"]
      ? item["inputConfigs"]
      : topicsInputConfigArraySerializer(item["inputConfigs"]),
    partitionsReassignments: !item["partitionsReassignments"]
      ? item["partitionsReassignments"]
      : topicsRelatedLinkSerializer(item["partitionsReassignments"]),
    partitionsCount: item["partitionsCount"],
    replicationFactor: item["replicationFactor"],
  };
}

export function _topicRecordPropertiesDeserializer(item: any) {
  return {
    kind: item["kind"],
    topicId: item["topicId"],
    metadata: !item["metadata"]
      ? item["metadata"]
      : topicMetadataEntityDeserializer(item["metadata"]),
    partitions: !item["partitions"]
      ? item["partitions"]
      : topicsRelatedLinkDeserializer(item["partitions"]),
    configs: !item["configs"] ? item["configs"] : topicsRelatedLinkDeserializer(item["configs"]),
    inputConfigs: !item["inputConfigs"]
      ? item["inputConfigs"]
      : topicsInputConfigArrayDeserializer(item["inputConfigs"]),
    partitionsReassignments: !item["partitionsReassignments"]
      ? item["partitionsReassignments"]
      : topicsRelatedLinkDeserializer(item["partitionsReassignments"]),
    partitionsCount: item["partitionsCount"],
    replicationFactor: item["replicationFactor"],
  };
}

export function _confluentAgreementResourcePropertiesSerializer(
  item: ConfluentAgreementResource,
): any {
  return {
    publisher: item["publisher"],
    product: item["product"],
    plan: item["plan"],
    licenseTextLink: item["licenseTextLink"],
    privacyPolicyLink: item["privacyPolicyLink"],
    retrieveDatetime: !item["retrieveDatetime"]
      ? item["retrieveDatetime"]
      : item["retrieveDatetime"].toISOString(),
    signature: item["signature"],
    accepted: item["accepted"],
  };
}

export function _confluentAgreementResourcePropertiesDeserializer(item: any) {
  return {
    publisher: item["publisher"],
    product: item["product"],
    plan: item["plan"],
    licenseTextLink: item["licenseTextLink"],
    privacyPolicyLink: item["privacyPolicyLink"],
    retrieveDatetime: !item["retrieveDatetime"]
      ? item["retrieveDatetime"]
      : new Date(item["retrieveDatetime"]),
    signature: item["signature"],
    accepted: item["accepted"],
  };
}
