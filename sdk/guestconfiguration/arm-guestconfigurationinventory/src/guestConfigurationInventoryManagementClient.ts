// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type {
  GuestConfigurationInventoryManagementContext,
  GuestConfigurationInventoryManagementClientOptionalParams,
} from "./api/index.js";
import { createGuestConfigurationInventoryManagement } from "./api/index.js";
import type { ArcApplicationsOperations } from "./classic/arcApplications/index.js";
import { _getArcApplicationsOperations } from "./classic/arcApplications/index.js";
import type { ArcCertificatesOperations } from "./classic/arcCertificates/index.js";
import { _getArcCertificatesOperations } from "./classic/arcCertificates/index.js";
import type { ArcDeviceInfosOperations } from "./classic/arcDeviceInfos/index.js";
import { _getArcDeviceInfosOperations } from "./classic/arcDeviceInfos/index.js";
import type { ArcFirmwareResourcesOperations } from "./classic/arcFirmwareResources/index.js";
import { _getArcFirmwareResourcesOperations } from "./classic/arcFirmwareResources/index.js";
import type { ArcGroupsOperations } from "./classic/arcGroups/index.js";
import { _getArcGroupsOperations } from "./classic/arcGroups/index.js";
import type { ArcServicesOperations } from "./classic/arcServices/index.js";
import { _getArcServicesOperations } from "./classic/arcServices/index.js";
import type { ArcUsersOperations } from "./classic/arcUsers/index.js";
import { _getArcUsersOperations } from "./classic/arcUsers/index.js";
import type { ArcWindowsRolesOperations } from "./classic/arcWindowsRoles/index.js";
import { _getArcWindowsRolesOperations } from "./classic/arcWindowsRoles/index.js";
import type { OperationsOperations } from "./classic/operations/index.js";
import { _getOperationsOperations } from "./classic/operations/index.js";
import type { VmApplicationsOperations } from "./classic/vmApplications/index.js";
import { _getVmApplicationsOperations } from "./classic/vmApplications/index.js";
import type { VmCertificatesOperations } from "./classic/vmCertificates/index.js";
import { _getVmCertificatesOperations } from "./classic/vmCertificates/index.js";
import type { VmDeviceInfosOperations } from "./classic/vmDeviceInfos/index.js";
import { _getVmDeviceInfosOperations } from "./classic/vmDeviceInfos/index.js";
import type { VmFirmwareResourcesOperations } from "./classic/vmFirmwareResources/index.js";
import { _getVmFirmwareResourcesOperations } from "./classic/vmFirmwareResources/index.js";
import type { VmGroupsOperations } from "./classic/vmGroups/index.js";
import { _getVmGroupsOperations } from "./classic/vmGroups/index.js";
import type { VmServicesOperations } from "./classic/vmServices/index.js";
import { _getVmServicesOperations } from "./classic/vmServices/index.js";
import type { VmUsersOperations } from "./classic/vmUsers/index.js";
import { _getVmUsersOperations } from "./classic/vmUsers/index.js";
import type { VmWindowsRolesOperations } from "./classic/vmWindowsRoles/index.js";
import { _getVmWindowsRolesOperations } from "./classic/vmWindowsRoles/index.js";
import type { TokenCredential } from "@azure/core-auth";
import type { Pipeline } from "@azure/core-rest-pipeline";

export type { GuestConfigurationInventoryManagementClientOptionalParams } from "./api/guestConfigurationInventoryManagementContext.js";

export class GuestConfigurationInventoryManagementClient {
  private _client: GuestConfigurationInventoryManagementContext;
  /** The pipeline used by this client to make requests */
  public readonly pipeline: Pipeline;

  constructor(
    credential: TokenCredential,
    subscriptionId: string,
    options: GuestConfigurationInventoryManagementClientOptionalParams = {},
  ) {
    this._client = createGuestConfigurationInventoryManagement(credential, subscriptionId, options);
    this.pipeline = this._client.pipeline;
    this.arcFirmwareResources = _getArcFirmwareResourcesOperations(this._client);
    this.arcDeviceInfos = _getArcDeviceInfosOperations(this._client);
    this.arcGroups = _getArcGroupsOperations(this._client);
    this.arcServices = _getArcServicesOperations(this._client);
    this.arcUsers = _getArcUsersOperations(this._client);
    this.arcWindowsRoles = _getArcWindowsRolesOperations(this._client);
    this.arcCertificates = _getArcCertificatesOperations(this._client);
    this.arcApplications = _getArcApplicationsOperations(this._client);
    this.vmFirmwareResources = _getVmFirmwareResourcesOperations(this._client);
    this.vmDeviceInfos = _getVmDeviceInfosOperations(this._client);
    this.vmGroups = _getVmGroupsOperations(this._client);
    this.vmServices = _getVmServicesOperations(this._client);
    this.vmUsers = _getVmUsersOperations(this._client);
    this.vmWindowsRoles = _getVmWindowsRolesOperations(this._client);
    this.vmCertificates = _getVmCertificatesOperations(this._client);
    this.vmApplications = _getVmApplicationsOperations(this._client);
    this.operations = _getOperationsOperations(this._client);
  }

  /** The operation groups for arcFirmwareResources */
  public readonly arcFirmwareResources: ArcFirmwareResourcesOperations;
  /** The operation groups for arcDeviceInfos */
  public readonly arcDeviceInfos: ArcDeviceInfosOperations;
  /** The operation groups for arcGroups */
  public readonly arcGroups: ArcGroupsOperations;
  /** The operation groups for arcServices */
  public readonly arcServices: ArcServicesOperations;
  /** The operation groups for arcUsers */
  public readonly arcUsers: ArcUsersOperations;
  /** The operation groups for arcWindowsRoles */
  public readonly arcWindowsRoles: ArcWindowsRolesOperations;
  /** The operation groups for arcCertificates */
  public readonly arcCertificates: ArcCertificatesOperations;
  /** The operation groups for arcApplications */
  public readonly arcApplications: ArcApplicationsOperations;
  /** The operation groups for vmFirmwareResources */
  public readonly vmFirmwareResources: VmFirmwareResourcesOperations;
  /** The operation groups for vmDeviceInfos */
  public readonly vmDeviceInfos: VmDeviceInfosOperations;
  /** The operation groups for vmGroups */
  public readonly vmGroups: VmGroupsOperations;
  /** The operation groups for vmServices */
  public readonly vmServices: VmServicesOperations;
  /** The operation groups for vmUsers */
  public readonly vmUsers: VmUsersOperations;
  /** The operation groups for vmWindowsRoles */
  public readonly vmWindowsRoles: VmWindowsRolesOperations;
  /** The operation groups for vmCertificates */
  public readonly vmCertificates: VmCertificatesOperations;
  /** The operation groups for vmApplications */
  public readonly vmApplications: VmApplicationsOperations;
  /** The operation groups for operations */
  public readonly operations: OperationsOperations;
}
