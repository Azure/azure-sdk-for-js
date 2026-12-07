// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/*
 * This file contains only generated model types and their (de)serializers.
 * Disable the following rules for internal models with '_' prefix and deserializers which require 'any' for raw JSON input.
 */
/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */

/** The response model for the list of Automation operations. */
export interface _OperationList {
  /** List of Automation operations supported by the Automation resource provider. */
  value: Operation[];
  nextLink?: string;
}

export function _operationListDeserializer(item: any): _OperationList {
  return {
    value: operationArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function operationArrayDeserializer(result: Array<Operation>): any[] {
  return result.map((item) => {
    return operationDeserializer(item);
  });
}

/** GuestConfiguration REST API operation. */
export interface Operation {
  /** Operation name: For example, providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/write or read. */
  name?: string;
  /** Provider, Resource, Operation, and description values. */
  display?: OperationDisplay;
  /** Additional properties of the operation. */
  properties?: OperationProperties;
}

export function operationDeserializer(item: any): Operation {
  return {
    name: item["name"],
    display: !item["display"] ? item["display"] : operationDisplayDeserializer(item["display"]),
    properties: !item["properties"]
      ? item["properties"]
      : operationPropertiesDeserializer(item["properties"]),
  };
}

/** Provider, Resource, Operation, and description values. */
export interface OperationDisplay {
  /** Service provider: Microsoft.GuestConfiguration. */
  provider?: string;
  /** Resource on which the operation is performed. */
  resource?: string;
  /** Operation type: Read, write, delete, etc. */
  operation?: string;
  /** Description about the operation. */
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

/** Provider, Resource, Operation and description values. */
export interface OperationProperties {
  /** Service provider: Microsoft.GuestConfiguration */
  statusCode?: string;
}

export function operationPropertiesDeserializer(item: any): OperationProperties {
  return {
    statusCode: item["statusCode"],
  };
}

/** Error response of an operation failure. */
export interface ErrorResponse {
  error?: {
    code?: string;
    message?: string;
  };
}

export function errorResponseDeserializer(item: any): ErrorResponse {
  return {
    error: !item["error"] ? item["error"] : _errorResponseErrorDeserializer(item["error"]),
  };
}

/** model interface _ErrorResponseError */
export interface _ErrorResponseError {
  /** Error code. */
  code?: string;
  /** Detail error message indicating why the operation failed. */
  message?: string;
}

export function _errorResponseErrorDeserializer(item: any): _ErrorResponseError {
  return {
    code: item["code"],
    message: item["message"],
  };
}

/** Guest configuration assignment is an association between a machine and guest configuration. */
export interface GuestConfigurationAssignment extends GuestConfigurationResourceData {
  /** Properties of the Guest configuration assignment. */
  properties?: GuestConfigurationAssignmentProperties;
  /** Azure Resource Manager metadata containing createdBy and modifiedBy information. */
  readonly systemData?: SystemData;
}

export function guestConfigurationAssignmentSerializer(item: GuestConfigurationAssignment): any {
  return {
    name: item["name"],
    location: item["location"],
    properties: !item["properties"]
      ? item["properties"]
      : guestConfigurationAssignmentPropertiesSerializer(item["properties"]),
  };
}

export function guestConfigurationAssignmentDeserializer(item: any): GuestConfigurationAssignment {
  return {
    id: item["id"],
    name: item["name"],
    location: item["location"],
    type: item["type"],
    properties: !item["properties"]
      ? item["properties"]
      : guestConfigurationAssignmentPropertiesDeserializer(item["properties"]),
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
  };
}

/** Guest configuration assignment properties. */
export interface GuestConfigurationAssignmentProperties {
  /** VM resource Id. */
  readonly targetResourceId?: string;
  /** The guest configuration to assign. */
  guestConfiguration?: GuestConfigurationNavigation;
  /** A value indicating compliance status of the machine for the assigned guest configuration. */
  readonly complianceStatus?: ComplianceStatus;
  /** Date and time when last compliance status was checked. */
  readonly lastComplianceStatusChecked?: Date;
  /** Id of the latest report for the guest configuration assignment. */
  readonly latestReportId?: string;
  /** parameter hash for the guest configuration assignment. */
  readonly parameterHash?: string;
  /** Last reported guest configuration assignment report. */
  latestAssignmentReport?: AssignmentReport;
  /** The source which initiated the guest configuration assignment. Ex: Azure Policy */
  context?: string;
  /** Combined hash of the configuration package and parameters. */
  readonly assignmentHash?: string;
  /** The provisioning state, which only appears in the response. */
  readonly provisioningState?: ProvisioningState;
  /** Type of the resource - VMSS / VM */
  readonly resourceType?: string;
  /** The list of VM Compliance data for VMSS */
  vmssVMList?: VmssvmInfo[];
}

export function guestConfigurationAssignmentPropertiesSerializer(
  item: GuestConfigurationAssignmentProperties,
): any {
  return {
    guestConfiguration: !item["guestConfiguration"]
      ? item["guestConfiguration"]
      : guestConfigurationNavigationSerializer(item["guestConfiguration"]),
    latestAssignmentReport: !item["latestAssignmentReport"]
      ? item["latestAssignmentReport"]
      : assignmentReportSerializer(item["latestAssignmentReport"]),
    context: item["context"],
    vmssVMList: !item["vmssVMList"]
      ? item["vmssVMList"]
      : vmssvmInfoArraySerializer(item["vmssVMList"]),
  };
}

export function guestConfigurationAssignmentPropertiesDeserializer(
  item: any,
): GuestConfigurationAssignmentProperties {
  return {
    targetResourceId: item["targetResourceId"],
    guestConfiguration: !item["guestConfiguration"]
      ? item["guestConfiguration"]
      : guestConfigurationNavigationDeserializer(item["guestConfiguration"]),
    complianceStatus: item["complianceStatus"],
    lastComplianceStatusChecked: !item["lastComplianceStatusChecked"]
      ? item["lastComplianceStatusChecked"]
      : new Date(item["lastComplianceStatusChecked"]),
    latestReportId: item["latestReportId"],
    parameterHash: item["parameterHash"],
    latestAssignmentReport: !item["latestAssignmentReport"]
      ? item["latestAssignmentReport"]
      : assignmentReportDeserializer(item["latestAssignmentReport"]),
    context: item["context"],
    assignmentHash: item["assignmentHash"],
    provisioningState: item["provisioningState"],
    resourceType: item["resourceType"],
    vmssVMList: !item["vmssVMList"]
      ? item["vmssVMList"]
      : vmssvmInfoArrayDeserializer(item["vmssVMList"]),
  };
}

/** Guest configuration is an artifact that encapsulates DSC configuration and its dependencies. The artifact is a zip file containing DSC configuration (as MOF) and dependent resources and other dependencies like modules. */
export interface GuestConfigurationNavigation {
  /** Kind of the guest configuration. For example:DSC */
  kind?: Kind;
  /** Name of the guest configuration. */
  name?: string;
  /** Version of the guest configuration. */
  version?: string;
  /** Uri of the storage where guest configuration package is uploaded. */
  contentUri?: string;
  /** Combined hash of the guest configuration package and configuration parameters. */
  contentHash?: string;
  /** Managed identity with storage access of the guest configuration package and configuration parameters. */
  contentManagedIdentity?: string;
  /** Specifies the assignment type and execution of the configuration. Possible values are Audit, DeployAndAutoCorrect, ApplyAndAutoCorrect and ApplyAndMonitor. */
  assignmentType?: AssignmentType;
  /** Specifies the origin of the configuration. */
  readonly assignmentSource?: string;
  /** Specifies the content type of the configuration. Possible values could be Builtin or Custom. */
  readonly contentType?: string;
  /** The configuration parameters for the guest configuration. */
  configurationParameter?: ConfigurationParameter[];
  /** The protected configuration parameters for the guest configuration. */
  configurationProtectedParameter?: ConfigurationParameter[];
  /** The configuration setting for the guest configuration. */
  readonly configurationSetting?: ConfigurationSetting;
}

export function guestConfigurationNavigationSerializer(item: GuestConfigurationNavigation): any {
  return {
    kind: item["kind"],
    name: item["name"],
    version: item["version"],
    contentUri: item["contentUri"],
    contentHash: item["contentHash"],
    contentManagedIdentity: item["contentManagedIdentity"],
    assignmentType: item["assignmentType"],
    configurationParameter: !item["configurationParameter"]
      ? item["configurationParameter"]
      : configurationParameterArraySerializer(item["configurationParameter"]),
    configurationProtectedParameter: !item["configurationProtectedParameter"]
      ? item["configurationProtectedParameter"]
      : configurationParameterArraySerializer(item["configurationProtectedParameter"]),
  };
}

export function guestConfigurationNavigationDeserializer(item: any): GuestConfigurationNavigation {
  return {
    kind: item["kind"],
    name: item["name"],
    version: item["version"],
    contentUri: item["contentUri"],
    contentHash: item["contentHash"],
    contentManagedIdentity: item["contentManagedIdentity"],
    assignmentType: item["assignmentType"],
    assignmentSource: item["assignmentSource"],
    contentType: item["contentType"],
    configurationParameter: !item["configurationParameter"]
      ? item["configurationParameter"]
      : configurationParameterArrayDeserializer(item["configurationParameter"]),
    configurationProtectedParameter: !item["configurationProtectedParameter"]
      ? item["configurationProtectedParameter"]
      : configurationParameterArrayDeserializer(item["configurationProtectedParameter"]),
    configurationSetting: !item["configurationSetting"]
      ? item["configurationSetting"]
      : configurationSettingDeserializer(item["configurationSetting"]),
  };
}

/** Kind of the guest configuration. For example:DSC */
export enum KnownKind {
  /** DSC */
  DSC = "DSC",
}

/**
 * Kind of the guest configuration. For example:DSC \
 * {@link KnownKind} can be used interchangeably with Kind,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **DSC**
 */
export type Kind = string;

/** Specifies the assignment type and execution of the configuration. Possible values are Audit, DeployAndAutoCorrect, ApplyAndAutoCorrect and ApplyAndMonitor. */
export enum KnownAssignmentType {
  /** Audit */
  Audit = "Audit",
  /** DeployAndAutoCorrect */
  DeployAndAutoCorrect = "DeployAndAutoCorrect",
  /** ApplyAndAutoCorrect */
  ApplyAndAutoCorrect = "ApplyAndAutoCorrect",
  /** ApplyAndMonitor */
  ApplyAndMonitor = "ApplyAndMonitor",
}

/**
 * Specifies the assignment type and execution of the configuration. Possible values are Audit, DeployAndAutoCorrect, ApplyAndAutoCorrect and ApplyAndMonitor. \
 * {@link KnownAssignmentType} can be used interchangeably with AssignmentType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Audit** \
 * **DeployAndAutoCorrect** \
 * **ApplyAndAutoCorrect** \
 * **ApplyAndMonitor**
 */
export type AssignmentType = string;

export function configurationParameterArraySerializer(
  result: Array<ConfigurationParameter>,
): any[] {
  return result.map((item) => {
    return configurationParameterSerializer(item);
  });
}

export function configurationParameterArrayDeserializer(
  result: Array<ConfigurationParameter>,
): any[] {
  return result.map((item) => {
    return configurationParameterDeserializer(item);
  });
}

/** Represents a configuration parameter. */
export interface ConfigurationParameter {
  /** Name of the configuration parameter. */
  name?: string;
  /** Value of the configuration parameter. */
  value?: string;
}

export function configurationParameterSerializer(item: ConfigurationParameter): any {
  return { name: item["name"], value: item["value"] };
}

export function configurationParameterDeserializer(item: any): ConfigurationParameter {
  return {
    name: item["name"],
    value: item["value"],
  };
}

/** Configuration setting of LCM (Local Configuration Manager). */
export interface ConfigurationSetting {
  /** Specifies how the LCM(Local Configuration Manager) actually applies the configuration to the target nodes. Possible values are ApplyOnly, ApplyAndMonitor, and ApplyAndAutoCorrect. */
  readonly configurationMode?: ConfigurationMode;
  /** If true - new configurations downloaded from the pull service are allowed to overwrite the old ones on the target node. Otherwise, false */
  readonly allowModuleOverwrite?: boolean;
  /** Specifies what happens after a reboot during the application of a configuration. The possible values are ContinueConfiguration and StopConfiguration */
  readonly actionAfterReboot?: ActionAfterReboot;
  /** The time interval, in minutes, at which the LCM checks a pull service to get updated configurations. This value is ignored if the LCM is not configured in pull mode. The default value is 30. */
  readonly refreshFrequencyMins?: number;
  /** Set this to true to automatically reboot the node after a configuration that requires reboot is applied. Otherwise, you will have to manually reboot the node for any configuration that requires it. The default value is false. To use this setting when a reboot condition is enacted by something other than DSC (such as Windows Installer), combine this setting with the xPendingReboot module. */
  readonly rebootIfNeeded?: boolean;
  /** How often, in minutes, the current configuration is checked and applied. This property is ignored if the ConfigurationMode property is set to ApplyOnly. The default value is 15. */
  readonly configurationModeFrequencyMins?: number;
}

export function configurationSettingDeserializer(item: any): ConfigurationSetting {
  return {
    configurationMode: item["configurationMode"],
    allowModuleOverwrite: item["allowModuleOverwrite"],
    actionAfterReboot: item["actionAfterReboot"],
    refreshFrequencyMins: item["refreshFrequencyMins"],
    rebootIfNeeded: item["rebootIfNeeded"],
    configurationModeFrequencyMins: item["configurationModeFrequencyMins"],
  };
}

/** Specifies how the LCM(Local Configuration Manager) actually applies the configuration to the target nodes. Possible values are ApplyOnly, ApplyAndMonitor, and ApplyAndAutoCorrect. */
export enum KnownConfigurationMode {
  /** ApplyOnly */
  ApplyOnly = "ApplyOnly",
  /** ApplyAndMonitor */
  ApplyAndMonitor = "ApplyAndMonitor",
  /** ApplyAndAutoCorrect */
  ApplyAndAutoCorrect = "ApplyAndAutoCorrect",
}

/**
 * Specifies how the LCM(Local Configuration Manager) actually applies the configuration to the target nodes. Possible values are ApplyOnly, ApplyAndMonitor, and ApplyAndAutoCorrect. \
 * {@link KnownConfigurationMode} can be used interchangeably with ConfigurationMode,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **ApplyOnly** \
 * **ApplyAndMonitor** \
 * **ApplyAndAutoCorrect**
 */
export type ConfigurationMode = string;

/** Specifies what happens after a reboot during the application of a configuration. The possible values are ContinueConfiguration and StopConfiguration */
export enum KnownActionAfterReboot {
  /** ContinueConfiguration */
  ContinueConfiguration = "ContinueConfiguration",
  /** StopConfiguration */
  StopConfiguration = "StopConfiguration",
}

/**
 * Specifies what happens after a reboot during the application of a configuration. The possible values are ContinueConfiguration and StopConfiguration \
 * {@link KnownActionAfterReboot} can be used interchangeably with ActionAfterReboot,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **ContinueConfiguration** \
 * **StopConfiguration**
 */
export type ActionAfterReboot = string;

/** A value indicating compliance status of the machine for the assigned guest configuration. */
export enum KnownComplianceStatus {
  /** Compliant */
  Compliant = "Compliant",
  /** NonCompliant */
  NonCompliant = "NonCompliant",
  /** Pending */
  Pending = "Pending",
}

/**
 * A value indicating compliance status of the machine for the assigned guest configuration. \
 * {@link KnownComplianceStatus} can be used interchangeably with ComplianceStatus,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Compliant** \
 * **NonCompliant** \
 * **Pending**
 */
export type ComplianceStatus = string;

/** model interface AssignmentReport */
export interface AssignmentReport {
  /** ARM resource id of the report for the guest configuration assignment. */
  readonly id?: string;
  /** GUID that identifies the guest configuration assignment report under a subscription, resource group. */
  readonly reportId?: string;
  /** Configuration details of the guest configuration assignment. */
  assignment?: AssignmentInfo;
  /** Information about the VM. */
  vm?: VMInfo;
  /** Start date and time of the guest configuration assignment compliance status check. */
  readonly startTime?: Date;
  /** End date and time of the guest configuration assignment compliance status check. */
  readonly endTime?: Date;
  /** A value indicating compliance status of the machine for the assigned guest configuration. */
  readonly complianceStatus?: ComplianceStatus;
  /** Type of report, Consistency or Initial */
  readonly operationType?: Type;
  /** The list of resources for which guest configuration assignment compliance is checked. */
  resources?: AssignmentReportResource[];
}

export function assignmentReportSerializer(item: AssignmentReport): any {
  return {
    assignment: !item["assignment"]
      ? item["assignment"]
      : assignmentInfoSerializer(item["assignment"]),
    vm: !item["vm"] ? item["vm"] : vmInfoSerializer(item["vm"]),
    resources: !item["resources"]
      ? item["resources"]
      : assignmentReportResourceArraySerializer(item["resources"]),
  };
}

export function assignmentReportDeserializer(item: any): AssignmentReport {
  return {
    id: item["id"],
    reportId: item["reportId"],
    assignment: !item["assignment"]
      ? item["assignment"]
      : assignmentInfoDeserializer(item["assignment"]),
    vm: !item["vm"] ? item["vm"] : vmInfoDeserializer(item["vm"]),
    startTime: !item["startTime"] ? item["startTime"] : new Date(item["startTime"]),
    endTime: !item["endTime"] ? item["endTime"] : new Date(item["endTime"]),
    complianceStatus: item["complianceStatus"],
    operationType: item["operationType"],
    resources: !item["resources"]
      ? item["resources"]
      : assignmentReportResourceArrayDeserializer(item["resources"]),
  };
}

/** Information about the guest configuration assignment. */
export interface AssignmentInfo {
  /** Name of the guest configuration assignment. */
  readonly name?: string;
  /** Information about the configuration. */
  configuration?: ConfigurationInfo;
}

export function assignmentInfoSerializer(item: AssignmentInfo): any {
  return {
    configuration: !item["configuration"]
      ? item["configuration"]
      : configurationInfoSerializer(item["configuration"]),
  };
}

export function assignmentInfoDeserializer(item: any): AssignmentInfo {
  return {
    name: item["name"],
    configuration: !item["configuration"]
      ? item["configuration"]
      : configurationInfoDeserializer(item["configuration"]),
  };
}

/** Information about the configuration. */
export interface ConfigurationInfo {
  /** Name of the configuration. */
  readonly name?: string;
  /** Version of the configuration. */
  readonly version?: string;
}

export function configurationInfoSerializer(_item: ConfigurationInfo): any {
  return {};
}

export function configurationInfoDeserializer(item: any): ConfigurationInfo {
  return {
    name: item["name"],
    version: item["version"],
  };
}

/** Information about the VM. */
export interface VMInfo {
  /** Azure resource Id of the VM. */
  readonly id?: string;
  /** UUID(Universally Unique Identifier) of the VM. */
  readonly uuid?: string;
}

export function vmInfoSerializer(_item: VMInfo): any {
  return {};
}

export function vmInfoDeserializer(item: any): VMInfo {
  return {
    id: item["id"],
    uuid: item["uuid"],
  };
}

/** Type of report, Consistency or Initial */
export enum KnownType {
  /** Consistency */
  Consistency = "Consistency",
  /** Initial */
  Initial = "Initial",
}

/**
 * Type of report, Consistency or Initial \
 * {@link KnownType} can be used interchangeably with Type,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Consistency** \
 * **Initial**
 */
export type Type = string;

export function assignmentReportResourceArraySerializer(
  result: Array<AssignmentReportResource>,
): any[] {
  return result.map((item) => {
    return assignmentReportResourceSerializer(item);
  });
}

export function assignmentReportResourceArrayDeserializer(
  result: Array<AssignmentReportResource>,
): any[] {
  return result.map((item) => {
    return assignmentReportResourceDeserializer(item);
  });
}

/** The guest configuration assignment resource. */
export interface AssignmentReportResource {
  /** A value indicating compliance status of the machine for the assigned guest configuration. */
  readonly complianceStatus?: ComplianceStatus;
  /** Name of the guest configuration assignment resource setting. */
  readonly resourceId?: string;
  /** Compliance reason and reason code for a resource. */
  reasons?: AssignmentReportResourceComplianceReason[];
  /** Properties of a guest configuration assignment resource. */
  readonly properties?: any;
}

export function assignmentReportResourceSerializer(item: AssignmentReportResource): any {
  return {
    reasons: !item["reasons"]
      ? item["reasons"]
      : assignmentReportResourceComplianceReasonArraySerializer(item["reasons"]),
  };
}

export function assignmentReportResourceDeserializer(item: any): AssignmentReportResource {
  return {
    complianceStatus: item["complianceStatus"],
    resourceId: item["resourceId"],
    reasons: !item["reasons"]
      ? item["reasons"]
      : assignmentReportResourceComplianceReasonArrayDeserializer(item["reasons"]),
    properties: item["properties"],
  };
}

export function assignmentReportResourceComplianceReasonArraySerializer(
  result: Array<AssignmentReportResourceComplianceReason>,
): any[] {
  return result.map((item) => {
    return assignmentReportResourceComplianceReasonSerializer(item);
  });
}

export function assignmentReportResourceComplianceReasonArrayDeserializer(
  result: Array<AssignmentReportResourceComplianceReason>,
): any[] {
  return result.map((item) => {
    return assignmentReportResourceComplianceReasonDeserializer(item);
  });
}

/** Reason and code for the compliance of the guest configuration assignment resource. */
export interface AssignmentReportResourceComplianceReason {
  /** Reason for the compliance of the guest configuration assignment resource. */
  readonly phrase?: string;
  /** Code for the compliance of the guest configuration assignment resource. */
  readonly code?: string;
}

export function assignmentReportResourceComplianceReasonSerializer(
  _item: AssignmentReportResourceComplianceReason,
): any {
  return {};
}

export function assignmentReportResourceComplianceReasonDeserializer(
  item: any,
): AssignmentReportResourceComplianceReason {
  return {
    phrase: item["phrase"],
    code: item["code"],
  };
}

/** The provisioning state, which only appears in the response. */
export enum KnownProvisioningState {
  /** Succeeded */
  Succeeded = "Succeeded",
  /** Failed */
  Failed = "Failed",
  /** Canceled */
  Canceled = "Canceled",
  /** Created */
  Created = "Created",
}

/**
 * The provisioning state, which only appears in the response. \
 * {@link KnownProvisioningState} can be used interchangeably with ProvisioningState,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Succeeded** \
 * **Failed** \
 * **Canceled** \
 * **Created**
 */
export type ProvisioningState = string;

export function vmssvmInfoArraySerializer(result: Array<VmssvmInfo>): any[] {
  return result.map((item) => {
    return vmssvmInfoSerializer(item);
  });
}

export function vmssvmInfoArrayDeserializer(result: Array<VmssvmInfo>): any[] {
  return result.map((item) => {
    return vmssvmInfoDeserializer(item);
  });
}

/** Information about VMSS VM */
export interface VmssvmInfo {
  /** UUID of the VM. */
  readonly vmId?: string;
  /** Azure resource Id of the VM. */
  readonly vmResourceId?: string;
  /** A value indicating compliance status of the machine for the assigned guest configuration. */
  readonly complianceStatus?: ComplianceStatus;
  /** Id of the latest report for the guest configuration assignment. */
  readonly latestReportId?: string;
  /** Date and time when last compliance status was checked. */
  readonly lastComplianceChecked?: Date;
}

export function vmssvmInfoSerializer(_item: VmssvmInfo): any {
  return {};
}

export function vmssvmInfoDeserializer(item: any): VmssvmInfo {
  return {
    vmId: item["vmId"],
    vmResourceId: item["vmResourceId"],
    complianceStatus: item["complianceStatus"],
    latestReportId: item["latestReportId"],
    lastComplianceChecked: !item["lastComplianceChecked"]
      ? item["lastComplianceChecked"]
      : new Date(item["lastComplianceChecked"]),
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

/** ARM proxy resource. */
export interface GuestConfigurationResourceData {
  /** ARM resource id of the guest configuration assignment. */
  readonly id?: string;
  /** The guest configuration assignment name. */
  name: string;
  /** Region where the VM is located. */
  location?: string;
  /** The type of the resource. */
  readonly type?: string;
}

export function guestConfigurationResourceDataSerializer(
  item: GuestConfigurationResourceData,
): any {
  return { name: item["name"], location: item["location"] };
}

export function guestConfigurationResourceDataDeserializer(
  item: any,
): GuestConfigurationResourceData {
  return {
    id: item["id"],
    name: item["name"],
    location: item["location"],
    type: item["type"],
  };
}

/** The response of the list guest configuration assignment operation. */
export interface _GuestConfigurationAssignmentList {
  /** Result of the list guest configuration assignment operation. */
  value?: GuestConfigurationAssignment[];
  nextLink?: string;
}

export function _guestConfigurationAssignmentListDeserializer(
  item: any,
): _GuestConfigurationAssignmentList {
  return {
    value: !item["value"]
      ? item["value"]
      : guestConfigurationAssignmentArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function guestConfigurationAssignmentArraySerializer(
  result: Array<GuestConfigurationAssignment>,
): any[] {
  return result.map((item) => {
    return guestConfigurationAssignmentSerializer(item);
  });
}

export function guestConfigurationAssignmentArrayDeserializer(
  result: Array<GuestConfigurationAssignment>,
): any[] {
  return result.map((item) => {
    return guestConfigurationAssignmentDeserializer(item);
  });
}

/** An application installed on a machine. */
export interface InventoryApplication extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: InventoryApplicationProperties;
}

export function inventoryApplicationDeserializer(item: any): InventoryApplication {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : inventoryApplicationPropertiesDeserializer(item["properties"]),
  };
}

/** Properties of an installed application. */
export interface InventoryApplicationProperties {
  /** The time the application was last observed. */
  readonly lastObservedAt?: Date;
  /** The version of the application. */
  readonly version?: string;
  /** The publisher of the application. */
  readonly publisher?: string;
  /** The architecture of the application. */
  readonly architecture?: string;
  /** The type of the application. */
  readonly applicationType?: string;
  /** The display name of the application. */
  readonly displayName?: string;
  /** The product code of the application. */
  readonly productCode?: string;
  /** The package code of the application. */
  readonly packageCode?: string;
  /** The description of the application. */
  readonly description?: string;
  /** The date the application was installed. */
  readonly installDate?: Date;
  /** The location the application is installed to. */
  readonly installLocation?: string;
  /** The source the application was installed from. */
  readonly installSource?: string;
  /** The package source of the application. */
  readonly packageSource?: string;
  /** The URL of the application. */
  readonly url?: string;
  /** The command used to uninstall the application. */
  readonly uninstallString?: string;
}

export function inventoryApplicationPropertiesDeserializer(
  item: any,
): InventoryApplicationProperties {
  return {
    lastObservedAt: !item["lastObservedAt"]
      ? item["lastObservedAt"]
      : new Date(item["lastObservedAt"]),
    version: item["version"],
    publisher: item["publisher"],
    architecture: item["architecture"],
    applicationType: item["applicationType"],
    displayName: item["displayName"],
    productCode: item["productCode"],
    packageCode: item["packageCode"],
    description: item["description"],
    installDate: !item["installDate"] ? item["installDate"] : new Date(item["installDate"]),
    installLocation: item["installLocation"],
    installSource: item["installSource"],
    packageSource: item["packageSource"],
    url: item["url"],
    uninstallString: item["uninstallString"],
  };
}

/** The resource model definition for a Azure Resource Manager proxy resource. It will not have tags and a location */
export interface ProxyResource extends Resource {}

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

/** A list of installed applications. */
export interface _InventoryApplicationList {
  /** The applications. */
  value?: InventoryApplication[];
  /** The link to the next page of results. */
  readonly nextLink?: string;
}

export function _inventoryApplicationListDeserializer(item: any): _InventoryApplicationList {
  return {
    value: !item["value"] ? item["value"] : inventoryApplicationArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function inventoryApplicationArrayDeserializer(result: Array<InventoryApplication>): any[] {
  return result.map((item) => {
    return inventoryApplicationDeserializer(item);
  });
}

/** A certificate present on a machine. */
export interface InventoryCertificate extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: InventoryCertificateProperties;
}

export function inventoryCertificateDeserializer(item: any): InventoryCertificate {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : inventoryCertificatePropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a certificate. */
export interface InventoryCertificateProperties {
  /** The time the certificate was last observed. */
  readonly lastObservedAt?: Date;
  /** The subject of the certificate. */
  readonly subject?: string;
  /** The issuer of the certificate. */
  readonly issuer?: string;
  /** The time before which the certificate is not valid. */
  readonly notBefore?: Date;
  /** The time after which the certificate is not valid. */
  readonly notAfter?: Date;
  /** The thumbprint of the certificate. */
  readonly thumbprint?: string;
  /** The serial number of the certificate. */
  readonly serialNumber?: string;
  /** Whether the certificate has a private key. */
  readonly hasPrivateKey?: boolean;
  /** The key algorithm of the certificate. */
  readonly keyAlgorithm?: string;
  /** The key size of the certificate. */
  readonly keySize?: number;
  /** The key usages of the certificate. */
  readonly keyUsage?: string[];
  /** The enhanced key usages of the certificate. */
  readonly eku?: string[];
  /** The subject alternative names of the certificate. */
  readonly san?: string[];
}

export function inventoryCertificatePropertiesDeserializer(
  item: any,
): InventoryCertificateProperties {
  return {
    lastObservedAt: !item["lastObservedAt"]
      ? item["lastObservedAt"]
      : new Date(item["lastObservedAt"]),
    subject: item["subject"],
    issuer: item["issuer"],
    notBefore: !item["notBefore"] ? item["notBefore"] : new Date(item["notBefore"]),
    notAfter: !item["notAfter"] ? item["notAfter"] : new Date(item["notAfter"]),
    thumbprint: item["thumbprint"],
    serialNumber: item["serialNumber"],
    hasPrivateKey: item["hasPrivateKey"],
    keyAlgorithm: item["keyAlgorithm"],
    keySize: item["keySize"],
    keyUsage: !item["keyUsage"]
      ? item["keyUsage"]
      : item["keyUsage"].map((p: any) => {
          return p;
        }),
    eku: !item["eku"]
      ? item["eku"]
      : item["eku"].map((p: any) => {
          return p;
        }),
    san: !item["san"]
      ? item["san"]
      : item["san"].map((p: any) => {
          return p;
        }),
  };
}

/** A list of certificates. */
export interface _InventoryCertificateList {
  /** The certificates. */
  value?: InventoryCertificate[];
  /** The link to the next page of results. */
  readonly nextLink?: string;
}

export function _inventoryCertificateListDeserializer(item: any): _InventoryCertificateList {
  return {
    value: !item["value"] ? item["value"] : inventoryCertificateArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function inventoryCertificateArrayDeserializer(result: Array<InventoryCertificate>): any[] {
  return result.map((item) => {
    return inventoryCertificateDeserializer(item);
  });
}

/** Device information (BIOS and system details) of a machine. */
export interface InventoryDeviceInfo extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: InventoryDeviceInfoProperties;
}

export function inventoryDeviceInfoDeserializer(item: any): InventoryDeviceInfo {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : inventoryDeviceInfoPropertiesDeserializer(item["properties"]),
  };
}

/** Properties of device information. */
export interface InventoryDeviceInfoProperties {
  /** The time the device information was last observed. */
  readonly lastObservedAt?: Date;
  /** The BIOS version. */
  readonly biosVersion?: string;
  /** The BIOS release date. */
  readonly biosReleaseDate?: Date;
  /** The system manufacturer. */
  readonly systemManufacturer?: string;
  /** The system product name. */
  readonly systemProductName?: string;
}

export function inventoryDeviceInfoPropertiesDeserializer(
  item: any,
): InventoryDeviceInfoProperties {
  return {
    lastObservedAt: !item["lastObservedAt"]
      ? item["lastObservedAt"]
      : new Date(item["lastObservedAt"]),
    biosVersion: item["biosVersion"],
    biosReleaseDate: !item["biosReleaseDate"]
      ? item["biosReleaseDate"]
      : new Date(item["biosReleaseDate"]),
    systemManufacturer: item["systemManufacturer"],
    systemProductName: item["systemProductName"],
  };
}

/** A list of device information resources. */
export interface _InventoryDeviceInfoList {
  /** The device information resources. */
  value?: InventoryDeviceInfo[];
  /** The link to the next page of results. */
  readonly nextLink?: string;
}

export function _inventoryDeviceInfoListDeserializer(item: any): _InventoryDeviceInfoList {
  return {
    value: !item["value"] ? item["value"] : inventoryDeviceInfoArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function inventoryDeviceInfoArrayDeserializer(result: Array<InventoryDeviceInfo>): any[] {
  return result.map((item) => {
    return inventoryDeviceInfoDeserializer(item);
  });
}

/** A firmware resource of a machine. */
export interface InventoryFirmwareResource extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: InventoryFirmwareResourceProperties;
}

export function inventoryFirmwareResourceDeserializer(item: any): InventoryFirmwareResource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : inventoryFirmwareResourcePropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a firmware resource. */
export interface InventoryFirmwareResourceProperties {
  /** The time the firmware resource was last observed. */
  readonly lastObservedAt?: Date;
  /** The firmware classes. */
  readonly firmwareClasses?: string[];
}

export function inventoryFirmwareResourcePropertiesDeserializer(
  item: any,
): InventoryFirmwareResourceProperties {
  return {
    lastObservedAt: !item["lastObservedAt"]
      ? item["lastObservedAt"]
      : new Date(item["lastObservedAt"]),
    firmwareClasses: !item["firmwareClasses"]
      ? item["firmwareClasses"]
      : item["firmwareClasses"].map((p: any) => {
          return p;
        }),
  };
}

/** A list of firmware resources. */
export interface _InventoryFirmwareResourceList {
  /** The firmware resources. */
  value?: InventoryFirmwareResource[];
  /** The link to the next page of results. */
  readonly nextLink?: string;
}

export function _inventoryFirmwareResourceListDeserializer(
  item: any,
): _InventoryFirmwareResourceList {
  return {
    value: !item["value"]
      ? item["value"]
      : inventoryFirmwareResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function inventoryFirmwareResourceArrayDeserializer(
  result: Array<InventoryFirmwareResource>,
): any[] {
  return result.map((item) => {
    return inventoryFirmwareResourceDeserializer(item);
  });
}

/** A local group of a machine. */
export interface InventoryGroup extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: InventoryGroupProperties;
}

export function inventoryGroupDeserializer(item: any): InventoryGroup {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : inventoryGroupPropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a local group. */
export interface InventoryGroupProperties {
  /** The time the group was last observed. */
  readonly lastObservedAt?: Date;
  /** The identifier of the group. */
  readonly groupId?: string;
  /** Whether the group is a local account. */
  readonly localAccount?: boolean;
  /** A comment describing the group. */
  readonly comment?: string;
  /** The members of the group. */
  readonly members?: string[];
}

export function inventoryGroupPropertiesDeserializer(item: any): InventoryGroupProperties {
  return {
    lastObservedAt: !item["lastObservedAt"]
      ? item["lastObservedAt"]
      : new Date(item["lastObservedAt"]),
    groupId: item["groupId"],
    localAccount: item["localAccount"],
    comment: item["comment"],
    members: !item["members"]
      ? item["members"]
      : item["members"].map((p: any) => {
          return p;
        }),
  };
}

/** A list of local groups. */
export interface _InventoryGroupList {
  /** The groups. */
  value?: InventoryGroup[];
  /** The link to the next page of results. */
  readonly nextLink?: string;
}

export function _inventoryGroupListDeserializer(item: any): _InventoryGroupList {
  return {
    value: !item["value"] ? item["value"] : inventoryGroupArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function inventoryGroupArrayDeserializer(result: Array<InventoryGroup>): any[] {
  return result.map((item) => {
    return inventoryGroupDeserializer(item);
  });
}

/** A service of a machine. */
export interface InventoryService extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: InventoryServiceProperties;
}

export function inventoryServiceDeserializer(item: any): InventoryService {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : inventoryServicePropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a service. */
export interface InventoryServiceProperties {
  /** The time the service was last observed. */
  readonly lastObservedAt?: Date;
  /** The display name of the service. */
  readonly displayName?: string;
  /** The type of the service. */
  readonly serviceType?: string;
  /** The description of the service. */
  readonly description?: string;
  /** The status of the service. */
  readonly status?: string;
  /** The state of the service. */
  readonly state?: string;
  /** The process identifier of the service. */
  readonly processId?: number;
  /** The start type of the service. */
  readonly startType?: string;
  /** The path name of the service executable. */
  readonly pathName?: string;
  /** The name of the user the service runs as. */
  readonly userName?: string;
  /** Whether the service accepts pause. */
  readonly acceptPause?: boolean;
  /** Whether the service accepts stop. */
  readonly acceptStop?: boolean;
  /** Whether the service has a delayed automatic start. */
  readonly delayedAutoStart?: boolean;
  /** Whether the service is started. */
  readonly started?: boolean;
  /** The exit code of the service. */
  readonly exitCode?: number;
  /** The error control of the service. */
  readonly errorControl?: string;
  /** The check point of the service. */
  readonly checkPoint?: number;
  /** Whether the service can interact with the desktop. */
  readonly desktopInteract?: boolean;
}

export function inventoryServicePropertiesDeserializer(item: any): InventoryServiceProperties {
  return {
    lastObservedAt: !item["lastObservedAt"]
      ? item["lastObservedAt"]
      : new Date(item["lastObservedAt"]),
    displayName: item["displayName"],
    serviceType: item["serviceType"],
    description: item["description"],
    status: item["status"],
    state: item["state"],
    processId: item["processId"],
    startType: item["startType"],
    pathName: item["pathName"],
    userName: item["userName"],
    acceptPause: item["acceptPause"],
    acceptStop: item["acceptStop"],
    delayedAutoStart: item["delayedAutoStart"],
    started: item["started"],
    exitCode: item["exitCode"],
    errorControl: item["errorControl"],
    checkPoint: item["checkPoint"],
    desktopInteract: item["desktopInteract"],
  };
}

/** A list of services. */
export interface _InventoryServiceList {
  /** The services. */
  value?: InventoryService[];
  /** The link to the next page of results. */
  readonly nextLink?: string;
}

export function _inventoryServiceListDeserializer(item: any): _InventoryServiceList {
  return {
    value: !item["value"] ? item["value"] : inventoryServiceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function inventoryServiceArrayDeserializer(result: Array<InventoryService>): any[] {
  return result.map((item) => {
    return inventoryServiceDeserializer(item);
  });
}

/** A local user of a machine. */
export interface InventoryUser extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: InventoryUserProperties;
}

export function inventoryUserDeserializer(item: any): InventoryUser {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : inventoryUserPropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a local user. */
export interface InventoryUserProperties {
  /** The time the user was last observed. */
  readonly lastObservedAt?: Date;
  /** The full name of the user. */
  readonly fullName?: string;
  /** The description of the user. */
  readonly description?: string;
  /** The security identifier of the user. */
  readonly sid?: string;
  /** The domain of the user. */
  readonly domain?: string;
  /** Whether the user is enabled. */
  readonly enabled?: boolean;
  /** Whether the user is locked out. */
  readonly lockout?: boolean;
  /** Whether the user can change the password. */
  readonly userPasswordChangePermission?: boolean;
  /** Whether the password expires. */
  readonly passwordExpires?: boolean;
  /** The time the password expires, in UTC. */
  readonly passwordExpiresInUTC?: Date;
  /** The time the password was last set. */
  readonly passwordLastSet?: Date;
  /** Whether a password is required. */
  readonly passwordRequired?: boolean;
  /** The time the account expires. */
  readonly accountExpires?: Date;
}

export function inventoryUserPropertiesDeserializer(item: any): InventoryUserProperties {
  return {
    lastObservedAt: !item["lastObservedAt"]
      ? item["lastObservedAt"]
      : new Date(item["lastObservedAt"]),
    fullName: item["fullName"],
    description: item["description"],
    sid: item["sid"],
    domain: item["domain"],
    enabled: item["enabled"],
    lockout: item["lockout"],
    userPasswordChangePermission: item["userPasswordChangePermission"],
    passwordExpires: item["passwordExpires"],
    passwordExpiresInUTC: !item["passwordExpiresInUTC"]
      ? item["passwordExpiresInUTC"]
      : new Date(item["passwordExpiresInUTC"]),
    passwordLastSet: !item["passwordLastSet"]
      ? item["passwordLastSet"]
      : new Date(item["passwordLastSet"]),
    passwordRequired: item["passwordRequired"],
    accountExpires: !item["accountExpires"]
      ? item["accountExpires"]
      : new Date(item["accountExpires"]),
  };
}

/** A list of local users. */
export interface _InventoryUserList {
  /** The users. */
  value?: InventoryUser[];
  /** The link to the next page of results. */
  readonly nextLink?: string;
}

export function _inventoryUserListDeserializer(item: any): _InventoryUserList {
  return {
    value: !item["value"] ? item["value"] : inventoryUserArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function inventoryUserArrayDeserializer(result: Array<InventoryUser>): any[] {
  return result.map((item) => {
    return inventoryUserDeserializer(item);
  });
}

/** A Windows role or feature of a machine. */
export interface InventoryWindowsRole extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: InventoryWindowsRoleProperties;
}

export function inventoryWindowsRoleDeserializer(item: any): InventoryWindowsRole {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : inventoryWindowsRolePropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a Windows role or feature. */
export interface InventoryWindowsRoleProperties {
  /** The time the role was last observed. */
  readonly lastObservedAt?: Date;
  /** The display name of the role. */
  readonly displayName?: string;
  /** The description of the role. */
  readonly description?: string;
  /** The installed state of the role. */
  readonly installedState?: string;
  /** The path of the role. */
  readonly path?: string;
  /** The parent role. */
  readonly parentRole?: string;
  /** The roles this role depends on. */
  readonly dependsOn?: string[];
  /** The sub features of the role. */
  readonly subFeatures?: string[];
}

export function inventoryWindowsRolePropertiesDeserializer(
  item: any,
): InventoryWindowsRoleProperties {
  return {
    lastObservedAt: !item["lastObservedAt"]
      ? item["lastObservedAt"]
      : new Date(item["lastObservedAt"]),
    displayName: item["displayName"],
    description: item["description"],
    installedState: item["installedState"],
    path: item["path"],
    parentRole: item["parentRole"],
    dependsOn: !item["dependsOn"]
      ? item["dependsOn"]
      : item["dependsOn"].map((p: any) => {
          return p;
        }),
    subFeatures: !item["subFeatures"]
      ? item["subFeatures"]
      : item["subFeatures"].map((p: any) => {
          return p;
        }),
  };
}

/** A list of Windows roles. */
export interface _InventoryWindowsRoleList {
  /** The Windows roles. */
  value?: InventoryWindowsRole[];
  /** The link to the next page of results. */
  readonly nextLink?: string;
}

export function _inventoryWindowsRoleListDeserializer(item: any): _InventoryWindowsRoleList {
  return {
    value: !item["value"] ? item["value"] : inventoryWindowsRoleArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function inventoryWindowsRoleArrayDeserializer(result: Array<InventoryWindowsRole>): any[] {
  return result.map((item) => {
    return inventoryWindowsRoleDeserializer(item);
  });
}

/** List of guest configuration assignment reports. */
export interface GuestConfigurationAssignmentReportList {
  /** List of reports for the guest configuration. Report contains information such as compliance status, reason and more. */
  value?: GuestConfigurationAssignmentReport[];
  nextLink?: string;
}

export function guestConfigurationAssignmentReportListDeserializer(
  item: any,
): GuestConfigurationAssignmentReportList {
  return {
    value: !item["value"]
      ? item["value"]
      : guestConfigurationAssignmentReportArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function guestConfigurationAssignmentReportArrayDeserializer(
  result: Array<GuestConfigurationAssignmentReport>,
): any[] {
  return result.map((item) => {
    return guestConfigurationAssignmentReportDeserializer(item);
  });
}

/** Report for the guest configuration assignment. Report contains information such as compliance status, reason, and more. */
export interface GuestConfigurationAssignmentReport {
  /** ARM resource id of the report for the guest configuration assignment. */
  readonly id?: string;
  /** GUID that identifies the guest configuration assignment report under a subscription, resource group. */
  readonly name?: string;
  /** Properties of the guest configuration report. */
  properties?: GuestConfigurationAssignmentReportProperties;
}

export function guestConfigurationAssignmentReportDeserializer(
  item: any,
): GuestConfigurationAssignmentReport {
  return {
    id: item["id"],
    name: item["name"],
    properties: !item["properties"]
      ? item["properties"]
      : guestConfigurationAssignmentReportPropertiesDeserializer(item["properties"]),
  };
}

/** Report for the guest configuration assignment. Report contains information such as compliance status, reason, and more. */
export interface GuestConfigurationAssignmentReportProperties {
  /** A value indicating compliance status of the machine for the assigned guest configuration. */
  readonly complianceStatus?: ComplianceStatus;
  /** GUID that identifies the guest configuration assignment report under a subscription, resource group. */
  readonly reportId?: string;
  /** Configuration details of the guest configuration assignment. */
  assignment?: AssignmentInfo;
  /** Information about the VM. */
  vm?: VMInfo;
  /** Start date and time of the guest configuration assignment compliance status check. */
  readonly startTime?: Date;
  /** End date and time of the guest configuration assignment compliance status check. */
  readonly endTime?: Date;
  /** Details of the assignment report. */
  details?: AssignmentReportDetails;
  /** Azure resource Id of the VMSS. */
  readonly vmssResourceId?: string;
}

export function guestConfigurationAssignmentReportPropertiesDeserializer(
  item: any,
): GuestConfigurationAssignmentReportProperties {
  return {
    complianceStatus: item["complianceStatus"],
    reportId: item["reportId"],
    assignment: !item["assignment"]
      ? item["assignment"]
      : assignmentInfoDeserializer(item["assignment"]),
    vm: !item["vm"] ? item["vm"] : vmInfoDeserializer(item["vm"]),
    startTime: !item["startTime"] ? item["startTime"] : new Date(item["startTime"]),
    endTime: !item["endTime"] ? item["endTime"] : new Date(item["endTime"]),
    details: !item["details"]
      ? item["details"]
      : assignmentReportDetailsDeserializer(item["details"]),
    vmssResourceId: item["vmssResourceId"],
  };
}

/** Details of the guest configuration assignment report. */
export interface AssignmentReportDetails {
  /** A value indicating compliance status of the machine for the assigned guest configuration. */
  readonly complianceStatus?: ComplianceStatus;
  /** Start date and time of the guest configuration assignment compliance status check. */
  readonly startTime?: Date;
  /** End date and time of the guest configuration assignment compliance status check. */
  readonly endTime?: Date;
  /** GUID of the report. */
  readonly jobId?: string;
  /** Type of report, Consistency or Initial */
  readonly operationType?: Type;
  /** The list of resources for which guest configuration assignment compliance is checked. */
  resources?: AssignmentReportResource[];
}

export function assignmentReportDetailsDeserializer(item: any): AssignmentReportDetails {
  return {
    complianceStatus: item["complianceStatus"],
    startTime: !item["startTime"] ? item["startTime"] : new Date(item["startTime"]),
    endTime: !item["endTime"] ? item["endTime"] : new Date(item["endTime"]),
    jobId: item["jobId"],
    operationType: item["operationType"],
    resources: !item["resources"]
      ? item["resources"]
      : assignmentReportResourceArrayDeserializer(item["resources"]),
  };
}

/** The available API versions. */
export enum KnownVersions {
  /** The 2024-04-05 API version. */
  V20240405 = "2024-04-05",
  /** The 2026-03-19-preview API version. */
  V20260319Preview = "2026-03-19-preview",
}
