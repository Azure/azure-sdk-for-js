// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/virtualMachineInventoryDeviceInfos/operations.js";
import {
  VirtualMachineInventoryDeviceInfosListOptionalParams,
  VirtualMachineInventoryDeviceInfosGetOptionalParams,
} from "../../api/virtualMachineInventoryDeviceInfos/options.js";
import { InventoryDeviceInfo } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VirtualMachineInventoryDeviceInfos operations. */
export interface VirtualMachineInventoryDeviceInfosOperations {
  /** Lists the device information of a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VirtualMachineInventoryDeviceInfosListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryDeviceInfo>;
  /** Gets the device information of a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    deviceInfoName: string,
    options?: VirtualMachineInventoryDeviceInfosGetOptionalParams,
  ) => Promise<InventoryDeviceInfo>;
}

function _getVirtualMachineInventoryDeviceInfos(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      vmName: string,
      options?: VirtualMachineInventoryDeviceInfosListOptionalParams,
    ) => list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      deviceInfoName: string,
      options?: VirtualMachineInventoryDeviceInfosGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, deviceInfoName, options),
  };
}

export function _getVirtualMachineInventoryDeviceInfosOperations(
  context: GuestConfigurationContext,
): VirtualMachineInventoryDeviceInfosOperations {
  return {
    ..._getVirtualMachineInventoryDeviceInfos(context),
  };
}
