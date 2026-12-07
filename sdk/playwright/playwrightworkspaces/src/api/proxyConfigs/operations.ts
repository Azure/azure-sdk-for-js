// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PlaywrightContext as Client } from "../index.js";
import {
  ProxyConfig,
  proxyConfigSerializer,
  proxyConfigDeserializer,
  _PagedProxyConfig,
  _pagedProxyConfigDeserializer,
} from "../../models/models.js";
import {
  PagedAsyncIterableIterator,
  buildPagedAsyncIterator,
} from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import {
  ProxyConfigsListOptionalParams,
  ProxyConfigsDeleteOptionalParams,
  ProxyConfigsGetOptionalParams,
  ProxyConfigsUpdateOptionalParams,
  ProxyConfigsCreateOrReplaceOptionalParams,
} from "./options.js";
import {
  StreamableMethod,
  PathUncheckedResponse,
  createRestError,
  operationOptionsToRequestParameters,
} from "@azure-rest/core-client";

export function _listSend(
  context: Client,
  workspaceId: string,
  options: ProxyConfigsListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/playwrightworkspaces/{workspaceId}/proxy-configs{?api%2Dversion}",
    {
      workspaceId: workspaceId,
      "api%2Dversion": context.apiVersion ?? "2026-12-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: {
      ...(options?.clientRequestId !== undefined
        ? { "x-ms-client-request-id": options?.clientRequestId }
        : {}),
      ...(options?.xMsUseragent !== undefined ? { "x-ms-useragent": options?.xMsUseragent } : {}),
      accept: "application/json",
      ...options.requestOptions?.headers,
    },
  });
}

export async function _listDeserialize(result: PathUncheckedResponse): Promise<_PagedProxyConfig> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return _pagedProxyConfigDeserializer(result.body);
}

/** Lists saved proxy configurations. Supports query parameters like top, skip, and filter. Default page size is 10. Use nextLink in response to fetch additional results. */
export function list(
  context: Client,
  workspaceId: string,
  options: ProxyConfigsListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<ProxyConfig> {
  return buildPagedAsyncIterator(
    context,
    () => _listSend(context, workspaceId, options),
    _listDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-12-01-preview",
    },
  );
}

export function _deleteProxyConfigSend(
  context: Client,
  workspaceId: string,
  proxyConfigId: string,
  options: ProxyConfigsDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/playwrightworkspaces/{workspaceId}/proxy-configs/{proxyConfigId}{?api%2Dversion}",
    {
      workspaceId: workspaceId,
      proxyConfigId: proxyConfigId,
      "api%2Dversion": context.apiVersion ?? "2026-12-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).delete({
    ...operationOptionsToRequestParameters(options),
    headers: {
      ...(options?.clientRequestId !== undefined
        ? { "x-ms-client-request-id": options?.clientRequestId }
        : {}),
      ...(options?.xMsUseragent !== undefined ? { "x-ms-useragent": options?.xMsUseragent } : {}),
      ...options.requestOptions?.headers,
    },
  });
}

export async function _deleteProxyConfigDeserialize(result: PathUncheckedResponse): Promise<void> {
  const expectedStatuses = ["204"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return;
}

/** Deletes a proxy configuration. */
export async function deleteProxyConfig(
  context: Client,
  workspaceId: string,
  proxyConfigId: string,
  options: ProxyConfigsDeleteOptionalParams = { requestOptions: {} },
): Promise<void> {
  const result = await _deleteProxyConfigSend(context, workspaceId, proxyConfigId, options);
  return _deleteProxyConfigDeserialize(result);
}

export function _getSend(
  context: Client,
  workspaceId: string,
  proxyConfigId: string,
  options: ProxyConfigsGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/playwrightworkspaces/{workspaceId}/proxy-configs/{proxyConfigId}{?api%2Dversion}",
    {
      workspaceId: workspaceId,
      proxyConfigId: proxyConfigId,
      "api%2Dversion": context.apiVersion ?? "2026-12-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: {
      ...(options?.clientRequestId !== undefined
        ? { "x-ms-client-request-id": options?.clientRequestId }
        : {}),
      ...(options?.xMsUseragent !== undefined ? { "x-ms-useragent": options?.xMsUseragent } : {}),
      accept: "application/json",
      ...options.requestOptions?.headers,
    },
  });
}

export async function _getDeserialize(result: PathUncheckedResponse): Promise<ProxyConfig> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return proxyConfigDeserializer(result.body);
}

/** Gets a saved proxy configuration. */
export async function get(
  context: Client,
  workspaceId: string,
  proxyConfigId: string,
  options: ProxyConfigsGetOptionalParams = { requestOptions: {} },
): Promise<ProxyConfig> {
  const result = await _getSend(context, workspaceId, proxyConfigId, options);
  return _getDeserialize(result);
}

export function _updateSend(
  context: Client,
  workspaceId: string,
  proxyConfigId: string,
  resource: ProxyConfig,
  options: ProxyConfigsUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/playwrightworkspaces/{workspaceId}/proxy-configs/{proxyConfigId}{?api%2Dversion}",
    {
      workspaceId: workspaceId,
      proxyConfigId: proxyConfigId,
      "api%2Dversion": context.apiVersion ?? "2026-12-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).patch({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/merge-patch+json",
    headers: {
      ...(options?.clientRequestId !== undefined
        ? { "x-ms-client-request-id": options?.clientRequestId }
        : {}),
      ...(options?.xMsUseragent !== undefined ? { "x-ms-useragent": options?.xMsUseragent } : {}),
      accept: "application/json",
      ...options.requestOptions?.headers,
    },
    body: proxyConfigSerializer(resource),
  });
}

export async function _updateDeserialize(result: PathUncheckedResponse): Promise<ProxyConfig> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return proxyConfigDeserializer(result.body);
}

/** Updates an existing proxy configuration and returns it. */
export async function update(
  context: Client,
  workspaceId: string,
  proxyConfigId: string,
  resource: ProxyConfig,
  options: ProxyConfigsUpdateOptionalParams = { requestOptions: {} },
): Promise<ProxyConfig> {
  const result = await _updateSend(context, workspaceId, proxyConfigId, resource, options);
  return _updateDeserialize(result);
}

export function _createOrReplaceSend(
  context: Client,
  workspaceId: string,
  proxyConfigId: string,
  resource: ProxyConfig,
  options: ProxyConfigsCreateOrReplaceOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/playwrightworkspaces/{workspaceId}/proxy-configs/{proxyConfigId}{?api%2Dversion}",
    {
      workspaceId: workspaceId,
      proxyConfigId: proxyConfigId,
      "api%2Dversion": context.apiVersion ?? "2026-12-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).put({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: {
      ...(options?.clientRequestId !== undefined
        ? { "x-ms-client-request-id": options?.clientRequestId }
        : {}),
      ...(options?.xMsUseragent !== undefined ? { "x-ms-useragent": options?.xMsUseragent } : {}),
      accept: "application/json",
      ...options.requestOptions?.headers,
    },
    body: proxyConfigSerializer(resource),
  });
}

export async function _createOrReplaceDeserialize(
  result: PathUncheckedResponse,
): Promise<ProxyConfig> {
  const expectedStatuses = ["201", "200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return proxyConfigDeserializer(result.body);
}

/** Creates or replaces a proxy configuration and returns it. */
export async function createOrReplace(
  context: Client,
  workspaceId: string,
  proxyConfigId: string,
  resource: ProxyConfig,
  options: ProxyConfigsCreateOrReplaceOptionalParams = { requestOptions: {} },
): Promise<ProxyConfig> {
  const result = await _createOrReplaceSend(context, workspaceId, proxyConfigId, resource, options);
  return _createOrReplaceDeserialize(result);
}
