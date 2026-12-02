// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/vmWindowsRoles/operations.js";
import type {
  VmWindowsRolesListOptionalParams,
  VmWindowsRolesGetOptionalParams,
} from "../../api/vmWindowsRoles/options.js";
import type { WindowsRole } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VmWindowsRoles operations. */
export interface VmWindowsRolesOperations {
  /** List all windows role inventory items for a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VmWindowsRolesListOptionalParams,
  ) => PagedAsyncIterableIterator<WindowsRole>;
  /** Get a specific windows role inventory item for a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    windowsRoleName: string,
    options?: VmWindowsRolesGetOptionalParams,
  ) => Promise<WindowsRole>;
}

function _getVmWindowsRoles(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (resourceGroupName: string, vmName: string, options?: VmWindowsRolesListOptionalParams) =>
      list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      windowsRoleName: string,
      options?: VmWindowsRolesGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, windowsRoleName, options),
  };
}

export function _getVmWindowsRolesOperations(
  context: GuestConfigurationInventoryManagementContext,
): VmWindowsRolesOperations {
  return {
    ..._getVmWindowsRoles(context),
  };
}
