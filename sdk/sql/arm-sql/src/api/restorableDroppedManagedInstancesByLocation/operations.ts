// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext as Client } from "../index.js";
import type {
  RestorableDroppedManagedInstanceByLocation,
  _RestorableDroppedManagedInstanceByLocationListResult,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  restorableDroppedManagedInstanceByLocationDeserializer,
  _restorableDroppedManagedInstanceByLocationListResultDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  RestorableDroppedManagedInstancesByLocationListByLocationOptionalParams,
  RestorableDroppedManagedInstancesByLocationGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listByLocationSend(
  context: Client,
  locationName: string,
  options: RestorableDroppedManagedInstancesByLocationListByLocationOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/restorableDroppedManagedInstances{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      locationName: locationName,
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

export async function _listByLocationDeserialize(
  result: PathUncheckedResponse,
): Promise<_RestorableDroppedManagedInstanceByLocationListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _restorableDroppedManagedInstanceByLocationListResultDeserializer(result.body);
}

/** Gets a list of restorable dropped managed instances in a location. */
export function listByLocation(
  context: Client,
  locationName: string,
  options: RestorableDroppedManagedInstancesByLocationListByLocationOptionalParams = {
    requestOptions: {},
  },
): PagedAsyncIterableIterator<RestorableDroppedManagedInstanceByLocation> {
  return buildPagedAsyncIterator(
    context,
    () => _listByLocationSend(context, locationName, options),
    _listByLocationDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-11-01-preview",
    },
  );
}

export function _getSend(
  context: Client,
  locationName: string,
  restorableDroppedManagedInstanceId: string,
  options: RestorableDroppedManagedInstancesByLocationGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/restorableDroppedManagedInstances/{restorableDroppedManagedInstanceId}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      locationName: locationName,
      restorableDroppedManagedInstanceId: restorableDroppedManagedInstanceId,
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

export async function _getDeserialize(
  result: PathUncheckedResponse,
): Promise<RestorableDroppedManagedInstanceByLocation> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return restorableDroppedManagedInstanceByLocationDeserializer(result.body);
}

/** Gets a restorable dropped managed instance in a location. */
export async function get(
  context: Client,
  locationName: string,
  restorableDroppedManagedInstanceId: string,
  options: RestorableDroppedManagedInstancesByLocationGetOptionalParams = { requestOptions: {} },
): Promise<RestorableDroppedManagedInstanceByLocation> {
  const result = await _getSend(context, locationName, restorableDroppedManagedInstanceId, options);
  return _getDeserialize(result);
}
