// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/arcApplications/operations.js";
import type {
  ArcApplicationsListOptionalParams,
  ArcApplicationsGetOptionalParams,
} from "../../api/arcApplications/options.js";
import type { Application } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcApplications operations. */
export interface ArcApplicationsOperations {
  /** List all application inventory items for an Arc machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcApplicationsListOptionalParams,
  ) => PagedAsyncIterableIterator<Application>;
  /** Get a specific application inventory item for an Arc machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    applicationName: string,
    options?: ArcApplicationsGetOptionalParams,
  ) => Promise<Application>;
}

function _getArcApplications(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (
      resourceGroupName: string,
      machineName: string,
      options?: ArcApplicationsListOptionalParams,
    ) => list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      applicationName: string,
      options?: ArcApplicationsGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, applicationName, options),
  };
}

export function _getArcApplicationsOperations(
  context: GuestConfigurationInventoryManagementContext,
): ArcApplicationsOperations {
  return {
    ..._getArcApplications(context),
  };
}
