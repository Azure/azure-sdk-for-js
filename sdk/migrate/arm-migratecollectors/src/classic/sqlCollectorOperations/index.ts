// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { $delete, create, listByParent, get } from "../../api/sqlCollectorOperations/operations.js";
import type {
  SqlCollectorOperationsDeleteOptionalParams,
  SqlCollectorOperationsCreateOptionalParams,
  SqlCollectorOperationsListByParentOptionalParams,
  SqlCollectorOperationsGetOptionalParams,
} from "../../api/sqlCollectorOperations/options.js";
import type { SqlCollector } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a SqlCollectorOperations operations. */
export interface SqlCollectorOperationsOperations {
  /** Delete a SqlCollector */
  delete: (
    resourceGroupName: string,
    projectName: string,
    collectorName: string,
    options?: SqlCollectorOperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** Create a SqlCollector */
  create: (
    resourceGroupName: string,
    projectName: string,
    collectorName: string,
    resource: SqlCollector,
    options?: SqlCollectorOperationsCreateOptionalParams,
  ) => PollerLike<OperationState<SqlCollector>, SqlCollector>;
  /** List SqlCollector resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: SqlCollectorOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<SqlCollector>;
  /** Get a SqlCollector */
  get: (
    resourceGroupName: string,
    projectName: string,
    collectorName: string,
    options?: SqlCollectorOperationsGetOptionalParams,
  ) => Promise<SqlCollector>;
}

function _getSqlCollectorOperations(context: MigrateContext) {
  return {
    delete: (
      resourceGroupName: string,
      projectName: string,
      collectorName: string,
      options?: SqlCollectorOperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, collectorName, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      collectorName: string,
      resource: SqlCollector,
      options?: SqlCollectorOperationsCreateOptionalParams,
    ) => create(context, resourceGroupName, projectName, collectorName, resource, options),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: SqlCollectorOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      collectorName: string,
      options?: SqlCollectorOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, collectorName, options),
  };
}

export function _getSqlCollectorOperationsOperations(
  context: MigrateContext,
): SqlCollectorOperationsOperations {
  return {
    ..._getSqlCollectorOperations(context),
  };
}
