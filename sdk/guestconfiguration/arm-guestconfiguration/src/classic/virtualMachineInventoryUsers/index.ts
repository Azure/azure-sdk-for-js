// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/virtualMachineInventoryUsers/operations.js";
import {
  VirtualMachineInventoryUsersListOptionalParams,
  VirtualMachineInventoryUsersGetOptionalParams,
} from "../../api/virtualMachineInventoryUsers/options.js";
import { InventoryUser } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VirtualMachineInventoryUsers operations. */
export interface VirtualMachineInventoryUsersOperations {
  /** Lists the local users of a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VirtualMachineInventoryUsersListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryUser>;
  /** Gets a local user of a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    userName: string,
    options?: VirtualMachineInventoryUsersGetOptionalParams,
  ) => Promise<InventoryUser>;
}

function _getVirtualMachineInventoryUsers(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      vmName: string,
      options?: VirtualMachineInventoryUsersListOptionalParams,
    ) => list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      userName: string,
      options?: VirtualMachineInventoryUsersGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, userName, options),
  };
}

export function _getVirtualMachineInventoryUsersOperations(
  context: GuestConfigurationContext,
): VirtualMachineInventoryUsersOperations {
  return {
    ..._getVirtualMachineInventoryUsers(context),
  };
}
