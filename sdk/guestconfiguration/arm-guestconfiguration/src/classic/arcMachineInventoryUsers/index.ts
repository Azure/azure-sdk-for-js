// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/arcMachineInventoryUsers/operations.js";
import {
  ArcMachineInventoryUsersListOptionalParams,
  ArcMachineInventoryUsersGetOptionalParams,
} from "../../api/arcMachineInventoryUsers/options.js";
import { InventoryUser } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcMachineInventoryUsers operations. */
export interface ArcMachineInventoryUsersOperations {
  /** Lists the local users of an Arc-enabled machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcMachineInventoryUsersListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryUser>;
  /** Gets a local user of an Arc-enabled machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    userName: string,
    options?: ArcMachineInventoryUsersGetOptionalParams,
  ) => Promise<InventoryUser>;
}

function _getArcMachineInventoryUsers(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      machineName: string,
      options?: ArcMachineInventoryUsersListOptionalParams,
    ) => list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      userName: string,
      options?: ArcMachineInventoryUsersGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, userName, options),
  };
}

export function _getArcMachineInventoryUsersOperations(
  context: GuestConfigurationContext,
): ArcMachineInventoryUsersOperations {
  return {
    ..._getArcMachineInventoryUsers(context),
  };
}
