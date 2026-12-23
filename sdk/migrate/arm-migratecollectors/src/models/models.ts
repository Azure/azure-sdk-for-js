// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/*
 * This file contains only generated model types and their (de)serializers.
 * Disable the following rules for internal models with '_' prefix and deserializers which require 'any' for raw JSON input.
 */
/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */

/** Hyper-V collector resource. */
export interface HypervCollector extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: CollectorPropertiesBaseWithAgent;
}

export function hypervCollectorSerializer(item: HypervCollector): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : collectorPropertiesBaseWithAgentSerializer(item["properties"]),
  };
}

export function hypervCollectorDeserializer(item: any): HypervCollector {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : collectorPropertiesBaseWithAgentDeserializer(item["properties"]),
  };
}

/** Collector properties class. */
export interface CollectorPropertiesBaseWithAgent {
  /** The status of the last operation. */
  readonly provisioningState?: ProvisioningState;
  /** Gets or sets the collector agent properties. */
  agentProperties?: CollectorAgentPropertiesBase;
  /** Gets the discovery site id. */
  discoverySiteId?: string;
  /** Gets the Timestamp when collector was created. */
  readonly createdTimestamp?: Date;
  /** Timestamp when collector was last updated. */
  readonly updatedTimestamp?: Date;
}

export function collectorPropertiesBaseWithAgentSerializer(
  item: CollectorPropertiesBaseWithAgent,
): any {
  return {
    agentProperties: !item["agentProperties"]
      ? item["agentProperties"]
      : collectorAgentPropertiesBaseSerializer(item["agentProperties"]),
    discoverySiteId: item["discoverySiteId"],
  };
}

export function collectorPropertiesBaseWithAgentDeserializer(
  item: any,
): CollectorPropertiesBaseWithAgent {
  return {
    provisioningState: item["provisioningState"],
    agentProperties: !item["agentProperties"]
      ? item["agentProperties"]
      : collectorAgentPropertiesBaseDeserializer(item["agentProperties"]),
    discoverySiteId: item["discoverySiteId"],
    createdTimestamp: !item["createdTimestamp"]
      ? item["createdTimestamp"]
      : new Date(item["createdTimestamp"]),
    updatedTimestamp: !item["updatedTimestamp"]
      ? item["updatedTimestamp"]
      : new Date(item["updatedTimestamp"]),
  };
}

/** The status of the current operation. */
export enum KnownProvisioningState {
  /** Resource provisioning Successful. */
  Succeeded = "Succeeded",
  /** Resource provisioning Failed. */
  Failed = "Failed",
  /** Resource provisioning Canceled. */
  Canceled = "Canceled",
  /** Resource is being Provisioned. */
  Provisioning = "Provisioning",
  /** Resource is being Updated. */
  Updating = "Updating",
  /** Resource is being Deleted. */
  Deleting = "Deleting",
  /** Resource is being Accepted. */
  Accepted = "Accepted",
}

/**
 * The status of the current operation. \
 * {@link KnownProvisioningState} can be used interchangeably with ProvisioningState,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Succeeded**: Resource provisioning Successful. \
 * **Failed**: Resource provisioning Failed. \
 * **Canceled**: Resource provisioning Canceled. \
 * **Provisioning**: Resource is being Provisioned. \
 * **Updating**: Resource is being Updated. \
 * **Deleting**: Resource is being Deleted. \
 * **Accepted**: Resource is being Accepted.
 */
export type ProvisioningState = string;

/** Collector agent property class. */
export interface CollectorAgentPropertiesBase {
  /** Gets the collector agent id. */
  id?: string;
  /** Gets the collector agent version. */
  version?: string;
  /** Gets the collector last heartbeat time. */
  lastHeartbeatUtc?: Date;
  /** Gets or sets the SPN details. */
  spnDetails?: CollectorAgentSpnPropertiesBase;
}

export function collectorAgentPropertiesBaseSerializer(item: CollectorAgentPropertiesBase): any {
  return {
    id: item["id"],
    version: item["version"],
    lastHeartbeatUtc: !item["lastHeartbeatUtc"]
      ? item["lastHeartbeatUtc"]
      : item["lastHeartbeatUtc"].toISOString(),
    spnDetails: !item["spnDetails"]
      ? item["spnDetails"]
      : collectorAgentSpnPropertiesBaseSerializer(item["spnDetails"]),
  };
}

export function collectorAgentPropertiesBaseDeserializer(item: any): CollectorAgentPropertiesBase {
  return {
    id: item["id"],
    version: item["version"],
    lastHeartbeatUtc: !item["lastHeartbeatUtc"]
      ? item["lastHeartbeatUtc"]
      : new Date(item["lastHeartbeatUtc"]),
    spnDetails: !item["spnDetails"]
      ? item["spnDetails"]
      : collectorAgentSpnPropertiesBaseDeserializer(item["spnDetails"]),
  };
}

/** Collector agent SPN details class. */
export interface CollectorAgentSpnPropertiesBase {
  /** Gets the AAD authority endpoint. */
  authority?: string;
  /** Gets the AAD application id. */
  applicationId?: string;
  /** Gets the AAD audience url. */
  audience?: string;
  /** Gets the object id of the AAD application. */
  objectId?: string;
  /** Gets the tenant id of the AAD application. */
  tenantId?: string;
}

export function collectorAgentSpnPropertiesBaseSerializer(
  item: CollectorAgentSpnPropertiesBase,
): any {
  return {
    authority: item["authority"],
    applicationId: item["applicationId"],
    audience: item["audience"],
    objectId: item["objectId"],
    tenantId: item["tenantId"],
  };
}

export function collectorAgentSpnPropertiesBaseDeserializer(
  item: any,
): CollectorAgentSpnPropertiesBase {
  return {
    authority: item["authority"],
    applicationId: item["applicationId"],
    audience: item["audience"],
    objectId: item["objectId"],
    tenantId: item["tenantId"],
  };
}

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

/** The response of a HypervCollector list operation. */
export interface _HypervCollectorListResult {
  /** The HypervCollector items on this page */
  value: HypervCollector[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _hypervCollectorListResultDeserializer(item: any): _HypervCollectorListResult {
  return {
    value: hypervCollectorArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function hypervCollectorArraySerializer(result: Array<HypervCollector>): any[] {
  return result.map((item) => {
    return hypervCollectorSerializer(item);
  });
}

export function hypervCollectorArrayDeserializer(result: Array<HypervCollector>): any[] {
  return result.map((item) => {
    return hypervCollectorDeserializer(item);
  });
}

/** VMware collector resource. */
export interface VmwareCollector extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: CollectorPropertiesBaseWithAgent;
}

export function vmwareCollectorSerializer(item: VmwareCollector): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : collectorPropertiesBaseWithAgentSerializer(item["properties"]),
  };
}

export function vmwareCollectorDeserializer(item: any): VmwareCollector {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : collectorPropertiesBaseWithAgentDeserializer(item["properties"]),
  };
}

/** The response of a VmwareCollector list operation. */
export interface _VmwareCollectorListResult {
  /** The VmwareCollector items on this page */
  value: VmwareCollector[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _vmwareCollectorListResultDeserializer(item: any): _VmwareCollectorListResult {
  return {
    value: vmwareCollectorArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function vmwareCollectorArraySerializer(result: Array<VmwareCollector>): any[] {
  return result.map((item) => {
    return vmwareCollectorSerializer(item);
  });
}

export function vmwareCollectorArrayDeserializer(result: Array<VmwareCollector>): any[] {
  return result.map((item) => {
    return vmwareCollectorDeserializer(item);
  });
}

/** Physical server collector resource. */
export interface ServerCollector extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: CollectorPropertiesBaseWithAgent;
}

export function serverCollectorSerializer(item: ServerCollector): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : collectorPropertiesBaseWithAgentSerializer(item["properties"]),
  };
}

export function serverCollectorDeserializer(item: any): ServerCollector {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : collectorPropertiesBaseWithAgentDeserializer(item["properties"]),
  };
}

/** The response of a ServerCollector list operation. */
export interface _ServerCollectorListResult {
  /** The ServerCollector items on this page */
  value: ServerCollector[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _serverCollectorListResultDeserializer(item: any): _ServerCollectorListResult {
  return {
    value: serverCollectorArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function serverCollectorArraySerializer(result: Array<ServerCollector>): any[] {
  return result.map((item) => {
    return serverCollectorSerializer(item);
  });
}

export function serverCollectorArrayDeserializer(result: Array<ServerCollector>): any[] {
  return result.map((item) => {
    return serverCollectorDeserializer(item);
  });
}

/** Import collector resource. */
export interface ImportCollector extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: CollectorPropertiesBase;
}

export function importCollectorSerializer(item: ImportCollector): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : collectorPropertiesBaseSerializer(item["properties"]),
  };
}

export function importCollectorDeserializer(item: any): ImportCollector {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : collectorPropertiesBaseDeserializer(item["properties"]),
  };
}

/** Collector properties class. */
export interface CollectorPropertiesBase {
  /** The status of the last operation. */
  readonly provisioningState?: ProvisioningState;
  /** Gets the discovery site id. */
  discoverySiteId?: string;
  /** Gets the Timestamp when collector was created. */
  readonly createdTimestamp?: Date;
  /** Timestamp when collector was last updated. */
  readonly updatedTimestamp?: Date;
}

export function collectorPropertiesBaseSerializer(item: CollectorPropertiesBase): any {
  return { discoverySiteId: item["discoverySiteId"] };
}

export function collectorPropertiesBaseDeserializer(item: any): CollectorPropertiesBase {
  return {
    provisioningState: item["provisioningState"],
    discoverySiteId: item["discoverySiteId"],
    createdTimestamp: !item["createdTimestamp"]
      ? item["createdTimestamp"]
      : new Date(item["createdTimestamp"]),
    updatedTimestamp: !item["updatedTimestamp"]
      ? item["updatedTimestamp"]
      : new Date(item["updatedTimestamp"]),
  };
}

/** The response of a ImportCollector list operation. */
export interface _ImportCollectorListResult {
  /** The ImportCollector items on this page */
  value: ImportCollector[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _importCollectorListResultDeserializer(item: any): _ImportCollectorListResult {
  return {
    value: importCollectorArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function importCollectorArraySerializer(result: Array<ImportCollector>): any[] {
  return result.map((item) => {
    return importCollectorSerializer(item);
  });
}

export function importCollectorArrayDeserializer(result: Array<ImportCollector>): any[] {
  return result.map((item) => {
    return importCollectorDeserializer(item);
  });
}

/** The SQL collector REST object. */
export interface SqlCollector extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: CollectorPropertiesBaseWithAgent;
}

export function sqlCollectorSerializer(item: SqlCollector): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : collectorPropertiesBaseWithAgentSerializer(item["properties"]),
  };
}

export function sqlCollectorDeserializer(item: any): SqlCollector {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : collectorPropertiesBaseWithAgentDeserializer(item["properties"]),
  };
}

/** The response of a SqlCollector list operation. */
export interface _SqlCollectorListResult {
  /** The SqlCollector items on this page */
  value: SqlCollector[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _sqlCollectorListResultDeserializer(item: any): _SqlCollectorListResult {
  return {
    value: sqlCollectorArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function sqlCollectorArraySerializer(result: Array<SqlCollector>): any[] {
  return result.map((item) => {
    return sqlCollectorSerializer(item);
  });
}

export function sqlCollectorArrayDeserializer(result: Array<SqlCollector>): any[] {
  return result.map((item) => {
    return sqlCollectorDeserializer(item);
  });
}

/** Import SQL Collector REST resource. */
export interface ImportSqlCollector extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: ImportSqlCollectorProperties;
}

export function importSqlCollectorSerializer(item: ImportSqlCollector): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : importSqlCollectorPropertiesSerializer(item["properties"]),
  };
}

export function importSqlCollectorDeserializer(item: any): ImportSqlCollector {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : importSqlCollectorPropertiesDeserializer(item["properties"]),
  };
}

/** Import SQL Collector properties class. */
export interface ImportSqlCollectorProperties {
  /** The status of the last operation. */
  readonly provisioningState?: ProvisioningState;
  /** The sql db extended details. */
  discoverySiteId?: string;
  /** When was import SQL collector first created. */
  readonly createdTimestamp?: Date;
  /** When was import SQL collector last updated. */
  readonly updatedTimestamp?: Date;
}

export function importSqlCollectorPropertiesSerializer(item: ImportSqlCollectorProperties): any {
  return { discoverySiteId: item["discoverySiteId"] };
}

export function importSqlCollectorPropertiesDeserializer(item: any): ImportSqlCollectorProperties {
  return {
    provisioningState: item["provisioningState"],
    discoverySiteId: item["discoverySiteId"],
    createdTimestamp: !item["createdTimestamp"]
      ? item["createdTimestamp"]
      : new Date(item["createdTimestamp"]),
    updatedTimestamp: !item["updatedTimestamp"]
      ? item["updatedTimestamp"]
      : new Date(item["updatedTimestamp"]),
  };
}

/** The response of a ImportSqlCollector list operation. */
export interface _ImportSqlCollectorListResult {
  /** The ImportSqlCollector items on this page */
  value: ImportSqlCollector[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _importSqlCollectorListResultDeserializer(
  item: any,
): _ImportSqlCollectorListResult {
  return {
    value: importSqlCollectorArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function importSqlCollectorArraySerializer(result: Array<ImportSqlCollector>): any[] {
  return result.map((item) => {
    return importSqlCollectorSerializer(item);
  });
}

export function importSqlCollectorArrayDeserializer(result: Array<ImportSqlCollector>): any[] {
  return result.map((item) => {
    return importSqlCollectorDeserializer(item);
  });
}

/** The web app collector REST object. */
export interface WebAppCollector extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: CollectorPropertiesBaseWithAgent;
}

export function webAppCollectorSerializer(item: WebAppCollector): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : collectorPropertiesBaseWithAgentSerializer(item["properties"]),
  };
}

export function webAppCollectorDeserializer(item: any): WebAppCollector {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : collectorPropertiesBaseWithAgentDeserializer(item["properties"]),
  };
}

/** The response of a WebAppCollector list operation. */
export interface _WebAppCollectorListResult {
  /** The WebAppCollector items on this page */
  value: WebAppCollector[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _webAppCollectorListResultDeserializer(item: any): _WebAppCollectorListResult {
  return {
    value: webAppCollectorArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function webAppCollectorArraySerializer(result: Array<WebAppCollector>): any[] {
  return result.map((item) => {
    return webAppCollectorSerializer(item);
  });
}

export function webAppCollectorArrayDeserializer(result: Array<WebAppCollector>): any[] {
  return result.map((item) => {
    return webAppCollectorDeserializer(item);
  });
}

/** API Versions for Collector Resource. */
export enum KnownCollectorApiVersions {
  /** 2024-03-03-preview API Version. */
  V20240303Preview = "2024-03-03-preview",
}
