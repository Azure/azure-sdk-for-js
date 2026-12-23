// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/*
 * This file contains only generated model types and their (de)serializers.
 * Disable the following rules for internal models with '_' prefix and deserializers which require 'any' for raw JSON input.
 */
/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */

/** Heterogeneous assessment resource. */
export interface HeterogeneousAssessment extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: HeterogeneousAssessmentProperties;
}

export function heterogeneousAssessmentSerializer(item: HeterogeneousAssessment): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : heterogeneousAssessmentPropertiesSerializer(item["properties"]),
  };
}

export function heterogeneousAssessmentDeserializer(item: any): HeterogeneousAssessment {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : heterogeneousAssessmentPropertiesDeserializer(item["properties"]),
  };
}

/** Properties of an assessment. */
export interface HeterogeneousAssessmentProperties {
  /** The status of the last operation. */
  readonly provisioningState?: ProvisioningState;
  /** Arm id of partner assessments. */
  assessmentArmIds?: string[];
  /** Whether assessment is in valid state and all machines have been assessed. */
  readonly status?: AssessmentStatus;
  /** Timestamp for the last successfully calculated summary for the assessment. */
  readonly lastCalculatedOn?: Date;
  /** Confidence rating in percentage. */
  readonly confidenceRatingInPercentage?: number;
  /** Azure location for assessment. */
  readonly azureLocation?: string;
  /** Sizing criterion for assessment. */
  readonly sizingCriterion?: AssessmentSizingCriterion;
  /** Schema version. */
  readonly schemaVersion?: string;
}

export function heterogeneousAssessmentPropertiesSerializer(
  item: HeterogeneousAssessmentProperties,
): any {
  return {
    assessmentArmIds: !item["assessmentArmIds"]
      ? item["assessmentArmIds"]
      : item["assessmentArmIds"].map((p: any) => {
          return p;
        }),
  };
}

export function heterogeneousAssessmentPropertiesDeserializer(
  item: any,
): HeterogeneousAssessmentProperties {
  return {
    provisioningState: item["provisioningState"],
    assessmentArmIds: !item["assessmentArmIds"]
      ? item["assessmentArmIds"]
      : item["assessmentArmIds"].map((p: any) => {
          return p;
        }),
    status: item["status"],
    lastCalculatedOn: !item["lastCalculatedOn"]
      ? item["lastCalculatedOn"]
      : new Date(item["lastCalculatedOn"]),
    confidenceRatingInPercentage: item["confidenceRatingInPercentage"],
    azureLocation: item["azureLocation"],
    sizingCriterion: item["sizingCriterion"],
    schemaVersion: item["schemaVersion"],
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

/** Assessment Sizing Criteria. */
export enum KnownAssessmentSizingCriterion {
  /** Performance Data based Sizing. */
  PerformanceBased = "PerformanceBased",
  /** As On Premises or Static Data based Sizing. */
  AsOnPremises = "AsOnPremises",
}

/**
 * Assessment Sizing Criteria. \
 * {@link KnownAssessmentSizingCriterion} can be used interchangeably with AssessmentSizingCriterion,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **PerformanceBased**: Performance Data based Sizing. \
 * **AsOnPremises**: As On Premises or Static Data based Sizing.
 */
export type AssessmentSizingCriterion = string;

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

/** The response of a HeterogeneousAssessment list operation. */
export interface _HeterogeneousAssessmentListResult {
  /** The HeterogeneousAssessment items on this page */
  value: HeterogeneousAssessment[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _heterogeneousAssessmentListResultDeserializer(
  item: any,
): _HeterogeneousAssessmentListResult {
  return {
    value: heterogeneousAssessmentArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function heterogeneousAssessmentArraySerializer(
  result: Array<HeterogeneousAssessment>,
): any[] {
  return result.map((item) => {
    return heterogeneousAssessmentSerializer(item);
  });
}

export function heterogeneousAssessmentArrayDeserializer(
  result: Array<HeterogeneousAssessment>,
): any[] {
  return result.map((item) => {
    return heterogeneousAssessmentDeserializer(item);
  });
}

/** Heterogeneous assessment summary resource. */
export interface HeterogeneousAssessmentSummary extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: HeterogeneousAssessmentSummaryProperties;
}

export function heterogeneousAssessmentSummaryDeserializer(
  item: any,
): HeterogeneousAssessmentSummary {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : heterogeneousAssessmentSummaryPropertiesDeserializer(item["properties"]),
  };
}

/** Heterogeneous assessment summary properties class. */
export interface HeterogeneousAssessmentSummaryProperties {
  /** The assessment name */
  readonly assessmentName?: string;
  /** The summary type */
  readonly summaryType?: SummaryType;
  /** Gets the migration type summaries. */
  readonly migrationPaths?: MigrationTypeSummaries[];
  /** Gets the readiness summary. */
  readonly readinessSummary?: NameValuePairCloudSuitabilityCommon[];
  /** Gets the confidence score. */
  readonly confidenceScore?: number;
  /** Gets the cost components. */
  readonly costComponents?: CostComponent[];
  /** Gets the saving component. */
  readonly savingComponent?: SavingComponent[];
}

export function heterogeneousAssessmentSummaryPropertiesDeserializer(
  item: any,
): HeterogeneousAssessmentSummaryProperties {
  return {
    assessmentName: item["assessmentName"],
    summaryType: item["summaryType"],
    migrationPaths: !item["migrationPaths"]
      ? item["migrationPaths"]
      : migrationTypeSummariesArrayDeserializer(item["migrationPaths"]),
    readinessSummary: !item["readinessSummary"]
      ? item["readinessSummary"]
      : nameValuePairCloudSuitabilityCommonArrayDeserializer(item["readinessSummary"]),
    confidenceScore: item["confidenceScore"],
    costComponents: !item["costComponents"]
      ? item["costComponents"]
      : costComponentArrayDeserializer(item["costComponents"]),
    savingComponent: !item["savingComponent"]
      ? item["savingComponent"]
      : savingComponentArrayDeserializer(item["savingComponent"]),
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

export function migrationTypeSummariesArrayDeserializer(
  result: Array<MigrationTypeSummaries>,
): any[] {
  return result.map((item) => {
    return migrationTypeSummariesDeserializer(item);
  });
}

/** Assessed machine properties class. */
export interface MigrationTypeSummaries {
  /** Gets the migration type. */
  readonly migrationType?: MigrationType;
  /** Gets the Platform. */
  readonly platform?: MigrationPlatform;
  /** Gets the readiness summary. */
  readonly readinessSummary?: NameValuePairCloudSuitabilityCommon[];
}

export function migrationTypeSummariesDeserializer(item: any): MigrationTypeSummaries {
  return {
    migrationType: item["migrationType"],
    platform: item["platform"],
    readinessSummary: !item["readinessSummary"]
      ? item["readinessSummary"]
      : nameValuePairCloudSuitabilityCommonArrayDeserializer(item["readinessSummary"]),
  };
}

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

export function costComponentArrayDeserializer(result: Array<CostComponent>): any[] {
  return result.map((item) => {
    return costComponentDeserializer(item);
  });
}

/** Class to represent the component of the cost. */
export interface CostComponent {
  /** Gets the name of the component. */
  readonly name?: CostComponentName;
  /** The value of the component. */
  value?: number;
  /** The textual description of the component. */
  description?: string;
}

export function costComponentDeserializer(item: any): CostComponent {
  return {
    name: item["name"],
    value: item["value"],
    description: item["description"],
  };
}

/** Cost Component Name */
export enum KnownCostComponentName {
  /** Unknown Cost Component */
  Unknown = "Unknown",
  /** Monthly Azure Hybrid Cost Savings */
  MonthlyAzureHybridCostSavings = "MonthlyAzureHybridCostSavings",
  /** Monthly Security Cost */
  MonthlySecurityCost = "MonthlySecurityCost",
  /** Monthly Premium V2 Storage Cost */
  MonthlyPremiumV2StorageCost = "MonthlyPremiumV2StorageCost",
  /** Monthly Linux Azure Hybrid Cost Savings */
  MonthlyLinuxAzureHybridCostSavings = "MonthlyLinuxAzureHybridCostSavings",
  /** Monthly Avs Node Cost */
  MonthlyAvsNodeCost = "MonthlyAvsNodeCost",
  /** Monthly External Storage Cost */
  MonthlyExternalStorageCost = "MonthlyExternalStorageCost",
  /** Monthly Network Cost */
  MonthlyNetworkCost = "MonthlyNetworkCost",
  /** Monthly Vcf Byol Cost Difference */
  MonthlyVcfByolCostDifference = "MonthlyVcfByolCostDifference",
}

/**
 * Cost Component Name \
 * {@link KnownCostComponentName} can be used interchangeably with CostComponentName,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown Cost Component \
 * **MonthlyAzureHybridCostSavings**: Monthly Azure Hybrid Cost Savings \
 * **MonthlySecurityCost**: Monthly Security Cost \
 * **MonthlyPremiumV2StorageCost**: Monthly Premium V2 Storage Cost \
 * **MonthlyLinuxAzureHybridCostSavings**: Monthly Linux Azure Hybrid Cost Savings \
 * **MonthlyAvsNodeCost**: Monthly Avs Node Cost \
 * **MonthlyExternalStorageCost**: Monthly External Storage Cost \
 * **MonthlyNetworkCost**: Monthly Network Cost \
 * **MonthlyVcfByolCostDifference**: Monthly Vcf Byol Cost Difference
 */
export type CostComponentName = string;

export function savingComponentArrayDeserializer(result: Array<SavingComponent>): any[] {
  return result.map((item) => {
    return savingComponentDeserializer(item);
  });
}

/** Class to represent the component of the cost. */
export interface SavingComponent {
  /** Gets the name of the component. */
  readonly name?: SavingComponentName;
  /** The value of the component. */
  value?: number;
  /** The textual description of the component. */
  description?: string;
}

export function savingComponentDeserializer(item: any): SavingComponent {
  return {
    name: item["name"],
    value: item["value"],
    description: item["description"],
  };
}

/** Saving Component Name */
export enum KnownSavingComponentName {
  /** MonthlyLinuxAzureHybridCostSavings - Savings Component */
  MonthlyLinuxAzureHybridCostSavings = "MonthlyLinuxAzureHybridCostSavings",
  /** MonthlyAzureHybridCostSavings - Savings Component */
  MonthlyAzureHybridCostSavings = "MonthlyAzureHybridCostSavings",
}

/**
 * Saving Component Name \
 * {@link KnownSavingComponentName} can be used interchangeably with SavingComponentName,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **MonthlyLinuxAzureHybridCostSavings**: MonthlyLinuxAzureHybridCostSavings - Savings Component \
 * **MonthlyAzureHybridCostSavings**: MonthlyAzureHybridCostSavings - Savings Component
 */
export type SavingComponentName = string;

/** The response of a HeterogeneousAssessmentSummary list operation. */
export interface _HeterogeneousAssessmentSummaryListResult {
  /** The HeterogeneousAssessmentSummary items on this page */
  value: HeterogeneousAssessmentSummary[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _heterogeneousAssessmentSummaryListResultDeserializer(
  item: any,
): _HeterogeneousAssessmentSummaryListResult {
  return {
    value: heterogeneousAssessmentSummaryArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function heterogeneousAssessmentSummaryArrayDeserializer(
  result: Array<HeterogeneousAssessmentSummary>,
): any[] {
  return result.map((item) => {
    return heterogeneousAssessmentSummaryDeserializer(item);
  });
}

/** API Versions for HA Assessment Resource. */
export enum KnownHaApiVersions {
  /** 2024-03-03-preview API Version. */
  V20240303Preview = "2024-03-03-preview",
}
