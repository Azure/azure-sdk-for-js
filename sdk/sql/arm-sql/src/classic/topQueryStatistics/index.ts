// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext } from "../../api/sqlManagementContext.js";
import { listByQuery } from "../../api/topQueryStatistics/operations.js";
import type { TopQueryStatisticsListByQueryOptionalParams } from "../../api/topQueryStatistics/options.js";
import type { QueryStatisticsDatabase } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a TopQueryStatistics operations. */
export interface TopQueryStatisticsOperations {
  /** Get query statistics. */
  listByQuery: (
    resourceGroupName: string,
    serverName: string,
    databaseName: string,
    topQueryName: string,
    options?: TopQueryStatisticsListByQueryOptionalParams,
  ) => PagedAsyncIterableIterator<QueryStatisticsDatabase>;
}

function _getTopQueryStatistics(context: SqlManagementContext) {
  return {
    listByQuery: (
      resourceGroupName: string,
      serverName: string,
      databaseName: string,
      topQueryName: string,
      options?: TopQueryStatisticsListByQueryOptionalParams,
    ) => listByQuery(context, resourceGroupName, serverName, databaseName, topQueryName, options),
  };
}

export function _getTopQueryStatisticsOperations(
  context: SqlManagementContext,
): TopQueryStatisticsOperations {
  return {
    ..._getTopQueryStatistics(context),
  };
}
