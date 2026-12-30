// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext } from "../../api/sqlManagementContext.js";
import { listByDatabase } from "../../api/readerEndpointsList/operations.js";
import type { ReaderEndpointsListListByDatabaseOptionalParams } from "../../api/readerEndpointsList/options.js";
import type { ReaderEndpoint } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ReaderEndpointsList operations. */
export interface ReaderEndpointsListOperations {
  /** Lists the reader endpoints for a primary server and database. */
  listByDatabase: (
    resourceGroupName: string,
    serverName: string,
    databaseName: string,
    options?: ReaderEndpointsListListByDatabaseOptionalParams,
  ) => PagedAsyncIterableIterator<ReaderEndpoint>;
}

function _getReaderEndpointsList(context: SqlManagementContext) {
  return {
    listByDatabase: (
      resourceGroupName: string,
      serverName: string,
      databaseName: string,
      options?: ReaderEndpointsListListByDatabaseOptionalParams,
    ) => listByDatabase(context, resourceGroupName, serverName, databaseName, options),
  };
}

export function _getReaderEndpointsListOperations(
  context: SqlManagementContext,
): ReaderEndpointsListOperations {
  return {
    ..._getReaderEndpointsList(context),
  };
}
