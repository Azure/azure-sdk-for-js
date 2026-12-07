// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/virtualMachineInventoryServices/operations.js";
import {
  VirtualMachineInventoryServicesListOptionalParams,
  VirtualMachineInventoryServicesGetOptionalParams,
} from "../../api/virtualMachineInventoryServices/options.js";
import { InventoryService } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VirtualMachineInventoryServices operations. */
export interface VirtualMachineInventoryServicesOperations {
  /** Lists the services of a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VirtualMachineInventoryServicesListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryService>;
  /** Gets a service of a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    serviceName: string,
    options?: VirtualMachineInventoryServicesGetOptionalParams,
  ) => Promise<InventoryService>;
}

function _getVirtualMachineInventoryServices(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      vmName: string,
      options?: VirtualMachineInventoryServicesListOptionalParams,
    ) => list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      serviceName: string,
      options?: VirtualMachineInventoryServicesGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, serviceName, options),
  };
}

export function _getVirtualMachineInventoryServicesOperations(
  context: GuestConfigurationContext,
): VirtualMachineInventoryServicesOperations {
  return {
    ..._getVirtualMachineInventoryServices(context),
  };
}
