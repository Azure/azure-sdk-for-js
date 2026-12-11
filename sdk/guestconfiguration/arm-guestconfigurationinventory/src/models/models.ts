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

/** An application inventory resource. */
export interface Application extends ExtensionResource {
  /** The resource-specific properties for this resource. */
  properties?: ApplicationProperties;
}

export function applicationDeserializer(item: any): Application {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : applicationPropertiesDeserializer(item["properties"]),
  };
}

/** Properties of an installed application inventory item. */
export interface ApplicationProperties {
  /** The date and time when the inventory item was last observed on the machine. */
  readonly lastObservedAt?: Date;
  /** Installed version string. */
  readonly version?: string;
  /** Vendor or publisher of the application. */
  readonly publisher?: string;
  /** CPU architecture of the installed package. */
  readonly architecture?: string;
  /** Application type classification. */
  readonly applicationType?: string;
  /** Human-readable display name of the application. */
  readonly displayName?: string;
  /** Product code that identifies the installed application. */
  readonly productCode?: string;
  /** Package code that identifies the installed package. */
  readonly packageCode?: string;
  /** Free-text description of the application. */
  readonly description?: string;
  /** Date and time the application was installed. */
  readonly installDate?: Date;
  /** Filesystem path where the application is installed. */
  readonly installLocation?: string;
  /** Original media path or URL the installer was run from. */
  readonly installSource?: string;
  /** Source from which the application package was installed. */
  readonly packageSource?: string;
  /** URL associated with the installed application. */
  readonly url?: string;
  /** Registry-derived command to remove the application. */
  readonly uninstallString?: string;
}

export function applicationPropertiesDeserializer(item: any): ApplicationProperties {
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

/** The base extension resource. */
export interface ExtensionResource extends Resource {}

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

/** The response of the list applications operation. */
export interface _ApplicationList {
  /** List of application inventory items. */
  value?: Application[];
  /** The link to the next page of items. */
  readonly nextLink?: string;
}

export function _applicationListDeserializer(item: any): _ApplicationList {
  return {
    value: !item["value"] ? item["value"] : applicationArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function applicationArrayDeserializer(result: Array<Application>): any[] {
  return result.map((item) => {
    return applicationDeserializer(item);
  });
}

/** A certificate inventory resource. */
export interface Certificate extends ExtensionResource {
  /** The resource-specific properties for this resource. */
  properties?: CertificateProperties;
}

export function certificateDeserializer(item: any): Certificate {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : certificatePropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a certificate inventory item. */
export interface CertificateProperties {
  /** The date and time when the inventory item was last observed on the machine. */
  readonly lastObservedAt?: Date;
  /** Subject distinguished name of the certificate. */
  readonly subject?: string;
  /** Distinguished name of the certificate authority that issued the certificate. */
  readonly issuer?: string;
  /** Start date of the certificate validity period. */
  readonly notBefore?: Date;
  /** Expiration date of the certificate. */
  readonly notAfter?: Date;
  /** SHA-1 hash of the certificate (legacy thumbprint). */
  readonly thumbprint?: string;
  /** Serial number assigned to the certificate by its issuer. */
  readonly serialNumber?: string;
  /** Whether the certificate has an associated private key. */
  readonly hasPrivateKey?: boolean;
  /** Public key algorithm type. */
  readonly keyAlgorithm?: string;
  /** Length of the public key in bits. */
  readonly keySize?: number;
  /** Key usage flags defining permitted cryptographic operations. */
  readonly keyUsage?: string[];
  /** Extended key usage purposes (Server Auth, Client Auth, Code Signing, etc.). */
  readonly eku?: string[];
  /** Subject alternative names (SANs) from the certificate. */
  readonly san?: string[];
}

export function certificatePropertiesDeserializer(item: any): CertificateProperties {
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

/** The response of the list certificates operation. */
export interface _CertificateList {
  /** List of certificate inventory items. */
  value?: Certificate[];
  /** The link to the next page of items. */
  readonly nextLink?: string;
}

export function _certificateListDeserializer(item: any): _CertificateList {
  return {
    value: !item["value"] ? item["value"] : certificateArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function certificateArrayDeserializer(result: Array<Certificate>): any[] {
  return result.map((item) => {
    return certificateDeserializer(item);
  });
}

/** A windows role inventory resource. */
export interface WindowsRole extends ExtensionResource {
  /** The resource-specific properties for this resource. */
  properties?: WindowsRoleProperties;
}

export function windowsRoleDeserializer(item: any): WindowsRole {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : windowsRolePropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a windows role inventory item. */
export interface WindowsRoleProperties {
  /** The date and time when the inventory item was last observed on the machine. */
  readonly lastObservedAt?: Date;
  /** Human-readable display name of the feature. */
  readonly displayName?: string;
  /** Free-text description of the feature's purpose. */
  readonly description?: string;
  /** Current installation state of the feature on this machine. */
  readonly installedState?: string;
  /** Installation path of the Windows role. */
  readonly path?: string;
  /** Parent role of this Windows role. */
  readonly parentRole?: string;
  /** Roles or features that this Windows role depends on. */
  readonly dependsOn?: string[];
  /** Child features included in this Windows role. */
  readonly subFeatures?: string[];
}

export function windowsRolePropertiesDeserializer(item: any): WindowsRoleProperties {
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

/** The response of the list windows roles operation. */
export interface _WindowsRoleList {
  /** List of windows role inventory items. */
  value?: WindowsRole[];
  /** The link to the next page of items. */
  readonly nextLink?: string;
}

export function _windowsRoleListDeserializer(item: any): _WindowsRoleList {
  return {
    value: !item["value"] ? item["value"] : windowsRoleArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function windowsRoleArrayDeserializer(result: Array<WindowsRole>): any[] {
  return result.map((item) => {
    return windowsRoleDeserializer(item);
  });
}

/** A user account inventory resource. */
export interface User extends ExtensionResource {
  /** The resource-specific properties for this resource. */
  properties?: UserProperties;
}

export function userDeserializer(item: any): User {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : userPropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a user account inventory item. */
export interface UserProperties {
  /** The date and time when the inventory item was last observed on the machine. */
  readonly lastObservedAt?: Date;
  /** The full display name of the user. */
  readonly fullName?: string;
  /** Free-text description of the account's purpose. */
  readonly description?: string;
  /** The Security Identifier — unique, immutable ID. */
  readonly sid?: string;
  /** The domain or machine name the account belongs to. */
  readonly domain?: string;
  /** Whether the account is currently active and can log in. */
  readonly enabled?: boolean;
  /** Whether the account is currently locked out. */
  readonly lockout?: boolean;
  /** Whether the user is allowed to change their own password. */
  readonly userPasswordChangePermission?: boolean;
  /** Whether the account's password has an expiration date set. */
  readonly passwordExpires?: boolean;
  /** Password expiration time in UTC. */
  readonly passwordExpiresInUTC?: Date;
  /** The date and time when the password was last changed. */
  readonly passwordLastSet?: Date;
  /** Whether a password is required to log in. */
  readonly passwordRequired?: boolean;
  /** The date when the entire account expires. */
  readonly accountExpires?: Date;
}

export function userPropertiesDeserializer(item: any): UserProperties {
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

/** The response of the list users operation. */
export interface _UserList {
  /** List of user inventory items. */
  value?: User[];
  /** The link to the next page of items. */
  readonly nextLink?: string;
}

export function _userListDeserializer(item: any): _UserList {
  return {
    value: !item["value"] ? item["value"] : userArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function userArrayDeserializer(result: Array<User>): any[] {
  return result.map((item) => {
    return userDeserializer(item);
  });
}

/** A service inventory resource. */
export interface Service extends ExtensionResource {
  /** The resource-specific properties for this resource. */
  properties?: ServiceProperties;
}

export function serviceDeserializer(item: any): Service {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : servicePropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a service inventory item. */
export interface ServiceProperties {
  /** The date and time when the inventory item was last observed on the machine. */
  readonly lastObservedAt?: Date;
  /** Human-readable name shown in the Services console. */
  readonly displayName?: string;
  /** Classification of the service (own process, shared, kernel driver, etc.). */
  readonly serviceType?: string;
  /** Free-text summary of what the service does. */
  readonly description?: string;
  /** Current runtime state: Running, Stopped, Paused. */
  readonly status?: string;
  /** Detailed runtime state including transitional states. */
  readonly state?: string;
  /** The OS process ID (PID) of the running service instance. */
  readonly processId?: number;
  /** How the service is configured to launch (Auto, Manual, Disabled). */
  readonly startType?: string;
  /** Fully qualified path to the service binary. */
  readonly pathName?: string;
  /** The account name under which the service runs. */
  readonly userName?: string;
  /** Whether the service can be paused and resumed. */
  readonly acceptPause?: boolean;
  /** Whether the service can be stopped. */
  readonly acceptStop?: boolean;
  /** Whether automatic startup is delayed. */
  readonly delayedAutoStart?: boolean;
  /** Whether the service has started. */
  readonly started?: boolean;
  /** The exit code from the last service termination. */
  readonly exitCode?: number;
  /** Severity of the error if this service fails to start during startup. */
  readonly errorControl?: string;
  /** The checkpoint value from the last service state update. */
  readonly checkPoint?: number;
  /** Whether the service can interact with the desktop. */
  readonly desktopInteract?: boolean;
}

export function servicePropertiesDeserializer(item: any): ServiceProperties {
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

/** The response of the list services operation. */
export interface _ServiceList {
  /** List of service inventory items. */
  value?: Service[];
  /** The link to the next page of items. */
  readonly nextLink?: string;
}

export function _serviceListDeserializer(item: any): _ServiceList {
  return {
    value: !item["value"] ? item["value"] : serviceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function serviceArrayDeserializer(result: Array<Service>): any[] {
  return result.map((item) => {
    return serviceDeserializer(item);
  });
}

/** A group inventory resource. */
export interface Group extends ExtensionResource {
  /** The resource-specific properties for this resource. */
  properties?: GroupProperties;
}

export function groupDeserializer(item: any): Group {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : groupPropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a group inventory item. */
export interface GroupProperties {
  /** The date and time when the inventory item was last observed on the machine. */
  readonly lastObservedAt?: Date;
  /** Unique identifier for the group. */
  readonly groupId?: string;
  /** Whether this group is a local account. */
  readonly localAccount?: boolean;
  /** Free-text comment describing the group's purpose. */
  readonly comment?: string;
  /** List of user accounts and/or nested groups that are members of this group. */
  readonly members?: string[];
}

export function groupPropertiesDeserializer(item: any): GroupProperties {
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

/** The response of the list groups operation. */
export interface _GroupList {
  /** List of group inventory items. */
  value?: Group[];
  /** The link to the next page of items. */
  readonly nextLink?: string;
}

export function _groupListDeserializer(item: any): _GroupList {
  return {
    value: !item["value"] ? item["value"] : groupArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function groupArrayDeserializer(result: Array<Group>): any[] {
  return result.map((item) => {
    return groupDeserializer(item);
  });
}

/** A device info inventory resource. */
export interface DeviceInfo extends ExtensionResource {
  /** The resource-specific properties for this resource. */
  properties?: DeviceInfoProperties;
}

export function deviceInfoDeserializer(item: any): DeviceInfo {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : deviceInfoPropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a device info inventory item. */
export interface DeviceInfoProperties {
  /** The date and time when the inventory item was last observed on the machine. */
  readonly lastObservedAt?: Date;
  /** The BIOS version reported by the system. */
  readonly biosVersion?: string;
  /** The BIOS release date reported by the system. */
  readonly biosReleaseDate?: Date;
  /** The system manufacturer name. */
  readonly systemManufacturer?: string;
  /** The system product name. */
  readonly systemProductName?: string;
}

export function deviceInfoPropertiesDeserializer(item: any): DeviceInfoProperties {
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

/** The response of the list device info operation. */
export interface _DeviceInfoList {
  /** List of device info inventory items. */
  value?: DeviceInfo[];
  /** The link to the next page of items. */
  readonly nextLink?: string;
}

export function _deviceInfoListDeserializer(item: any): _DeviceInfoList {
  return {
    value: !item["value"] ? item["value"] : deviceInfoArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function deviceInfoArrayDeserializer(result: Array<DeviceInfo>): any[] {
  return result.map((item) => {
    return deviceInfoDeserializer(item);
  });
}

/** A firmware inventory resource. */
export interface FirmwareResource extends ExtensionResource {
  /** The resource-specific properties for this resource. */
  properties?: FirmwareResourceProperties;
}

export function firmwareResourceDeserializer(item: any): FirmwareResource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : firmwareResourcePropertiesDeserializer(item["properties"]),
  };
}

/** Properties of a firmware inventory item. */
export interface FirmwareResourceProperties {
  /** The date and time when the inventory item was last observed on the machine. */
  readonly lastObservedAt?: Date;
  /** The list of firmware class identifiers (typically GUIDs). */
  readonly firmwareClasses?: string[];
}

export function firmwareResourcePropertiesDeserializer(item: any): FirmwareResourceProperties {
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

/** The response of the list firmware resources operation. */
export interface _FirmwareResourceList {
  /** List of firmware inventory items. */
  value?: FirmwareResource[];
  /** The link to the next page of items. */
  readonly nextLink?: string;
}

export function _firmwareResourceListDeserializer(item: any): _FirmwareResourceList {
  return {
    value: !item["value"] ? item["value"] : firmwareResourceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function firmwareResourceArrayDeserializer(result: Array<FirmwareResource>): any[] {
  return result.map((item) => {
    return firmwareResourceDeserializer(item);
  });
}

/** The available API versions. */
export enum KnownVersions {
  /** The 2026-03-19-preview API version. */
  V20260319Preview = "2026-03-19-preview",
}
