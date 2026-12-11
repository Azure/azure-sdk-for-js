// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext } from "../../api/dataPlaneContext.js";
import { list } from "../../api/entityTransitionHistory/operations.js";
import type { EntityTransitionHistoryListOptionalParams } from "../../api/entityTransitionHistory/options.js";
import type { HealthStateTransition } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a EntityTransitionHistory operations. */
export interface EntityTransitionHistoryOperations {
  /** Return the health-state transitions recorded for an entity, newest first. */
  list: (
    entityName: string,
    options?: EntityTransitionHistoryListOptionalParams,
  ) => PagedAsyncIterableIterator<HealthStateTransition>;
}

function _getEntityTransitionHistory(context: DataPlaneContext) {
  return {
    list: (entityName: string, options?: EntityTransitionHistoryListOptionalParams) =>
      list(context, entityName, options),
  };
}

export function _getEntityTransitionHistoryOperations(
  context: DataPlaneContext,
): EntityTransitionHistoryOperations {
  return {
    ..._getEntityTransitionHistory(context),
  };
}
