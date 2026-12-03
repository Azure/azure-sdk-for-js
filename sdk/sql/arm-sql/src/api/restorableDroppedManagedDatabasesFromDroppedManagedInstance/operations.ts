// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext as Client } from "../index.js";
import type {
  RestorableDroppedManagedDatabaseFromDroppedManagedInstance,
  _RestorableDroppedManagedDatabaseFromDroppedManagedInstanceListResult,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  restorableDroppedManagedDatabaseFromDroppedManagedInstanceDeserializer,
  _restorableDroppedManagedDatabaseFromDroppedManagedInstanceListResultDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  RestorableDroppedManagedDatabasesFromDroppedManagedInstanceListByDroppedManagedInstanceOptionalParams,
  RestorableDroppedManagedDatabasesFromDroppedManagedInstanceGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listByDroppedManagedInstanceSend(
  context: Client,
  locationName: string,
  restorableDroppedManagedInstanceId: string,
  options: RestorableDroppedManagedDatabasesFromDroppedManagedInstanceListByDroppedManagedInstanceOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/restorableDroppedManagedInstances/{restorableDroppedManagedInstanceId}/restorableDroppedManagedDatabases{?api%2Dversion}",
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

export async function _listByDroppedManagedInstanceDeserialize(
  result: PathUncheckedResponse,
): Promise<_RestorableDroppedManagedDatabaseFromDroppedManagedInstanceListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _restorableDroppedManagedDatabaseFromDroppedManagedInstanceListResultDeserializer(
    result.body,
  );
}

/** Gets restorable databases under a dropped managed instance. */
export function listByDroppedManagedInstance(
  context: Client,
  locationName: string,
  restorableDroppedManagedInstanceId: string,
  options: RestorableDroppedManagedDatabasesFromDroppedManagedInstanceListByDroppedManagedInstanceOptionalParams = {
    requestOptions: {},
  },
): PagedAsyncIterableIterator<RestorableDroppedManagedDatabaseFromDroppedManagedInstance> {
  return buildPagedAsyncIterator(
    context,
    () =>
      _listByDroppedManagedInstanceSend(
        context,
        locationName,
        restorableDroppedManagedInstanceId,
        options,
      ),
    _listByDroppedManagedInstanceDeserialize,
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
  restorableDroppedDatabaseId: string,
  options: RestorableDroppedManagedDatabasesFromDroppedManagedInstanceGetOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/restorableDroppedManagedInstances/{restorableDroppedManagedInstanceId}/restorableDroppedManagedDatabases/{restorableDroppedDatabaseId}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      locationName: locationName,
      restorableDroppedManagedInstanceId: restorableDroppedManagedInstanceId,
      restorableDroppedDatabaseId: restorableDroppedDatabaseId,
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
): Promise<RestorableDroppedManagedDatabaseFromDroppedManagedInstance> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return restorableDroppedManagedDatabaseFromDroppedManagedInstanceDeserializer(result.body);
}

/** Gets a restorable database under a dropped managed instance. */
export async function get(
  context: Client,
  locationName: string,
  restorableDroppedManagedInstanceId: string,
  restorableDroppedDatabaseId: string,
  options: RestorableDroppedManagedDatabasesFromDroppedManagedInstanceGetOptionalParams = {
    requestOptions: {},
  },
): Promise<RestorableDroppedManagedDatabaseFromDroppedManagedInstance> {
  const result = await _getSend(
    context,
    locationName,
    restorableDroppedManagedInstanceId,
    restorableDroppedDatabaseId,
    options,
  );
  return _getDeserialize(result);
}
