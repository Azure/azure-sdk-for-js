// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/arcMachineInventoryFirmwareResources/operations.js";
import {
  ArcMachineInventoryFirmwareResourcesListOptionalParams,
  ArcMachineInventoryFirmwareResourcesGetOptionalParams,
} from "../../api/arcMachineInventoryFirmwareResources/options.js";
import { InventoryFirmwareResource } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcMachineInventoryFirmwareResources operations. */
export interface ArcMachineInventoryFirmwareResourcesOperations {
  /** Lists the firmware resources of an Arc-enabled machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcMachineInventoryFirmwareResourcesListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryFirmwareResource>;
  /** Gets a firmware resource of an Arc-enabled machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    firmwareResourceName: string,
    options?: ArcMachineInventoryFirmwareResourcesGetOptionalParams,
  ) => Promise<InventoryFirmwareResource>;
}

function _getArcMachineInventoryFirmwareResources(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      machineName: string,
      options?: ArcMachineInventoryFirmwareResourcesListOptionalParams,
    ) => list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      firmwareResourceName: string,
      options?: ArcMachineInventoryFirmwareResourcesGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, firmwareResourceName, options),
  };
}

export function _getArcMachineInventoryFirmwareResourcesOperations(
  context: GuestConfigurationContext,
): ArcMachineInventoryFirmwareResourcesOperations {
  return {
    ..._getArcMachineInventoryFirmwareResources(context),
  };
}
