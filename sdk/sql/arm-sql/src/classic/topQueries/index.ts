// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext } from "../../api/sqlManagementContext.js";
import { listByDatabase } from "../../api/topQueries/operations.js";
import type { TopQueriesListByDatabaseOptionalParams } from "../../api/topQueries/options.js";
import type { TopQueriesDatabase } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a TopQueries operations. */
export interface TopQueriesOperations {
  /** Get top resource consuming queries of a database */
  listByDatabase: (
    resourceGroupName: string,
    serverName: string,
    databaseName: string,
    options?: TopQueriesListByDatabaseOptionalParams,
  ) => PagedAsyncIterableIterator<TopQueriesDatabase>;
}

function _getTopQueries(context: SqlManagementContext) {
  return {
    listByDatabase: (
      resourceGroupName: string,
      serverName: string,
      databaseName: string,
      options?: TopQueriesListByDatabaseOptionalParams,
    ) => listByDatabase(context, resourceGroupName, serverName, databaseName, options),
  };
}

export function _getTopQueriesOperations(context: SqlManagementContext): TopQueriesOperations {
  return {
    ..._getTopQueries(context),
  };
}
