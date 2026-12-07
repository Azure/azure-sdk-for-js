// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/arcMachineInventoryApplications/operations.js";
import {
  ArcMachineInventoryApplicationsListOptionalParams,
  ArcMachineInventoryApplicationsGetOptionalParams,
} from "../../api/arcMachineInventoryApplications/options.js";
import { InventoryApplication } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcMachineInventoryApplications operations. */
export interface ArcMachineInventoryApplicationsOperations {
  /** Lists the installed applications of an Arc-enabled machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcMachineInventoryApplicationsListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryApplication>;
  /** Gets an installed application of an Arc-enabled machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    applicationName: string,
    options?: ArcMachineInventoryApplicationsGetOptionalParams,
  ) => Promise<InventoryApplication>;
}

function _getArcMachineInventoryApplications(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      machineName: string,
      options?: ArcMachineInventoryApplicationsListOptionalParams,
    ) => list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      applicationName: string,
      options?: ArcMachineInventoryApplicationsGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, applicationName, options),
  };
}

export function _getArcMachineInventoryApplicationsOperations(
  context: GuestConfigurationContext,
): ArcMachineInventoryApplicationsOperations {
  return {
    ..._getArcMachineInventoryApplications(context),
  };
}
