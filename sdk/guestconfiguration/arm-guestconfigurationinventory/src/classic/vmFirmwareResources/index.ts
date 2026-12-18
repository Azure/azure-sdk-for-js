// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/vmFirmwareResources/operations.js";
import type {
  VmFirmwareResourcesListOptionalParams,
  VmFirmwareResourcesGetOptionalParams,
} from "../../api/vmFirmwareResources/options.js";
import type { FirmwareResource } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VmFirmwareResources operations. */
export interface VmFirmwareResourcesOperations {
  /** List all firmware inventory items for a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VmFirmwareResourcesListOptionalParams,
  ) => PagedAsyncIterableIterator<FirmwareResource>;
  /** Get a specific firmware inventory item for a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    firmwareResourceName: string,
    options?: VmFirmwareResourcesGetOptionalParams,
  ) => Promise<FirmwareResource>;
}

function _getVmFirmwareResources(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (
      resourceGroupName: string,
      vmName: string,
      options?: VmFirmwareResourcesListOptionalParams,
    ) => list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      firmwareResourceName: string,
      options?: VmFirmwareResourcesGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, firmwareResourceName, options),
  };
}

export function _getVmFirmwareResourcesOperations(
  context: GuestConfigurationInventoryManagementContext,
): VmFirmwareResourcesOperations {
  return {
    ..._getVmFirmwareResources(context),
  };
}
