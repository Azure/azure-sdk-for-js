// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureClouds, AzureSupportedClouds } from "./static-helpers/cloudSettingHelpers.js";
import {
  PageSettings,
  ContinuablePage,
  PagedAsyncIterableIterator,
} from "./static-helpers/pagingHelpers.js";

export { GuestConfigurationClient } from "./guestConfigurationClient.js";
export type {
  Operation,
  OperationDisplay,
  OperationProperties,
  ErrorResponse,
  GuestConfigurationAssignment,
  GuestConfigurationAssignmentProperties,
  GuestConfigurationNavigation,
  Kind,
  AssignmentType,
  ConfigurationParameter,
  ConfigurationSetting,
  ConfigurationMode,
  ActionAfterReboot,
  ComplianceStatus,
  AssignmentReport,
  AssignmentInfo,
  ConfigurationInfo,
  VMInfo,
  Type,
  AssignmentReportResource,
  AssignmentReportResourceComplianceReason,
  ProvisioningState,
  VmssvmInfo,
  SystemData,
  CreatedByType,
  GuestConfigurationResourceData,
  InventoryApplication,
  InventoryApplicationProperties,
  ProxyResource,
  Resource,
  InventoryCertificate,
  InventoryCertificateProperties,
  InventoryDeviceInfo,
  InventoryDeviceInfoProperties,
  InventoryFirmwareResource,
  InventoryFirmwareResourceProperties,
  InventoryGroup,
  InventoryGroupProperties,
  InventoryService,
  InventoryServiceProperties,
  InventoryUser,
  InventoryUserProperties,
  InventoryWindowsRole,
  InventoryWindowsRoleProperties,
  GuestConfigurationAssignmentReportList,
  GuestConfigurationAssignmentReport,
  GuestConfigurationAssignmentReportProperties,
  AssignmentReportDetails,
} from "./models/index.js";
export {
  KnownKind,
  KnownAssignmentType,
  KnownConfigurationMode,
  KnownActionAfterReboot,
  KnownComplianceStatus,
  KnownType,
  KnownProvisioningState,
  KnownCreatedByType,
  KnownVersions,
} from "./models/index.js";
export type { GuestConfigurationClientOptionalParams } from "./api/index.js";
export type {
  ArcMachineInventoryApplicationsListOptionalParams,
  ArcMachineInventoryApplicationsGetOptionalParams,
} from "./api/arcMachineInventoryApplications/index.js";
export type {
  ArcMachineInventoryCertificatesListOptionalParams,
  ArcMachineInventoryCertificatesGetOptionalParams,
} from "./api/arcMachineInventoryCertificates/index.js";
export type {
  ArcMachineInventoryDeviceInfosListOptionalParams,
  ArcMachineInventoryDeviceInfosGetOptionalParams,
} from "./api/arcMachineInventoryDeviceInfos/index.js";
export type {
  ArcMachineInventoryFirmwareResourcesListOptionalParams,
  ArcMachineInventoryFirmwareResourcesGetOptionalParams,
} from "./api/arcMachineInventoryFirmwareResources/index.js";
export type {
  ArcMachineInventoryGroupsListOptionalParams,
  ArcMachineInventoryGroupsGetOptionalParams,
} from "./api/arcMachineInventoryGroups/index.js";
export type {
  ArcMachineInventoryServicesListOptionalParams,
  ArcMachineInventoryServicesGetOptionalParams,
} from "./api/arcMachineInventoryServices/index.js";
export type {
  ArcMachineInventoryUsersListOptionalParams,
  ArcMachineInventoryUsersGetOptionalParams,
} from "./api/arcMachineInventoryUsers/index.js";
export type {
  ArcMachineInventoryWindowsRolesListOptionalParams,
  ArcMachineInventoryWindowsRolesGetOptionalParams,
} from "./api/arcMachineInventoryWindowsRoles/index.js";
export type {
  GuestConfigurationAssignmentReportsGetOptionalParams,
  GuestConfigurationAssignmentReportsListOptionalParams,
} from "./api/guestConfigurationAssignmentReports/index.js";
export type {
  GuestConfigurationAssignmentReportsVmssGetOptionalParams,
  GuestConfigurationAssignmentReportsVmssListOptionalParams,
} from "./api/guestConfigurationAssignmentReportsVmss/index.js";
export type {
  GuestConfigurationAssignmentsListRGListOptionalParams,
  GuestConfigurationAssignmentsListSubscriptionListOptionalParams,
  GuestConfigurationAssignmentsListOptionalParams,
  GuestConfigurationAssignmentsDeleteOptionalParams,
  GuestConfigurationAssignmentsCreateOrUpdateOptionalParams,
  GuestConfigurationAssignmentsGetOptionalParams,
} from "./api/guestConfigurationAssignments/index.js";
export type {
  GuestConfigurationAssignmentsVmssListOptionalParams,
  GuestConfigurationAssignmentsVmssDeleteOptionalParams,
  GuestConfigurationAssignmentsVmssCreateOrUpdateOptionalParams,
  GuestConfigurationAssignmentsVmssGetOptionalParams,
} from "./api/guestConfigurationAssignmentsVmss/index.js";
export type {
  GuestConfigurationConnectedVMwarevSphereAssignmentsListOptionalParams,
  GuestConfigurationConnectedVMwarevSphereAssignmentsDeleteOptionalParams,
  GuestConfigurationConnectedVMwarevSphereAssignmentsCreateOrUpdateOptionalParams,
  GuestConfigurationConnectedVMwarevSphereAssignmentsGetOptionalParams,
} from "./api/guestConfigurationConnectedVMwarevSphereAssignments/index.js";
export type {
  GuestConfigurationConnectedVMwarevSphereAssignmentsReportsGetOptionalParams,
  GuestConfigurationConnectedVMwarevSphereAssignmentsReportsListOptionalParams,
} from "./api/guestConfigurationConnectedVMwarevSphereAssignmentsReports/index.js";
export type {
  GuestConfigurationHcrpAssignmentReportsGetOptionalParams,
  GuestConfigurationHcrpAssignmentReportsListOptionalParams,
} from "./api/guestConfigurationHcrpAssignmentReports/index.js";
export type {
  GuestConfigurationHcrpAssignmentsListOptionalParams,
  GuestConfigurationHcrpAssignmentsDeleteOptionalParams,
  GuestConfigurationHcrpAssignmentsCreateOrUpdateOptionalParams,
  GuestConfigurationHcrpAssignmentsGetOptionalParams,
} from "./api/guestConfigurationHcrpAssignments/index.js";
export type { OperationsListOptionalParams } from "./api/operations/index.js";
export type {
  VirtualMachineInventoryApplicationsListOptionalParams,
  VirtualMachineInventoryApplicationsGetOptionalParams,
} from "./api/virtualMachineInventoryApplications/index.js";
export type {
  VirtualMachineInventoryCertificatesListOptionalParams,
  VirtualMachineInventoryCertificatesGetOptionalParams,
} from "./api/virtualMachineInventoryCertificates/index.js";
export type {
  VirtualMachineInventoryDeviceInfosListOptionalParams,
  VirtualMachineInventoryDeviceInfosGetOptionalParams,
} from "./api/virtualMachineInventoryDeviceInfos/index.js";
export type {
  VirtualMachineInventoryFirmwareResourcesListOptionalParams,
  VirtualMachineInventoryFirmwareResourcesGetOptionalParams,
} from "./api/virtualMachineInventoryFirmwareResources/index.js";
export type {
  VirtualMachineInventoryGroupsListOptionalParams,
  VirtualMachineInventoryGroupsGetOptionalParams,
} from "./api/virtualMachineInventoryGroups/index.js";
export type {
  VirtualMachineInventoryServicesListOptionalParams,
  VirtualMachineInventoryServicesGetOptionalParams,
} from "./api/virtualMachineInventoryServices/index.js";
export type {
  VirtualMachineInventoryUsersListOptionalParams,
  VirtualMachineInventoryUsersGetOptionalParams,
} from "./api/virtualMachineInventoryUsers/index.js";
export type {
  VirtualMachineInventoryWindowsRolesListOptionalParams,
  VirtualMachineInventoryWindowsRolesGetOptionalParams,
} from "./api/virtualMachineInventoryWindowsRoles/index.js";
export type {
  ArcMachineInventoryApplicationsOperations,
  ArcMachineInventoryCertificatesOperations,
  ArcMachineInventoryDeviceInfosOperations,
  ArcMachineInventoryFirmwareResourcesOperations,
  ArcMachineInventoryGroupsOperations,
  ArcMachineInventoryServicesOperations,
  ArcMachineInventoryUsersOperations,
  ArcMachineInventoryWindowsRolesOperations,
  GuestConfigurationAssignmentReportsOperations,
  GuestConfigurationAssignmentReportsVmssOperations,
  GuestConfigurationAssignmentsOperations,
  GuestConfigurationAssignmentsVmssOperations,
  GuestConfigurationConnectedVMwarevSphereAssignmentsOperations,
  GuestConfigurationConnectedVMwarevSphereAssignmentsReportsOperations,
  GuestConfigurationHcrpAssignmentReportsOperations,
  GuestConfigurationHcrpAssignmentsOperations,
  OperationsOperations,
  VirtualMachineInventoryApplicationsOperations,
  VirtualMachineInventoryCertificatesOperations,
  VirtualMachineInventoryDeviceInfosOperations,
  VirtualMachineInventoryFirmwareResourcesOperations,
  VirtualMachineInventoryGroupsOperations,
  VirtualMachineInventoryServicesOperations,
  VirtualMachineInventoryUsersOperations,
  VirtualMachineInventoryWindowsRolesOperations,
} from "./classic/index.js";
export type { PageSettings, ContinuablePage, PagedAsyncIterableIterator };
export { AzureClouds };
export type { AzureSupportedClouds };
export { RestError, isRestError } from "@azure/core-rest-pipeline";
