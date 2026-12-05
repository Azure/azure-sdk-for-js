// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/vmDeviceInfos/operations.js";
import type {
  VmDeviceInfosListOptionalParams,
  VmDeviceInfosGetOptionalParams,
} from "../../api/vmDeviceInfos/options.js";
import type { DeviceInfo } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VmDeviceInfos operations. */
export interface VmDeviceInfosOperations {
  /** List all device info inventory items for a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VmDeviceInfosListOptionalParams,
  ) => PagedAsyncIterableIterator<DeviceInfo>;
  /** Get a specific device info inventory item for a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    deviceInfoName: string,
    options?: VmDeviceInfosGetOptionalParams,
  ) => Promise<DeviceInfo>;
}

function _getVmDeviceInfos(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (resourceGroupName: string, vmName: string, options?: VmDeviceInfosListOptionalParams) =>
      list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      deviceInfoName: string,
      options?: VmDeviceInfosGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, deviceInfoName, options),
  };
}

export function _getVmDeviceInfosOperations(
  context: GuestConfigurationInventoryManagementContext,
): VmDeviceInfosOperations {
  return {
    ..._getVmDeviceInfos(context),
  };
}
