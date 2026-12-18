// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/arcFirmwareResources/operations.js";
import type {
  ArcFirmwareResourcesListOptionalParams,
  ArcFirmwareResourcesGetOptionalParams,
} from "../../api/arcFirmwareResources/options.js";
import type { FirmwareResource } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcFirmwareResources operations. */
export interface ArcFirmwareResourcesOperations {
  /** List all firmware inventory items for an Arc machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcFirmwareResourcesListOptionalParams,
  ) => PagedAsyncIterableIterator<FirmwareResource>;
  /** Get a specific firmware inventory item for an Arc machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    firmwareResourceName: string,
    options?: ArcFirmwareResourcesGetOptionalParams,
  ) => Promise<FirmwareResource>;
}

function _getArcFirmwareResources(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (
      resourceGroupName: string,
      machineName: string,
      options?: ArcFirmwareResourcesListOptionalParams,
    ) => list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      firmwareResourceName: string,
      options?: ArcFirmwareResourcesGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, firmwareResourceName, options),
  };
}

export function _getArcFirmwareResourcesOperations(
  context: GuestConfigurationInventoryManagementContext,
): ArcFirmwareResourcesOperations {
  return {
    ..._getArcFirmwareResources(context),
  };
}
