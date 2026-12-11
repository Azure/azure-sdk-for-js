// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AzureSupportedClouds } from "./static-helpers/cloudSettingHelpers.js";
import { AzureClouds } from "./static-helpers/cloudSettingHelpers.js";
import type {
  PageSettings,
  ContinuablePage,
  PagedAsyncIterableIterator,
} from "./static-helpers/pagingHelpers.js";

export { GuestConfigurationInventoryManagementClient } from "./guestConfigurationInventoryManagementClient.js";
export type {
  Operation,
  OperationDisplay,
  Origin,
  ActionType,
  ErrorResponse,
  ErrorDetail,
  ErrorAdditionalInfo,
  Application,
  ApplicationProperties,
  ExtensionResource,
  Resource,
  SystemData,
  CreatedByType,
  Certificate,
  CertificateProperties,
  WindowsRole,
  WindowsRoleProperties,
  User,
  UserProperties,
  Service,
  ServiceProperties,
  Group,
  GroupProperties,
  DeviceInfo,
  DeviceInfoProperties,
  FirmwareResource,
  FirmwareResourceProperties,
} from "./models/index.js";
export { KnownOrigin, KnownActionType, KnownCreatedByType, KnownVersions } from "./models/index.js";
export type { GuestConfigurationInventoryManagementClientOptionalParams } from "./api/index.js";
export type {
  ArcApplicationsListOptionalParams,
  ArcApplicationsGetOptionalParams,
} from "./api/arcApplications/index.js";
export type {
  ArcCertificatesListOptionalParams,
  ArcCertificatesGetOptionalParams,
} from "./api/arcCertificates/index.js";
export type {
  ArcDeviceInfosListOptionalParams,
  ArcDeviceInfosGetOptionalParams,
} from "./api/arcDeviceInfos/index.js";
export type {
  ArcFirmwareResourcesListOptionalParams,
  ArcFirmwareResourcesGetOptionalParams,
} from "./api/arcFirmwareResources/index.js";
export type {
  ArcGroupsListOptionalParams,
  ArcGroupsGetOptionalParams,
} from "./api/arcGroups/index.js";
export type {
  ArcServicesListOptionalParams,
  ArcServicesGetOptionalParams,
} from "./api/arcServices/index.js";
export type {
  ArcUsersListOptionalParams,
  ArcUsersGetOptionalParams,
} from "./api/arcUsers/index.js";
export type {
  ArcWindowsRolesListOptionalParams,
  ArcWindowsRolesGetOptionalParams,
} from "./api/arcWindowsRoles/index.js";
export type { OperationsListOptionalParams } from "./api/operations/index.js";
export type {
  VmApplicationsListOptionalParams,
  VmApplicationsGetOptionalParams,
} from "./api/vmApplications/index.js";
export type {
  VmCertificatesListOptionalParams,
  VmCertificatesGetOptionalParams,
} from "./api/vmCertificates/index.js";
export type {
  VmDeviceInfosListOptionalParams,
  VmDeviceInfosGetOptionalParams,
} from "./api/vmDeviceInfos/index.js";
export type {
  VmFirmwareResourcesListOptionalParams,
  VmFirmwareResourcesGetOptionalParams,
} from "./api/vmFirmwareResources/index.js";
export type {
  VmGroupsListOptionalParams,
  VmGroupsGetOptionalParams,
} from "./api/vmGroups/index.js";
export type {
  VmServicesListOptionalParams,
  VmServicesGetOptionalParams,
} from "./api/vmServices/index.js";
export type { VmUsersListOptionalParams, VmUsersGetOptionalParams } from "./api/vmUsers/index.js";
export type {
  VmWindowsRolesListOptionalParams,
  VmWindowsRolesGetOptionalParams,
} from "./api/vmWindowsRoles/index.js";
export type {
  ArcApplicationsOperations,
  ArcCertificatesOperations,
  ArcDeviceInfosOperations,
  ArcFirmwareResourcesOperations,
  ArcGroupsOperations,
  ArcServicesOperations,
  ArcUsersOperations,
  ArcWindowsRolesOperations,
  OperationsOperations,
  VmApplicationsOperations,
  VmCertificatesOperations,
  VmDeviceInfosOperations,
  VmFirmwareResourcesOperations,
  VmGroupsOperations,
  VmServicesOperations,
  VmUsersOperations,
  VmWindowsRolesOperations,
} from "./classic/index.js";
export type { PageSettings, ContinuablePage, PagedAsyncIterableIterator };
export { AzureClouds };
export type { AzureSupportedClouds };
export { RestError, isRestError } from "@azure/core-rest-pipeline";
