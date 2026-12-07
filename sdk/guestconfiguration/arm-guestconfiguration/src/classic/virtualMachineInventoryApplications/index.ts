// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/virtualMachineInventoryApplications/operations.js";
import {
  VirtualMachineInventoryApplicationsListOptionalParams,
  VirtualMachineInventoryApplicationsGetOptionalParams,
} from "../../api/virtualMachineInventoryApplications/options.js";
import { InventoryApplication } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VirtualMachineInventoryApplications operations. */
export interface VirtualMachineInventoryApplicationsOperations {
  /** Lists the installed applications of a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VirtualMachineInventoryApplicationsListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryApplication>;
  /** Gets an installed application of a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    applicationName: string,
    options?: VirtualMachineInventoryApplicationsGetOptionalParams,
  ) => Promise<InventoryApplication>;
}

function _getVirtualMachineInventoryApplications(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      vmName: string,
      options?: VirtualMachineInventoryApplicationsListOptionalParams,
    ) => list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      applicationName: string,
      options?: VirtualMachineInventoryApplicationsGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, applicationName, options),
  };
}

export function _getVirtualMachineInventoryApplicationsOperations(
  context: GuestConfigurationContext,
): VirtualMachineInventoryApplicationsOperations {
  return {
    ..._getVirtualMachineInventoryApplications(context),
  };
}
