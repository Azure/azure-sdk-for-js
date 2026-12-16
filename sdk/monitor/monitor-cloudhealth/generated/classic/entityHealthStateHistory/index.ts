// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext } from "../../api/dataPlaneContext.js";
import { list } from "../../api/entityHealthStateHistory/operations.js";
import type { EntityHealthStateHistoryListOptionalParams } from "../../api/entityHealthStateHistory/options.js";
import type { EntityHealthStatePeriod } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a EntityHealthStateHistory operations. */
export interface EntityHealthStateHistoryOperations {
  /** Return the health-state periods active during the requested window for an entity. */
  list: (
    entityName: string,
    options?: EntityHealthStateHistoryListOptionalParams,
  ) => PagedAsyncIterableIterator<EntityHealthStatePeriod>;
}

function _getEntityHealthStateHistory(context: DataPlaneContext) {
  return {
    list: (entityName: string, options?: EntityHealthStateHistoryListOptionalParams) =>
      list(context, entityName, options),
  };
}

export function _getEntityHealthStateHistoryOperations(
  context: DataPlaneContext,
): EntityHealthStateHistoryOperations {
  return {
    ..._getEntityHealthStateHistory(context),
  };
}
