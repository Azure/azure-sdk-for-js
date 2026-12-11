// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext as Client } from "../index.js";
import type { _QueryTextResult, QueryTextDatabase } from "../../models/models.js";
import { errorResponseDeserializer, _queryTextResultDeserializer } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type { TopQueriesQueryTextListByQueryOptionalParams } from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listByQuerySend(
  context: Client,
  resourceGroupName: string,
  serverName: string,
  databaseName: string,
  topQueryName: string,
  options: TopQueriesQueryTextListByQueryOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/topQueries/{topQueryName}/queryText{?api%2Dversion,includeQueryText}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      serverName: serverName,
      databaseName: databaseName,
      topQueryName: topQueryName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
      includeQueryText: options?.includeQueryText,
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _listByQueryDeserialize(
  result: PathUncheckedResponse,
): Promise<_QueryTextResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _queryTextResultDeserializer(result.body);
}

/** Gets the text of a query in a database. */
export function listByQuery(
  context: Client,
  resourceGroupName: string,
  serverName: string,
  databaseName: string,
  topQueryName: string,
  options: TopQueriesQueryTextListByQueryOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<QueryTextDatabase> {
  return buildPagedAsyncIterator(
    context,
    () =>
      _listByQuerySend(context, resourceGroupName, serverName, databaseName, topQueryName, options),
    _listByQueryDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-11-01-preview",
    },
  );
}
