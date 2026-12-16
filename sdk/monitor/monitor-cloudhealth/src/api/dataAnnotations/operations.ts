// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext as Client } from "../index.js";
import type { _DataAnnotationsPage, DataAnnotation } from "../../models/models.js";
import {
  entityDiagnosticDefaultErrorDeserializer,
  _dataAnnotationsPageDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type { DataAnnotationsListOptionalParams } from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listSend(
  context: Client,
  entityName: string,
  options: DataAnnotationsListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/api/entities/{entityName}/dataAnnotations{?api%2Dversion,startAt,endAt,maxpagesize,nextMarker}",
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
): Promise<_DataAnnotationsPage> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = entityDiagnosticDefaultErrorDeserializer(result.body);
    }

    throw error;
  }

  return _dataAnnotationsPageDeserializer(result.body);
}

/** Return the data annotations recorded for an entity, newest first. */
export function list(
  context: Client,
  entityName: string,
  options: DataAnnotationsListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<DataAnnotation> {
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
