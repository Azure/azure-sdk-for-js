// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/arcDeviceInfos/operations.js";
import type {
  ArcDeviceInfosListOptionalParams,
  ArcDeviceInfosGetOptionalParams,
} from "../../api/arcDeviceInfos/options.js";
import type { DeviceInfo } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcDeviceInfos operations. */
export interface ArcDeviceInfosOperations {
  /** List all device info inventory items for an Arc machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcDeviceInfosListOptionalParams,
  ) => PagedAsyncIterableIterator<DeviceInfo>;
  /** Get a specific device info inventory item for an Arc machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    deviceInfoName: string,
    options?: ArcDeviceInfosGetOptionalParams,
  ) => Promise<DeviceInfo>;
}

function _getArcDeviceInfos(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (
      resourceGroupName: string,
      machineName: string,
      options?: ArcDeviceInfosListOptionalParams,
    ) => list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      deviceInfoName: string,
      options?: ArcDeviceInfosGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, deviceInfoName, options),
  };
}

export function _getArcDeviceInfosOperations(
  context: GuestConfigurationInventoryManagementContext,
): ArcDeviceInfosOperations {
  return {
    ..._getArcDeviceInfos(context),
  };
}
