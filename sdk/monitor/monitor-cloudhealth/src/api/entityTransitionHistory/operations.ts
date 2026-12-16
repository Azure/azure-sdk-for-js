// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext as Client } from "../index.js";
import type { _EntityTransitionHistoryPage, HealthStateTransition } from "../../models/models.js";
import {
  entityDiagnosticDefaultErrorDeserializer,
  _entityTransitionHistoryPageDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type { EntityTransitionHistoryListOptionalParams } from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listSend(
  context: Client,
  entityName: string,
  options: EntityTransitionHistoryListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/api/entities/{entityName}/transitions{?api%2Dversion,startAt,endAt,maxpagesize,nextMarker}",
    {
      entityName: entityName,
      "api%2Dversion": context.apiVersion ?? "2026-10-01-preview",
      startAt: !options?.startAt ? options?.startAt : options?.startAt.toISOString(),
      endAt: !options?.endAt ? options?.endAt : options?.endAt.toISOString(),
      maxpagesize: options?.maxPageSize,
      nextMarker: options?.nextMarker,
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

export async function _listDeserialize(
  result: PathUncheckedResponse,
): Promise<_EntityTransitionHistoryPage> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = entityDiagnosticDefaultErrorDeserializer(result.body);
    }

    throw error;
  }

  return _entityTransitionHistoryPageDeserializer(result.body);
}

/** Return the health-state transitions recorded for an entity, newest first. */
export function list(
  context: Client,
  entityName: string,
  options: EntityTransitionHistoryListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<HealthStateTransition> {
  return buildPagedAsyncIterator(
    context,
    () => _listSend(context, entityName, options),
    _listDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-10-01-preview",
      requestOptions: operationOptionsToRequestParameters(options),
    },
  );
}
