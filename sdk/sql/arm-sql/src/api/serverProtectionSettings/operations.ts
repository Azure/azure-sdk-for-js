// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext as Client } from "../index.js";
import type {
  ServerProtectionSettingsName,
  ServerProtectionSettings,
  _ServerProtectionSettingsListResult,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  serverProtectionSettingsSerializer,
  serverProtectionSettingsDeserializer,
  _serverProtectionSettingsListResultDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  ServerProtectionSettingsCreateOrUpdateOptionalParams,
  ServerProtectionSettingsListByServerOptionalParams,
  ServerProtectionSettingsGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _createOrUpdateSend(
  context: Client,
  resourceGroupName: string,
  serverName: string,
  serverProtectionSettingsName: ServerProtectionSettingsName,
  parameters: ServerProtectionSettings,
  options: ServerProtectionSettingsCreateOrUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/serverProtectionSettings/{serverProtectionSettingsName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      serverName: serverName,
      serverProtectionSettingsName: serverProtectionSettingsName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).put({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: serverProtectionSettingsSerializer(parameters),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<ServerProtectionSettings> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return serverProtectionSettingsDeserializer(result.body);
}

/**
 * Updates a server's protection settings. Returns HTTP 200 with the resource
 * if the update has completed, or HTTP 202 with operation metadata and polling
 * headers while it is pending. The same response contract applies to repeated
 * values. Follow
 * Azure-AsyncOperation for operation status: HTTP 200 with status InProgress,
 * Succeeded, Failed, or Canceled and error details on failure. The Location
 * endpoint returns HTTP 202 while pending, HTTP 200 with the complete settings
 * resource on success, or an appropriate HTTP error with the standard error
 * body on failure. Resource GET and LIST return HTTP 200 with the persisted
 * flag while the operation is pending. Requests to disable protection after opt-in are
 * rejected. This proxy resource does not expose provisioningState; update status
 * is available only through the operation polling endpoints.
 */
export function createOrUpdate(
  context: Client,
  resourceGroupName: string,
  serverName: string,
  serverProtectionSettingsName: ServerProtectionSettingsName,
  parameters: ServerProtectionSettings,
  options: ServerProtectionSettingsCreateOrUpdateOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<ServerProtectionSettings>, ServerProtectionSettings> {
  return getLongRunningPoller(context, _createOrUpdateDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _createOrUpdateSend(
        context,
        resourceGroupName,
        serverName,
        serverProtectionSettingsName,
        parameters,
        options,
      ),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-11-01-preview",
  }) as PollerLike<OperationState<ServerProtectionSettings>, ServerProtectionSettings>;
}

export function _listByServerSend(
  context: Client,
  resourceGroupName: string,
  serverName: string,
  options: ServerProtectionSettingsListByServerOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/serverProtectionSettings{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      serverName: serverName,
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

export async function _listByServerDeserialize(
  result: PathUncheckedResponse,
): Promise<_ServerProtectionSettingsListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _serverProtectionSettingsListResultDeserializer(result.body);
}

/** Lists the logical server's persisted protection settings. The collection contains the default resource. */
export function listByServer(
  context: Client,
  resourceGroupName: string,
  serverName: string,
  options: ServerProtectionSettingsListByServerOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<ServerProtectionSettings> {
  return buildPagedAsyncIterator(
    context,
    () => _listByServerSend(context, resourceGroupName, serverName, options),
    _listByServerDeserialize,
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
  resourceGroupName: string,
  serverName: string,
  serverProtectionSettingsName: ServerProtectionSettingsName,
  options: ServerProtectionSettingsGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/serverProtectionSettings/{serverProtectionSettingsName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      serverName: serverName,
      serverProtectionSettingsName: serverProtectionSettingsName,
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
): Promise<ServerProtectionSettings> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return serverProtectionSettingsDeserializer(result.body);
}

/** Gets the logical server's persisted protection settings, independently of pending updates. */
export async function get(
  context: Client,
  resourceGroupName: string,
  serverName: string,
  serverProtectionSettingsName: ServerProtectionSettingsName,
  options: ServerProtectionSettingsGetOptionalParams = { requestOptions: {} },
): Promise<ServerProtectionSettings> {
  const result = await _getSend(
    context,
    resourceGroupName,
    serverName,
    serverProtectionSettingsName,
    options,
  );
  return _getDeserialize(result);
}
