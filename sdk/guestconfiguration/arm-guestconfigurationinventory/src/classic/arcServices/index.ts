// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/arcServices/operations.js";
import type {
  ArcServicesListOptionalParams,
  ArcServicesGetOptionalParams,
} from "../../api/arcServices/options.js";
import type { Service } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcServices operations. */
export interface ArcServicesOperations {
  /** List all service inventory items for an Arc machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcServicesListOptionalParams,
  ) => PagedAsyncIterableIterator<Service>;
  /** Get a specific service inventory item for an Arc machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    serviceName: string,
    options?: ArcServicesGetOptionalParams,
  ) => Promise<Service>;
}

function _getArcServices(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (
      resourceGroupName: string,
      machineName: string,
      options?: ArcServicesListOptionalParams,
    ) => list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      serviceName: string,
      options?: ArcServicesGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, serviceName, options),
  };
}

export function _getArcServicesOperations(
  context: GuestConfigurationInventoryManagementContext,
): ArcServicesOperations {
  return {
    ..._getArcServices(context),
  };
}
