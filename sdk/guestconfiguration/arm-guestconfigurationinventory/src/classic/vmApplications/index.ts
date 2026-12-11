// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/vmApplications/operations.js";
import type {
  VmApplicationsListOptionalParams,
  VmApplicationsGetOptionalParams,
} from "../../api/vmApplications/options.js";
import type { Application } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VmApplications operations. */
export interface VmApplicationsOperations {
  /** List all application inventory items for a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VmApplicationsListOptionalParams,
  ) => PagedAsyncIterableIterator<Application>;
  /** Get a specific application inventory item for a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    applicationName: string,
    options?: VmApplicationsGetOptionalParams,
  ) => Promise<Application>;
}

function _getVmApplications(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (resourceGroupName: string, vmName: string, options?: VmApplicationsListOptionalParams) =>
      list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      applicationName: string,
      options?: VmApplicationsGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, applicationName, options),
  };
}

export function _getVmApplicationsOperations(
  context: GuestConfigurationInventoryManagementContext,
): VmApplicationsOperations {
  return {
    ..._getVmApplications(context),
  };
}
