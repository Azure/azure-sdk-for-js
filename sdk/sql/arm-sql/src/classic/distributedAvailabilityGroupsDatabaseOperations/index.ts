// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext } from "../../api/sqlManagementContext.js";
import {
  listByDistributedAvailabilityGroup,
  get,
} from "../../api/distributedAvailabilityGroupsDatabaseOperations/operations.js";
import type {
  DistributedAvailabilityGroupsDatabaseOperationsListByDistributedAvailabilityGroupOptionalParams,
  DistributedAvailabilityGroupsDatabaseOperationsGetOptionalParams,
} from "../../api/distributedAvailabilityGroupsDatabaseOperations/options.js";
import type { DistributedAvailabilityGroupDatabaseOperation } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a DistributedAvailabilityGroupsDatabaseOperations operations. */
export interface DistributedAvailabilityGroupsDatabaseOperationsOperations {
  /** Gets a list of database operations for the distributed availability group. */
  listByDistributedAvailabilityGroup: (
    resourceGroupName: string,
    managedInstanceName: string,
    distributedAvailabilityGroupName: string,
    options?: DistributedAvailabilityGroupsDatabaseOperationsListByDistributedAvailabilityGroupOptionalParams,
  ) => PagedAsyncIterableIterator<DistributedAvailabilityGroupDatabaseOperation>;
  /** Gets a database operation of the distributed availability group. */
  get: (
    resourceGroupName: string,
    managedInstanceName: string,
    distributedAvailabilityGroupName: string,
    operationId: string,
    options?: DistributedAvailabilityGroupsDatabaseOperationsGetOptionalParams,
  ) => Promise<DistributedAvailabilityGroupDatabaseOperation>;
}

function _getDistributedAvailabilityGroupsDatabaseOperations(context: SqlManagementContext) {
  return {
    listByDistributedAvailabilityGroup: (
      resourceGroupName: string,
      managedInstanceName: string,
      distributedAvailabilityGroupName: string,
      options?: DistributedAvailabilityGroupsDatabaseOperationsListByDistributedAvailabilityGroupOptionalParams,
    ) =>
      listByDistributedAvailabilityGroup(
        context,
        resourceGroupName,
        managedInstanceName,
        distributedAvailabilityGroupName,
        options,
      ),
    get: (
      resourceGroupName: string,
      managedInstanceName: string,
      distributedAvailabilityGroupName: string,
      operationId: string,
      options?: DistributedAvailabilityGroupsDatabaseOperationsGetOptionalParams,
    ) =>
      get(
        context,
        resourceGroupName,
        managedInstanceName,
        distributedAvailabilityGroupName,
        operationId,
        options,
      ),
  };
}

export function _getDistributedAvailabilityGroupsDatabaseOperationsOperations(
  context: SqlManagementContext,
): DistributedAvailabilityGroupsDatabaseOperationsOperations {
  return {
    ..._getDistributedAvailabilityGroupsDatabaseOperations(context),
  };
}
