// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/arcMachineInventoryDeviceInfos/operations.js";
import {
  ArcMachineInventoryDeviceInfosListOptionalParams,
  ArcMachineInventoryDeviceInfosGetOptionalParams,
} from "../../api/arcMachineInventoryDeviceInfos/options.js";
import { InventoryDeviceInfo } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcMachineInventoryDeviceInfos operations. */
export interface ArcMachineInventoryDeviceInfosOperations {
  /** Lists the device information of an Arc-enabled machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcMachineInventoryDeviceInfosListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryDeviceInfo>;
  /** Gets the device information of an Arc-enabled machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    deviceInfoName: string,
    options?: ArcMachineInventoryDeviceInfosGetOptionalParams,
  ) => Promise<InventoryDeviceInfo>;
}

function _getArcMachineInventoryDeviceInfos(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      machineName: string,
      options?: ArcMachineInventoryDeviceInfosListOptionalParams,
    ) => list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      deviceInfoName: string,
      options?: ArcMachineInventoryDeviceInfosGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, deviceInfoName, options),
  };
}

export function _getArcMachineInventoryDeviceInfosOperations(
  context: GuestConfigurationContext,
): ArcMachineInventoryDeviceInfosOperations {
  return {
    ..._getArcMachineInventoryDeviceInfos(context),
  };
}
