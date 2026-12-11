// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext } from "../../api/sqlManagementContext.js";
import {
  listByLocation,
  get,
} from "../../api/restorableDroppedManagedInstancesByLocation/operations.js";
import type {
  RestorableDroppedManagedInstancesByLocationListByLocationOptionalParams,
  RestorableDroppedManagedInstancesByLocationGetOptionalParams,
} from "../../api/restorableDroppedManagedInstancesByLocation/options.js";
import type { RestorableDroppedManagedInstanceByLocation } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a RestorableDroppedManagedInstancesByLocation operations. */
export interface RestorableDroppedManagedInstancesByLocationOperations {
  /** Gets a list of restorable dropped managed instances in a location. */
  listByLocation: (
    locationName: string,
    options?: RestorableDroppedManagedInstancesByLocationListByLocationOptionalParams,
  ) => PagedAsyncIterableIterator<RestorableDroppedManagedInstanceByLocation>;
  /** Gets a restorable dropped managed instance in a location. */
  get: (
    locationName: string,
    restorableDroppedManagedInstanceId: string,
    options?: RestorableDroppedManagedInstancesByLocationGetOptionalParams,
  ) => Promise<RestorableDroppedManagedInstanceByLocation>;
}

function _getRestorableDroppedManagedInstancesByLocation(context: SqlManagementContext) {
  return {
    listByLocation: (
      locationName: string,
      options?: RestorableDroppedManagedInstancesByLocationListByLocationOptionalParams,
    ) => listByLocation(context, locationName, options),
    get: (
      locationName: string,
      restorableDroppedManagedInstanceId: string,
      options?: RestorableDroppedManagedInstancesByLocationGetOptionalParams,
    ) => get(context, locationName, restorableDroppedManagedInstanceId, options),
  };
}

export function _getRestorableDroppedManagedInstancesByLocationOperations(
  context: SqlManagementContext,
): RestorableDroppedManagedInstancesByLocationOperations {
  return {
    ..._getRestorableDroppedManagedInstancesByLocation(context),
  };
}
