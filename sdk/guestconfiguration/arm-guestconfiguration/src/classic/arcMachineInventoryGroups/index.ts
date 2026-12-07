// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/arcMachineInventoryGroups/operations.js";
import {
  ArcMachineInventoryGroupsListOptionalParams,
  ArcMachineInventoryGroupsGetOptionalParams,
} from "../../api/arcMachineInventoryGroups/options.js";
import { InventoryGroup } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcMachineInventoryGroups operations. */
export interface ArcMachineInventoryGroupsOperations {
  /** Lists the local groups of an Arc-enabled machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcMachineInventoryGroupsListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryGroup>;
  /** Gets a local group of an Arc-enabled machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    groupName: string,
    options?: ArcMachineInventoryGroupsGetOptionalParams,
  ) => Promise<InventoryGroup>;
}

function _getArcMachineInventoryGroups(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      machineName: string,
      options?: ArcMachineInventoryGroupsListOptionalParams,
    ) => list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      groupName: string,
      options?: ArcMachineInventoryGroupsGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, groupName, options),
  };
}

export function _getArcMachineInventoryGroupsOperations(
  context: GuestConfigurationContext,
): ArcMachineInventoryGroupsOperations {
  return {
    ..._getArcMachineInventoryGroups(context),
  };
}
