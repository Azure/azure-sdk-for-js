// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/virtualMachineInventoryWindowsRoles/operations.js";
import {
  VirtualMachineInventoryWindowsRolesListOptionalParams,
  VirtualMachineInventoryWindowsRolesGetOptionalParams,
} from "../../api/virtualMachineInventoryWindowsRoles/options.js";
import { InventoryWindowsRole } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VirtualMachineInventoryWindowsRoles operations. */
export interface VirtualMachineInventoryWindowsRolesOperations {
  /** Lists the Windows roles of a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VirtualMachineInventoryWindowsRolesListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryWindowsRole>;
  /** Gets a Windows role of a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    windowsRoleName: string,
    options?: VirtualMachineInventoryWindowsRolesGetOptionalParams,
  ) => Promise<InventoryWindowsRole>;
}

function _getVirtualMachineInventoryWindowsRoles(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      vmName: string,
      options?: VirtualMachineInventoryWindowsRolesListOptionalParams,
    ) => list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      windowsRoleName: string,
      options?: VirtualMachineInventoryWindowsRolesGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, windowsRoleName, options),
  };
}

export function _getVirtualMachineInventoryWindowsRolesOperations(
  context: GuestConfigurationContext,
): VirtualMachineInventoryWindowsRolesOperations {
  return {
    ..._getVirtualMachineInventoryWindowsRoles(context),
  };
}
