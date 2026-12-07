// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/arcMachineInventoryServices/operations.js";
import {
  ArcMachineInventoryServicesListOptionalParams,
  ArcMachineInventoryServicesGetOptionalParams,
} from "../../api/arcMachineInventoryServices/options.js";
import { InventoryService } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcMachineInventoryServices operations. */
export interface ArcMachineInventoryServicesOperations {
  /** Lists the services of an Arc-enabled machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcMachineInventoryServicesListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryService>;
  /** Gets a service of an Arc-enabled machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    serviceName: string,
    options?: ArcMachineInventoryServicesGetOptionalParams,
  ) => Promise<InventoryService>;
}

function _getArcMachineInventoryServices(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      machineName: string,
      options?: ArcMachineInventoryServicesListOptionalParams,
    ) => list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      serviceName: string,
      options?: ArcMachineInventoryServicesGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, serviceName, options),
  };
}

export function _getArcMachineInventoryServicesOperations(
  context: GuestConfigurationContext,
): ArcMachineInventoryServicesOperations {
  return {
    ..._getArcMachineInventoryServices(context),
  };
}
