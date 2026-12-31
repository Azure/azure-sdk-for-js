// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext as Client } from "../index.js";
import type {
  _QueryStatisticsDatabaseListResult,
  QueryStatisticsDatabase,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  _queryStatisticsDatabaseListResultDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type { TopQueryStatisticsListByQueryOptionalParams } from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listByQuerySend(
  context: Client,
  resourceGroupName: string,
  serverName: string,
  databaseName: string,
  topQueryName: string,
  options: TopQueryStatisticsListByQueryOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/topQueries/{topQueryName}/statistics{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      serverName: serverName,
      databaseName: databaseName,
      topQueryName: topQueryName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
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
): Promise<_QueryStatisticsDatabaseListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _queryStatisticsDatabaseListResultDeserializer(result.body);
}

/** Get query statistics. */
export function listByQuery(
  context: Client,
  resourceGroupName: string,
  serverName: string,
  databaseName: string,
  topQueryName: string,
  options: TopQueryStatisticsListByQueryOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<QueryStatisticsDatabase> {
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
