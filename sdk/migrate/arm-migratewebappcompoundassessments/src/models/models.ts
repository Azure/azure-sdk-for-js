// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/*
 * This file contains only generated model types and their (de)serializers.
 * Disable the following rules for internal models with '_' prefix and deserializers which require 'any' for raw JSON input.
 */
/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */

/** Compound assessment resource. */
export interface CompoundAssessment extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: CompoundAssessmentProperties;
}

export function compoundAssessmentSerializer(item: CompoundAssessment): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : compoundAssessmentPropertiesSerializer(item["properties"]),
  };
}

export function compoundAssessmentDeserializer(item: any): CompoundAssessment {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : compoundAssessmentPropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a compound assessment. */
export interface CompoundAssessmentProperties {
  /** The status of the last operation. */
  readonly provisioningState?: ProvisioningState;
  /** ARM IDs of the target assessments. */
  targetAssessmentArmIds: TargetAssessmentArmIds;
  /** Fallback machine assessment ARM ID. */
  fallbackMachineAssessmentArmId?: string;
  /** Details of the compound assessment. */
  readonly details?: CompoundAssessmentDetails;
}

export function compoundAssessmentPropertiesSerializer(item: CompoundAssessmentProperties): any {
  return {
    targetAssessmentArmIds: targetAssessmentArmIdsSerializer(item["targetAssessmentArmIds"]),
    fallbackMachineAssessmentArmId: item["fallbackMachineAssessmentArmId"],
  };
}

export function compoundAssessmentPropertiesDeserializer(item: any): CompoundAssessmentProperties {
  return {
    provisioningState: item["provisioningState"],
    targetAssessmentArmIds: targetAssessmentArmIdsDeserializer(item["targetAssessmentArmIds"]),
    fallbackMachineAssessmentArmId: item["fallbackMachineAssessmentArmId"],
    details: !item["details"]
      ? item["details"]
      : compoundAssessmentDetailsDeserializer(item["details"]),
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

/** ARM IDs of the target assessments. */
export interface TargetAssessmentArmIds {
  /** ARM ID for Azure Kubernetes Service assessment. */
  aks?: string;
  /** ARM ID for Azure App Service assessment. */
  azureAppService?: string;
  /** ARM ID for Azure App Service Container assessment. */
  azureAppServiceContainer?: string;
}

export function targetAssessmentArmIdsSerializer(item: TargetAssessmentArmIds): any {
  return {
    aks: item["aks"],
    azureAppService: item["azureAppService"],
    azureAppServiceContainer: item["azureAppServiceContainer"],
  };
}

export function targetAssessmentArmIdsDeserializer(item: any): TargetAssessmentArmIds {
  return {
    aks: item["aks"],
    azureAppService: item["azureAppService"],
    azureAppServiceContainer: item["azureAppServiceContainer"],
  };
}

/** Details of the compound assessment. */
export interface CompoundAssessmentDetails {
  /** Timestamp when the assessment was created. */
  createdTimestamp?: Date;
  /** Timestamp when the assessment was last updated. */
  updatedTimestamp?: Date;
  /** Status of the assessment. */
  status: AssessmentStatus;
}

export function compoundAssessmentDetailsDeserializer(item: any): CompoundAssessmentDetails {
  return {
    createdTimestamp: !item["createdTimestamp"]
      ? item["createdTimestamp"]
      : new Date(item["createdTimestamp"]),
    updatedTimestamp: !item["updatedTimestamp"]
      ? item["updatedTimestamp"]
      : new Date(item["updatedTimestamp"]),
    status: item["status"],
  };
}

/** Assessment Status. */
export enum KnownAssessmentStatus {
  /** Assessment is Created. */
  Created = "Created",
  /** Assessment is Updated. */
  Updated = "Updated",
  /** Assessment is currently running. */
  Running = "Running",
  /** Assessment is Completed or Ready. */
  Completed = "Completed",
  /** Assessment is Failed i.e. it is now invalid. */
  Invalid = "Invalid",
  /** Assessment is Out of Sync. */
  OutOfSync = "OutOfSync",
  /** Assessment is Out Dated. */
  OutDated = "OutDated",
  /** Assessment is Deleted. */
  Deleted = "Deleted",
  /** Assessment has Failed. */
  Failed = "Failed",
}

/**
 * Assessment Status. \
 * {@link KnownAssessmentStatus} can be used interchangeably with AssessmentStatus,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Created**: Assessment is Created. \
 * **Updated**: Assessment is Updated. \
 * **Running**: Assessment is currently running. \
 * **Completed**: Assessment is Completed or Ready. \
 * **Invalid**: Assessment is Failed i.e. it is now invalid. \
 * **OutOfSync**: Assessment is Out of Sync. \
 * **OutDated**: Assessment is Out Dated. \
 * **Deleted**: Assessment is Deleted. \
 * **Failed**: Assessment has Failed.
 */
export type AssessmentStatus = string;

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

/** The response of a CompoundAssessment list operation. */
export interface _CompoundAssessmentListResult {
  /** The CompoundAssessment items on this page */
  value: CompoundAssessment[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _compoundAssessmentListResultDeserializer(
  item: any,
): _CompoundAssessmentListResult {
  return {
    value: compoundAssessmentArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function compoundAssessmentArraySerializer(result: Array<CompoundAssessment>): any[] {
  return result.map((item) => {
    return compoundAssessmentSerializer(item);
  });
}

export function compoundAssessmentArrayDeserializer(result: Array<CompoundAssessment>): any[] {
  return result.map((item) => {
    return compoundAssessmentDeserializer(item);
  });
}

/** model interface _DownloadUrlRequest */
export interface _DownloadUrlRequest {}

export function _downloadUrlRequestSerializer(_item: _DownloadUrlRequest): any {
  return {};
}

/** Data model of Download URL for assessment report. */
export interface DownloadUrl {
  /** Hyperlink to download report. */
  readonly assessmentReportUrl: string;
  /** Expiry date of download url. */
  readonly expirationTime: Date;
}

export function downloadUrlDeserializer(item: any): DownloadUrl {
  return {
    assessmentReportUrl: item["assessmentReportUrl"],
    expirationTime: new Date(item["expirationTime"]),
  };
}

/** WebApp compound assessment summary resource. */
export interface WebAppCompoundAssessmentSummary extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: WebAppCompoundAssessmentSummaryProperties;
}

export function webAppCompoundAssessmentSummaryDeserializer(
  item: any,
): WebAppCompoundAssessmentSummary {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : webAppCompoundAssessmentSummaryPropertiesDeserializer(item["properties"]),
  };
}

/** WebApp compound assessment summary properties class. */
export interface WebAppCompoundAssessmentSummaryProperties {
  /** The summary type */
  readonly summaryType?: SummaryType;
  /** The summary name */
  readonly summaryName?: string;
  /** The source details list. */
  readonly sources?: SourceDetails[];
  /** The target details list. */
  readonly targets?: TargetDetails[];
  /** The target source mapping. */
  readonly targetSourceMapping?: TargetSourcePair[];
  /** The cost components. */
  readonly costComponents?: CostDetailsCommon[];
  /** The cost components. */
  readonly savingsComponents?: SavingsDetailsCommon[];
  /** Name of the assessment. */
  assessmentName?: string;
  /** Light summary of the compound assessment. */
  discoveredLightSummary?: DiscoveredLightSummary;
}

export function webAppCompoundAssessmentSummaryPropertiesDeserializer(
  item: any,
): WebAppCompoundAssessmentSummaryProperties {
  return {
    summaryType: item["summaryType"],
    summaryName: item["summaryName"],
    sources: !item["sources"] ? item["sources"] : sourceDetailsArrayDeserializer(item["sources"]),
    targets: !item["targets"] ? item["targets"] : targetDetailsArrayDeserializer(item["targets"]),
    targetSourceMapping: !item["targetSourceMapping"]
      ? item["targetSourceMapping"]
      : targetSourcePairArrayDeserializer(item["targetSourceMapping"]),
    costComponents: !item["costComponents"]
      ? item["costComponents"]
      : costDetailsCommonArrayDeserializer(item["costComponents"]),
    savingsComponents: !item["savingsComponents"]
      ? item["savingsComponents"]
      : savingsDetailsCommonArrayDeserializer(item["savingsComponents"]),
    assessmentName: item["assessmentName"],
    discoveredLightSummary: !item["discoveredLightSummary"]
      ? item["discoveredLightSummary"]
      : discoveredLightSummaryDeserializer(item["discoveredLightSummary"]),
  };
}

/** Summary Type */
export enum KnownSummaryType {
  /** Unknown - Summary Type */
  Unknown = "Unknown",
  /** Strategy - Summary Type */
  Strategy = "Strategy",
  /** Target - Summary Type */
  Target = "Target",
}

/**
 * Summary Type \
 * {@link KnownSummaryType} can be used interchangeably with SummaryType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Summary Type \
 * **Strategy**: Strategy - Summary Type \
 * **Target**: Target - Summary Type
 */
export type SummaryType = string;

export function sourceDetailsArrayDeserializer(result: Array<SourceDetails>): any[] {
  return result.map((item) => {
    return sourceDetailsDeserializer(item);
  });
}

/** Source details */
export interface SourceDetails {
  /** The source name. */
  readonly sourceName?: AssessmentSource;
  /** The source type. */
  readonly sourceType?: MigrateWorkloadType;
  /** The migration platform. */
  readonly platform?: MigrationPlatform;
  /** The count of a type of source. */
  readonly count?: number;
}

export function sourceDetailsDeserializer(item: any): SourceDetails {
  return {
    sourceName: item["sourceName"],
    sourceType: item["sourceType"],
    platform: item["platform"],
    count: item["count"],
  };
}

/** Assessment Source */
export enum KnownAssessmentSource {
  /** Unknown - Assessment Source */
  Unknown = "Unknown",
  /** Machine - Assessment Source */
  Machine = "Machine",
  /** IIS - Assessment Source */
  IIS = "IIS",
  /** TomCat - Assessment Source */
  TomCat = "TomCat",
  /** OracleServer - Assessment Source */
  OracleServer = "OracleServer",
  /** OracleDatabase - Assessment Source */
  OracleDatabase = "OracleDatabase",
  /** SAPInstance - Assessment Source */
  SAPInstance = "SAPInstance",
  /** SpringbootApplication - Assessment Source */
  SpringbootApplication = "SpringbootApplication",
  /** MySQLServer - Assessment Source */
  MySQLServer = "MySQLServer",
  /** SqlInstance - Assessment Source */
  SqlInstance = "SqlInstance",
  /** SqlDatabase - Assessment Source */
  SqlDatabase = "SqlDatabase",
  /** WebApps - Assessment Source */
  WebApps = "WebApps",
}

/**
 * Assessment Source \
 * {@link KnownAssessmentSource} can be used interchangeably with AssessmentSource,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Assessment Source \
 * **Machine**: Machine - Assessment Source \
 * **IIS**: IIS - Assessment Source \
 * **TomCat**: TomCat - Assessment Source \
 * **OracleServer**: OracleServer - Assessment Source \
 * **OracleDatabase**: OracleDatabase - Assessment Source \
 * **SAPInstance**: SAPInstance - Assessment Source \
 * **SpringbootApplication**: SpringbootApplication - Assessment Source \
 * **MySQLServer**: MySQLServer - Assessment Source \
 * **SqlInstance**: SqlInstance - Assessment Source \
 * **SqlDatabase**: SqlDatabase - Assessment Source \
 * **WebApps**: WebApps - Assessment Source
 */
export type AssessmentSource = string;

/** Migration Workload type */
export enum KnownMigrateWorkloadType {
  /** Unknown - Migration Workload type */
  Unknown = "Unknown",
  /** Machine - Migration Workload type */
  Machine = "Machine",
  /** Server - Migration Workload type */
  Server = "Server",
  /** Instance - Migration Workload type */
  Instance = "Instance",
  /** WebServer - Migration Workload type */
  WebServer = "WebServer",
  /** WebApplication - Migration Workload type */
  WebApplication = "WebApplication",
  /** Database - Migration Workload type */
  Database = "Database",
  /** Host - Migration Workload type */
  Host = "Host",
  /** ManagementServer - Migration Workload type */
  ManagementServer = "ManagementServer",
}

/**
 * Migration Workload type \
 * {@link KnownMigrateWorkloadType} can be used interchangeably with MigrateWorkloadType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Migration Workload type \
 * **Machine**: Machine - Migration Workload type \
 * **Server**: Server - Migration Workload type \
 * **Instance**: Instance - Migration Workload type \
 * **WebServer**: WebServer - Migration Workload type \
 * **WebApplication**: WebApplication - Migration Workload type \
 * **Database**: Database - Migration Workload type \
 * **Host**: Host - Migration Workload type \
 * **ManagementServer**: ManagementServer - Migration Workload type
 */
export type MigrateWorkloadType = string;

/** Migration Platform */
export enum KnownMigrationPlatform {
  /** Unknown - Migration Platform */
  Unknown = "Unknown",
  /** PaaS - Migration Platform */
  PaaS = "PaaS",
  /** IaaS - Migration Platform */
  IaaS = "IaaS",
  /** SaaS - Migration Platform */
  SaaS = "SaaS",
}

/**
 * Migration Platform \
 * {@link KnownMigrationPlatform} can be used interchangeably with MigrationPlatform,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Migration Platform \
 * **PaaS**: PaaS - Migration Platform \
 * **IaaS**: IaaS - Migration Platform \
 * **SaaS**: SaaS - Migration Platform
 */
export type MigrationPlatform = string;

export function targetDetailsArrayDeserializer(result: Array<TargetDetails>): any[] {
  return result.map((item) => {
    return targetDetailsDeserializer(item);
  });
}

/** Target details */
export interface TargetDetails {
  /** The target name. */
  readonly targetName?: AzureTarget;
  /** The target type. */
  readonly targetType?: MigrateWorkloadType;
  /** The migration platform. */
  readonly platform?: MigrationPlatform;
  /** The count of a type of source. */
  readonly count?: number;
}

export function targetDetailsDeserializer(item: any): TargetDetails {
  return {
    targetName: item["targetName"],
    targetType: item["targetType"],
    platform: item["platform"],
    count: item["count"],
  };
}

/** Azure Target */
export enum KnownAzureTarget {
  /** Unknown - Azure Target */
  Unknown = "Unknown",
  /** SqlDatabase - Azure Target */
  SqlDatabase = "SqlDatabase",
  /** SqlMI - Azure Target */
  SqlMI = "SqlMI",
  /** FlexServerPG - Azure Target */
  FlexServerPG = "FlexServerPG",
  /** OracleIaasVM - Azure Target */
  OracleIaasVM = "OracleIaasVM",
  /** AzureSpringApps - Azure Target */
  AzureSpringApps = "AzureSpringApps",
  /** SAPAzureInstance - Azure Target */
  SAPAzureInstance = "SAPAzureInstance",
  /** AKS - Azure Target */
  AKS = "AKS",
  /** MySQLAzureFlexServer - Azure Target */
  MySQLAzureFlexServer = "MySQLAzureFlexServer",
  /** AzureSQLVM - Azure Target */
  AzureSqlvm = "AzureSQLVM",
  /** AzureVM - Azure Target */
  AzureVM = "AzureVM",
  /** AzureAppService - Azure Target */
  AzureAppService = "AzureAppService",
  /** AzureAppServiceContainer - Azure Target */
  AzureAppServiceContainer = "AzureAppServiceContainer",
  /** Avs - Azure Target */
  Avs = "Avs",
}

/**
 * Azure Target \
 * {@link KnownAzureTarget} can be used interchangeably with AzureTarget,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Azure Target \
 * **SqlDatabase**: SqlDatabase - Azure Target \
 * **SqlMI**: SqlMI - Azure Target \
 * **FlexServerPG**: FlexServerPG - Azure Target \
 * **OracleIaasVM**: OracleIaasVM - Azure Target \
 * **AzureSpringApps**: AzureSpringApps - Azure Target \
 * **SAPAzureInstance**: SAPAzureInstance - Azure Target \
 * **AKS**: AKS - Azure Target \
 * **MySQLAzureFlexServer**: MySQLAzureFlexServer - Azure Target \
 * **AzureSQLVM**: AzureSQLVM - Azure Target \
 * **AzureVM**: AzureVM - Azure Target \
 * **AzureAppService**: AzureAppService - Azure Target \
 * **AzureAppServiceContainer**: AzureAppServiceContainer - Azure Target \
 * **Avs**: Avs - Azure Target
 */
export type AzureTarget = string;

export function targetSourcePairArrayDeserializer(result: Array<TargetSourcePair>): any[] {
  return result.map((item) => {
    return targetSourcePairDeserializer(item);
  });
}

/** Target source pair */
export interface TargetSourcePair {
  /** The source name. */
  readonly sourceRef?: AssessmentSource;
  /** The target name. */
  readonly targetRef?: AzureTarget;
  /** The count of a type of source. */
  readonly sourceCount?: number;
  /** The count of a type of target. */
  readonly targetCount?: number;
  /** The migration details. */
  readonly migrationDetails?: MigrationDetails;
  /** The management details. */
  readonly managementDetails?: ManagementDetails[];
  /** The cost details. */
  readonly costDetails?: CostDetailsCommon[];
  /** The savings details. */
  readonly savingsDetails?: SavingsDetailsCommon[];
  /** The confidence score. */
  readonly confidenceScore?: number;
}

export function targetSourcePairDeserializer(item: any): TargetSourcePair {
  return {
    sourceRef: item["sourceRef"],
    targetRef: item["targetRef"],
    sourceCount: item["sourceCount"],
    targetCount: item["targetCount"],
    migrationDetails: !item["migrationDetails"]
      ? item["migrationDetails"]
      : migrationDetailsDeserializer(item["migrationDetails"]),
    managementDetails: !item["managementDetails"]
      ? item["managementDetails"]
      : managementDetailsArrayDeserializer(item["managementDetails"]),
    costDetails: !item["costDetails"]
      ? item["costDetails"]
      : costDetailsCommonArrayDeserializer(item["costDetails"]),
    savingsDetails: !item["savingsDetails"]
      ? item["savingsDetails"]
      : savingsDetailsCommonArrayDeserializer(item["savingsDetails"]),
    confidenceScore: item["confidenceScore"],
  };
}

/** Migration details. */
export interface MigrationDetails {
  /** The readiness summary. */
  readonly readinessSummary?: NameValuePairCloudSuitabilityCommon[];
  /** The migration type */
  readonly migrationType?: MigrationType;
}

export function migrationDetailsDeserializer(item: any): MigrationDetails {
  return {
    readinessSummary: !item["readinessSummary"]
      ? item["readinessSummary"]
      : nameValuePairCloudSuitabilityCommonArrayDeserializer(item["readinessSummary"]),
    migrationType: item["migrationType"],
  };
}

export function nameValuePairCloudSuitabilityCommonArrayDeserializer(
  result: Array<NameValuePairCloudSuitabilityCommon>,
): any[] {
  return result.map((item) => {
    return nameValuePairCloudSuitabilityCommonDeserializer(item);
  });
}

/** The generic name value pair. */
export interface NameValuePairCloudSuitabilityCommon {
  /** The name. */
  readonly name?: CloudSuitabilityCommon;
  /** The value. */
  readonly value?: number;
}

export function nameValuePairCloudSuitabilityCommonDeserializer(
  item: any,
): NameValuePairCloudSuitabilityCommon {
  return {
    name: item["name"],
    value: item["value"],
  };
}

/** Cloud Suitability Common */
export enum KnownCloudSuitabilityCommon {
  /** Unknown - Cloud Suitability Common */
  Unknown = "Unknown",
  /** NotSuitable - Cloud Suitability Common */
  NotSuitable = "NotSuitable",
  /** Suitable - Cloud Suitability Common */
  Suitable = "Suitable",
  /** ConditionallySuitable - Cloud Suitability Common */
  ConditionallySuitable = "ConditionallySuitable",
  /** ReadinessUnknown - Cloud Suitability Common */
  ReadinessUnknown = "ReadinessUnknown",
  /** SuitableWithWarnings - Cloud Suitability Common */
  SuitableWithWarnings = "SuitableWithWarnings",
}

/**
 * Cloud Suitability Common \
 * {@link KnownCloudSuitabilityCommon} can be used interchangeably with CloudSuitabilityCommon,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Cloud Suitability Common \
 * **NotSuitable**: NotSuitable - Cloud Suitability Common \
 * **Suitable**: Suitable - Cloud Suitability Common \
 * **ConditionallySuitable**: ConditionallySuitable - Cloud Suitability Common \
 * **ReadinessUnknown**: ReadinessUnknown - Cloud Suitability Common \
 * **SuitableWithWarnings**: SuitableWithWarnings - Cloud Suitability Common
 */
export type CloudSuitabilityCommon = string;

/** Migration Type */
export enum KnownMigrationType {
  /** Unknown - Migration Type */
  Unknown = "Unknown",
  /** Replatform - Migration Type */
  Replatform = "Replatform",
  /** Rehost - Migration Type */
  Rehost = "Rehost",
  /** Retain - Migration Type */
  Retain = "Retain",
  /** Rearchitect - Migration Type */
  Rearchitect = "Rearchitect",
}

/**
 * Migration Type \
 * {@link KnownMigrationType} can be used interchangeably with MigrationType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Migration Type \
 * **Replatform**: Replatform - Migration Type \
 * **Rehost**: Rehost - Migration Type \
 * **Retain**: Retain - Migration Type \
 * **Rearchitect**: Rearchitect - Migration Type
 */
export type MigrationType = string;

export function managementDetailsArrayDeserializer(result: Array<ManagementDetails>): any[] {
  return result.map((item) => {
    return managementDetailsDeserializer(item);
  });
}

/** Management details. */
export interface ManagementDetails {
  /** The management summary name. */
  readonly name?: AzureManagementOfferingType;
  /** The management suitability summary. */
  readonly readinessSummary?: NameValuePairCloudSuitabilityCommon[];
}

export function managementDetailsDeserializer(item: any): ManagementDetails {
  return {
    name: item["name"],
    readinessSummary: !item["readinessSummary"]
      ? item["readinessSummary"]
      : nameValuePairCloudSuitabilityCommonArrayDeserializer(item["readinessSummary"]),
  };
}

/** Azure management Offering type */
export enum KnownAzureManagementOfferingType {
  /** No - Azure management Offering type */
  No = "No",
  /** SCOMMI - Azure management Offering type */
  Scommi = "SCOMMI",
  /** AzMon - Azure management Offering type */
  AzMon = "AzMon",
  /** AUM - Azure management Offering type */
  AUM = "AUM",
  /** AzureBackup - Azure management Offering type */
  AzureBackup = "AzureBackup",
}

/**
 * Azure management Offering type \
 * {@link KnownAzureManagementOfferingType} can be used interchangeably with AzureManagementOfferingType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **No**: No - Azure management Offering type \
 * **SCOMMI**: SCOMMI - Azure management Offering type \
 * **AzMon**: AzMon - Azure management Offering type \
 * **AUM**: AUM - Azure management Offering type \
 * **AzureBackup**: AzureBackup - Azure management Offering type
 */
export type AzureManagementOfferingType = string;

export function costDetailsCommonArrayDeserializer(result: Array<CostDetailsCommon>): any[] {
  return result.map((item) => {
    return costDetailsCommonDeserializer(item);
  });
}

/** The cost details. */
export interface CostDetailsCommon {
  /** The savings options. */
  readonly savingOptions?: SavingsOptions;
  /** The sku cost details per azure offer type. */
  readonly costDetail?: NameValuePairCostType[];
}

export function costDetailsCommonDeserializer(item: any): CostDetailsCommon {
  return {
    savingOptions: item["savingOptions"],
    costDetail: !item["costDetail"]
      ? item["costDetail"]
      : nameValuePairCostTypeArrayDeserializer(item["costDetail"]),
  };
}

/** The savings options. */
export enum KnownSavingsOptions {
  /** No savings options. */
  None = "None",
  /** Reserved Instance for 1 year. */
  RI1Year = "RI1Year",
  /** Reserved Instance for 3 years. */
  RI3Year = "RI3Year",
  /** The savings plan for 1 year. */
  SavingsPlan1Year = "SavingsPlan1Year",
  /** The savings plan for 3  years. */
  SavingsPlan3Year = "SavingsPlan3Year",
  /** Custom azure offer code. */
  CustomAzureOfferCode = "CustomAzureOfferCode",
}

/**
 * The savings options. \
 * {@link KnownSavingsOptions} can be used interchangeably with SavingsOptions,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **None**: No savings options. \
 * **RI1Year**: Reserved Instance for 1 year. \
 * **RI3Year**: Reserved Instance for 3 years. \
 * **SavingsPlan1Year**: The savings plan for 1 year. \
 * **SavingsPlan3Year**: The savings plan for 3  years. \
 * **CustomAzureOfferCode**: Custom azure offer code.
 */
export type SavingsOptions = string;

export function nameValuePairCostTypeArrayDeserializer(
  result: Array<NameValuePairCostType>,
): any[] {
  return result.map((item) => {
    return nameValuePairCostTypeDeserializer(item);
  });
}

/** The generic name value pair. */
export interface NameValuePairCostType {
  /** The name. */
  readonly name?: CostType;
  /** The value. */
  readonly value?: number;
}

export function nameValuePairCostTypeDeserializer(item: any): NameValuePairCostType {
  return {
    name: item["name"],
    value: item["value"],
  };
}

/** Cost type */
export enum KnownCostType {
  /** MonthlyStorageCost - Cost type */
  MonthlyStorageCost = "MonthlyStorageCost",
  /** MonthlyComputeCost - Cost type */
  MonthlyComputeCost = "MonthlyComputeCost",
  /** MonthlyLicensingCost - Cost type */
  MonthlyLicensingCost = "MonthlyLicensingCost",
  /** MonthlySecurityCost - Cost type */
  MonthlySecurityCost = "MonthlySecurityCost",
  /** MonthlyManagementCost - Cost type */
  MonthlyManagementCost = "MonthlyManagementCost",
  /** MonitoringService - Cost type */
  MonitoringService = "MonitoringService",
  /** DataProtectionService - Cost type */
  DataProtectionService = "DataProtectionService",
  /** PatchingService - Cost type */
  PatchingService = "PatchingService",
  /** MonthlyAzureHybridCost - Cost type */
  MonthlyAzureHybridCost = "MonthlyAzureHybridCost",
  /** MonthlyPremiumV2StorageCost - Cost type */
  MonthlyPremiumV2StorageCost = "MonthlyPremiumV2StorageCost",
  /** MonthlyLinuxAzureHybridCost - Cost type */
  MonthlyLinuxAzureHybridCost = "MonthlyLinuxAzureHybridCost",
  /** MonthlyUltraStorageCost - Cost type */
  MonthlyUltraStorageCost = "MonthlyUltraStorageCost",
  /** MonthlyStandardSsdStorageCost - Cost type */
  MonthlyStandardSsdStorageCost = "MonthlyStandardSsdStorageCost",
  /** MonthlyBandwidthCost - Cost type */
  MonthlyBandwidthCost = "MonthlyBandwidthCost",
  /** MonthlyPremiumStorageCost - Cost type */
  MonthlyPremiumStorageCost = "MonthlyPremiumStorageCost",
  /** MonthlyUltraDiskCost - Cost type */
  MonthlyUltraDiskCost = "MonthlyUltraDiskCost",
  /** MonthlyStandardHddStorageCost - Cost type */
  MonthlyStandardHddStorageCost = "MonthlyStandardHddStorageCost",
  /** MonthlyAvsExternalStorageCost - Cost type */
  MonthlyAvsExternalStorageCost = "MonthlyAvsExternalStorageCost",
  /** MonthlyAvsNetworkCost - Cost type */
  MonthlyAvsNetworkCost = "MonthlyAvsNetworkCost",
  /** MonthlyAvsNodeCost - Cost type */
  MonthlyAvsNodeCost = "MonthlyAvsNodeCost",
  /** TotalMonthlyCost - Cost type */
  TotalMonthlyCost = "TotalMonthlyCost",
}

/**
 * Cost type \
 * {@link KnownCostType} can be used interchangeably with CostType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **MonthlyStorageCost**: MonthlyStorageCost - Cost type \
 * **MonthlyComputeCost**: MonthlyComputeCost - Cost type \
 * **MonthlyLicensingCost**: MonthlyLicensingCost - Cost type \
 * **MonthlySecurityCost**: MonthlySecurityCost - Cost type \
 * **MonthlyManagementCost**: MonthlyManagementCost - Cost type \
 * **MonitoringService**: MonitoringService - Cost type \
 * **DataProtectionService**: DataProtectionService - Cost type \
 * **PatchingService**: PatchingService - Cost type \
 * **MonthlyAzureHybridCost**: MonthlyAzureHybridCost - Cost type \
 * **MonthlyPremiumV2StorageCost**: MonthlyPremiumV2StorageCost - Cost type \
 * **MonthlyLinuxAzureHybridCost**: MonthlyLinuxAzureHybridCost - Cost type \
 * **MonthlyUltraStorageCost**: MonthlyUltraStorageCost - Cost type \
 * **MonthlyStandardSsdStorageCost**: MonthlyStandardSsdStorageCost - Cost type \
 * **MonthlyBandwidthCost**: MonthlyBandwidthCost - Cost type \
 * **MonthlyPremiumStorageCost**: MonthlyPremiumStorageCost - Cost type \
 * **MonthlyUltraDiskCost**: MonthlyUltraDiskCost - Cost type \
 * **MonthlyStandardHddStorageCost**: MonthlyStandardHddStorageCost - Cost type \
 * **MonthlyAvsExternalStorageCost**: MonthlyAvsExternalStorageCost - Cost type \
 * **MonthlyAvsNetworkCost**: MonthlyAvsNetworkCost - Cost type \
 * **MonthlyAvsNodeCost**: MonthlyAvsNodeCost - Cost type \
 * **TotalMonthlyCost**: TotalMonthlyCost - Cost type
 */
export type CostType = string;

export function savingsDetailsCommonArrayDeserializer(result: Array<SavingsDetailsCommon>): any[] {
  return result.map((item) => {
    return savingsDetailsCommonDeserializer(item);
  });
}

/** The savings details. */
export interface SavingsDetailsCommon {
  /** The savings options. */
  readonly savingOptions?: SavingsOptions;
  /** The sku cost details per azure offer type. */
  readonly savingsDetail?: NameValuePairSavingsType[];
}

export function savingsDetailsCommonDeserializer(item: any): SavingsDetailsCommon {
  return {
    savingOptions: item["savingOptions"],
    savingsDetail: !item["savingsDetail"]
      ? item["savingsDetail"]
      : nameValuePairSavingsTypeArrayDeserializer(item["savingsDetail"]),
  };
}

export function nameValuePairSavingsTypeArrayDeserializer(
  result: Array<NameValuePairSavingsType>,
): any[] {
  return result.map((item) => {
    return nameValuePairSavingsTypeDeserializer(item);
  });
}

/** The generic name value pair. */
export interface NameValuePairSavingsType {
  /** The name. */
  readonly name?: SavingsType;
  /** The value. */
  readonly value?: number;
}

export function nameValuePairSavingsTypeDeserializer(item: any): NameValuePairSavingsType {
  return {
    name: item["name"],
    value: item["value"],
  };
}

/** Savings type */
export enum KnownSavingsType {
  /** MonthlyAzureHybridCostSavings - Savings type */
  MonthlyAzureHybridCostSavings = "MonthlyAzureHybridCostSavings",
  /** MonthlyLinuxAzureHybridCostSavings - Savings type */
  MonthlyLinuxAzureHybridCostSavings = "MonthlyLinuxAzureHybridCostSavings",
  /** MonthlyAhubSqlCostSavings - Savings type */
  MonthlyAhubSqlCostSavings = "MonthlyAhubSqlCostSavings",
  /** MonthlyVcfByolCostDifference - Savings type */
  MonthlyVcfByolCostDifference = "MonthlyVcfByolCostDifference",
}

/**
 * Savings type \
 * {@link KnownSavingsType} can be used interchangeably with SavingsType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **MonthlyAzureHybridCostSavings**: MonthlyAzureHybridCostSavings - Savings type \
 * **MonthlyLinuxAzureHybridCostSavings**: MonthlyLinuxAzureHybridCostSavings - Savings type \
 * **MonthlyAhubSqlCostSavings**: MonthlyAhubSqlCostSavings - Savings type \
 * **MonthlyVcfByolCostDifference**: MonthlyVcfByolCostDifference - Savings type
 */
export type SavingsType = string;

/** Summary of the compound assessment. */
export interface DiscoveredLightSummary {
  /** Number of web apps. */
  numberOfWebApps: number;
  /** Number of web apps per type. */
  numberOfWebAppsPerType?: WebAppsPerType[];
  /** Number of web servers per type. */
  numberOfWebServersPerType?: WebServersPerType[];
  /** Number of web servers. */
  numberOfWebServers: number;
  /** Number of servers. */
  numberOfServers: number;
}

export function discoveredLightSummaryDeserializer(item: any): DiscoveredLightSummary {
  return {
    numberOfWebApps: item["numberOfWebApps"],
    numberOfWebAppsPerType: !item["numberOfWebAppsPerType"]
      ? item["numberOfWebAppsPerType"]
      : webAppsPerTypeArrayDeserializer(item["numberOfWebAppsPerType"]),
    numberOfWebServersPerType: !item["numberOfWebServersPerType"]
      ? item["numberOfWebServersPerType"]
      : webServersPerTypeArrayDeserializer(item["numberOfWebServersPerType"]),
    numberOfWebServers: item["numberOfWebServers"],
    numberOfServers: item["numberOfServers"],
  };
}

export function webAppsPerTypeArrayDeserializer(result: Array<WebAppsPerType>): any[] {
  return result.map((item) => {
    return webAppsPerTypeDeserializer(item);
  });
}

/** Number of web apps per type. */
export interface WebAppsPerType {
  /** Name of the web app type. */
  webAppType: WebAppType;
  /** Count of the web app type. */
  count: number;
}

export function webAppsPerTypeDeserializer(item: any): WebAppsPerType {
  return {
    webAppType: item["webAppType"],
    count: item["count"],
  };
}

/** Web App Type. */
export enum KnownWebAppType {
  /** Unknown. Indicates Missing Data. */
  Unknown = "Unknown",
  /** ASP.NET Web App. */
  Aspnet = "ASP.Net",
  /** Java Web App. */
  Java = "Java",
}

/**
 * Web App Type. \
 * {@link KnownWebAppType} can be used interchangeably with WebAppType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown. Indicates Missing Data. \
 * **ASP.Net**: ASP.NET Web App. \
 * **Java**: Java Web App.
 */
export type WebAppType = string;

export function webServersPerTypeArrayDeserializer(result: Array<WebServersPerType>): any[] {
  return result.map((item) => {
    return webServersPerTypeDeserializer(item);
  });
}

/** Number of web servers per type. */
export interface WebServersPerType {
  /** Name of the web app type. */
  webServerType: WebServerType;
  /** Count of the web app type. */
  count: number;
}

export function webServersPerTypeDeserializer(item: any): WebServersPerType {
  return {
    webServerType: item["webServerType"],
    count: item["count"],
  };
}

/** Web Server Type. */
export enum KnownWebServerType {
  /** Unknown. Indicates Missing Data. */
  Unknown = "Unknown",
  /** ASP.NET Web App. */
  IIS = "IIS",
  /** Java Web App. */
  Tomcat = "Tomcat",
}

/**
 * Web Server Type. \
 * {@link KnownWebServerType} can be used interchangeably with WebServerType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown. Indicates Missing Data. \
 * **IIS**: ASP.NET Web App. \
 * **Tomcat**: Java Web App.
 */
export type WebServerType = string;

/** The response of a WebAppCompoundAssessmentSummary list operation. */
export interface _WebAppCompoundAssessmentSummaryListResult {
  /** The WebAppCompoundAssessmentSummary items on this page */
  value: WebAppCompoundAssessmentSummary[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _webAppCompoundAssessmentSummaryListResultDeserializer(
  item: any,
): _WebAppCompoundAssessmentSummaryListResult {
  return {
    value: webAppCompoundAssessmentSummaryArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function webAppCompoundAssessmentSummaryArrayDeserializer(
  result: Array<WebAppCompoundAssessmentSummary>,
): any[] {
  return result.map((item) => {
    return webAppCompoundAssessmentSummaryDeserializer(item);
  });
}

/** API Versions for Webapp Compound Assessment Resource. */
export enum KnownWacaApiVersions {
  /** 2024-03-03-preview API Version. */
  V20240303Preview = "2024-03-03-preview",
}
