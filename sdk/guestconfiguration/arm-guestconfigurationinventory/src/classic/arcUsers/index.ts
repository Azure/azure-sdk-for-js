// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/arcUsers/operations.js";
import type {
  ArcUsersListOptionalParams,
  ArcUsersGetOptionalParams,
} from "../../api/arcUsers/options.js";
import type { User } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcUsers operations. */
export interface ArcUsersOperations {
  /** List all user account inventory items for an Arc machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcUsersListOptionalParams,
  ) => PagedAsyncIterableIterator<User>;
  /** Get a specific user account inventory item for an Arc machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    userName: string,
    options?: ArcUsersGetOptionalParams,
  ) => Promise<User>;
}

function _getArcUsers(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (resourceGroupName: string, machineName: string, options?: ArcUsersListOptionalParams) =>
      list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      userName: string,
      options?: ArcUsersGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, userName, options),
  };
}

export function _getArcUsersOperations(
  context: GuestConfigurationInventoryManagementContext,
): ArcUsersOperations {
  return {
    ..._getArcUsers(context),
  };
}
