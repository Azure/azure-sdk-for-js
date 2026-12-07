// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/arcMachineInventoryWindowsRoles/operations.js";
import {
  ArcMachineInventoryWindowsRolesListOptionalParams,
  ArcMachineInventoryWindowsRolesGetOptionalParams,
} from "../../api/arcMachineInventoryWindowsRoles/options.js";
import { InventoryWindowsRole } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcMachineInventoryWindowsRoles operations. */
export interface ArcMachineInventoryWindowsRolesOperations {
  /** Lists the Windows roles of an Arc-enabled machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcMachineInventoryWindowsRolesListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryWindowsRole>;
  /** Gets a Windows role of an Arc-enabled machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    windowsRoleName: string,
    options?: ArcMachineInventoryWindowsRolesGetOptionalParams,
  ) => Promise<InventoryWindowsRole>;
}

function _getArcMachineInventoryWindowsRoles(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      machineName: string,
      options?: ArcMachineInventoryWindowsRolesListOptionalParams,
    ) => list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      windowsRoleName: string,
      options?: ArcMachineInventoryWindowsRolesGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, windowsRoleName, options),
  };
}

export function _getArcMachineInventoryWindowsRolesOperations(
  context: GuestConfigurationContext,
): ArcMachineInventoryWindowsRolesOperations {
  return {
    ..._getArcMachineInventoryWindowsRoles(context),
  };
}
