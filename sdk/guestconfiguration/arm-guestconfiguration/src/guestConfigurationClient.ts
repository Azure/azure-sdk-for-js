// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  GuestConfigurationContext,
  GuestConfigurationClientOptionalParams,
  createGuestConfiguration,
} from "./api/index.js";
import {
  ArcMachineInventoryApplicationsOperations,
  _getArcMachineInventoryApplicationsOperations,
} from "./classic/arcMachineInventoryApplications/index.js";
import {
  ArcMachineInventoryCertificatesOperations,
  _getArcMachineInventoryCertificatesOperations,
} from "./classic/arcMachineInventoryCertificates/index.js";
import {
  ArcMachineInventoryDeviceInfosOperations,
  _getArcMachineInventoryDeviceInfosOperations,
} from "./classic/arcMachineInventoryDeviceInfos/index.js";
import {
  ArcMachineInventoryFirmwareResourcesOperations,
  _getArcMachineInventoryFirmwareResourcesOperations,
} from "./classic/arcMachineInventoryFirmwareResources/index.js";
import {
  ArcMachineInventoryGroupsOperations,
  _getArcMachineInventoryGroupsOperations,
} from "./classic/arcMachineInventoryGroups/index.js";
import {
  ArcMachineInventoryServicesOperations,
  _getArcMachineInventoryServicesOperations,
} from "./classic/arcMachineInventoryServices/index.js";
import {
  ArcMachineInventoryUsersOperations,
  _getArcMachineInventoryUsersOperations,
} from "./classic/arcMachineInventoryUsers/index.js";
import {
  ArcMachineInventoryWindowsRolesOperations,
  _getArcMachineInventoryWindowsRolesOperations,
} from "./classic/arcMachineInventoryWindowsRoles/index.js";
import {
  GuestConfigurationAssignmentReportsOperations,
  _getGuestConfigurationAssignmentReportsOperations,
} from "./classic/guestConfigurationAssignmentReports/index.js";
import {
  GuestConfigurationAssignmentReportsVmssOperations,
  _getGuestConfigurationAssignmentReportsVmssOperations,
} from "./classic/guestConfigurationAssignmentReportsVmss/index.js";
import {
  GuestConfigurationAssignmentsOperations,
  _getGuestConfigurationAssignmentsOperations,
} from "./classic/guestConfigurationAssignments/index.js";
import {
  GuestConfigurationAssignmentsVmssOperations,
  _getGuestConfigurationAssignmentsVmssOperations,
} from "./classic/guestConfigurationAssignmentsVmss/index.js";
import {
  GuestConfigurationConnectedVMwarevSphereAssignmentsOperations,
  _getGuestConfigurationConnectedVMwarevSphereAssignmentsOperations,
} from "./classic/guestConfigurationConnectedVMwarevSphereAssignments/index.js";
import {
  GuestConfigurationConnectedVMwarevSphereAssignmentsReportsOperations,
  _getGuestConfigurationConnectedVMwarevSphereAssignmentsReportsOperations,
} from "./classic/guestConfigurationConnectedVMwarevSphereAssignmentsReports/index.js";
import {
  GuestConfigurationHcrpAssignmentReportsOperations,
  _getGuestConfigurationHcrpAssignmentReportsOperations,
} from "./classic/guestConfigurationHcrpAssignmentReports/index.js";
import {
  GuestConfigurationHcrpAssignmentsOperations,
  _getGuestConfigurationHcrpAssignmentsOperations,
} from "./classic/guestConfigurationHcrpAssignments/index.js";
import { OperationsOperations, _getOperationsOperations } from "./classic/operations/index.js";
import {
  VirtualMachineInventoryApplicationsOperations,
  _getVirtualMachineInventoryApplicationsOperations,
} from "./classic/virtualMachineInventoryApplications/index.js";
import {
  VirtualMachineInventoryCertificatesOperations,
  _getVirtualMachineInventoryCertificatesOperations,
} from "./classic/virtualMachineInventoryCertificates/index.js";
import {
  VirtualMachineInventoryDeviceInfosOperations,
  _getVirtualMachineInventoryDeviceInfosOperations,
} from "./classic/virtualMachineInventoryDeviceInfos/index.js";
import {
  VirtualMachineInventoryFirmwareResourcesOperations,
  _getVirtualMachineInventoryFirmwareResourcesOperations,
} from "./classic/virtualMachineInventoryFirmwareResources/index.js";
import {
  VirtualMachineInventoryGroupsOperations,
  _getVirtualMachineInventoryGroupsOperations,
} from "./classic/virtualMachineInventoryGroups/index.js";
import {
  VirtualMachineInventoryServicesOperations,
  _getVirtualMachineInventoryServicesOperations,
} from "./classic/virtualMachineInventoryServices/index.js";
import {
  VirtualMachineInventoryUsersOperations,
  _getVirtualMachineInventoryUsersOperations,
} from "./classic/virtualMachineInventoryUsers/index.js";
import {
  VirtualMachineInventoryWindowsRolesOperations,
  _getVirtualMachineInventoryWindowsRolesOperations,
} from "./classic/virtualMachineInventoryWindowsRoles/index.js";
import { TokenCredential } from "@azure/core-auth";
import { Pipeline } from "@azure/core-rest-pipeline";

export type { GuestConfigurationClientOptionalParams } from "./api/guestConfigurationContext.js";

export class GuestConfigurationClient {
  private _client: GuestConfigurationContext;
  /** The pipeline used by this client to make requests */
  public readonly pipeline: Pipeline;

  constructor(credential: TokenCredential, options?: GuestConfigurationClientOptionalParams);
  constructor(
    credential: TokenCredential,
    subscriptionId: string,
    options?: GuestConfigurationClientOptionalParams,
  );
  constructor(
    credential: TokenCredential,
    subscriptionIdOrOptions?: string | GuestConfigurationClientOptionalParams,
    options?: GuestConfigurationClientOptionalParams,
  ) {
    let subscriptionId: string | undefined;

    if (typeof subscriptionIdOrOptions === "string") {
      subscriptionId = subscriptionIdOrOptions;
    } else if (typeof subscriptionIdOrOptions === "object") {
      options = subscriptionIdOrOptions;
    }

    options = options ?? {};
    this._client = createGuestConfiguration(credential, subscriptionId ?? "", options);
    this.pipeline = this._client.pipeline;
    this.guestConfigurationConnectedVMwarevSphereAssignmentsReports =
      _getGuestConfigurationConnectedVMwarevSphereAssignmentsReportsOperations(this._client);
    this.guestConfigurationAssignmentReportsVmss =
      _getGuestConfigurationAssignmentReportsVmssOperations(this._client);
    this.guestConfigurationHcrpAssignmentReports =
      _getGuestConfigurationHcrpAssignmentReportsOperations(this._client);
    this.guestConfigurationAssignmentReports = _getGuestConfigurationAssignmentReportsOperations(
      this._client,
    );
    this.arcMachineInventoryWindowsRoles = _getArcMachineInventoryWindowsRolesOperations(
      this._client,
    );
    this.arcMachineInventoryUsers = _getArcMachineInventoryUsersOperations(this._client);
    this.arcMachineInventoryServices = _getArcMachineInventoryServicesOperations(this._client);
    this.arcMachineInventoryGroups = _getArcMachineInventoryGroupsOperations(this._client);
    this.arcMachineInventoryFirmwareResources = _getArcMachineInventoryFirmwareResourcesOperations(
      this._client,
    );
    this.arcMachineInventoryDeviceInfos = _getArcMachineInventoryDeviceInfosOperations(
      this._client,
    );
    this.arcMachineInventoryCertificates = _getArcMachineInventoryCertificatesOperations(
      this._client,
    );
    this.arcMachineInventoryApplications = _getArcMachineInventoryApplicationsOperations(
      this._client,
    );
    this.virtualMachineInventoryWindowsRoles = _getVirtualMachineInventoryWindowsRolesOperations(
      this._client,
    );
    this.virtualMachineInventoryUsers = _getVirtualMachineInventoryUsersOperations(this._client);
    this.virtualMachineInventoryServices = _getVirtualMachineInventoryServicesOperations(
      this._client,
    );
    this.virtualMachineInventoryGroups = _getVirtualMachineInventoryGroupsOperations(this._client);
    this.virtualMachineInventoryFirmwareResources =
      _getVirtualMachineInventoryFirmwareResourcesOperations(this._client);
    this.virtualMachineInventoryDeviceInfos = _getVirtualMachineInventoryDeviceInfosOperations(
      this._client,
    );
    this.virtualMachineInventoryCertificates = _getVirtualMachineInventoryCertificatesOperations(
      this._client,
    );
    this.virtualMachineInventoryApplications = _getVirtualMachineInventoryApplicationsOperations(
      this._client,
    );
    this.guestConfigurationConnectedVMwarevSphereAssignments =
      _getGuestConfigurationConnectedVMwarevSphereAssignmentsOperations(this._client);
    this.guestConfigurationAssignmentsVmss = _getGuestConfigurationAssignmentsVmssOperations(
      this._client,
    );
    this.guestConfigurationHcrpAssignments = _getGuestConfigurationHcrpAssignmentsOperations(
      this._client,
    );
    this.guestConfigurationAssignments = _getGuestConfigurationAssignmentsOperations(this._client);
    this.operations = _getOperationsOperations(this._client);
  }

  /** The operation groups for guestConfigurationConnectedVMwarevSphereAssignmentsReports */
  public readonly guestConfigurationConnectedVMwarevSphereAssignmentsReports: GuestConfigurationConnectedVMwarevSphereAssignmentsReportsOperations;
  /** The operation groups for guestConfigurationAssignmentReportsVmss */
  public readonly guestConfigurationAssignmentReportsVmss: GuestConfigurationAssignmentReportsVmssOperations;
  /** The operation groups for guestConfigurationHcrpAssignmentReports */
  public readonly guestConfigurationHcrpAssignmentReports: GuestConfigurationHcrpAssignmentReportsOperations;
  /** The operation groups for guestConfigurationAssignmentReports */
  public readonly guestConfigurationAssignmentReports: GuestConfigurationAssignmentReportsOperations;
  /** The operation groups for arcMachineInventoryWindowsRoles */
  public readonly arcMachineInventoryWindowsRoles: ArcMachineInventoryWindowsRolesOperations;
  /** The operation groups for arcMachineInventoryUsers */
  public readonly arcMachineInventoryUsers: ArcMachineInventoryUsersOperations;
  /** The operation groups for arcMachineInventoryServices */
  public readonly arcMachineInventoryServices: ArcMachineInventoryServicesOperations;
  /** The operation groups for arcMachineInventoryGroups */
  public readonly arcMachineInventoryGroups: ArcMachineInventoryGroupsOperations;
  /** The operation groups for arcMachineInventoryFirmwareResources */
  public readonly arcMachineInventoryFirmwareResources: ArcMachineInventoryFirmwareResourcesOperations;
  /** The operation groups for arcMachineInventoryDeviceInfos */
  public readonly arcMachineInventoryDeviceInfos: ArcMachineInventoryDeviceInfosOperations;
  /** The operation groups for arcMachineInventoryCertificates */
  public readonly arcMachineInventoryCertificates: ArcMachineInventoryCertificatesOperations;
  /** The operation groups for arcMachineInventoryApplications */
  public readonly arcMachineInventoryApplications: ArcMachineInventoryApplicationsOperations;
  /** The operation groups for virtualMachineInventoryWindowsRoles */
  public readonly virtualMachineInventoryWindowsRoles: VirtualMachineInventoryWindowsRolesOperations;
  /** The operation groups for virtualMachineInventoryUsers */
  public readonly virtualMachineInventoryUsers: VirtualMachineInventoryUsersOperations;
  /** The operation groups for virtualMachineInventoryServices */
  public readonly virtualMachineInventoryServices: VirtualMachineInventoryServicesOperations;
  /** The operation groups for virtualMachineInventoryGroups */
  public readonly virtualMachineInventoryGroups: VirtualMachineInventoryGroupsOperations;
  /** The operation groups for virtualMachineInventoryFirmwareResources */
  public readonly virtualMachineInventoryFirmwareResources: VirtualMachineInventoryFirmwareResourcesOperations;
  /** The operation groups for virtualMachineInventoryDeviceInfos */
  public readonly virtualMachineInventoryDeviceInfos: VirtualMachineInventoryDeviceInfosOperations;
  /** The operation groups for virtualMachineInventoryCertificates */
  public readonly virtualMachineInventoryCertificates: VirtualMachineInventoryCertificatesOperations;
  /** The operation groups for virtualMachineInventoryApplications */
  public readonly virtualMachineInventoryApplications: VirtualMachineInventoryApplicationsOperations;
  /** The operation groups for guestConfigurationConnectedVMwarevSphereAssignments */
  public readonly guestConfigurationConnectedVMwarevSphereAssignments: GuestConfigurationConnectedVMwarevSphereAssignmentsOperations;
  /** The operation groups for guestConfigurationAssignmentsVmss */
  public readonly guestConfigurationAssignmentsVmss: GuestConfigurationAssignmentsVmssOperations;
  /** The operation groups for guestConfigurationHcrpAssignments */
  public readonly guestConfigurationHcrpAssignments: GuestConfigurationHcrpAssignmentsOperations;
  /** The operation groups for guestConfigurationAssignments */
  public readonly guestConfigurationAssignments: GuestConfigurationAssignmentsOperations;
  /** The operation groups for operations */
  public readonly operations: OperationsOperations;
}
