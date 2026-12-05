// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/vmUsers/operations.js";
import type {
  VmUsersListOptionalParams,
  VmUsersGetOptionalParams,
} from "../../api/vmUsers/options.js";
import type { User } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VmUsers operations. */
export interface VmUsersOperations {
  /** List all user account inventory items for a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VmUsersListOptionalParams,
  ) => PagedAsyncIterableIterator<User>;
  /** Get a specific user account inventory item for a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    userName: string,
    options?: VmUsersGetOptionalParams,
  ) => Promise<User>;
}

function _getVmUsers(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (resourceGroupName: string, vmName: string, options?: VmUsersListOptionalParams) =>
      list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      userName: string,
      options?: VmUsersGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, userName, options),
  };
}

export function _getVmUsersOperations(
  context: GuestConfigurationInventoryManagementContext,
): VmUsersOperations {
  return {
    ..._getVmUsers(context),
  };
}
