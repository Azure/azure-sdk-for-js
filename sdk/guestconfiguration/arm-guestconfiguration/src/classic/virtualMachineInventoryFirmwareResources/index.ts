// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/virtualMachineInventoryFirmwareResources/operations.js";
import {
  VirtualMachineInventoryFirmwareResourcesListOptionalParams,
  VirtualMachineInventoryFirmwareResourcesGetOptionalParams,
} from "../../api/virtualMachineInventoryFirmwareResources/options.js";
import { InventoryFirmwareResource } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VirtualMachineInventoryFirmwareResources operations. */
export interface VirtualMachineInventoryFirmwareResourcesOperations {
  /** Lists the firmware resources of a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VirtualMachineInventoryFirmwareResourcesListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryFirmwareResource>;
  /** Gets a firmware resource of a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    firmwareResourceName: string,
    options?: VirtualMachineInventoryFirmwareResourcesGetOptionalParams,
  ) => Promise<InventoryFirmwareResource>;
}

function _getVirtualMachineInventoryFirmwareResources(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      vmName: string,
      options?: VirtualMachineInventoryFirmwareResourcesListOptionalParams,
    ) => list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      firmwareResourceName: string,
      options?: VirtualMachineInventoryFirmwareResourcesGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, firmwareResourceName, options),
  };
}

export function _getVirtualMachineInventoryFirmwareResourcesOperations(
  context: GuestConfigurationContext,
): VirtualMachineInventoryFirmwareResourcesOperations {
  return {
    ..._getVirtualMachineInventoryFirmwareResources(context),
  };
}
