// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/arcWindowsRoles/operations.js";
import type {
  ArcWindowsRolesListOptionalParams,
  ArcWindowsRolesGetOptionalParams,
} from "../../api/arcWindowsRoles/options.js";
import type { WindowsRole } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcWindowsRoles operations. */
export interface ArcWindowsRolesOperations {
  /** List all windows role inventory items for an Arc machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcWindowsRolesListOptionalParams,
  ) => PagedAsyncIterableIterator<WindowsRole>;
  /** Get a specific windows role inventory item for an Arc machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    windowsRoleName: string,
    options?: ArcWindowsRolesGetOptionalParams,
  ) => Promise<WindowsRole>;
}

function _getArcWindowsRoles(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (
      resourceGroupName: string,
      machineName: string,
      options?: ArcWindowsRolesListOptionalParams,
    ) => list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      windowsRoleName: string,
      options?: ArcWindowsRolesGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, windowsRoleName, options),
  };
}

export function _getArcWindowsRolesOperations(
  context: GuestConfigurationInventoryManagementContext,
): ArcWindowsRolesOperations {
  return {
    ..._getArcWindowsRoles(context),
  };
}
