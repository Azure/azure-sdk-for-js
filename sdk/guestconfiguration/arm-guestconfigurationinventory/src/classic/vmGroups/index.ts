// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/vmGroups/operations.js";
import type {
  VmGroupsListOptionalParams,
  VmGroupsGetOptionalParams,
} from "../../api/vmGroups/options.js";
import type { Group } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VmGroups operations. */
export interface VmGroupsOperations {
  /** List all group inventory items for a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VmGroupsListOptionalParams,
  ) => PagedAsyncIterableIterator<Group>;
  /** Get a specific group inventory item for a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    groupName: string,
    options?: VmGroupsGetOptionalParams,
  ) => Promise<Group>;
}

function _getVmGroups(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (resourceGroupName: string, vmName: string, options?: VmGroupsListOptionalParams) =>
      list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      groupName: string,
      options?: VmGroupsGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, groupName, options),
  };
}

export function _getVmGroupsOperations(
  context: GuestConfigurationInventoryManagementContext,
): VmGroupsOperations {
  return {
    ..._getVmGroups(context),
  };
}
