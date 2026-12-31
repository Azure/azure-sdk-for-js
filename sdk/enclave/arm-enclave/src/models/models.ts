// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/*
 * This file contains only generated model types and their (de)serializers.
 * Disable the following rules for internal models with '_' prefix and deserializers which require 'any' for raw JSON input.
 */
/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */

/** A list of REST API operations supported by an Azure Resource Provider. It contains an URL link to get the next set of results. */
export interface _OperationListResult {
  /** The Operation items on this page */
  value: Operation[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _operationListResultDeserializer(item: any): _OperationListResult {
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

/** Details of a REST API operation, returned from the Resource Provider Operations API */
export interface Operation {
  /** The name of the operation, as per Resource-Based Access Control (RBAC). Examples: "Microsoft.Compute/virtualMachines/write", "Microsoft.Compute/virtualMachines/capture/action" */
  readonly name?: string;
  /** Whether the operation applies to data-plane. This is "true" for data-plane operations and "false" for Azure Resource Manager/control-plane operations. */
  readonly isDataAction?: boolean;
  /** Localized display information for this particular operation. */
  display?: OperationDisplay;
  /** The intended executor of the operation; as in Resource Based Access Control (RBAC) and audit logs UX. Default value is "user,system" */
  readonly origin?: Origin;
  /** Extensible enum. Indicates the action type. "Internal" refers to actions that are for internal only APIs. */
  readonly actionType?: ActionType;
}

export function operationDeserializer(item: any): Operation {
  return {
    name: item["name"],
    isDataAction: item["isDataAction"],
    display: !item["display"] ? item["display"] : operationDisplayDeserializer(item["display"]),
    origin: item["origin"],
    actionType: item["actionType"],
  };
}

/** Localized display information for an operation. */
export interface OperationDisplay {
  /** The localized friendly form of the resource provider name, e.g. "Microsoft Monitoring Insights" or "Microsoft Compute". */
  readonly provider?: string;
  /** The localized friendly name of the resource type related to this operation. E.g. "Virtual Machines" or "Job Schedule Collections". */
  readonly resource?: string;
  /** The concise, localized friendly name for the operation; suitable for dropdowns. E.g. "Create or Update Virtual Machine", "Restart Virtual Machine". */
  readonly operation?: string;
  /** The short, localized friendly description of the operation; suitable for tool tips and detailed views. */
  readonly description?: string;
}

export function operationDisplayDeserializer(item: any): OperationDisplay {
  return {
    provider: item["provider"],
    resource: item["resource"],
    operation: item["operation"],
    description: item["description"],
  };
}

/** The intended executor of the operation; as in Resource Based Access Control (RBAC) and audit logs UX. Default value is "user,system" */
export enum KnownOrigin {
  /** Indicates the operation is initiated by a user. */
  User = "user",
  /** Indicates the operation is initiated by a system. */
  System = "system",
  /** Indicates the operation is initiated by a user or system. */
  UserSystem = "user,system",
}

/**
 * The intended executor of the operation; as in Resource Based Access Control (RBAC) and audit logs UX. Default value is "user,system" \
 * {@link KnownOrigin} can be used interchangeably with Origin,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **user**: Indicates the operation is initiated by a user. \
 * **system**: Indicates the operation is initiated by a system. \
 * **user,system**: Indicates the operation is initiated by a user or system.
 */
export type Origin = string;

/** Extensible enum. Indicates the action type. "Internal" refers to actions that are for internal only APIs. */
export enum KnownActionType {
  /** Actions are for internal-only APIs. */
  Internal = "Internal",
}

/**
 * Extensible enum. Indicates the action type. "Internal" refers to actions that are for internal only APIs. \
 * {@link KnownActionType} can be used interchangeably with ActionType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Internal**: Actions are for internal-only APIs.
 */
export type ActionType = string;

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

/** Workload Model Resource */
export interface WorkloadResource extends TrackedResource {
  /** The resource-specific properties for this resource. */
  properties?: WorkloadProperties;
}

export function workloadResourceSerializer(item: WorkloadResource): any {
  return {
    tags: item["tags"],
    location: item["location"],
    properties: !item["properties"]
      ? item["properties"]
      : workloadPropertiesSerializer(item["properties"]),
  };
}

export function workloadResourceDeserializer(item: any): WorkloadResource {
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
    properties: !item["properties"]
      ? item["properties"]
      : workloadPropertiesDeserializer(item["properties"]),
  };
}

/** Workload Resource properties */
export interface WorkloadProperties {
  /** Provisioning State. */
  readonly provisioningState?: ProvisioningState;
  /** List of resource group ids. */
  resourceGroupCollection?: string[];
  /** Managed On Behalf Of Configuration. */
  readonly managedOnBehalfOfConfiguration?: ManagedOnBehalfOfConfiguration;
}

export function workloadPropertiesSerializer(item: WorkloadProperties): any {
  return {
    resourceGroupCollection: !item["resourceGroupCollection"]
      ? item["resourceGroupCollection"]
      : item["resourceGroupCollection"].map((p: any) => {
          return p;
        }),
  };
}

export function workloadPropertiesDeserializer(item: any): WorkloadProperties {
  return {
    provisioningState: item["provisioningState"],
    resourceGroupCollection: !item["resourceGroupCollection"]
      ? item["resourceGroupCollection"]
      : item["resourceGroupCollection"].map((p: any) => {
          return p;
        }),
    managedOnBehalfOfConfiguration: !item["managedOnBehalfOfConfiguration"]
      ? item["managedOnBehalfOfConfiguration"]
      : managedOnBehalfOfConfigurationDeserializer(item["managedOnBehalfOfConfiguration"]),
  };
}

/** The provisioning status of the resource. */
export enum KnownProvisioningState {
  /** Resource has been created. */
  Succeeded = "Succeeded",
  /** Resource creation failed. */
  Failed = "Failed",
  /** Resource creation was canceled. */
  Canceled = "Canceled",
  /** Provisioning State Type Accepted */
  Accepted = "Accepted",
  /** Provisioning State Type Creating */
  Creating = "Creating",
  /** Provisioning State Type Deleting */
  Deleting = "Deleting",
  /** Provisioning State Type NotSpecified */
  NotSpecified = "NotSpecified",
  /** Provisioning State Type Running */
  Running = "Running",
  /** Provisioning State Type Updating */
  Updating = "Updating",
}

/**
 * The provisioning status of the resource. \
 * {@link KnownProvisioningState} can be used interchangeably with ProvisioningState,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Succeeded**: Resource has been created. \
 * **Failed**: Resource creation failed. \
 * **Canceled**: Resource creation was canceled. \
 * **Accepted**: Provisioning State Type Accepted \
 * **Creating**: Provisioning State Type Creating \
 * **Deleting**: Provisioning State Type Deleting \
 * **NotSpecified**: Provisioning State Type NotSpecified \
 * **Running**: Provisioning State Type Running \
 * **Updating**: Provisioning State Type Updating
 */
export type ProvisioningState = string;

/** Managed-On-Behalf-Of configuration properties. This configuration exists for the resources where a resource provider manages those resources on behalf of the resource owner. */
export interface ManagedOnBehalfOfConfiguration {
  /** Managed-On-Behalf-Of broker resources */
  readonly moboBrokerResources?: MoboBrokerResource[];
}

export function managedOnBehalfOfConfigurationDeserializer(
  item: any,
): ManagedOnBehalfOfConfiguration {
  return {
    moboBrokerResources: !item["moboBrokerResources"]
      ? item["moboBrokerResources"]
      : moboBrokerResourceArrayDeserializer(item["moboBrokerResources"]),
  };
}

export function moboBrokerResourceArrayDeserializer(result: Array<MoboBrokerResource>): any[] {
  return result.map((item) => {
    return moboBrokerResourceDeserializer(item);
  });
}

/** Managed-On-Behalf-Of broker resource. This resource is created by the Resource Provider to manage some resources on behalf of the user. */
export interface MoboBrokerResource {
  /** Resource identifier of a Managed-On-Behalf-Of broker resource */
  id?: string;
}

export function moboBrokerResourceDeserializer(item: any): MoboBrokerResource {
  return {
    id: item["id"],
  };
}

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

/** Workload Patch Resource */
export interface WorkloadPatchModel {
  /** Workload Patch properties */
  properties?: WorkloadPatchProperties;
  /** Resource tags. */
  tags?: Record<string, string>;
}

export function workloadPatchModelSerializer(item: WorkloadPatchModel): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : workloadPatchPropertiesSerializer(item["properties"]),
    tags: item["tags"],
  };
}

/** Workload patchable Properties */
export interface WorkloadPatchProperties {
  /** List of resource group ids. */
  resourceGroupCollection?: string[];
}

export function workloadPatchPropertiesSerializer(item: WorkloadPatchProperties): any {
  return {
    resourceGroupCollection: !item["resourceGroupCollection"]
      ? item["resourceGroupCollection"]
      : item["resourceGroupCollection"].map((p: any) => {
          return p;
        }),
  };
}

/** The response of a WorkloadResource list operation. */
export interface _WorkloadResourceListResult {
  /** The WorkloadResource items on this page */
  value: WorkloadResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _workloadResourceListResultDeserializer(item: any): _WorkloadResourceListResult {
  return {
    value: workloadResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function workloadResourceArraySerializer(result: Array<WorkloadResource>): any[] {
  return result.map((item) => {
    return workloadResourceSerializer(item);
  });
}

export function workloadResourceArrayDeserializer(result: Array<WorkloadResource>): any[] {
  return result.map((item) => {
    return workloadResourceDeserializer(item);
  });
}

/** Virtual Enclave Model Resource */
export interface EnclaveResource extends TrackedResource {
  /** The resource-specific properties for this resource. */
  properties?: VirtualEnclaveProperties;
  /** The managed service identities assigned to this resource. */
  identity?: ManagedServiceIdentity;
}

export function enclaveResourceSerializer(item: EnclaveResource): any {
  return {
    tags: item["tags"],
    location: item["location"],
    properties: !item["properties"]
      ? item["properties"]
      : virtualEnclavePropertiesSerializer(item["properties"]),
    identity: !item["identity"]
      ? item["identity"]
      : managedServiceIdentitySerializer(item["identity"]),
  };
}

export function enclaveResourceDeserializer(item: any): EnclaveResource {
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
    properties: !item["properties"]
      ? item["properties"]
      : virtualEnclavePropertiesDeserializer(item["properties"]),
    identity: !item["identity"]
      ? item["identity"]
      : managedServiceIdentityDeserializer(item["identity"]),
  };
}

/** Virtual Enclave Resource properties */
export interface VirtualEnclaveProperties {
  /** Provisioning State. */
  readonly provisioningState?: ProvisioningState;
  /** Community Resource Id. */
  communityResourceId: string;
  /** List of resource ids created by Virtual Enclave. */
  readonly resourceCollection?: string[];
  /** Managed resource group name. */
  readonly managedResourceGroupName?: string;
  /** Managed On Behalf Of Configuration. */
  readonly managedOnBehalfOfConfiguration?: ManagedOnBehalfOfConfiguration;
  /** Deploy Bastion service (True or False). */
  bastionEnabled?: boolean;
  /** Specifies whether resources in the workload resource group(s) are visible through standard RBAC */
  workloadResourceVisibility?: ResourceVisibilityMode;
  /** Controls whether standard Azure RBAC role inheritance applies to the workload resource group(s) */
  rbacInheritance?: RbacInheritanceMode;
  /** Enclave role assignments */
  enclaveRoleAssignments?: RoleAssignmentItem[];
  /** Workload role assignments */
  workloadRoleAssignments?: RoleAssignmentItem[];
  /** Enclave specific policies */
  governedServiceList?: GovernedServiceItem[];
  /** Customer-requested address spaces for the enclave. Supports multiple entries. Each entry specifies a prefixLength for the RP to allocate, or a custom addressSpace CIDR. The RP returns these entries exactly as provided; allocated values are reported in computedAddressSpaces. */
  addressSpaces?: AddressSpaceEntry[];
  /** Address spaces computed by the RP for the enclave. Contains an entry for each customer-requested address space with its allocated CIDR, followed by the product-managed address space. */
  readonly computedAddressSpaces?: ComputedAddressSpaceEntry[];
  /** The name of the enclave's virtual network. */
  readonly networkName?: string;
  /** Subnet configurations for the enclave network. */
  subnetConfigurations?: SubnetConfiguration[];
  /** Whether subnets within the enclave can communicate with each other. */
  allowSubnetCommunication?: boolean;
  /** Ordered list of up to 20 unique IPv4 DNS server addresses. An empty list, or omitting the property on PUT, uses Azure-provided DNS. On PATCH, omitting the property leaves the current setting unchanged. */
  dnsServers?: string[];
  /** Enclave default settings. */
  enclaveDefaultSettings?: EnclaveDefaultSettingsModel;
  /** Maintenance Mode configuration. */
  maintenanceModeConfiguration?: MaintenanceModeConfigurationModel;
  /** DedicatedHub Resource ID. */
  dedicatedHubResourceId?: string;
  /** Approval requirements for various actions on the enclave's resources. */
  approvalSettings?: VirtualEnclaveApprovalSettings;
  /** Virtual Enclave Monitoring Settings for diagnostic and virtual network flow logs */
  monitoringSettings?: MonitoringSettingsModel;
}

export function virtualEnclavePropertiesSerializer(item: VirtualEnclaveProperties): any {
  return {
    communityResourceId: item["communityResourceId"],
    bastionEnabled: item["bastionEnabled"],
    workloadResourceVisibility: item["workloadResourceVisibility"],
    rbacInheritance: item["rbacInheritance"],
    enclaveRoleAssignments: !item["enclaveRoleAssignments"]
      ? item["enclaveRoleAssignments"]
      : roleAssignmentItemArraySerializer(item["enclaveRoleAssignments"]),
    workloadRoleAssignments: !item["workloadRoleAssignments"]
      ? item["workloadRoleAssignments"]
      : roleAssignmentItemArraySerializer(item["workloadRoleAssignments"]),
    governedServiceList: !item["governedServiceList"]
      ? item["governedServiceList"]
      : governedServiceItemArraySerializer(item["governedServiceList"]),
    addressSpaces: !item["addressSpaces"]
      ? item["addressSpaces"]
      : addressSpaceEntryArraySerializer(item["addressSpaces"]),
    subnetConfigurations: !item["subnetConfigurations"]
      ? item["subnetConfigurations"]
      : subnetConfigurationArraySerializer(item["subnetConfigurations"]),
    allowSubnetCommunication: item["allowSubnetCommunication"],
    dnsServers: !item["dnsServers"]
      ? item["dnsServers"]
      : item["dnsServers"].map((p: any) => {
          return p;
        }),
    enclaveDefaultSettings: !item["enclaveDefaultSettings"]
      ? item["enclaveDefaultSettings"]
      : enclaveDefaultSettingsModelSerializer(item["enclaveDefaultSettings"]),
    maintenanceModeConfiguration: !item["maintenanceModeConfiguration"]
      ? item["maintenanceModeConfiguration"]
      : maintenanceModeConfigurationModelSerializer(item["maintenanceModeConfiguration"]),
    dedicatedHubResourceId: item["dedicatedHubResourceId"],
    approvalSettings: !item["approvalSettings"]
      ? item["approvalSettings"]
      : virtualEnclaveApprovalSettingsSerializer(item["approvalSettings"]),
    monitoringSettings: !item["monitoringSettings"]
      ? item["monitoringSettings"]
      : monitoringSettingsModelSerializer(item["monitoringSettings"]),
  };
}

export function virtualEnclavePropertiesDeserializer(item: any): VirtualEnclaveProperties {
  return {
    provisioningState: item["provisioningState"],
    communityResourceId: item["communityResourceId"],
    resourceCollection: !item["resourceCollection"]
      ? item["resourceCollection"]
      : item["resourceCollection"].map((p: any) => {
          return p;
        }),
    managedResourceGroupName: item["managedResourceGroupName"],
    managedOnBehalfOfConfiguration: !item["managedOnBehalfOfConfiguration"]
      ? item["managedOnBehalfOfConfiguration"]
      : managedOnBehalfOfConfigurationDeserializer(item["managedOnBehalfOfConfiguration"]),
    bastionEnabled: item["bastionEnabled"],
    workloadResourceVisibility: item["workloadResourceVisibility"],
    rbacInheritance: item["rbacInheritance"],
    enclaveRoleAssignments: !item["enclaveRoleAssignments"]
      ? item["enclaveRoleAssignments"]
      : roleAssignmentItemArrayDeserializer(item["enclaveRoleAssignments"]),
    workloadRoleAssignments: !item["workloadRoleAssignments"]
      ? item["workloadRoleAssignments"]
      : roleAssignmentItemArrayDeserializer(item["workloadRoleAssignments"]),
    governedServiceList: !item["governedServiceList"]
      ? item["governedServiceList"]
      : governedServiceItemArrayDeserializer(item["governedServiceList"]),
    addressSpaces: !item["addressSpaces"]
      ? item["addressSpaces"]
      : addressSpaceEntryArrayDeserializer(item["addressSpaces"]),
    computedAddressSpaces: !item["computedAddressSpaces"]
      ? item["computedAddressSpaces"]
      : computedAddressSpaceEntryArrayDeserializer(item["computedAddressSpaces"]),
    networkName: item["networkName"],
    subnetConfigurations: !item["subnetConfigurations"]
      ? item["subnetConfigurations"]
      : subnetConfigurationArrayDeserializer(item["subnetConfigurations"]),
    allowSubnetCommunication: item["allowSubnetCommunication"],
    dnsServers: !item["dnsServers"]
      ? item["dnsServers"]
      : item["dnsServers"].map((p: any) => {
          return p;
        }),
    enclaveDefaultSettings: !item["enclaveDefaultSettings"]
      ? item["enclaveDefaultSettings"]
      : enclaveDefaultSettingsModelDeserializer(item["enclaveDefaultSettings"]),
    maintenanceModeConfiguration: !item["maintenanceModeConfiguration"]
      ? item["maintenanceModeConfiguration"]
      : maintenanceModeConfigurationModelDeserializer(item["maintenanceModeConfiguration"]),
    dedicatedHubResourceId: item["dedicatedHubResourceId"],
    approvalSettings: !item["approvalSettings"]
      ? item["approvalSettings"]
      : virtualEnclaveApprovalSettingsDeserializer(item["approvalSettings"]),
    monitoringSettings: !item["monitoringSettings"]
      ? item["monitoringSettings"]
      : monitoringSettingsModelDeserializer(item["monitoringSettings"]),
  };
}

/** Resource Visibility Mode */
export enum KnownResourceVisibilityMode {
  /** ResourceVisibilityMode Type Enabled */
  Enabled = "Enabled",
  /** ResourceVisibilityMode Type Disabled */
  Disabled = "Disabled",
}

/**
 * Resource Visibility Mode \
 * {@link KnownResourceVisibilityMode} can be used interchangeably with ResourceVisibilityMode,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Enabled**: ResourceVisibilityMode Type Enabled \
 * **Disabled**: ResourceVisibilityMode Type Disabled
 */
export type ResourceVisibilityMode = string;

/** Rbac Inheritance Mode */
export enum KnownRbacInheritanceMode {
  /** RbacInheritanceMode Type Enabled */
  Enabled = "Enabled",
  /** RbacInheritanceMode Type Disabled */
  Disabled = "Disabled",
}

/**
 * Rbac Inheritance Mode \
 * {@link KnownRbacInheritanceMode} can be used interchangeably with RbacInheritanceMode,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Enabled**: RbacInheritanceMode Type Enabled \
 * **Disabled**: RbacInheritanceMode Type Disabled
 */
export type RbacInheritanceMode = string;

export function roleAssignmentItemArraySerializer(result: Array<RoleAssignmentItem>): any[] {
  return result.map((item) => {
    return roleAssignmentItemSerializer(item);
  });
}

export function roleAssignmentItemArrayDeserializer(result: Array<RoleAssignmentItem>): any[] {
  return result.map((item) => {
    return roleAssignmentItemDeserializer(item);
  });
}

/** Role assignment item that indicates which principals should be assigned this role definition */
export interface RoleAssignmentItem {
  /** Role definition identifier */
  roleDefinitionId: string;
  /** List of principal IDs to which to assign this role definition */
  principals?: Principal[];
  /** Condition under which the principal can be granted permission */
  condition?: string;
}

export function roleAssignmentItemSerializer(item: RoleAssignmentItem): any {
  return {
    roleDefinitionId: item["roleDefinitionId"],
    principals: !item["principals"]
      ? item["principals"]
      : principalArraySerializer(item["principals"]),
    condition: item["condition"],
  };
}

export function roleAssignmentItemDeserializer(item: any): RoleAssignmentItem {
  return {
    roleDefinitionId: item["roleDefinitionId"],
    principals: !item["principals"]
      ? item["principals"]
      : principalArrayDeserializer(item["principals"]),
    condition: item["condition"],
  };
}

export function principalArraySerializer(result: Array<Principal>): any[] {
  return result.map((item) => {
    return principalSerializer(item);
  });
}

export function principalArrayDeserializer(result: Array<Principal>): any[] {
  return result.map((item) => {
    return principalDeserializer(item);
  });
}

/** Principal for maintenance mode or role assignments */
export interface Principal {
  /** The object id associated with the principal */
  id: string;
  /** The type of the object id. We currently allow users, groups, and service principals */
  type: PrincipalType;
}

export function principalSerializer(item: Principal): any {
  return { id: item["id"], type: item["type"] };
}

export function principalDeserializer(item: any): Principal {
  return {
    id: item["id"],
    type: item["type"],
  };
}

/** The type of a virtual enclave principal. */
export enum KnownPrincipalType {
  /** A user principal. */
  User = "User",
  /** A group principal. */
  Group = "Group",
  /** A service principal. */
  ServicePrincipal = "ServicePrincipal",
}

/**
 * The type of a virtual enclave principal. \
 * {@link KnownPrincipalType} can be used interchangeably with PrincipalType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **User**: A user principal. \
 * **Group**: A group principal. \
 * **ServicePrincipal**: A service principal.
 */
export type PrincipalType = string;

export function governedServiceItemArraySerializer(result: Array<GovernedServiceItem>): any[] {
  return result.map((item) => {
    return governedServiceItemSerializer(item);
  });
}

export function governedServiceItemArrayDeserializer(result: Array<GovernedServiceItem>): any[] {
  return result.map((item) => {
    return governedServiceItemDeserializer(item);
  });
}

/** GovernedServiceItem Properties */
export interface GovernedServiceItem {
  /** Service ID */
  serviceId: ServiceIdentifier;
  /** Service name. */
  readonly serviceName?: string;
  /** Governance option for this service (Allow, Deny, ExceptionOnly, or NotApplicable). */
  option?: GovernedServiceItemOption;
  /** Initiative enforcement (Enabled or Disabled). */
  enforcement?: GovernedServiceItemEnforcement;
  /** Enforcement mode for policy. AuditOnly, Enforce, or None. */
  policyAction?: GovernedServiceItemPolicyAction;
  /** Initiatives associated with this service. */
  readonly initiatives?: string[];
}

export function governedServiceItemSerializer(item: GovernedServiceItem): any {
  return {
    serviceId: item["serviceId"],
    option: item["option"],
    enforcement: item["enforcement"],
    policyAction: item["policyAction"],
  };
}

export function governedServiceItemDeserializer(item: any): GovernedServiceItem {
  return {
    serviceId: item["serviceId"],
    serviceName: item["serviceName"],
    option: item["option"],
    enforcement: item["enforcement"],
    policyAction: item["policyAction"],
    initiatives: !item["initiatives"]
      ? item["initiatives"]
      : item["initiatives"].map((p: any) => {
          return p;
        }),
  };
}

/** Identifier for governed services. */
export enum KnownServiceIdentifier {
  /** Service identifier for AKS */
  AKS = "AKS",
  /** Service identifier for App Service */
  AppService = "AppService",
  /** Service identifier for Azure Firewalls */
  AzureFirewalls = "AzureFirewalls",
  /** Service identifier for Container Registry */
  ContainerRegistry = "ContainerRegistry",
  /** Service identifier for CosmosDB */
  CosmosDB = "CosmosDB",
  /** Service identifier for Data Connectors */
  DataConnectors = "DataConnectors",
  /** Service identifier for Insights */
  Insights = "Insights",
  /** Service identifier for Key Vault */
  KeyVault = "KeyVault",
  /** Service identifier for Logic */
  Logic = "Logic",
  /** Service identifier for Microsoft SQL */
  MicrosoftSql = "MicrosoftSQL",
  /** Service identifier for Monitoring */
  Monitoring = "Monitoring",
  /** Service identifier for PostgreSQL */
  PostgreSql = "PostgreSQL",
  /** Service identifier for Private DNS Zones */
  PrivateDNSZones = "PrivateDNSZones",
  /** Service identifier for Service Bus */
  ServiceBus = "ServiceBus",
  /** Service identifier for Storage */
  Storage = "Storage",
  /** Service identifier for Azure Local */
  AzureLocal = "AzureLocal",
}

/**
 * Identifier for governed services. \
 * {@link KnownServiceIdentifier} can be used interchangeably with ServiceIdentifier,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **AKS**: Service identifier for AKS \
 * **AppService**: Service identifier for App Service \
 * **AzureFirewalls**: Service identifier for Azure Firewalls \
 * **ContainerRegistry**: Service identifier for Container Registry \
 * **CosmosDB**: Service identifier for CosmosDB \
 * **DataConnectors**: Service identifier for Data Connectors \
 * **Insights**: Service identifier for Insights \
 * **KeyVault**: Service identifier for Key Vault \
 * **Logic**: Service identifier for Logic \
 * **MicrosoftSQL**: Service identifier for Microsoft SQL \
 * **Monitoring**: Service identifier for Monitoring \
 * **PostgreSQL**: Service identifier for PostgreSQL \
 * **PrivateDNSZones**: Service identifier for Private DNS Zones \
 * **ServiceBus**: Service identifier for Service Bus \
 * **Storage**: Service identifier for Storage \
 * **AzureLocal**: Service identifier for Azure Local
 */
export type ServiceIdentifier = string;

/** The governance option for a governed service. */
export enum KnownGovernedServiceItemOption {
  /** Allow the governed service. */
  Allow = "Allow",
  /** Deny the governed service. */
  Deny = "Deny",
  /** Allow only configured exceptions for the governed service. */
  ExceptionOnly = "ExceptionOnly",
  /** The governance option does not apply to the governed service. */
  NotApplicable = "NotApplicable",
}

/**
 * The governance option for a governed service. \
 * {@link KnownGovernedServiceItemOption} can be used interchangeably with GovernedServiceItemOption,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Allow**: Allow the governed service. \
 * **Deny**: Deny the governed service. \
 * **ExceptionOnly**: Allow only configured exceptions for the governed service. \
 * **NotApplicable**: The governance option does not apply to the governed service.
 */
export type GovernedServiceItemOption = string;

/** The enforcement state for a governed service. */
export enum KnownGovernedServiceItemEnforcement {
  /** Enforcement is enabled. */
  Enabled = "Enabled",
  /** Enforcement is disabled. */
  Disabled = "Disabled",
}

/**
 * The enforcement state for a governed service. \
 * {@link KnownGovernedServiceItemEnforcement} can be used interchangeably with GovernedServiceItemEnforcement,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Enabled**: Enforcement is enabled. \
 * **Disabled**: Enforcement is disabled.
 */
export type GovernedServiceItemEnforcement = string;

/** The policy action for a governed service. */
export enum KnownGovernedServiceItemPolicyAction {
  /** Audit policy violations without enforcing the policy. */
  AuditOnly = "AuditOnly",
  /** Enforce the policy. */
  Enforce = "Enforce",
  /** Do not apply a policy action. */
  None = "None",
}

/**
 * The policy action for a governed service. \
 * {@link KnownGovernedServiceItemPolicyAction} can be used interchangeably with GovernedServiceItemPolicyAction,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **AuditOnly**: Audit policy violations without enforcing the policy. \
 * **Enforce**: Enforce the policy. \
 * **None**: Do not apply a policy action.
 */
export type GovernedServiceItemPolicyAction = string;

export function addressSpaceEntryArraySerializer(result: Array<AddressSpaceEntry>): any[] {
  return result.map((item) => {
    return addressSpaceEntrySerializer(item);
  });
}

export function addressSpaceEntryArrayDeserializer(result: Array<AddressSpaceEntry>): any[] {
  return result.map((item) => {
    return addressSpaceEntryDeserializer(item);
  });
}

/** A customer-requested address space for the enclave. The RP returns this entry exactly as provided. */
export interface AddressSpaceEntry {
  /** CIDR prefix length (e.g., 22, 23, 24). Determines the size of the address space. */
  prefixLength?: number;
  /** CIDR notation address space (e.g., '10.0.0.0/23'). Optional — if omitted, RP allocates based on prefixLength. If provided, used as-is (custom address space). */
  addressSpace?: string;
}

export function addressSpaceEntrySerializer(item: AddressSpaceEntry): any {
  return { prefixLength: item["prefixLength"], addressSpace: item["addressSpace"] };
}

export function addressSpaceEntryDeserializer(item: any): AddressSpaceEntry {
  return {
    prefixLength: item["prefixLength"],
    addressSpace: item["addressSpace"],
  };
}

export function computedAddressSpaceEntryArrayDeserializer(
  result: Array<ComputedAddressSpaceEntry>,
): any[] {
  return result.map((item) => {
    return computedAddressSpaceEntryDeserializer(item);
  });
}

/** An address space computed by the RP for the enclave. Customer-requested entries have ownership 'CustomerManaged'; the RP-managed address space has ownership 'ProductManaged' and is always the last element. */
export interface ComputedAddressSpaceEntry {
  /** CIDR prefix length of the address space. */
  prefixLength?: number;
  /** CIDR notation address space allocated to the enclave (e.g., '10.0.0.0/23'). */
  addressSpace?: string;
  /** Indicates whether this address space is customer-managed or product-managed. */
  ownership?: AddressSpaceOwnership;
}

export function computedAddressSpaceEntryDeserializer(item: any): ComputedAddressSpaceEntry {
  return {
    prefixLength: item["prefixLength"],
    addressSpace: item["addressSpace"],
    ownership: item["ownership"],
  };
}

/** Indicates who manages the address space lifecycle. */
export enum KnownAddressSpaceOwnership {
  /** Customer-provided address space. Customer specifies prefixLength, RP allocates CIDR. */
  CustomerManaged = "CustomerManaged",
  /** Product-managed address space. RP-injected for internal platform use (e.g., hub connectivity). */
  ProductManaged = "ProductManaged",
}

/**
 * Indicates who manages the address space lifecycle. \
 * {@link KnownAddressSpaceOwnership} can be used interchangeably with AddressSpaceOwnership,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **CustomerManaged**: Customer-provided address space. Customer specifies prefixLength, RP allocates CIDR. \
 * **ProductManaged**: Product-managed address space. RP-injected for internal platform use (e.g., hub connectivity).
 */
export type AddressSpaceOwnership = string;

export function subnetConfigurationArraySerializer(result: Array<SubnetConfiguration>): any[] {
  return result.map((item) => {
    return subnetConfigurationSerializer(item);
  });
}

export function subnetConfigurationArrayDeserializer(result: Array<SubnetConfiguration>): any[] {
  return result.map((item) => {
    return subnetConfigurationDeserializer(item);
  });
}

/** Subnet Configuration */
export interface SubnetConfiguration {
  /** Subnet name. */
  subnetName: string;
  /** Subnet Resource ID. */
  readonly subnetResourceId?: string;
  /** Network prefix size. */
  networkPrefixSize: number;
  /** Subnet delegation. */
  subnetDelegation?: string;
  /** Address prefix. */
  readonly addressPrefix?: string;
  /** Network security group ID. */
  readonly networkSecurityGroupResourceId?: string;
  /** The purpose of the subnet, used to determine automatic configuration behavior. */
  subnetPurpose?: SubnetPurpose;
}

export function subnetConfigurationSerializer(item: SubnetConfiguration): any {
  return {
    subnetName: item["subnetName"],
    networkPrefixSize: item["networkPrefixSize"],
    subnetDelegation: item["subnetDelegation"],
    subnetPurpose: item["subnetPurpose"],
  };
}

export function subnetConfigurationDeserializer(item: any): SubnetConfiguration {
  return {
    subnetName: item["subnetName"],
    subnetResourceId: item["subnetResourceId"],
    networkPrefixSize: item["networkPrefixSize"],
    subnetDelegation: item["subnetDelegation"],
    addressPrefix: item["addressPrefix"],
    networkSecurityGroupResourceId: item["networkSecurityGroupResourceId"],
    subnetPurpose: item["subnetPurpose"],
  };
}

/** The purpose of the subnet, used to determine automatic configuration behavior. */
export enum KnownSubnetPurpose {
  /** General purpose subnet with no specialized configuration (default). */
  General = "General",
  /** Subnet configured for Azure Kubernetes Service (AKS) workloads. */
  AKS = "AKS",
  /** Subnet configured for the Azure Kubernetes Service (AKS) API server. */
  AKSApiServer = "AKSApiServer",
}

/**
 * The purpose of the subnet, used to determine automatic configuration behavior. \
 * {@link KnownSubnetPurpose} can be used interchangeably with SubnetPurpose,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **General**: General purpose subnet with no specialized configuration (default). \
 * **AKS**: Subnet configured for Azure Kubernetes Service (AKS) workloads. \
 * **AKSApiServer**: Subnet configured for the Azure Kubernetes Service (AKS) API server.
 */
export type SubnetPurpose = string;

/** Virtual Enclave Default Settings */
export interface EnclaveDefaultSettingsModel {
  /** Key Vault Resource Id. */
  readonly keyVaultResourceId?: string;
  /** Storage Account Resource Id. */
  readonly storageAccountResourceId?: string;
  /** Log Analytics Resource Ids. */
  readonly logAnalyticsResourceIdCollection?: string[];
  /** Diagnostic Destination. */
  diagnosticDestination?: DiagnosticDestination;
}

export function enclaveDefaultSettingsModelSerializer(item: EnclaveDefaultSettingsModel): any {
  return { diagnosticDestination: item["diagnosticDestination"] };
}

export function enclaveDefaultSettingsModelDeserializer(item: any): EnclaveDefaultSettingsModel {
  return {
    keyVaultResourceId: item["keyVaultResourceId"],
    storageAccountResourceId: item["storageAccountResourceId"],
    logAnalyticsResourceIdCollection: !item["logAnalyticsResourceIdCollection"]
      ? item["logAnalyticsResourceIdCollection"]
      : item["logAnalyticsResourceIdCollection"].map((p: any) => {
          return p;
        }),
    diagnosticDestination: item["diagnosticDestination"],
  };
}

/** Specifies the destination of where to store diagnostic logs. */
export enum KnownDiagnosticDestination {
  /** DiagnosticDestination Type CommunityOnly */
  CommunityOnly = "CommunityOnly",
  /** DiagnosticDestination Type EnclaveOnly */
  EnclaveOnly = "EnclaveOnly",
  /** DiagnosticDestination Type Both */
  Both = "Both",
  /** DiagnosticDestination Type Unspecified */
  Unspecified = "Unspecified",
}

/**
 * Specifies the destination of where to store diagnostic logs. \
 * {@link KnownDiagnosticDestination} can be used interchangeably with DiagnosticDestination,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **CommunityOnly**: DiagnosticDestination Type CommunityOnly \
 * **EnclaveOnly**: DiagnosticDestination Type EnclaveOnly \
 * **Both**: DiagnosticDestination Type Both \
 * **Unspecified**: DiagnosticDestination Type Unspecified
 */
export type DiagnosticDestination = string;

/** Maintenance Mode */
export interface MaintenanceModeConfigurationModel {
  /** Current mode of Maintenance Mode Configuration */
  mode: MaintenanceModeConfigurationModelMode;
  /** The user, group or service principal object affected by Maintenance Mode */
  principals?: Principal[];
  /** Justification for entering or exiting Maintenance Mode */
  justification?: MaintenanceModeConfigurationModelJustification;
}

export function maintenanceModeConfigurationModelSerializer(
  item: MaintenanceModeConfigurationModel,
): any {
  return {
    mode: item["mode"],
    principals: !item["principals"]
      ? item["principals"]
      : principalArraySerializer(item["principals"]),
    justification: item["justification"],
  };
}

export function maintenanceModeConfigurationModelDeserializer(
  item: any,
): MaintenanceModeConfigurationModel {
  return {
    mode: item["mode"],
    principals: !item["principals"]
      ? item["principals"]
      : principalArrayDeserializer(item["principals"]),
    justification: item["justification"],
  };
}

/** The maintenance mode for a virtual enclave. */
export enum KnownMaintenanceModeConfigurationModelMode {
  /** Maintenance mode is on. */
  On = "On",
  /** Resources cannot be deleted while maintenance mode is active. */
  CanNotDelete = "CanNotDelete",
  /** Maintenance mode is off. */
  Off = "Off",
  /** General maintenance mode is active. */
  General = "General",
  /** Advanced maintenance mode is active. */
  Advanced = "Advanced",
}

/**
 * The maintenance mode for a virtual enclave. \
 * {@link KnownMaintenanceModeConfigurationModelMode} can be used interchangeably with MaintenanceModeConfigurationModelMode,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **On**: Maintenance mode is on. \
 * **CanNotDelete**: Resources cannot be deleted while maintenance mode is active. \
 * **Off**: Maintenance mode is off. \
 * **General**: General maintenance mode is active. \
 * **Advanced**: Advanced maintenance mode is active.
 */
export type MaintenanceModeConfigurationModelMode = string;

/** The justification for entering or exiting virtual enclave maintenance mode. */
export enum KnownMaintenanceModeConfigurationModelJustification {
  /** Maintenance mode is required for networking changes. */
  Networking = "Networking",
  /** Maintenance mode is required for governance changes. */
  Governance = "Governance",
  /** No maintenance mode justification applies. */
  Off = "Off",
}

/**
 * The justification for entering or exiting virtual enclave maintenance mode. \
 * {@link KnownMaintenanceModeConfigurationModelJustification} can be used interchangeably with MaintenanceModeConfigurationModelJustification,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Networking**: Maintenance mode is required for networking changes. \
 * **Governance**: Maintenance mode is required for governance changes. \
 * **Off**: No maintenance mode justification applies.
 */
export type MaintenanceModeConfigurationModelJustification = string;

/** Virtual Enclave ApprovalSettings Properties for 2025-11-01-preview and later versions */
export interface VirtualEnclaveApprovalSettings {
  /** Approval configuration for enclave endpoint updates. */
  enclaveEndpointUpdate?: ApprovalSettingConfiguration;
  /** Approval configuration for connection creation. */
  connectionCreation?: ApprovalSettingConfiguration;
  /** Approval configuration for connection updates. */
  connectionUpdate?: ApprovalSettingConfiguration;
  /** Approval configuration for enclave maintenance mode. */
  enclaveMaintenanceMode?: ApprovalSettingConfiguration;
}

export function virtualEnclaveApprovalSettingsSerializer(
  item: VirtualEnclaveApprovalSettings,
): any {
  return {
    enclaveEndpointUpdate: !item["enclaveEndpointUpdate"]
      ? item["enclaveEndpointUpdate"]
      : approvalSettingConfigurationSerializer(item["enclaveEndpointUpdate"]),
    connectionCreation: !item["connectionCreation"]
      ? item["connectionCreation"]
      : approvalSettingConfigurationSerializer(item["connectionCreation"]),
    connectionUpdate: !item["connectionUpdate"]
      ? item["connectionUpdate"]
      : approvalSettingConfigurationSerializer(item["connectionUpdate"]),
    enclaveMaintenanceMode: !item["enclaveMaintenanceMode"]
      ? item["enclaveMaintenanceMode"]
      : approvalSettingConfigurationSerializer(item["enclaveMaintenanceMode"]),
  };
}

export function virtualEnclaveApprovalSettingsDeserializer(
  item: any,
): VirtualEnclaveApprovalSettings {
  return {
    enclaveEndpointUpdate: !item["enclaveEndpointUpdate"]
      ? item["enclaveEndpointUpdate"]
      : approvalSettingConfigurationDeserializer(item["enclaveEndpointUpdate"]),
    connectionCreation: !item["connectionCreation"]
      ? item["connectionCreation"]
      : approvalSettingConfigurationDeserializer(item["connectionCreation"]),
    connectionUpdate: !item["connectionUpdate"]
      ? item["connectionUpdate"]
      : approvalSettingConfigurationDeserializer(item["connectionUpdate"]),
    enclaveMaintenanceMode: !item["enclaveMaintenanceMode"]
      ? item["enclaveMaintenanceMode"]
      : approvalSettingConfigurationDeserializer(item["enclaveMaintenanceMode"]),
  };
}

/** Granular approval setting configuration with policy, minimum approvers, and mandatory approvers. */
export interface ApprovalSettingConfiguration {
  /** Approval policy (Required or NotRequired). */
  approvalPolicy?: ApprovalPolicy;
  /** Minimum number of approvers required for this approval setting. */
  minimumApproversRequired?: number;
  /** List of mandatory approvers for this approval setting. */
  mandatoryApprovers?: MandatoryApprover[];
}

export function approvalSettingConfigurationSerializer(item: ApprovalSettingConfiguration): any {
  return {
    approvalPolicy: item["approvalPolicy"],
    minimumApproversRequired: item["minimumApproversRequired"],
    mandatoryApprovers: !item["mandatoryApprovers"]
      ? item["mandatoryApprovers"]
      : mandatoryApproverArraySerializer(item["mandatoryApprovers"]),
  };
}

export function approvalSettingConfigurationDeserializer(item: any): ApprovalSettingConfiguration {
  return {
    approvalPolicy: item["approvalPolicy"],
    minimumApproversRequired: item["minimumApproversRequired"],
    mandatoryApprovers: !item["mandatoryApprovers"]
      ? item["mandatoryApprovers"]
      : mandatoryApproverArrayDeserializer(item["mandatoryApprovers"]),
  };
}

/** Approval Policy. */
export enum KnownApprovalPolicy {
  /** Approval will be required for the specified action. */
  Required = "Required",
  /** Approval will not be required for the specified action. */
  NotRequired = "NotRequired",
}

/**
 * Approval Policy. \
 * {@link KnownApprovalPolicy} can be used interchangeably with ApprovalPolicy,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Required**: Approval will be required for the specified action. \
 * **NotRequired**: Approval will not be required for the specified action.
 */
export type ApprovalPolicy = string;

export function mandatoryApproverArraySerializer(result: Array<MandatoryApprover>): any[] {
  return result.map((item) => {
    return mandatoryApproverSerializer(item);
  });
}

export function mandatoryApproverArrayDeserializer(result: Array<MandatoryApprover>): any[] {
  return result.map((item) => {
    return mandatoryApproverDeserializer(item);
  });
}

/** Approver Metadata for approvals request. */
export interface MandatoryApprover {
  /** EntraId of the approver */
  approverEntraId: string;
}

export function mandatoryApproverSerializer(item: MandatoryApprover): any {
  return { approverEntraId: item["approverEntraId"] };
}

export function mandatoryApproverDeserializer(item: any): MandatoryApprover {
  return {
    approverEntraId: item["approverEntraId"],
  };
}

/** Monitoring Settings */
export interface MonitoringSettingsModel {
  /** Log Analytics workspace destinations where diagnostic logs will be stored. */
  diagnosticDestinations?: MonitoringDestination[];
  /** Log Analytics workspace destination where virtual network flow logs will be stored. */
  flowLogDestination?: MonitoringDestination;
}

export function monitoringSettingsModelSerializer(item: MonitoringSettingsModel): any {
  return {
    diagnosticDestinations: !item["diagnosticDestinations"]
      ? item["diagnosticDestinations"]
      : monitoringDestinationArraySerializer(item["diagnosticDestinations"]),
    flowLogDestination: !item["flowLogDestination"]
      ? item["flowLogDestination"]
      : monitoringDestinationSerializer(item["flowLogDestination"]),
  };
}

export function monitoringSettingsModelDeserializer(item: any): MonitoringSettingsModel {
  return {
    diagnosticDestinations: !item["diagnosticDestinations"]
      ? item["diagnosticDestinations"]
      : monitoringDestinationArrayDeserializer(item["diagnosticDestinations"]),
    flowLogDestination: !item["flowLogDestination"]
      ? item["flowLogDestination"]
      : monitoringDestinationDeserializer(item["flowLogDestination"]),
  };
}

export function monitoringDestinationArraySerializer(result: Array<MonitoringDestination>): any[] {
  return result.map((item) => {
    return monitoringDestinationSerializer(item);
  });
}

export function monitoringDestinationArrayDeserializer(
  result: Array<MonitoringDestination>,
): any[] {
  return result.map((item) => {
    return monitoringDestinationDeserializer(item);
  });
}

/** Monitoring destination configuration with multiple workspaces */
export interface MonitoringDestination {
  /** The type of monitoring workspace destination */
  destinationType: MonitoringDestinationType;
  /** Log analytics workspace resource ID for custom workspace */
  customWorkspaceResourceId?: string;
  /** Custom name for diagnostic settings */
  diagnosticSettingsName?: string;
}

export function monitoringDestinationSerializer(item: MonitoringDestination): any {
  return {
    destinationType: item["destinationType"],
    customWorkspaceResourceId: item["customWorkspaceResourceId"],
    diagnosticSettingsName: item["diagnosticSettingsName"],
  };
}

export function monitoringDestinationDeserializer(item: any): MonitoringDestination {
  return {
    destinationType: item["destinationType"],
    customWorkspaceResourceId: item["customWorkspaceResourceId"],
    diagnosticSettingsName: item["diagnosticSettingsName"],
  };
}

/** List of destination types for monitoring logs */
export enum KnownMonitoringDestinationType {
  /** MonitoringDestinationType Type CommunityWorkspace */
  CommunityWorkspace = "CommunityWorkspace",
  /** MonitoringDestinationType Type EnclaveWorkspace */
  EnclaveWorkspace = "EnclaveWorkspace",
  /** MonitoringDestinationType Type CustomWorkspace */
  CustomWorkspace = "CustomWorkspace",
}

/**
 * List of destination types for monitoring logs \
 * {@link KnownMonitoringDestinationType} can be used interchangeably with MonitoringDestinationType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **CommunityWorkspace**: MonitoringDestinationType Type CommunityWorkspace \
 * **EnclaveWorkspace**: MonitoringDestinationType Type EnclaveWorkspace \
 * **CustomWorkspace**: MonitoringDestinationType Type CustomWorkspace
 */
export type MonitoringDestinationType = string;

/** Managed service identity (system assigned and/or user assigned identities) */
export interface ManagedServiceIdentity {
  /** The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity. */
  readonly principalId?: string;
  /** The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity. */
  readonly tenantId?: string;
  /** The type of managed identity assigned to this resource. */
  type: ManagedServiceIdentityType;
  /** The identities assigned to this resource by the user. */
  userAssignedIdentities?: Record<string, UserAssignedIdentity>;
}

export function managedServiceIdentitySerializer(item: ManagedServiceIdentity): any {
  return { type: item["type"], userAssignedIdentities: item["userAssignedIdentities"] };
}

export function managedServiceIdentityDeserializer(item: any): ManagedServiceIdentity {
  return {
    principalId: item["principalId"],
    tenantId: item["tenantId"],
    type: item["type"],
    userAssignedIdentities: !item["userAssignedIdentities"]
      ? item["userAssignedIdentities"]
      : Object.fromEntries(
          Object.entries(item["userAssignedIdentities"]).map(([k, p]: [string, any]) => [
            k,
            !p ? p : userAssignedIdentityDeserializer(p),
          ]),
        ),
  };
}

/** Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed). */
export enum KnownManagedServiceIdentityType {
  /** No managed identity. */
  None = "None",
  /** System assigned managed identity. */
  SystemAssigned = "SystemAssigned",
  /** User assigned managed identity. */
  UserAssigned = "UserAssigned",
  /** System and user assigned managed identity. */
  SystemAssignedUserAssigned = "SystemAssigned,UserAssigned",
}

/**
 * Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed). \
 * {@link KnownManagedServiceIdentityType} can be used interchangeably with ManagedServiceIdentityType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **None**: No managed identity. \
 * **SystemAssigned**: System assigned managed identity. \
 * **UserAssigned**: User assigned managed identity. \
 * **SystemAssigned,UserAssigned**: System and user assigned managed identity.
 */
export type ManagedServiceIdentityType = string;

/** User assigned identity properties */
export interface UserAssignedIdentity {
  /** The principal ID of the assigned identity. */
  readonly principalId?: string;
  /** The client ID of the assigned identity. */
  readonly clientId?: string;
}

export function userAssignedIdentitySerializer(_item: UserAssignedIdentity): any {
  return {};
}

export function userAssignedIdentityDeserializer(item: any): UserAssignedIdentity {
  return {
    principalId: item["principalId"],
    clientId: item["clientId"],
  };
}

/** Virtual Enclave Patch Model */
export interface VirtualEnclavePatchModel {
  /** Virtual Enclave Patch properties */
  properties?: VirtualEnclavePatchProperties;
  /** The managed service identities assigned to this resource. */
  identity?: ManagedServiceIdentity;
  /** Resource tags. */
  tags?: Record<string, string>;
}

export function virtualEnclavePatchModelSerializer(item: VirtualEnclavePatchModel): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : virtualEnclavePatchPropertiesSerializer(item["properties"]),
    identity: !item["identity"]
      ? item["identity"]
      : managedServiceIdentitySerializer(item["identity"]),
    tags: item["tags"],
  };
}

/** Virtual Enclave Patchable Properties */
export interface VirtualEnclavePatchProperties {
  /** Deploy Bastion service (True or False). */
  bastionEnabled?: boolean;
  /** Specifies whether resources in the workload resource group(s) are visible through standard RBAC */
  workloadResourceVisibility?: ResourceVisibilityMode;
  /** Controls whether standard Azure RBAC role inheritance applies to the workload resource group(s) */
  rbacInheritance?: RbacInheritanceMode;
  /** Enclave role assignments */
  enclaveRoleAssignments?: RoleAssignmentItem[];
  /** Workload role assignments */
  workloadRoleAssignments?: RoleAssignmentItem[];
  /** Enclave specific policies */
  governedServiceList?: GovernedServiceItem[];
  /** Customer-requested address spaces for the enclave. Supports multiple entries. Each entry specifies a prefixLength for the RP to allocate, or a custom addressSpace CIDR. The RP returns these entries exactly as provided; allocated values are reported in computedAddressSpaces. */
  addressSpaces?: AddressSpaceEntry[];
  /** Subnet configurations for the enclave network. */
  subnetConfigurations?: SubnetConfiguration[];
  /** Ordered list of up to 20 unique IPv4 DNS server addresses. An empty list, or omitting the property on PUT, uses Azure-provided DNS. On PATCH, omitting the property leaves the current setting unchanged. */
  dnsServers?: string[];
  /** Enclave default settings. */
  enclaveDefaultSettings?: EnclaveDefaultSettingsPatchModel;
  /** Maintenance Mode configuration. */
  maintenanceModeConfiguration?: MaintenanceModeConfigurationPatchModel;
  /** DedicatedHub Resource ID. */
  dedicatedHubResourceId?: string;
  /** Approval requirements for various actions on the enclave's resources. */
  approvalSettings?: VirtualEnclaveApprovalSettingsPatchProperties;
  /** Virtual Enclave Monitoring Settings for diagnostic and virtual network flow logs */
  monitoringSettings?: MonitoringSettingsPatchModel;
}

export function virtualEnclavePatchPropertiesSerializer(item: VirtualEnclavePatchProperties): any {
  return {
    bastionEnabled: item["bastionEnabled"],
    workloadResourceVisibility: item["workloadResourceVisibility"],
    rbacInheritance: item["rbacInheritance"],
    enclaveRoleAssignments: !item["enclaveRoleAssignments"]
      ? item["enclaveRoleAssignments"]
      : roleAssignmentItemArraySerializer(item["enclaveRoleAssignments"]),
    workloadRoleAssignments: !item["workloadRoleAssignments"]
      ? item["workloadRoleAssignments"]
      : roleAssignmentItemArraySerializer(item["workloadRoleAssignments"]),
    governedServiceList: !item["governedServiceList"]
      ? item["governedServiceList"]
      : governedServiceItemArraySerializer(item["governedServiceList"]),
    addressSpaces: !item["addressSpaces"]
      ? item["addressSpaces"]
      : addressSpaceEntryArraySerializer(item["addressSpaces"]),
    subnetConfigurations: !item["subnetConfigurations"]
      ? item["subnetConfigurations"]
      : subnetConfigurationArraySerializer(item["subnetConfigurations"]),
    dnsServers: !item["dnsServers"]
      ? item["dnsServers"]
      : item["dnsServers"].map((p: any) => {
          return p;
        }),
    enclaveDefaultSettings: !item["enclaveDefaultSettings"]
      ? item["enclaveDefaultSettings"]
      : enclaveDefaultSettingsPatchModelSerializer(item["enclaveDefaultSettings"]),
    maintenanceModeConfiguration: !item["maintenanceModeConfiguration"]
      ? item["maintenanceModeConfiguration"]
      : maintenanceModeConfigurationPatchModelSerializer(item["maintenanceModeConfiguration"]),
    dedicatedHubResourceId: item["dedicatedHubResourceId"],
    approvalSettings: !item["approvalSettings"]
      ? item["approvalSettings"]
      : virtualEnclaveApprovalSettingsPatchPropertiesSerializer(item["approvalSettings"]),
    monitoringSettings: !item["monitoringSettings"]
      ? item["monitoringSettings"]
      : monitoringSettingsPatchModelSerializer(item["monitoringSettings"]),
  };
}

/** Virtual Enclave Default Settings */
export interface EnclaveDefaultSettingsPatchModel {
  /** Diagnostic Destination. */
  diagnosticDestination?: DiagnosticDestination;
}

export function enclaveDefaultSettingsPatchModelSerializer(
  item: EnclaveDefaultSettingsPatchModel,
): any {
  return { diagnosticDestination: item["diagnosticDestination"] };
}

/** Maintenance Mode Patch Model */
export interface MaintenanceModeConfigurationPatchModel {
  /** Current mode of Maintenance Mode Configuration */
  mode: MaintenanceModeConfigurationModelMode;
  /** The user, group or service principal object affected by Maintenance Mode */
  principals?: Principal[];
  /** Justification for entering or exiting Maintenance Mode */
  justification?: MaintenanceModeConfigurationModelJustification;
}

export function maintenanceModeConfigurationPatchModelSerializer(
  item: MaintenanceModeConfigurationPatchModel,
): any {
  return {
    mode: item["mode"],
    principals: !item["principals"]
      ? item["principals"]
      : principalArraySerializer(item["principals"]),
    justification: item["justification"],
  };
}

/** Virtual Enclave ApprovalSettings Patch Properties */
export interface VirtualEnclaveApprovalSettingsPatchProperties {
  /** Approval configuration for enclave endpoint updates. */
  enclaveEndpointUpdate?: ApprovalSettingConfiguration;
  /** Approval configuration for connection creation. */
  connectionCreation?: ApprovalSettingConfiguration;
  /** Approval configuration for connection updates. */
  connectionUpdate?: ApprovalSettingConfiguration;
  /** Approval configuration for enclave maintenance mode. */
  enclaveMaintenanceMode?: ApprovalSettingConfiguration;
}

export function virtualEnclaveApprovalSettingsPatchPropertiesSerializer(
  item: VirtualEnclaveApprovalSettingsPatchProperties,
): any {
  return {
    enclaveEndpointUpdate: !item["enclaveEndpointUpdate"]
      ? item["enclaveEndpointUpdate"]
      : approvalSettingConfigurationSerializer(item["enclaveEndpointUpdate"]),
    connectionCreation: !item["connectionCreation"]
      ? item["connectionCreation"]
      : approvalSettingConfigurationSerializer(item["connectionCreation"]),
    connectionUpdate: !item["connectionUpdate"]
      ? item["connectionUpdate"]
      : approvalSettingConfigurationSerializer(item["connectionUpdate"]),
    enclaveMaintenanceMode: !item["enclaveMaintenanceMode"]
      ? item["enclaveMaintenanceMode"]
      : approvalSettingConfigurationSerializer(item["enclaveMaintenanceMode"]),
  };
}

/** Monitoring Settings Patch Model */
export interface MonitoringSettingsPatchModel {
  /** Log Analytics workspace destinations where diagnostic logs will be stored. */
  diagnosticDestinations?: MonitoringDestinationPatchModel[];
  /** Log Analytics workspace destination where virtual network flow logs will be stored. */
  flowLogDestination?: MonitoringDestinationPatchModel;
}

export function monitoringSettingsPatchModelSerializer(item: MonitoringSettingsPatchModel): any {
  return {
    diagnosticDestinations: !item["diagnosticDestinations"]
      ? item["diagnosticDestinations"]
      : monitoringDestinationPatchModelArraySerializer(item["diagnosticDestinations"]),
    flowLogDestination: !item["flowLogDestination"]
      ? item["flowLogDestination"]
      : monitoringDestinationPatchModelSerializer(item["flowLogDestination"]),
  };
}

export function monitoringDestinationPatchModelArraySerializer(
  result: Array<MonitoringDestinationPatchModel>,
): any[] {
  return result.map((item) => {
    return monitoringDestinationPatchModelSerializer(item);
  });
}

/** Monitoring Destination Patch Model */
export interface MonitoringDestinationPatchModel {
  /** The type of monitoring workspace destination */
  destinationType: MonitoringDestinationType;
  /** Log analytics workspace resource ID for custom workspace */
  customWorkspaceResourceId?: string;
  /** Custom name for diagnostic settings */
  diagnosticSettingsName?: string;
}

export function monitoringDestinationPatchModelSerializer(
  item: MonitoringDestinationPatchModel,
): any {
  return {
    destinationType: item["destinationType"],
    customWorkspaceResourceId: item["customWorkspaceResourceId"],
    diagnosticSettingsName: item["diagnosticSettingsName"],
  };
}

/** The response of a EnclaveResource list operation. */
export interface _EnclaveResourceListResult {
  /** The EnclaveResource items on this page */
  value: EnclaveResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _enclaveResourceListResultDeserializer(item: any): _EnclaveResourceListResult {
  return {
    value: enclaveResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function enclaveResourceArraySerializer(result: Array<EnclaveResource>): any[] {
  return result.map((item) => {
    return enclaveResourceSerializer(item);
  });
}

export function enclaveResourceArrayDeserializer(result: Array<EnclaveResource>): any[] {
  return result.map((item) => {
    return enclaveResourceDeserializer(item);
  });
}

/** Request body for calling post-action */
export interface ApprovalCallbackRequest {
  /** Resource request action indicating action which needed to be performed upon calling approval-callback post action */
  resourceRequestAction: ApprovalCallbackRequestResourceRequestAction;
  /** Approval status indicating 'Approved' or 'Rejected' */
  approvalStatus: ApprovalCallbackRequestApprovalStatus;
  /** Payload requested by client upon approval action */
  approvalCallbackPayload?: string;
}

export function approvalCallbackRequestSerializer(item: ApprovalCallbackRequest): any {
  return {
    resourceRequestAction: item["resourceRequestAction"],
    approvalStatus: item["approvalStatus"],
    approvalCallbackPayload: item["approvalCallbackPayload"],
  };
}

/** The resource action for an approval callback. */
export enum KnownApprovalCallbackRequestResourceRequestAction {
  /** Create the resource. */
  Create = "Create",
  /** Delete the resource. */
  Delete = "Delete",
  /** Update the resource. */
  Update = "Update",
  /** Reset the resource. */
  Reset = "Reset",
}

/**
 * The resource action for an approval callback. \
 * {@link KnownApprovalCallbackRequestResourceRequestAction} can be used interchangeably with ApprovalCallbackRequestResourceRequestAction,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Create**: Create the resource. \
 * **Delete**: Delete the resource. \
 * **Update**: Update the resource. \
 * **Reset**: Reset the resource.
 */
export type ApprovalCallbackRequestResourceRequestAction = string;

/** The approval status for an approval callback request. */
export enum KnownApprovalCallbackRequestApprovalStatus {
  /** The request is approved. */
  Approved = "Approved",
  /** The request is rejected. */
  Rejected = "Rejected",
}

/**
 * The approval status for an approval callback request. \
 * {@link KnownApprovalCallbackRequestApprovalStatus} can be used interchangeably with ApprovalCallbackRequestApprovalStatus,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Approved**: The request is approved. \
 * **Rejected**: The request is rejected.
 */
export type ApprovalCallbackRequestApprovalStatus = string;

/** Response body after handling of approvalCallbackRequest */
export interface ApprovalActionResponse {
  /** Confirmation message indicating the result of the operation. */
  message: string;
}

export function approvalActionResponseDeserializer(item: any): ApprovalActionResponse {
  return {
    message: item["message"],
  };
}

/** Request body for calling post-action */
export interface ApprovalDeletionCallbackRequest {
  /** Resource request action indicating action which needed to be performed upon calling approval-deletion-callback post action */
  resourceRequestAction: ApprovalDeletionCallbackRequestResourceRequestAction;
}

export function approvalDeletionCallbackRequestSerializer(
  item: ApprovalDeletionCallbackRequest,
): any {
  return { resourceRequestAction: item["resourceRequestAction"] };
}

/** The resource action for an approval deletion callback. */
export enum KnownApprovalDeletionCallbackRequestResourceRequestAction {
  /** Create the resource. */
  Create = "Create",
  /** Delete the resource. */
  Delete = "Delete",
  /** Update the resource. */
  Update = "Update",
}

/**
 * The resource action for an approval deletion callback. \
 * {@link KnownApprovalDeletionCallbackRequestResourceRequestAction} can be used interchangeably with ApprovalDeletionCallbackRequestResourceRequestAction,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Create**: Create the resource. \
 * **Delete**: Delete the resource. \
 * **Update**: Update the resource.
 */
export type ApprovalDeletionCallbackRequestResourceRequestAction = string;

/** Community Model Resource */
export interface CommunityResource extends TrackedResource {
  /** The resource-specific properties for this resource. */
  properties?: CommunityProperties;
  /** The managed service identities assigned to this resource. */
  identity?: ManagedServiceIdentity;
}

export function communityResourceSerializer(item: CommunityResource): any {
  return {
    tags: item["tags"],
    location: item["location"],
    properties: !item["properties"]
      ? item["properties"]
      : communityPropertiesSerializer(item["properties"]),
    identity: !item["identity"]
      ? item["identity"]
      : managedServiceIdentitySerializer(item["identity"]),
  };
}

export function communityResourceDeserializer(item: any): CommunityResource {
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
    properties: !item["properties"]
      ? item["properties"]
      : communityPropertiesDeserializer(item["properties"]),
    identity: !item["identity"]
      ? item["identity"]
      : managedServiceIdentityDeserializer(item["identity"]),
  };
}

/** Community Resource Properties */
export interface CommunityProperties {
  /** Address Space. */
  addressSpace?: string;
  /** DNS Servers. */
  dnsServers?: string[];
  /** Provisioning State. */
  readonly provisioningState?: ProvisioningState;
  /** List of resource ids created by communities. */
  readonly resourceCollection?: string[];
  /** Managed resource group name. */
  readonly managedResourceGroupName?: string;
  /** Managed On Behalf Of Configuration. */
  readonly managedOnBehalfOfConfiguration?: ManagedOnBehalfOfConfiguration;
  /** List of services governed by a community. */
  governedServiceList?: GovernedServiceItem[];
  /** Policy override setting for the community. Specifies whether to apply enclave-specific policies or disable policy enforcement. */
  policyOverride?: CommunityPropertiesPolicyOverride;
  /** Community role assignments */
  communityRoleAssignments?: RoleAssignmentItem[];
  /** SKU of the community's Azure Firewall (Basic, Standard, Premium). Standard is the default */
  firewallSku?: FirewallSKU;
  /** Desired enforcement mode for the subscription-scoped subnet join deny policy. Defaults to 'Deny' on api-version 2026-10-01-preview and later. */
  subnetJoinPolicyMode?: SubnetJoinPolicyMode;
  /** Granular approval requirements for various actions on the community's resources. */
  granularApprovalSettings?: ApprovalSettings;
  /** Maintenance Mode configuration. */
  maintenanceModeConfiguration?: MaintenanceModeConfigurationModel;
  /** DedicatedHub List. */
  readonly dedicatedHubList?: DedicatedHubResource[];
  /** Community Monitoring Settings for diagnostic and virtual network flow logs */
  monitoringSettings?: MonitoringSettingsModel;
  /** Address spaces list */
  addressSpaces?: string[];
}

export function communityPropertiesSerializer(item: CommunityProperties): any {
  return {
    addressSpace: item["addressSpace"],
    dnsServers: !item["dnsServers"]
      ? item["dnsServers"]
      : item["dnsServers"].map((p: any) => {
          return p;
        }),
    governedServiceList: !item["governedServiceList"]
      ? item["governedServiceList"]
      : governedServiceItemArraySerializer(item["governedServiceList"]),
    policyOverride: item["policyOverride"],
    communityRoleAssignments: !item["communityRoleAssignments"]
      ? item["communityRoleAssignments"]
      : roleAssignmentItemArraySerializer(item["communityRoleAssignments"]),
    firewallSku: item["firewallSku"],
    subnetJoinPolicyMode: item["subnetJoinPolicyMode"],
    approvalSettings: !item["granularApprovalSettings"]
      ? item["granularApprovalSettings"]
      : approvalSettingsSerializer(item["granularApprovalSettings"]),
    maintenanceModeConfiguration: !item["maintenanceModeConfiguration"]
      ? item["maintenanceModeConfiguration"]
      : maintenanceModeConfigurationModelSerializer(item["maintenanceModeConfiguration"]),
    monitoringSettings: !item["monitoringSettings"]
      ? item["monitoringSettings"]
      : monitoringSettingsModelSerializer(item["monitoringSettings"]),
    addressSpaces: !item["addressSpaces"]
      ? item["addressSpaces"]
      : item["addressSpaces"].map((p: any) => {
          return p;
        }),
  };
}

export function communityPropertiesDeserializer(item: any): CommunityProperties {
  return {
    addressSpace: item["addressSpace"],
    dnsServers: !item["dnsServers"]
      ? item["dnsServers"]
      : item["dnsServers"].map((p: any) => {
          return p;
        }),
    provisioningState: item["provisioningState"],
    resourceCollection: !item["resourceCollection"]
      ? item["resourceCollection"]
      : item["resourceCollection"].map((p: any) => {
          return p;
        }),
    managedResourceGroupName: item["managedResourceGroupName"],
    managedOnBehalfOfConfiguration: !item["managedOnBehalfOfConfiguration"]
      ? item["managedOnBehalfOfConfiguration"]
      : managedOnBehalfOfConfigurationDeserializer(item["managedOnBehalfOfConfiguration"]),
    governedServiceList: !item["governedServiceList"]
      ? item["governedServiceList"]
      : governedServiceItemArrayDeserializer(item["governedServiceList"]),
    policyOverride: item["policyOverride"],
    communityRoleAssignments: !item["communityRoleAssignments"]
      ? item["communityRoleAssignments"]
      : roleAssignmentItemArrayDeserializer(item["communityRoleAssignments"]),
    firewallSku: item["firewallSku"],
    subnetJoinPolicyMode: item["subnetJoinPolicyMode"],
    granularApprovalSettings: !item["approvalSettings"]
      ? item["approvalSettings"]
      : approvalSettingsDeserializer(item["approvalSettings"]),
    maintenanceModeConfiguration: !item["maintenanceModeConfiguration"]
      ? item["maintenanceModeConfiguration"]
      : maintenanceModeConfigurationModelDeserializer(item["maintenanceModeConfiguration"]),
    dedicatedHubList: !item["dedicatedHubList"]
      ? item["dedicatedHubList"]
      : dedicatedHubResourceArrayDeserializer(item["dedicatedHubList"]),
    monitoringSettings: !item["monitoringSettings"]
      ? item["monitoringSettings"]
      : monitoringSettingsModelDeserializer(item["monitoringSettings"]),
    addressSpaces: !item["addressSpaces"]
      ? item["addressSpaces"]
      : item["addressSpaces"].map((p: any) => {
          return p;
        }),
  };
}

/** The policy override setting for a community. */
export enum KnownCommunityPropertiesPolicyOverride {
  /** Apply enclave-specific policies. */
  Enclave = "Enclave",
  /** Do not apply a policy override. */
  None = "None",
}

/**
 * The policy override setting for a community. \
 * {@link KnownCommunityPropertiesPolicyOverride} can be used interchangeably with CommunityPropertiesPolicyOverride,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Enclave**: Apply enclave-specific policies. \
 * **None**: Do not apply a policy override.
 */
export type CommunityPropertiesPolicyOverride = string;

/** Azure Firewall SKU */
export enum KnownFirewallSKU {
  /** FirewallSKU Basic */
  Basic = "Basic",
  /** FirwallSKU Standard */
  Standard = "Standard",
  /** FirewallSKU Premium */
  Premium = "Premium",
}

/**
 * Azure Firewall SKU \
 * {@link KnownFirewallSKU} can be used interchangeably with FirewallSKU,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Basic**: FirewallSKU Basic \
 * **Standard**: FirwallSKU Standard \
 * **Premium**: FirewallSKU Premium
 */
export type FirewallSKU = string;

/** Desired enforcement mode for the subnet join deny policy. */
export enum KnownSubnetJoinPolicyMode {
  /** Deny all subnet joins from resource groups not in the approved workload set. Secure-by-default on new API versions. */
  Deny = "Deny",
  /** Log non-compliant joins without blocking. Use during rollout review or when deny cannot yet be enabled. */
  Audit = "Audit",
}

/**
 * Desired enforcement mode for the subnet join deny policy. \
 * {@link KnownSubnetJoinPolicyMode} can be used interchangeably with SubnetJoinPolicyMode,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Deny**: Deny all subnet joins from resource groups not in the approved workload set. Secure-by-default on new API versions. \
 * **Audit**: Log non-compliant joins without blocking. Use during rollout review or when deny cannot yet be enabled.
 */
export type SubnetJoinPolicyMode = string;

/** Granular ApprovalSettings Properties for 2025-11-01-preview and later versions */
export interface ApprovalSettings {
  /** Approval configuration for community endpoint updates. */
  communityEndpointUpdate?: ApprovalSettingConfiguration;
  /** Approval configuration for enclave endpoint updates. */
  enclaveEndpointUpdate?: ApprovalSettingConfiguration;
  /** Approval configuration for enclave creation. */
  enclaveCreation?: ApprovalSettingConfiguration;
  /** Approval configuration for connection creation. */
  connectionCreation?: ApprovalSettingConfiguration;
  /** Approval configuration for connection updates. */
  connectionUpdate?: ApprovalSettingConfiguration;
  /** Approval configuration for community maintenance mode. */
  communityMaintenanceMode?: ApprovalSettingConfiguration;
  /** Approval configuration for enclave maintenance mode. */
  enclaveMaintenanceMode?: ApprovalSettingConfiguration;
}

export function approvalSettingsSerializer(item: ApprovalSettings): any {
  return {
    communityEndpointUpdate: !item["communityEndpointUpdate"]
      ? item["communityEndpointUpdate"]
      : approvalSettingConfigurationSerializer(item["communityEndpointUpdate"]),
    enclaveEndpointUpdate: !item["enclaveEndpointUpdate"]
      ? item["enclaveEndpointUpdate"]
      : approvalSettingConfigurationSerializer(item["enclaveEndpointUpdate"]),
    enclaveCreation: !item["enclaveCreation"]
      ? item["enclaveCreation"]
      : approvalSettingConfigurationSerializer(item["enclaveCreation"]),
    connectionCreation: !item["connectionCreation"]
      ? item["connectionCreation"]
      : approvalSettingConfigurationSerializer(item["connectionCreation"]),
    connectionUpdate: !item["connectionUpdate"]
      ? item["connectionUpdate"]
      : approvalSettingConfigurationSerializer(item["connectionUpdate"]),
    communityMaintenanceMode: !item["communityMaintenanceMode"]
      ? item["communityMaintenanceMode"]
      : approvalSettingConfigurationSerializer(item["communityMaintenanceMode"]),
    enclaveMaintenanceMode: !item["enclaveMaintenanceMode"]
      ? item["enclaveMaintenanceMode"]
      : approvalSettingConfigurationSerializer(item["enclaveMaintenanceMode"]),
  };
}

export function approvalSettingsDeserializer(item: any): ApprovalSettings {
  return {
    communityEndpointUpdate: !item["communityEndpointUpdate"]
      ? item["communityEndpointUpdate"]
      : approvalSettingConfigurationDeserializer(item["communityEndpointUpdate"]),
    enclaveEndpointUpdate: !item["enclaveEndpointUpdate"]
      ? item["enclaveEndpointUpdate"]
      : approvalSettingConfigurationDeserializer(item["enclaveEndpointUpdate"]),
    enclaveCreation: !item["enclaveCreation"]
      ? item["enclaveCreation"]
      : approvalSettingConfigurationDeserializer(item["enclaveCreation"]),
    connectionCreation: !item["connectionCreation"]
      ? item["connectionCreation"]
      : approvalSettingConfigurationDeserializer(item["connectionCreation"]),
    connectionUpdate: !item["connectionUpdate"]
      ? item["connectionUpdate"]
      : approvalSettingConfigurationDeserializer(item["connectionUpdate"]),
    communityMaintenanceMode: !item["communityMaintenanceMode"]
      ? item["communityMaintenanceMode"]
      : approvalSettingConfigurationDeserializer(item["communityMaintenanceMode"]),
    enclaveMaintenanceMode: !item["enclaveMaintenanceMode"]
      ? item["enclaveMaintenanceMode"]
      : approvalSettingConfigurationDeserializer(item["enclaveMaintenanceMode"]),
  };
}

export function dedicatedHubResourceArraySerializer(result: Array<DedicatedHubResource>): any[] {
  return result.map((item) => {
    return dedicatedHubResourceSerializer(item);
  });
}

export function dedicatedHubResourceArrayDeserializer(result: Array<DedicatedHubResource>): any[] {
  return result.map((item) => {
    return dedicatedHubResourceDeserializer(item);
  });
}

/** DedicatedHub Model Resource */
export interface DedicatedHubResource extends TrackedResource {
  /** The resource-specific properties for this resource. */
  properties?: DedicatedHubProperties;
}

export function dedicatedHubResourceSerializer(item: DedicatedHubResource): any {
  return {
    tags: item["tags"],
    location: item["location"],
    properties: !item["properties"]
      ? item["properties"]
      : dedicatedHubPropertiesSerializer(item["properties"]),
  };
}

export function dedicatedHubResourceDeserializer(item: any): DedicatedHubResource {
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
    properties: !item["properties"]
      ? item["properties"]
      : dedicatedHubPropertiesDeserializer(item["properties"]),
  };
}

/** Describes the properties of a Dedicated Hub. */
export interface DedicatedHubProperties {
  /** Virtual Hub Resource ID */
  readonly vHubResourceId?: string;
  /** Firewall Resource ID */
  readonly firewallResourceId?: string;
  /** Firewall Policy Resource ID */
  readonly firewallPolicyResourceId?: string;
  /** Designation of hub resource allocation (Pooled or Reserved) */
  designation?: Designation;
  /** The status of the last operation. */
  readonly provisioningState?: ProvisioningState;
}

export function dedicatedHubPropertiesSerializer(item: DedicatedHubProperties): any {
  return { designation: item["designation"] };
}

export function dedicatedHubPropertiesDeserializer(item: any): DedicatedHubProperties {
  return {
    vHubResourceId: item["vHubResourceId"],
    firewallResourceId: item["firewallResourceId"],
    firewallPolicyResourceId: item["firewallPolicyResourceId"],
    designation: item["designation"],
    provisioningState: item["provisioningState"],
  };
}

/** Specifies the designation of the dedicated hub. */
export enum KnownDesignation {
  /** Designation Type Pooled */
  Pooled = "Pooled",
  /** Designation Type Reserved */
  Reserved = "Reserved",
}

/**
 * Specifies the designation of the dedicated hub. \
 * {@link KnownDesignation} can be used interchangeably with Designation,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Pooled**: Designation Type Pooled \
 * **Reserved**: Designation Type Reserved
 */
export type Designation = string;

/** Community Patch Resource */
export interface CommunityPatchModel {
  /** Community Patch properties */
  properties?: CommunityPatchProperties;
  /** Resource tags. */
  tags?: Record<string, string>;
  /** The managed service identities assigned to this resource. */
  identity?: ManagedServiceIdentity;
}

export function communityPatchModelSerializer(item: CommunityPatchModel): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : communityPatchPropertiesSerializer(item["properties"]),
    tags: item["tags"],
    identity: !item["identity"]
      ? item["identity"]
      : managedServiceIdentitySerializer(item["identity"]),
  };
}

/** Community Resource Properties without default values */
export interface CommunityPatchProperties {
  /** DNS Servers. */
  dnsServers?: string[];
  /** List of services governed by a community. */
  governedServiceList?: GovernedServiceItem[];
  /** Policy override setting for the community. Specifies whether to apply enclave-specific policies or disable policy enforcement. */
  policyOverride?: CommunityPropertiesPolicyOverride;
  /** Community role assignments */
  communityRoleAssignments?: RoleAssignmentItem[];
  /** SKU of the community's Azure Firewall (Basic, Standard, Premium). Standard is the default */
  firewallSku?: FirewallSKU;
  /** Desired enforcement mode for the subscription-scoped subnet join deny policy. Defaults to 'Deny' on api-version 2026-10-01-preview and later. */
  subnetJoinPolicyMode?: SubnetJoinPolicyMode;
  /** Granular approval requirements for various actions on the community's resources. */
  granularApprovalSettings?: ApprovalSettingsPatchProperties;
  /** Maintenance Mode configuration. */
  maintenanceModeConfiguration?: MaintenanceModeConfigurationPatchModel;
  /** Community Monitoring Settings for diagnostic and virtual network flow logs */
  monitoringSettings?: MonitoringSettingsPatchModel;
  /** Address spaces list */
  addressSpaces?: string[];
}

export function communityPatchPropertiesSerializer(item: CommunityPatchProperties): any {
  return {
    dnsServers: !item["dnsServers"]
      ? item["dnsServers"]
      : item["dnsServers"].map((p: any) => {
          return p;
        }),
    governedServiceList: !item["governedServiceList"]
      ? item["governedServiceList"]
      : governedServiceItemArraySerializer(item["governedServiceList"]),
    policyOverride: item["policyOverride"],
    communityRoleAssignments: !item["communityRoleAssignments"]
      ? item["communityRoleAssignments"]
      : roleAssignmentItemArraySerializer(item["communityRoleAssignments"]),
    firewallSku: item["firewallSku"],
    subnetJoinPolicyMode: item["subnetJoinPolicyMode"],
    approvalSettings: !item["granularApprovalSettings"]
      ? item["granularApprovalSettings"]
      : approvalSettingsPatchPropertiesSerializer(item["granularApprovalSettings"]),
    maintenanceModeConfiguration: !item["maintenanceModeConfiguration"]
      ? item["maintenanceModeConfiguration"]
      : maintenanceModeConfigurationPatchModelSerializer(item["maintenanceModeConfiguration"]),
    monitoringSettings: !item["monitoringSettings"]
      ? item["monitoringSettings"]
      : monitoringSettingsPatchModelSerializer(item["monitoringSettings"]),
    addressSpaces: !item["addressSpaces"]
      ? item["addressSpaces"]
      : item["addressSpaces"].map((p: any) => {
          return p;
        }),
  };
}

/** Granular ApprovalSettings Patch Properties */
export interface ApprovalSettingsPatchProperties {
  /** Approval configuration for community endpoint updates. */
  communityEndpointUpdate?: ApprovalSettingConfiguration;
  /** Approval configuration for enclave endpoint updates. */
  enclaveEndpointUpdate?: ApprovalSettingConfiguration;
  /** Approval configuration for enclave creation. */
  enclaveCreation?: ApprovalSettingConfiguration;
  /** Approval configuration for connection creation. */
  connectionCreation?: ApprovalSettingConfiguration;
  /** Approval configuration for connection updates. */
  connectionUpdate?: ApprovalSettingConfiguration;
  /** Approval configuration for community maintenance mode. */
  communityMaintenanceMode?: ApprovalSettingConfiguration;
  /** Approval configuration for enclave maintenance mode. */
  enclaveMaintenanceMode?: ApprovalSettingConfiguration;
}

export function approvalSettingsPatchPropertiesSerializer(
  item: ApprovalSettingsPatchProperties,
): any {
  return {
    communityEndpointUpdate: !item["communityEndpointUpdate"]
      ? item["communityEndpointUpdate"]
      : approvalSettingConfigurationSerializer(item["communityEndpointUpdate"]),
    enclaveEndpointUpdate: !item["enclaveEndpointUpdate"]
      ? item["enclaveEndpointUpdate"]
      : approvalSettingConfigurationSerializer(item["enclaveEndpointUpdate"]),
    enclaveCreation: !item["enclaveCreation"]
      ? item["enclaveCreation"]
      : approvalSettingConfigurationSerializer(item["enclaveCreation"]),
    connectionCreation: !item["connectionCreation"]
      ? item["connectionCreation"]
      : approvalSettingConfigurationSerializer(item["connectionCreation"]),
    connectionUpdate: !item["connectionUpdate"]
      ? item["connectionUpdate"]
      : approvalSettingConfigurationSerializer(item["connectionUpdate"]),
    communityMaintenanceMode: !item["communityMaintenanceMode"]
      ? item["communityMaintenanceMode"]
      : approvalSettingConfigurationSerializer(item["communityMaintenanceMode"]),
    enclaveMaintenanceMode: !item["enclaveMaintenanceMode"]
      ? item["enclaveMaintenanceMode"]
      : approvalSettingConfigurationSerializer(item["enclaveMaintenanceMode"]),
  };
}

/** The response of a CommunityResource list operation. */
export interface _CommunityResourceListResult {
  /** The CommunityResource items on this page */
  value: CommunityResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _communityResourceListResultDeserializer(item: any): _CommunityResourceListResult {
  return {
    value: communityResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function communityResourceArraySerializer(result: Array<CommunityResource>): any[] {
  return result.map((item) => {
    return communityResourceSerializer(item);
  });
}

export function communityResourceArrayDeserializer(result: Array<CommunityResource>): any[] {
  return result.map((item) => {
    return communityResourceDeserializer(item);
  });
}

/** Request to the action call to check address space availability. */
export interface CheckAddressSpaceAvailabilityRequest {
  /** Resource Id of the Community */
  communityResourceId: string;
  /** CIDR prefix length (e.g., 22, 23, 24). Determines the size of the address space to check. */
  prefixLength?: number;
  /** Specific CIDR address space to check availability for. If omitted, RP checks for any available space of the given prefixLength. */
  addressSpace?: string;
}

export function checkAddressSpaceAvailabilityRequestSerializer(
  item: CheckAddressSpaceAvailabilityRequest,
): any {
  return {
    communityResourceId: item["communityResourceId"],
    prefixLength: item["prefixLength"],
    addressSpace: item["addressSpace"],
  };
}

/** Response of availability of the requested address space. */
export interface CheckAddressSpaceAvailabilityResponse {
  /** Boolean representing whether the address space is available. */
  value: boolean;
}

export function checkAddressSpaceAvailabilityResponseDeserializer(
  item: any,
): CheckAddressSpaceAvailabilityResponse {
  return {
    value: item["value"],
  };
}

/** TransitHub Model Resource */
export interface TransitHubResource extends TrackedResource {
  /** The resource-specific properties for this resource. */
  properties?: TransitHubProperties;
}

export function transitHubResourceSerializer(item: TransitHubResource): any {
  return {
    tags: item["tags"],
    location: item["location"],
    properties: !item["properties"]
      ? item["properties"]
      : transitHubPropertiesSerializer(item["properties"]),
  };
}

export function transitHubResourceDeserializer(item: any): TransitHubResource {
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
    properties: !item["properties"]
      ? item["properties"]
      : transitHubPropertiesDeserializer(item["properties"]),
  };
}

/** Describes the properties of an Transit Hub. */
export interface TransitHubProperties {
  /** The status of the last operation. */
  readonly provisioningState?: ProvisioningState;
  /** The state of the transitHub. */
  state?: TransitHubState;
  /** The TransitOption of the transitHub. */
  transitOption?: TransitOption;
  /** List of resource ids modified by transitHubs. */
  readonly resourceCollection?: string[];
  /** Specifies the security provider for the transit hub. */
  securityProvider?: SecurityProvider;
}

export function transitHubPropertiesSerializer(item: TransitHubProperties): any {
  return {
    state: item["state"],
    transitOption: !item["transitOption"]
      ? item["transitOption"]
      : transitOptionSerializer(item["transitOption"]),
    securityProvider: item["securityProvider"],
  };
}

export function transitHubPropertiesDeserializer(item: any): TransitHubProperties {
  return {
    provisioningState: item["provisioningState"],
    state: item["state"],
    transitOption: !item["transitOption"]
      ? item["transitOption"]
      : transitOptionDeserializer(item["transitOption"]),
    resourceCollection: !item["resourceCollection"]
      ? item["resourceCollection"]
      : item["resourceCollection"].map((p: any) => {
          return p;
        }),
    securityProvider: item["securityProvider"],
  };
}

/** Specifies the state of the transitHub. */
export enum KnownTransitHubState {
  /** TransitHubState Type PendingApproval */
  PendingApproval = "PendingApproval",
  /** TransitHubState Type Approved */
  Approved = "Approved",
  /** TransitHubState Type PendingUpdate */
  PendingUpdate = "PendingUpdate",
  /** TransitHubState Type Active */
  Active = "Active",
  /** TransitHubState Type Failed */
  Failed = "Failed",
}

/**
 * Specifies the state of the transitHub. \
 * {@link KnownTransitHubState} can be used interchangeably with TransitHubState,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **PendingApproval**: TransitHubState Type PendingApproval \
 * **Approved**: TransitHubState Type Approved \
 * **PendingUpdate**: TransitHubState Type PendingUpdate \
 * **Active**: TransitHubState Type Active \
 * **Failed**: TransitHubState Type Failed
 */
export type TransitHubState = string;

/** TransitOption Properties */
export interface TransitOption {
  /** Transit Option Type. */
  type?: TransitOptionType;
  /** Transit Option Params */
  params?: TransitOptionParams;
}

export function transitOptionSerializer(item: TransitOption): any {
  return {
    type: item["type"],
    params: !item["params"] ? item["params"] : transitOptionParamsSerializer(item["params"]),
  };
}

export function transitOptionDeserializer(item: any): TransitOption {
  return {
    type: item["type"],
    params: !item["params"] ? item["params"] : transitOptionParamsDeserializer(item["params"]),
  };
}

/** Specifies the type of the transitOption. */
export enum KnownTransitOptionType {
  /** TransitOptionType ExpressRoute */
  ExpressRoute = "ExpressRoute",
  /** TransitOptionType Gateway */
  Gateway = "Gateway",
  /** TransitOptionType Peering */
  Peering = "Peering",
}

/**
 * Specifies the type of the transitOption. \
 * {@link KnownTransitOptionType} can be used interchangeably with TransitOptionType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **ExpressRoute**: TransitOptionType ExpressRoute \
 * **Gateway**: TransitOptionType Gateway \
 * **Peering**: TransitOptionType Peering
 */
export type TransitOptionType = string;

/** TransitOptionParams Properties */
export interface TransitOptionParams {
  /** Transit Option Params scaleUnits. */
  scaleUnits?: number;
  /** Transit Option Params remoteVirtualNetworkId. */
  remoteVirtualNetworkId?: string;
}

export function transitOptionParamsSerializer(item: TransitOptionParams): any {
  return { scaleUnits: item["scaleUnits"], remoteVirtualNetworkId: item["remoteVirtualNetworkId"] };
}

export function transitOptionParamsDeserializer(item: any): TransitOptionParams {
  return {
    scaleUnits: item["scaleUnits"],
    remoteVirtualNetworkId: item["remoteVirtualNetworkId"],
  };
}

/** Specifies the security provider for the transit hub. */
export enum KnownSecurityProvider {
  /** No security provider */
  None = "None",
  /** Azure Firewall security provider */
  AzureFirewall = "AzureFirewall",
}

/**
 * Specifies the security provider for the transit hub. \
 * {@link KnownSecurityProvider} can be used interchangeably with SecurityProvider,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **None**: No security provider \
 * **AzureFirewall**: Azure Firewall security provider
 */
export type SecurityProvider = string;

/** TH Patch Resource */
export interface TransitHubPatchModel {
  /** The TransitHub resource. */
  properties?: TransitHubPatchProperties;
  /** Resource tags. */
  tags?: Record<string, string>;
}

export function transitHubPatchModelSerializer(item: TransitHubPatchModel): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : transitHubPatchPropertiesSerializer(item["properties"]),
    tags: item["tags"],
  };
}

/** Transit Hub patchable Properties */
export interface TransitHubPatchProperties {
  /** The state of the transitHub. */
  state?: TransitHubState;
  /** The TransitOption of the transitHub. */
  transitOption?: TransitOption;
  /** Specifies the security provider for the transit hub. */
  securityProvider?: SecurityProvider;
}

export function transitHubPatchPropertiesSerializer(item: TransitHubPatchProperties): any {
  return {
    state: item["state"],
    transitOption: !item["transitOption"]
      ? item["transitOption"]
      : transitOptionSerializer(item["transitOption"]),
    securityProvider: item["securityProvider"],
  };
}

/** The response of a TransitHubResource list operation. */
export interface _TransitHubResourceListResult {
  /** The TransitHubResource items on this page */
  value: TransitHubResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _transitHubResourceListResultDeserializer(
  item: any,
): _TransitHubResourceListResult {
  return {
    value: transitHubResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function transitHubResourceArraySerializer(result: Array<TransitHubResource>): any[] {
  return result.map((item) => {
    return transitHubResourceSerializer(item);
  });
}

export function transitHubResourceArrayDeserializer(result: Array<TransitHubResource>): any[] {
  return result.map((item) => {
    return transitHubResourceDeserializer(item);
  });
}

/** EnclaveConnection Model Resource */
export interface EnclaveConnectionResource extends TrackedResource {
  /** The resource-specific properties for this resource. */
  properties?: EnclaveConnectionProperties;
}

export function enclaveConnectionResourceSerializer(item: EnclaveConnectionResource): any {
  return {
    tags: item["tags"],
    location: item["location"],
    properties: !item["properties"]
      ? item["properties"]
      : enclaveConnectionPropertiesSerializer(item["properties"]),
  };
}

export function enclaveConnectionResourceDeserializer(item: any): EnclaveConnectionResource {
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
    properties: !item["properties"]
      ? item["properties"]
      : enclaveConnectionPropertiesDeserializer(item["properties"]),
  };
}

/** Enclave Connection Resource properties */
export interface EnclaveConnectionProperties {
  /** The state of the enclaveConnection. */
  readonly state?: EnclaveConnectionState;
  /** Community Resource Id. */
  communityResourceId: string;
  /** Source Resource Id. */
  sourceResourceId: string;
  /** Source CIDR. */
  sourceCidr?: string;
  /** Destination Endpoint Resource Id. */
  destinationEndpointId: string;
  /** Provisioning State. */
  readonly provisioningState?: ProvisioningState;
  /** List of resource ids modified by enclave Connections. */
  readonly resourceCollection?: string[];
  /** Destination Endpoint supports automatic or manual updates. */
  readonly updateMode?: UpdateMode;
}

export function enclaveConnectionPropertiesSerializer(item: EnclaveConnectionProperties): any {
  return {
    communityResourceId: item["communityResourceId"],
    sourceResourceId: item["sourceResourceId"],
    sourceCidr: item["sourceCidr"],
    destinationEndpointId: item["destinationEndpointId"],
  };
}

export function enclaveConnectionPropertiesDeserializer(item: any): EnclaveConnectionProperties {
  return {
    state: item["state"],
    communityResourceId: item["communityResourceId"],
    sourceResourceId: item["sourceResourceId"],
    sourceCidr: item["sourceCidr"],
    destinationEndpointId: item["destinationEndpointId"],
    provisioningState: item["provisioningState"],
    resourceCollection: !item["resourceCollection"]
      ? item["resourceCollection"]
      : item["resourceCollection"].map((p: any) => {
          return p;
        }),
    updateMode: item["updateMode"],
  };
}

/** Specifies the state of the enclave connection. */
export enum KnownEnclaveConnectionState {
  /** EnclaveConnectionState Type Pending Approval */
  PendingApproval = "PendingApproval",
  /** EnclaveConnectionState Type Pending Update */
  PendingUpdate = "PendingUpdate",
  /** EnclaveConnectionState Type Approved */
  Approved = "Approved",
  /** EnclaveConnectionState Type Active */
  Active = "Active",
  /** EnclaveConnectionState Type Failed */
  Failed = "Failed",
  /** EnclaveConnectionState Type Connected */
  Connected = "Connected",
  /** EnclaveConnectionState Type Disconnected */
  Disconnected = "Disconnected",
  /** A topology reconciliation is applying NSG rule changes for this connection. */
  Reconciling = "Reconciling",
  /** Sticky health state after at least 3 consecutive non-full-success reconciliations. */
  Degraded = "Degraded",
}

/**
 * Specifies the state of the enclave connection. \
 * {@link KnownEnclaveConnectionState} can be used interchangeably with EnclaveConnectionState,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **PendingApproval**: EnclaveConnectionState Type Pending Approval \
 * **PendingUpdate**: EnclaveConnectionState Type Pending Update \
 * **Approved**: EnclaveConnectionState Type Approved \
 * **Active**: EnclaveConnectionState Type Active \
 * **Failed**: EnclaveConnectionState Type Failed \
 * **Connected**: EnclaveConnectionState Type Connected \
 * **Disconnected**: EnclaveConnectionState Type Disconnected \
 * **Reconciling**: A topology reconciliation is applying NSG rule changes for this connection. \
 * **Degraded**: Sticky health state after at least 3 consecutive non-full-success reconciliations.
 */
export type EnclaveConnectionState = string;

/** Update Mode */
export enum KnownUpdateMode {
  /** UpdateMode Type Automatic */
  Automatic = "Automatic",
  /** UpdateMode Type Manual */
  Manual = "Manual",
}

/**
 * Update Mode \
 * {@link KnownUpdateMode} can be used interchangeably with UpdateMode,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Automatic**: UpdateMode Type Automatic \
 * **Manual**: UpdateMode Type Manual
 */
export type UpdateMode = string;

/** Enclave Connection Patch Resource */
export interface EnclaveConnectionPatchModel {
  /** Enclave Connection Patch properties */
  properties?: EnclaveConnectionPatchProperties;
  /** Resource tags. */
  tags?: Record<string, string>;
}

export function enclaveConnectionPatchModelSerializer(item: EnclaveConnectionPatchModel): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : enclaveConnectionPatchPropertiesSerializer(item["properties"]),
    tags: item["tags"],
  };
}

/** Enclave Connection patchable Properties */
export interface EnclaveConnectionPatchProperties {
  /** Source CIDR. */
  sourceCidr?: string;
}

export function enclaveConnectionPatchPropertiesSerializer(
  item: EnclaveConnectionPatchProperties,
): any {
  return { sourceCidr: item["sourceCidr"] };
}

/** The response of a EnclaveConnectionResource list operation. */
export interface _EnclaveConnectionResourceListResult {
  /** The EnclaveConnectionResource items on this page */
  value: EnclaveConnectionResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _enclaveConnectionResourceListResultDeserializer(
  item: any,
): _EnclaveConnectionResourceListResult {
  return {
    value: enclaveConnectionResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function enclaveConnectionResourceArraySerializer(
  result: Array<EnclaveConnectionResource>,
): any[] {
  return result.map((item) => {
    return enclaveConnectionResourceSerializer(item);
  });
}

export function enclaveConnectionResourceArrayDeserializer(
  result: Array<EnclaveConnectionResource>,
): any[] {
  return result.map((item) => {
    return enclaveConnectionResourceDeserializer(item);
  });
}

/** EnclaveEndpoint Model Resource */
export interface EnclaveEndpointResource extends TrackedResource {
  /** The resource-specific properties for this resource. */
  properties?: EnclaveEndpointProperties;
}

export function enclaveEndpointResourceSerializer(item: EnclaveEndpointResource): any {
  return {
    tags: item["tags"],
    location: item["location"],
    properties: !item["properties"]
      ? item["properties"]
      : enclaveEndpointPropertiesSerializer(item["properties"]),
  };
}

export function enclaveEndpointResourceDeserializer(item: any): EnclaveEndpointResource {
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
    properties: !item["properties"]
      ? item["properties"]
      : enclaveEndpointPropertiesDeserializer(item["properties"]),
  };
}

/** Enclave Endpoint Resource properties */
export interface EnclaveEndpointProperties {
  /** Enclave Endpoint Rule Collection. */
  ruleCollection: EnclaveEndpointDestinationRule[];
  /** List of resource ids created by community endpoint. */
  readonly resourceCollection?: string[];
  /** Provisioning State. */
  readonly provisioningState?: ProvisioningState;
  /** Whether update mode is automatic or manual. */
  updateMode?: UpdateMode;
}

export function enclaveEndpointPropertiesSerializer(item: EnclaveEndpointProperties): any {
  return {
    ruleCollection: enclaveEndpointDestinationRuleArraySerializer(item["ruleCollection"]),
    updateMode: item["updateMode"],
  };
}

export function enclaveEndpointPropertiesDeserializer(item: any): EnclaveEndpointProperties {
  return {
    ruleCollection: enclaveEndpointDestinationRuleArrayDeserializer(item["ruleCollection"]),
    resourceCollection: !item["resourceCollection"]
      ? item["resourceCollection"]
      : item["resourceCollection"].map((p: any) => {
          return p;
        }),
    provisioningState: item["provisioningState"],
    updateMode: item["updateMode"],
  };
}

export function enclaveEndpointDestinationRuleArraySerializer(
  result: Array<EnclaveEndpointDestinationRule>,
): any[] {
  return result.map((item) => {
    return enclaveEndpointDestinationRuleSerializer(item);
  });
}

export function enclaveEndpointDestinationRuleArrayDeserializer(
  result: Array<EnclaveEndpointDestinationRule>,
): any[] {
  return result.map((item) => {
    return enclaveEndpointDestinationRuleDeserializer(item);
  });
}

/** Enclave Endpoint Rule Properties */
export interface EnclaveEndpointDestinationRule {
  /** Protocols. Options specified by Endpoint Protocol Enum. */
  protocols?: EnclaveEndpointProtocol[];
  /** Endpoint Rule Name. */
  endpointRuleName?: string;
  /** Destination address. Can include multiple CIDR/IP Addresses or fqdn tags or fqdns (for community endpoint) separated by commas. */
  destination?: string;
  /** Port. Can include multiple ports separated by commas or a range indicated by a hyphen. */
  ports?: string;
}

export function enclaveEndpointDestinationRuleSerializer(
  item: EnclaveEndpointDestinationRule,
): any {
  return {
    protocols: !item["protocols"]
      ? item["protocols"]
      : item["protocols"].map((p: any) => {
          return p;
        }),
    endpointRuleName: item["endpointRuleName"],
    destination: item["destination"],
    ports: item["ports"],
  };
}

export function enclaveEndpointDestinationRuleDeserializer(
  item: any,
): EnclaveEndpointDestinationRule {
  return {
    protocols: !item["protocols"]
      ? item["protocols"]
      : item["protocols"].map((p: any) => {
          return p;
        }),
    endpointRuleName: item["endpointRuleName"],
    destination: item["destination"],
    ports: item["ports"],
  };
}

/** Enclave Endpoint Protocol Enum */
export enum KnownEnclaveEndpointProtocol {
  /** EndpointProtocol Type ANY */
  ANY = "ANY",
  /** EndpointProtocol Type TCP */
  TCP = "TCP",
  /** EndpointProtocol Type UDP */
  UDP = "UDP",
  /** EndpointProtocol Type ICMP */
  Icmp = "ICMP",
  /** EndpointProtocol Type ESP */
  ESP = "ESP",
  /** EndpointProtocol Type AH */
  AH = "AH",
}

/**
 * Enclave Endpoint Protocol Enum \
 * {@link KnownEnclaveEndpointProtocol} can be used interchangeably with EnclaveEndpointProtocol,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **ANY**: EndpointProtocol Type ANY \
 * **TCP**: EndpointProtocol Type TCP \
 * **UDP**: EndpointProtocol Type UDP \
 * **ICMP**: EndpointProtocol Type ICMP \
 * **ESP**: EndpointProtocol Type ESP \
 * **AH**: EndpointProtocol Type AH
 */
export type EnclaveEndpointProtocol = string;

/** Enclave Endpoint Patch Resource */
export interface EnclaveEndpointPatchModel {
  /** Enclave Endpoint Patch properties */
  properties?: EnclaveEndpointPatchProperties;
  /** Resource tags. */
  tags?: Record<string, string>;
}

export function enclaveEndpointPatchModelSerializer(item: EnclaveEndpointPatchModel): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : enclaveEndpointPatchPropertiesSerializer(item["properties"]),
    tags: item["tags"],
  };
}

/** Enclave Endpoint patchable Properties */
export interface EnclaveEndpointPatchProperties {
  /** Enclave Endpoint Rule Collection. */
  ruleCollection: EnclaveEndpointDestinationRule[];
  /** Whether update mode is automatic or manual. */
  updateMode?: UpdateMode;
}

export function enclaveEndpointPatchPropertiesSerializer(
  item: EnclaveEndpointPatchProperties,
): any {
  return {
    ruleCollection: enclaveEndpointDestinationRuleArraySerializer(item["ruleCollection"]),
    updateMode: item["updateMode"],
  };
}

/** The response of a EnclaveEndpointResource list operation. */
export interface _EnclaveEndpointResourceListResult {
  /** The EnclaveEndpointResource items on this page */
  value: EnclaveEndpointResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _enclaveEndpointResourceListResultDeserializer(
  item: any,
): _EnclaveEndpointResourceListResult {
  return {
    value: enclaveEndpointResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function enclaveEndpointResourceArraySerializer(
  result: Array<EnclaveEndpointResource>,
): any[] {
  return result.map((item) => {
    return enclaveEndpointResourceSerializer(item);
  });
}

export function enclaveEndpointResourceArrayDeserializer(
  result: Array<EnclaveEndpointResource>,
): any[] {
  return result.map((item) => {
    return enclaveEndpointResourceDeserializer(item);
  });
}

/** CommunityEndpoint Model Resource */
export interface CommunityEndpointResource extends TrackedResource {
  /** The resource-specific properties for this resource. */
  properties?: CommunityEndpointProperties;
}

export function communityEndpointResourceSerializer(item: CommunityEndpointResource): any {
  return {
    tags: item["tags"],
    location: item["location"],
    properties: !item["properties"]
      ? item["properties"]
      : communityEndpointPropertiesSerializer(item["properties"]),
  };
}

export function communityEndpointResourceDeserializer(item: any): CommunityEndpointResource {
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
    properties: !item["properties"]
      ? item["properties"]
      : communityEndpointPropertiesDeserializer(item["properties"]),
  };
}

/** Community Endpoint Resource properties */
export interface CommunityEndpointProperties {
  /** Community Endpoint Rule Collection. */
  ruleCollection: CommunityEndpointDestinationRule[];
  /** List of resource ids created by community endpoint. */
  readonly resourceCollection?: string[];
  /** Provisioning State. */
  readonly provisioningState?: ProvisioningState;
  /** Whether update mode is automatic or manual. */
  updateMode?: UpdateMode;
  /** Array of ARM resource IDs of destination communities to synchronize this endpoint's rules to. The RP creates and manages the destination CEPs automatically within each community. Maximum 100 destinations per source endpoint. */
  syncTo?: string[];
  /** ARM resource ID of the source Community Endpoint that manages this endpoint's rules via synchronization. This property is read-only and set by the RP on destination CEPs created by the sync process. */
  readonly syncFrom?: string;
  /** The synchronization status of this Community Endpoint. Tracks sync state independently of provisioningState. */
  readonly syncStatus?: SyncStatus;
  /** Per-destination synchronization status. Only populated on source CEPs that have syncTo configured. */
  readonly syncDestinationStatuses?: SyncDestinationStatus[];
  /** Information about the principal who last configured or modified syncTo. Set by the RP and surfaced for audit transparency. */
  readonly syncPerformedBy?: SyncPerformedBy;
}

export function communityEndpointPropertiesSerializer(item: CommunityEndpointProperties): any {
  return {
    ruleCollection: communityEndpointDestinationRuleArraySerializer(item["ruleCollection"]),
    updateMode: item["updateMode"],
    syncTo: !item["syncTo"]
      ? item["syncTo"]
      : item["syncTo"].map((p: any) => {
          return p;
        }),
  };
}

export function communityEndpointPropertiesDeserializer(item: any): CommunityEndpointProperties {
  return {
    ruleCollection: communityEndpointDestinationRuleArrayDeserializer(item["ruleCollection"]),
    resourceCollection: !item["resourceCollection"]
      ? item["resourceCollection"]
      : item["resourceCollection"].map((p: any) => {
          return p;
        }),
    provisioningState: item["provisioningState"],
    updateMode: item["updateMode"],
    syncTo: !item["syncTo"]
      ? item["syncTo"]
      : item["syncTo"].map((p: any) => {
          return p;
        }),
    syncFrom: item["syncFrom"],
    syncStatus: item["syncStatus"],
    syncDestinationStatuses: !item["syncDestinationStatuses"]
      ? item["syncDestinationStatuses"]
      : syncDestinationStatusArrayDeserializer(item["syncDestinationStatuses"]),
    syncPerformedBy: !item["syncPerformedBy"]
      ? item["syncPerformedBy"]
      : syncPerformedByDeserializer(item["syncPerformedBy"]),
  };
}

export function communityEndpointDestinationRuleArraySerializer(
  result: Array<CommunityEndpointDestinationRule>,
): any[] {
  return result.map((item) => {
    return communityEndpointDestinationRuleSerializer(item);
  });
}

export function communityEndpointDestinationRuleArrayDeserializer(
  result: Array<CommunityEndpointDestinationRule>,
): any[] {
  return result.map((item) => {
    return communityEndpointDestinationRuleDeserializer(item);
  });
}

/** Base type for destination rules. */
export interface CommunityEndpointDestinationRule {
  /** Destination Type. */
  destinationType?: DestinationType;
  /** Protocols. Options specified by Endpoint Protocol Enum. */
  protocols?: CommunityEndpointProtocol[];
  /** Transit Hub Resource Id. */
  transitHubResourceId?: string;
  /** The direction of traffic for this rule. Defaults to Outbound if not specified. */
  direction?: RuleDirection;
  /** Endpoint Rule Name. */
  endpointRuleName?: string;
  /** Destination address. Can include multiple CIDR/IP Addresses or fqdn tags or fqdns (for community endpoint) separated by commas. */
  destination?: string;
  /** Port. Can include multiple ports separated by commas or a range indicated by a hyphen. */
  ports?: string;
}

export function communityEndpointDestinationRuleSerializer(
  item: CommunityEndpointDestinationRule,
): any {
  return {
    destinationType: item["destinationType"],
    protocols: !item["protocols"]
      ? item["protocols"]
      : item["protocols"].map((p: any) => {
          return p;
        }),
    transitHubResourceId: item["transitHubResourceId"],
    direction: item["direction"],
    endpointRuleName: item["endpointRuleName"],
    destination: item["destination"],
    ports: item["ports"],
  };
}

export function communityEndpointDestinationRuleDeserializer(
  item: any,
): CommunityEndpointDestinationRule {
  return {
    destinationType: item["destinationType"],
    protocols: !item["protocols"]
      ? item["protocols"]
      : item["protocols"].map((p: any) => {
          return p;
        }),
    transitHubResourceId: item["transitHubResourceId"],
    direction: item["direction"],
    endpointRuleName: item["endpointRuleName"],
    destination: item["destination"],
    ports: item["ports"],
  };
}

/** Destination Type Enum */
export enum KnownDestinationType {
  /** DestinationType Type FQDN */
  Fqdn = "FQDN",
  /** DestinationType Type FQDNTag */
  FqdnTag = "FQDNTag",
  /** DestinationType Type IPAddress */
  IPAddress = "IPAddress",
  /** DestinationType Type PrivateNetwork */
  PrivateNetwork = "PrivateNetwork",
  /** DestinationType Type ServiceTag */
  ServiceTag = "ServiceTag",
}

/**
 * Destination Type Enum \
 * {@link KnownDestinationType} can be used interchangeably with DestinationType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **FQDN**: DestinationType Type FQDN \
 * **FQDNTag**: DestinationType Type FQDNTag \
 * **IPAddress**: DestinationType Type IPAddress \
 * **PrivateNetwork**: DestinationType Type PrivateNetwork \
 * **ServiceTag**: DestinationType Type ServiceTag
 */
export type DestinationType = string;

/** Community Endpoint Protocol Enum */
export enum KnownCommunityEndpointProtocol {
  /** CommunityEndpointProtocol Type ANY */
  ANY = "ANY",
  /** CommunityEndpointProtocol Type TCP */
  TCP = "TCP",
  /** CommunityEndpointProtocol Type UDP */
  UDP = "UDP",
  /** CommunityEndpointProtocol Type ICMP */
  Icmp = "ICMP",
  /** CommunityEndpointProtocol Type ESP */
  ESP = "ESP",
  /** CommunityEndpointProtocol Type AH */
  AH = "AH",
  /** CommunityEndpointProtocol Type HTTPS */
  Https = "HTTPS",
  /** CommunityEndpointProtocol Type HTTP */
  Http = "HTTP",
}

/**
 * Community Endpoint Protocol Enum \
 * {@link KnownCommunityEndpointProtocol} can be used interchangeably with CommunityEndpointProtocol,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **ANY**: CommunityEndpointProtocol Type ANY \
 * **TCP**: CommunityEndpointProtocol Type TCP \
 * **UDP**: CommunityEndpointProtocol Type UDP \
 * **ICMP**: CommunityEndpointProtocol Type ICMP \
 * **ESP**: CommunityEndpointProtocol Type ESP \
 * **AH**: CommunityEndpointProtocol Type AH \
 * **HTTPS**: CommunityEndpointProtocol Type HTTPS \
 * **HTTP**: CommunityEndpointProtocol Type HTTP
 */
export type CommunityEndpointProtocol = string;

/** The direction of traffic for a Community Endpoint rule. */
export enum KnownRuleDirection {
  /** Outbound traffic from the client enclave to the server destination (default). */
  Outbound = "Outbound",
  /** Inbound traffic from the server to the client enclave. */
  Inbound = "Inbound",
}

/**
 * The direction of traffic for a Community Endpoint rule. \
 * {@link KnownRuleDirection} can be used interchangeably with RuleDirection,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Outbound**: Outbound traffic from the client enclave to the server destination (default). \
 * **Inbound**: Inbound traffic from the server to the client enclave.
 */
export type RuleDirection = string;

/** The synchronization status of a Community Endpoint. */
export enum KnownSyncStatus {
  /** Synchronization is not configured for this endpoint. */
  NotConfigured = "NotConfigured",
  /** Synchronization completed successfully on all destinations. */
  Succeeded = "Succeeded",
  /** Synchronization is currently in progress. */
  InProgress = "InProgress",
  /** Synchronization failed on all destinations. */
  Failed = "Failed",
  /** Synchronization succeeded on some destinations but failed on others. Check syncDestinationStatuses for per-destination details. */
  PartiallySucceeded = "PartiallySucceeded",
}

/**
 * The synchronization status of a Community Endpoint. \
 * {@link KnownSyncStatus} can be used interchangeably with SyncStatus,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **NotConfigured**: Synchronization is not configured for this endpoint. \
 * **Succeeded**: Synchronization completed successfully on all destinations. \
 * **InProgress**: Synchronization is currently in progress. \
 * **Failed**: Synchronization failed on all destinations. \
 * **PartiallySucceeded**: Synchronization succeeded on some destinations but failed on others. Check syncDestinationStatuses for per-destination details.
 */
export type SyncStatus = string;

export function syncDestinationStatusArrayDeserializer(
  result: Array<SyncDestinationStatus>,
): any[] {
  return result.map((item) => {
    return syncDestinationStatusDeserializer(item);
  });
}

/** Status of synchronization to a specific destination Community Endpoint. */
export interface SyncDestinationStatus {
  /** ARM resource ID of the destination Community Endpoint. */
  readonly destinationId: string;
  /** The synchronization status for this destination. */
  readonly status: SyncStatus;
  /** Error message if the sync to this destination failed. */
  readonly errorMessage?: string;
  /** Timestamp of the last successful sync to this destination. */
  readonly lastSyncTime?: Date;
}

export function syncDestinationStatusDeserializer(item: any): SyncDestinationStatus {
  return {
    destinationId: item["destinationId"],
    status: item["status"],
    errorMessage: item["errorMessage"],
    lastSyncTime: !item["lastSyncTime"] ? item["lastSyncTime"] : new Date(item["lastSyncTime"]),
  };
}

/** Information about the principal who performed the sync operation. */
export interface SyncPerformedBy {
  /** Object ID of the user principal who configured syncTo. */
  readonly principalId: string;
  /** The type of principal (e.g., User, ServicePrincipal). */
  readonly principalType: string;
  /** Tenant ID of the principal. */
  readonly tenantId: string;
  /** Timestamp when the syncTo was configured or last modified. */
  readonly performedAt: Date;
  /** ARM correlation ID from the source PUT that set up syncTo. */
  readonly correlationId: string;
}

export function syncPerformedByDeserializer(item: any): SyncPerformedBy {
  return {
    principalId: item["principalId"],
    principalType: item["principalType"],
    tenantId: item["tenantId"],
    performedAt: new Date(item["performedAt"]),
    correlationId: item["correlationId"],
  };
}

/** Community Endpoint Patch Resource */
export interface CommunityEndpointPatchModel {
  /** Community Endpoint Patch properties */
  properties?: CommunityEndpointPatchProperties;
  /** Resource tags. */
  tags?: Record<string, string>;
}

export function communityEndpointPatchModelSerializer(item: CommunityEndpointPatchModel): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : communityEndpointPatchPropertiesSerializer(item["properties"]),
    tags: item["tags"],
  };
}

/** Community Endpoint patchable Properties */
export interface CommunityEndpointPatchProperties {
  /** Community Endpoint Rule Collection. */
  ruleCollection: CommunityEndpointDestinationRule[];
  /** Whether update mode is automatic or manual. */
  updateMode?: UpdateMode;
  /** Array of ARM resource IDs of destination communities to synchronize this endpoint's rules to. The RP creates and manages the destination CEPs automatically within each community. Maximum 100 destinations per source endpoint. */
  syncTo?: string[];
}

export function communityEndpointPatchPropertiesSerializer(
  item: CommunityEndpointPatchProperties,
): any {
  return {
    ruleCollection: communityEndpointDestinationRuleArraySerializer(item["ruleCollection"]),
    updateMode: item["updateMode"],
    syncTo: !item["syncTo"]
      ? item["syncTo"]
      : item["syncTo"].map((p: any) => {
          return p;
        }),
  };
}

/** The response of a CommunityEndpointResource list operation. */
export interface _CommunityEndpointResourceListResult {
  /** The CommunityEndpointResource items on this page */
  value: CommunityEndpointResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _communityEndpointResourceListResultDeserializer(
  item: any,
): _CommunityEndpointResourceListResult {
  return {
    value: communityEndpointResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function communityEndpointResourceArraySerializer(
  result: Array<CommunityEndpointResource>,
): any[] {
  return result.map((item) => {
    return communityEndpointResourceSerializer(item);
  });
}

export function communityEndpointResourceArrayDeserializer(
  result: Array<CommunityEndpointResource>,
): any[] {
  return result.map((item) => {
    return communityEndpointResourceDeserializer(item);
  });
}

/** Dedicated Hub Patch Resource */
export interface DedicatedHubPatchModel {
  /** The DedicatedHub resource. */
  properties?: DedicatedHubPatchProperties;
  /** Resource tags. */
  tags?: Record<string, string>;
}

export function dedicatedHubPatchModelSerializer(item: DedicatedHubPatchModel): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : dedicatedHubPatchPropertiesSerializer(item["properties"]),
    tags: item["tags"],
  };
}

/** Dedicated Hub patchable Properties */
export interface DedicatedHubPatchProperties {
  /** Designation of hub resource allocation (Pooled or Reserved) */
  designation?: Designation;
}

export function dedicatedHubPatchPropertiesSerializer(item: DedicatedHubPatchProperties): any {
  return { designation: item["designation"] };
}

/** The response of a DedicatedHubResource list operation. */
export interface _DedicatedHubResourceListResult {
  /** The DedicatedHubResource items on this page */
  value: DedicatedHubResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _dedicatedHubResourceListResultDeserializer(
  item: any,
): _DedicatedHubResourceListResult {
  return {
    value: dedicatedHubResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

/** ServiceCatalog Model Resource */
export interface ServiceCatalogResource extends TrackedResource {
  /** The resource-specific properties for this resource. */
  properties: ServiceCatalogProperties;
}

export function serviceCatalogResourceSerializer(item: ServiceCatalogResource): any {
  return {
    tags: item["tags"],
    location: item["location"],
    properties: serviceCatalogPropertiesSerializer(item["properties"]),
  };
}

export function serviceCatalogResourceDeserializer(item: any): ServiceCatalogResource {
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
    properties: serviceCatalogPropertiesDeserializer(item["properties"]),
  };
}

/** Describes the properties of a Service Catalog. */
export interface ServiceCatalogProperties {
  /** The status of the last operation. */
  readonly provisioningState?: ProvisioningState;
  /** Managed resource group name. */
  readonly managedResourceGroupName?: string;
  /** Managed On Behalf Of Configuration. */
  readonly managedOnBehalfOfConfiguration?: ManagedOnBehalfOfConfiguration;
  /** The complete set of services in the service catalog. Each serviceName (case-insensitive) may appear at most once; an empty list means an empty catalog. On create or update, listed services are installed or updated, and installed services not in the list are removed. To keep an installed service unchanged, list it with its installed version; this is accepted even if that version is no longer offered. */
  services: ServiceCatalogItem[];
}

export function serviceCatalogPropertiesSerializer(item: ServiceCatalogProperties): any {
  return { services: serviceCatalogItemArraySerializer(item["services"]) };
}

export function serviceCatalogPropertiesDeserializer(item: any): ServiceCatalogProperties {
  return {
    provisioningState: item["provisioningState"],
    managedResourceGroupName: item["managedResourceGroupName"],
    managedOnBehalfOfConfiguration: !item["managedOnBehalfOfConfiguration"]
      ? item["managedOnBehalfOfConfiguration"]
      : managedOnBehalfOfConfigurationDeserializer(item["managedOnBehalfOfConfiguration"]),
    services: serviceCatalogItemArrayDeserializer(item["services"]),
  };
}

export function serviceCatalogItemArraySerializer(result: Array<ServiceCatalogItem>): any[] {
  return result.map((item) => {
    return serviceCatalogItemSerializer(item);
  });
}

export function serviceCatalogItemArrayDeserializer(result: Array<ServiceCatalogItem>): any[] {
  return result.map((item) => {
    return serviceCatalogItemDeserializer(item);
  });
}

/** Service Catalog Item */
export interface ServiceCatalogItem {
  /** Service name. */
  serviceName: string;
  /** Version of the service. If omitted, the newest active version is used, which upgrades an installed service. To keep an installed service unchanged, specify its installed version. */
  version?: string;
  /** Active versions of this service, newest first. Any of these can be set as version. If version is not the first entry, an update is available; if version is not in the list, the installed version is retired. */
  readonly availableVersions?: string[];
  /** Template spec resource ID. */
  readonly templateSpecId?: string;
}

export function serviceCatalogItemSerializer(item: ServiceCatalogItem): any {
  return { serviceName: item["serviceName"], version: item["version"] };
}

export function serviceCatalogItemDeserializer(item: any): ServiceCatalogItem {
  return {
    serviceName: item["serviceName"],
    version: item["version"],
    availableVersions: !item["availableVersions"]
      ? item["availableVersions"]
      : item["availableVersions"].map((p: any) => {
          return p;
        }),
    templateSpecId: item["templateSpecId"],
  };
}

/** Service Catalog Patch Resource */
export interface ServiceCatalogPatchModel {
  /** The ServiceCatalog resource properties. */
  properties?: ServiceCatalogPatchProperties;
  /** Resource tags. */
  tags?: Record<string, string>;
}

export function serviceCatalogPatchModelSerializer(item: ServiceCatalogPatchModel): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : serviceCatalogPatchPropertiesSerializer(item["properties"]),
    tags: item["tags"],
  };
}

/** Service Catalog patchable Properties */
export interface ServiceCatalogPatchProperties {
  /** The complete set of services in the service catalog. When sent, the list replaces the installed services as a whole: listed services are installed or updated, and installed services not in the list are removed; an empty list removes all services. Each serviceName (case-insensitive) may appear at most once. To keep an installed service unchanged, list it with its installed version; this is accepted even if that version is no longer offered. Omitting services leaves the installed services unchanged. */
  services?: ServiceCatalogItem[];
}

export function serviceCatalogPatchPropertiesSerializer(item: ServiceCatalogPatchProperties): any {
  return {
    services: !item["services"]
      ? item["services"]
      : serviceCatalogItemArraySerializer(item["services"]),
  };
}

/** The response of a ServiceCatalogResource list operation. */
export interface _ServiceCatalogResourceListResult {
  /** The ServiceCatalogResource items on this page */
  value: ServiceCatalogResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _serviceCatalogResourceListResultDeserializer(
  item: any,
): _ServiceCatalogResourceListResult {
  return {
    value: serviceCatalogResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function serviceCatalogResourceArraySerializer(
  result: Array<ServiceCatalogResource>,
): any[] {
  return result.map((item) => {
    return serviceCatalogResourceSerializer(item);
  });
}

export function serviceCatalogResourceArrayDeserializer(
  result: Array<ServiceCatalogResource>,
): any[] {
  return result.map((item) => {
    return serviceCatalogResourceDeserializer(item);
  });
}

/** A service that can be added to a service catalog. The resource name is the service name to use as services[].serviceName, e.g. keyVaultV2. Returns the services offered in this cloud; the list doesn't depend on the calling subscription. */
export interface CatalogServiceResource extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: CatalogServiceProperties;
}

export function catalogServiceResourceDeserializer(item: any): CatalogServiceResource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : catalogServicePropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a service that can be added to a service catalog. */
export interface CatalogServiceProperties {
  /** Display name of the service. */
  readonly displayName: string;
  /** Manifest group the service belongs to, e.g. common. */
  readonly group?: string;
  /** Active versions of the service, ordered newest first. Any of these can be used as services[].version. */
  readonly versions: string[];
}

export function catalogServicePropertiesDeserializer(item: any): CatalogServiceProperties {
  return {
    displayName: item["displayName"],
    group: item["group"],
    versions: item["versions"].map((p: any) => {
      return p;
    }),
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

/** The response of a CatalogServiceResource list operation. */
export interface _CatalogServiceResourceListResult {
  /** The CatalogServiceResource items on this page */
  value: CatalogServiceResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _catalogServiceResourceListResultDeserializer(
  item: any,
): _CatalogServiceResourceListResult {
  return {
    value: catalogServiceResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function catalogServiceResourceArrayDeserializer(
  result: Array<CatalogServiceResource>,
): any[] {
  return result.map((item) => {
    return catalogServiceResourceDeserializer(item);
  });
}

/** Approval Model Resource */
export interface ApprovalResource extends ExtensionResource {
  /** The resource-specific properties for this resource. */
  properties?: ApprovalProperties;
}

export function approvalResourceSerializer(item: ApprovalResource): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : approvalPropertiesSerializer(item["properties"]),
  };
}

export function approvalResourceDeserializer(item: any): ApprovalResource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : approvalPropertiesDeserializer(item["properties"]),
  };
}

/** Approval Base model. */
export interface ApprovalProperties {
  /** Provisioning State. */
  readonly provisioningState?: ProvisioningState;
  /** Parameter for optimizing query results */
  parentResourceId?: string;
  /** Parameter for optimizing query results */
  grandparentResourceId?: string;
  /** List of approvers for the approval request */
  approvers?: Approver[];
  /** Ticket ID for the approval request */
  ticketId?: string;
  /** Approval request creation time */
  createdAt?: Date;
  /** Approval request state change time, time at which approval request state changed from pending to approved or rejected. */
  stateChangedAt?: Date;
  /** List of mandatory approvers for the approval request */
  readonly mandatoryApprovers?: MandatoryApprover[];
  /** Minimum number of approvers required for the approval request */
  readonly minimumApproversRequired?: number;
  /** Current count of minimum approvers required */
  readonly approversApprovedCount?: number;
  /** Current count of mandatory approvers that have approved */
  readonly mandatoryApproversApprovedCount?: number;
  /** Array of Entra IDs of approvers who have approved the approval request */
  readonly approvedByEntraIds?: string[];
  /** Request metadata for the approval request. */
  requestMetadata: RequestMetadata;
}

export function approvalPropertiesSerializer(item: ApprovalProperties): any {
  return {
    parentResourceId: item["parentResourceId"],
    grandparentResourceId: item["grandparentResourceId"],
    approvers: !item["approvers"] ? item["approvers"] : approverArraySerializer(item["approvers"]),
    ticketId: item["ticketId"],
    createdAt: !item["createdAt"] ? item["createdAt"] : item["createdAt"].toISOString(),
    stateChangedAt: !item["stateChangedAt"]
      ? item["stateChangedAt"]
      : item["stateChangedAt"].toISOString(),
    requestMetadata: requestMetadataSerializer(item["requestMetadata"]),
  };
}

export function approvalPropertiesDeserializer(item: any): ApprovalProperties {
  return {
    provisioningState: item["provisioningState"],
    parentResourceId: item["parentResourceId"],
    grandparentResourceId: item["grandparentResourceId"],
    approvers: !item["approvers"]
      ? item["approvers"]
      : approverArrayDeserializer(item["approvers"]),
    ticketId: item["ticketId"],
    createdAt: !item["createdAt"] ? item["createdAt"] : new Date(item["createdAt"]),
    stateChangedAt: !item["stateChangedAt"]
      ? item["stateChangedAt"]
      : new Date(item["stateChangedAt"]),
    mandatoryApprovers: !item["mandatoryApprovers"]
      ? item["mandatoryApprovers"]
      : mandatoryApproverArrayDeserializer(item["mandatoryApprovers"]),
    minimumApproversRequired: item["minimumApproversRequired"],
    approversApprovedCount: item["approversApprovedCount"],
    mandatoryApproversApprovedCount: item["mandatoryApproversApprovedCount"],
    approvedByEntraIds: !item["approvedByEntraIds"]
      ? item["approvedByEntraIds"]
      : item["approvedByEntraIds"].map((p: any) => {
          return p;
        }),
    requestMetadata: requestMetadataDeserializer(item["requestMetadata"]),
  };
}

export function approverArraySerializer(result: Array<Approver>): any[] {
  return result.map((item) => {
    return approverSerializer(item);
  });
}

export function approverArrayDeserializer(result: Array<Approver>): any[] {
  return result.map((item) => {
    return approverDeserializer(item);
  });
}

/** Approver Metadata for approvals request. */
export interface Approver {
  /** Entra ObjectID of the approver */
  approverEntraId: string;
  /** Action Performed by approver */
  actionPerformed?: ActionPerformed;
  /** approval request last updated at */
  lastUpdatedAt: Date;
  /** Indicates if this approver is part of a mandatory approver group with list of Entra IDs */
  readonly mandatoryApprovalGroupMembershipIds?: string[];
}

export function approverSerializer(item: Approver): any {
  return {
    approverEntraId: item["approverEntraId"],
    actionPerformed: item["actionPerformed"],
    lastUpdatedAt: item["lastUpdatedAt"].toISOString(),
  };
}

export function approverDeserializer(item: any): Approver {
  return {
    approverEntraId: item["approverEntraId"],
    actionPerformed: item["actionPerformed"],
    lastUpdatedAt: new Date(item["lastUpdatedAt"]),
    mandatoryApprovalGroupMembershipIds: !item["mandatoryApprovalGroupMembershipIds"]
      ? item["mandatoryApprovalGroupMembershipIds"]
      : item["mandatoryApprovalGroupMembershipIds"].map((p: any) => {
          return p;
        }),
  };
}

/** Specifies the action performed by the approver */
export enum KnownActionPerformed {
  /** Action was Approved */
  Approved = "Approved",
  /** Action was Rejected */
  Rejected = "Rejected",
}

/**
 * Specifies the action performed by the approver \
 * {@link KnownActionPerformed} can be used interchangeably with ActionPerformed,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Approved**: Action was Approved \
 * **Rejected**: Action was Rejected
 */
export type ActionPerformed = string;

/** Request Metadata for approvals request. */
export interface RequestMetadata {
  /** Resource Action of the item being approved or declined. */
  resourceAction: string;
  /** Route name for the approval callback */
  approvalCallbackRoute?: string;
  /** Payload to be sent upon any action on approval request */
  approvalCallbackPayload?: string;
  /** Status of the approval. Uses ApprovalStatus enum. */
  approvalStatus?: ApprovalStatus;
}

export function requestMetadataSerializer(item: RequestMetadata): any {
  return {
    resourceAction: item["resourceAction"],
    approvalCallbackRoute: item["approvalCallbackRoute"],
    approvalCallbackPayload: item["approvalCallbackPayload"],
    approvalStatus: item["approvalStatus"],
  };
}

export function requestMetadataDeserializer(item: any): RequestMetadata {
  return {
    resourceAction: item["resourceAction"],
    approvalCallbackRoute: item["approvalCallbackRoute"],
    approvalCallbackPayload: item["approvalCallbackPayload"],
    approvalStatus: item["approvalStatus"],
  };
}

/** Approval Status. It can be Approved, Rejected, Pending, Deleted or Expired. */
export enum KnownApprovalStatus {
  /** ApprovalStatus Type Approved */
  Approved = "Approved",
  /** ApprovalStatus Type Rejected */
  Rejected = "Rejected",
  /** ApprovalStatus Type Pending */
  Pending = "Pending",
  /** ApprovalStatus Type Deleted */
  Deleted = "Deleted",
  /** ApprovalStatus Type Expired */
  Expired = "Expired",
}

/**
 * Approval Status. It can be Approved, Rejected, Pending, Deleted or Expired. \
 * {@link KnownApprovalStatus} can be used interchangeably with ApprovalStatus,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Approved**: ApprovalStatus Type Approved \
 * **Rejected**: ApprovalStatus Type Rejected \
 * **Pending**: ApprovalStatus Type Pending \
 * **Deleted**: ApprovalStatus Type Deleted \
 * **Expired**: ApprovalStatus Type Expired
 */
export type ApprovalStatus = string;

/** The base extension resource. */
export interface ExtensionResource extends Resource {}

export function extensionResourceSerializer(_item: ExtensionResource): any {
  return {};
}

export function extensionResourceDeserializer(item: any): ExtensionResource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
  };
}

/** The response of a ApprovalResource list operation. */
export interface _ApprovalResourceListResult {
  /** The ApprovalResource items on this page */
  value: ApprovalResource[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _approvalResourceListResultDeserializer(item: any): _ApprovalResourceListResult {
  return {
    value: approvalResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function approvalResourceArraySerializer(result: Array<ApprovalResource>): any[] {
  return result.map((item) => {
    return approvalResourceSerializer(item);
  });
}

export function approvalResourceArrayDeserializer(result: Array<ApprovalResource>): any[] {
  return result.map((item) => {
    return approvalResourceDeserializer(item);
  });
}

/** Approvals patch model. */
export interface ApprovalPatchModel {
  /** Approval Patch properties */
  properties?: ApprovalPatchProperties;
}

export function approvalPatchModelSerializer(item: ApprovalPatchModel): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : approvalPatchPropertiesSerializer(item["properties"]),
  };
}

/** Approvals patch properties. */
export interface ApprovalPatchProperties {
  /** Parameter for optimizing query results */
  parentResourceId?: string;
  /** Parameter for optimizing query results */
  grandparentResourceId?: string;
  /** List of approvers for the approval request */
  approvers?: Approver[];
  /** Ticket ID for the approval request */
  ticketId?: string;
  /** Approval request creation time */
  createdAt?: Date;
  /** Approval request state change time, time at which approval request state changed from pending to approved or rejected. */
  stateChangedAt?: Date;
  /** Request metadata for the approval request. */
  requestMetadata: RequestMetadataUpdatableProperties;
}

export function approvalPatchPropertiesSerializer(item: ApprovalPatchProperties): any {
  return {
    parentResourceId: item["parentResourceId"],
    grandparentResourceId: item["grandparentResourceId"],
    approvers: !item["approvers"] ? item["approvers"] : approverArraySerializer(item["approvers"]),
    ticketId: item["ticketId"],
    createdAt: !item["createdAt"] ? item["createdAt"] : item["createdAt"].toISOString(),
    stateChangedAt: !item["stateChangedAt"]
      ? item["stateChangedAt"]
      : item["stateChangedAt"].toISOString(),
    requestMetadata: requestMetadataUpdatablePropertiesSerializer(item["requestMetadata"]),
  };
}

/** Request Metadata patch properties. */
export interface RequestMetadataUpdatableProperties {
  /** Resource Action of the item being approved or declined. */
  resourceAction: string;
  /** Route name for the approval callback */
  approvalCallbackRoute?: string;
  /** Payload to be sent upon any action on approval request */
  approvalCallbackPayload?: string;
  /** Status of the approval. Uses ApprovalStatus enum. */
  approvalStatus?: ApprovalStatus;
}

export function requestMetadataUpdatablePropertiesSerializer(
  item: RequestMetadataUpdatableProperties,
): any {
  return {
    resourceAction: item["resourceAction"],
    approvalCallbackRoute: item["approvalCallbackRoute"],
    approvalCallbackPayload: item["approvalCallbackPayload"],
    approvalStatus: item["approvalStatus"],
  };
}

/** Request body for calling post-action */
export interface ApprovalActionRequest {
  /** Approval status indicating 'Approved' or 'Rejected' */
  approvalStatus: ApprovalActionRequestApprovalStatus;
}

export function approvalActionRequestSerializer(item: ApprovalActionRequest): any {
  return { approvalStatus: item["approvalStatus"] };
}

/** The approval status for an approval action request. */
export enum KnownApprovalActionRequestApprovalStatus {
  /** The request is approved. */
  Approved = "Approved",
  /** The request is rejected. */
  Rejected = "Rejected",
}

/**
 * The approval status for an approval action request. \
 * {@link KnownApprovalActionRequestApprovalStatus} can be used interchangeably with ApprovalActionRequestApprovalStatus,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Approved**: The request is approved. \
 * **Rejected**: The request is rejected.
 */
export type ApprovalActionRequestApprovalStatus = string;

/** Supported API versions for the Microsoft.Mission resource provider. */
export enum KnownVersions {
  /** The 2024-06-01-preview version. */
  V20240601Preview = "2024-06-01-preview",
  /** The 2024-12-01-preview version. */
  V20241201Preview = "2024-12-01-preview",
  /** The 2025-05-01-preview version. */
  V20250501Preview = "2025-05-01-preview",
  /** The 2025-11-01-preview version. */
  V20251101Preview = "2025-11-01-preview",
  /** The 2026-03-01-preview version. */
  V20260301Preview = "2026-03-01-preview",
  /** The 2026-04-01 version. */
  V20260401 = "2026-04-01",
  /** The 2026-10-01-preview version. */
  V20261001Preview = "2026-10-01-preview",
  /** The 2026-11-01-preview version. */
  V20261101Preview = "2026-11-01-preview",
}
