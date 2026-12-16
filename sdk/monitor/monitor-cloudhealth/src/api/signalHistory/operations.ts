// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext as Client } from "../index.js";
import type { _SignalDataPointHistoryPage, SignalHistoryDataPoint } from "../../models/models.js";
import {
  entityDiagnosticDefaultErrorDeserializer,
  _signalDataPointHistoryPageDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type { SignalHistoryListOptionalParams } from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listSend(
  context: Client,
  entityName: string,
  signalName: string,
  options: SignalHistoryListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/api/entities/{entityName}/signals/{signalName}/history{?api%2Dversion,startAt,endAt,maxpagesize,nextMarker}",
    {
      entityName: entityName,
      signalName: signalName,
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
): Promise<_SignalDataPointHistoryPage> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = entityDiagnosticDefaultErrorDeserializer(result.body);
    }

    throw error;
  }

  return _signalDataPointHistoryPageDeserializer(result.body);
}

/** Return the data points recorded for an entity's signal, newest first. */
export function list(
  context: Client,
  entityName: string,
  signalName: string,
  options: SignalHistoryListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<SignalHistoryDataPoint> {
  return buildPagedAsyncIterator(
    context,
    () => _listSend(context, entityName, signalName, options),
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
