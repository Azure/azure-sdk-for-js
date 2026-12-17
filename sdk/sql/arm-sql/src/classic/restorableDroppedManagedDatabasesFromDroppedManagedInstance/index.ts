// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext } from "../../api/sqlManagementContext.js";
import {
  listByDroppedManagedInstance,
  get,
} from "../../api/restorableDroppedManagedDatabasesFromDroppedManagedInstance/operations.js";
import type {
  RestorableDroppedManagedDatabasesFromDroppedManagedInstanceListByDroppedManagedInstanceOptionalParams,
  RestorableDroppedManagedDatabasesFromDroppedManagedInstanceGetOptionalParams,
} from "../../api/restorableDroppedManagedDatabasesFromDroppedManagedInstance/options.js";
import type { RestorableDroppedManagedDatabaseFromDroppedManagedInstance } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a RestorableDroppedManagedDatabasesFromDroppedManagedInstance operations. */
export interface RestorableDroppedManagedDatabasesFromDroppedManagedInstanceOperations {
  /** Gets restorable databases under a dropped managed instance. */
  listByDroppedManagedInstance: (
    locationName: string,
    restorableDroppedManagedInstanceId: string,
    options?: RestorableDroppedManagedDatabasesFromDroppedManagedInstanceListByDroppedManagedInstanceOptionalParams,
  ) => PagedAsyncIterableIterator<RestorableDroppedManagedDatabaseFromDroppedManagedInstance>;
  /** Gets a restorable database under a dropped managed instance. */
  get: (
    locationName: string,
    restorableDroppedManagedInstanceId: string,
    restorableDroppedDatabaseId: string,
    options?: RestorableDroppedManagedDatabasesFromDroppedManagedInstanceGetOptionalParams,
  ) => Promise<RestorableDroppedManagedDatabaseFromDroppedManagedInstance>;
}

function _getRestorableDroppedManagedDatabasesFromDroppedManagedInstance(
  context: SqlManagementContext,
) {
  return {
    listByDroppedManagedInstance: (
      locationName: string,
      restorableDroppedManagedInstanceId: string,
      options?: RestorableDroppedManagedDatabasesFromDroppedManagedInstanceListByDroppedManagedInstanceOptionalParams,
    ) =>
      listByDroppedManagedInstance(
        context,
        locationName,
        restorableDroppedManagedInstanceId,
        options,
      ),
    get: (
      locationName: string,
      restorableDroppedManagedInstanceId: string,
      restorableDroppedDatabaseId: string,
      options?: RestorableDroppedManagedDatabasesFromDroppedManagedInstanceGetOptionalParams,
    ) =>
      get(
        context,
        locationName,
        restorableDroppedManagedInstanceId,
        restorableDroppedDatabaseId,
        options,
      ),
  };
}

export function _getRestorableDroppedManagedDatabasesFromDroppedManagedInstanceOperations(
  context: SqlManagementContext,
): RestorableDroppedManagedDatabasesFromDroppedManagedInstanceOperations {
  return {
    ..._getRestorableDroppedManagedDatabasesFromDroppedManagedInstance(context),
  };
}
