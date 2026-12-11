// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/arcGroups/operations.js";
import type {
  ArcGroupsListOptionalParams,
  ArcGroupsGetOptionalParams,
} from "../../api/arcGroups/options.js";
import type { Group } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcGroups operations. */
export interface ArcGroupsOperations {
  /** List all group inventory items for an Arc machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcGroupsListOptionalParams,
  ) => PagedAsyncIterableIterator<Group>;
  /** Get a specific group inventory item for an Arc machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    groupName: string,
    options?: ArcGroupsGetOptionalParams,
  ) => Promise<Group>;
}

function _getArcGroups(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (resourceGroupName: string, machineName: string, options?: ArcGroupsListOptionalParams) =>
      list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      groupName: string,
      options?: ArcGroupsGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, groupName, options),
  };
}

export function _getArcGroupsOperations(
  context: GuestConfigurationInventoryManagementContext,
): ArcGroupsOperations {
  return {
    ..._getArcGroups(context),
  };
}
