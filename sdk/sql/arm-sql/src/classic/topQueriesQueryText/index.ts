// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext } from "../../api/sqlManagementContext.js";
import { listByQuery } from "../../api/topQueriesQueryText/operations.js";
import type { TopQueriesQueryTextListByQueryOptionalParams } from "../../api/topQueriesQueryText/options.js";
import type { QueryTextDatabase } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a TopQueriesQueryText operations. */
export interface TopQueriesQueryTextOperations {
  /** Gets the text of a query in a database. */
  listByQuery: (
    resourceGroupName: string,
    serverName: string,
    databaseName: string,
    topQueryName: string,
    options?: TopQueriesQueryTextListByQueryOptionalParams,
  ) => PagedAsyncIterableIterator<QueryTextDatabase>;
}

function _getTopQueriesQueryText(context: SqlManagementContext) {
  return {
    listByQuery: (
      resourceGroupName: string,
      serverName: string,
      databaseName: string,
      topQueryName: string,
      options?: TopQueriesQueryTextListByQueryOptionalParams,
    ) => listByQuery(context, resourceGroupName, serverName, databaseName, topQueryName, options),
  };
}

export function _getTopQueriesQueryTextOperations(
  context: SqlManagementContext,
): TopQueriesQueryTextOperations {
  return {
    ..._getTopQueriesQueryText(context),
  };
}
