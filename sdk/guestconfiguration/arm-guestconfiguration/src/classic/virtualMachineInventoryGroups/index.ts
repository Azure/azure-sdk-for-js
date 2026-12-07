// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/virtualMachineInventoryGroups/operations.js";
import {
  VirtualMachineInventoryGroupsListOptionalParams,
  VirtualMachineInventoryGroupsGetOptionalParams,
} from "../../api/virtualMachineInventoryGroups/options.js";
import { InventoryGroup } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VirtualMachineInventoryGroups operations. */
export interface VirtualMachineInventoryGroupsOperations {
  /** Lists the local groups of a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VirtualMachineInventoryGroupsListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryGroup>;
  /** Gets a local group of a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    groupName: string,
    options?: VirtualMachineInventoryGroupsGetOptionalParams,
  ) => Promise<InventoryGroup>;
}

function _getVirtualMachineInventoryGroups(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      vmName: string,
      options?: VirtualMachineInventoryGroupsListOptionalParams,
    ) => list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      groupName: string,
      options?: VirtualMachineInventoryGroupsGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, groupName, options),
  };
}

export function _getVirtualMachineInventoryGroupsOperations(
  context: GuestConfigurationContext,
): VirtualMachineInventoryGroupsOperations {
  return {
    ..._getVirtualMachineInventoryGroups(context),
  };
}
