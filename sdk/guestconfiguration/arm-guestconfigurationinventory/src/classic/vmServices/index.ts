// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/vmServices/operations.js";
import type {
  VmServicesListOptionalParams,
  VmServicesGetOptionalParams,
} from "../../api/vmServices/options.js";
import type { Service } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VmServices operations. */
export interface VmServicesOperations {
  /** List all service inventory items for a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VmServicesListOptionalParams,
  ) => PagedAsyncIterableIterator<Service>;
  /** Get a specific service inventory item for a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    serviceName: string,
    options?: VmServicesGetOptionalParams,
  ) => Promise<Service>;
}

function _getVmServices(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (resourceGroupName: string, vmName: string, options?: VmServicesListOptionalParams) =>
      list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      serviceName: string,
      options?: VmServicesGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, serviceName, options),
  };
}

export function _getVmServicesOperations(
  context: GuestConfigurationInventoryManagementContext,
): VmServicesOperations {
  return {
    ..._getVmServices(context),
  };
}
