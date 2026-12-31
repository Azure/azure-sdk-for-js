// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { NetworkManagementContext as Client } from "../index.js";
import type { VerifierWorkspace, _VerifierWorkspaceListResult } from "../../models/models.js";
import {
  commonErrorResponseDeserializer,
  verifierWorkspaceSerializer,
  verifierWorkspaceDeserializer,
  verifierWorkspaceUpdateSerializer,
  _verifierWorkspaceListResultDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  VerifierWorkspacesListOptionalParams,
  VerifierWorkspacesDeleteOptionalParams,
  VerifierWorkspacesUpdateOptionalParams,
  VerifierWorkspacesCreateOptionalParams,
  VerifierWorkspacesGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _listSend(
  context: Client,
  resourceGroupName: string,
  networkManagerName: string,
  options: VerifierWorkspacesListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/verifierWorkspaces{?api%2Dversion,skipToken,skip,top,sortKey,sortValue}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      networkManagerName: networkManagerName,
      "api%2Dversion": context.apiVersion ?? "2026-07-01",
      skipToken: options?.skipToken,
      skip: options?.skip,
      top: options?.top,
      sortKey: options?.sortKey,
      sortValue: options?.sortValue,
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
): Promise<_VerifierWorkspaceListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = commonErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _verifierWorkspaceListResultDeserializer(result.body);
}

/** Gets list of Verifier Workspaces. */
export function list(
  context: Client,
  resourceGroupName: string,
  networkManagerName: string,
  options: VerifierWorkspacesListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<VerifierWorkspace> {
  return buildPagedAsyncIterator(
    context,
    () => _listSend(context, resourceGroupName, networkManagerName, options),
    _listDeserialize,
    ["200"],
    { itemName: "value", nextLinkName: "nextLink", apiVersion: context.apiVersion ?? "2026-07-01" },
  );
}

export function _$deleteSend(
  context: Client,
  resourceGroupName: string,
  networkManagerName: string,
  workspaceName: string,
  options: VerifierWorkspacesDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/verifierWorkspaces/{workspaceName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      networkManagerName: networkManagerName,
      workspaceName: workspaceName,
      "api%2Dversion": context.apiVersion ?? "2026-07-01",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).delete({
    ...operationOptionsToRequestParameters(options),
    headers: {
      ...(options?.ifMatch !== undefined ? { "if-match": options?.ifMatch } : {}),
      ...options.requestOptions?.headers,
    },
  });
}

export async function _$deleteDeserialize(result: PathUncheckedResponse): Promise<void> {
  const expectedStatuses = ["202", "204", "200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = commonErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return;
}

/**
 * Deletes Verifier Workspace.
 *
 * **Important:** If you set conditional headers (e.g., `If-Unmodified-Since`, `If-Match`),
 * the service may return:
 * - `412 Precondition Failed` if the resource changed since the specified condition.
 * - `304 Not Modified` for GET requests if the resource has not changed.
 *
 * The SDK does not automatically retry or resolve conflicts.
 * You should handle these status codes in your application logic.
 */
export function $delete(
  context: Client,
  resourceGroupName: string,
  networkManagerName: string,
  workspaceName: string,
  options: VerifierWorkspacesDeleteOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<void>, void> {
  return getLongRunningPoller(context, _$deleteDeserialize, ["202", "204", "200"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _$deleteSend(context, resourceGroupName, networkManagerName, workspaceName, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-07-01",
  }) as PollerLike<OperationState<void>, void>;
}

export function _updateSend(
  context: Client,
  resourceGroupName: string,
  networkManagerName: string,
  workspaceName: string,
  options: VerifierWorkspacesUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/verifierWorkspaces/{workspaceName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      networkManagerName: networkManagerName,
      workspaceName: workspaceName,
      "api%2Dversion": context.apiVersion ?? "2026-07-01",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).patch({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: {
      ...(options?.ifMatch !== undefined ? { "if-match": options?.ifMatch } : {}),
      accept: "application/json",
      ...options.requestOptions?.headers,
    },
    body: !options?.body ? options?.body : verifierWorkspaceUpdateSerializer(options?.body),
  });
}

export async function _updateDeserialize(
  result: PathUncheckedResponse,
): Promise<VerifierWorkspace> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = commonErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return verifierWorkspaceDeserializer(result.body);
}

/**
 * Updates Verifier Workspace.
 *
 * **Important:** If you set conditional headers (e.g., `If-Unmodified-Since`, `If-Match`),
 * the service may return:
 * - `412 Precondition Failed` if the resource changed since the specified condition.
 * - `304 Not Modified` for GET requests if the resource has not changed.
 *
 * The SDK does not automatically retry or resolve conflicts.
 * You should handle these status codes in your application logic.
 */
export async function update(
  context: Client,
  resourceGroupName: string,
  networkManagerName: string,
  workspaceName: string,
  options: VerifierWorkspacesUpdateOptionalParams = { requestOptions: {} },
): Promise<VerifierWorkspace> {
  const result = await _updateSend(
    context,
    resourceGroupName,
    networkManagerName,
    workspaceName,
    options,
  );
  return _updateDeserialize(result);
}

export function _createSend(
  context: Client,
  resourceGroupName: string,
  networkManagerName: string,
  workspaceName: string,
  body: VerifierWorkspace,
  options: VerifierWorkspacesCreateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/verifierWorkspaces/{workspaceName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      networkManagerName: networkManagerName,
      workspaceName: workspaceName,
      "api%2Dversion": context.apiVersion ?? "2026-07-01",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).put({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: {
      ...(options?.ifMatch !== undefined ? { "if-match": options?.ifMatch } : {}),
      accept: "application/json",
      ...options.requestOptions?.headers,
    },
    body: verifierWorkspaceSerializer(body),
  });
}

export async function _createDeserialize(
  result: PathUncheckedResponse,
): Promise<VerifierWorkspace> {
  const expectedStatuses = ["200", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = commonErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return verifierWorkspaceDeserializer(result.body);
}

/**
 * Creates Verifier Workspace.
 *
 * **Important:** If you set conditional headers (e.g., `If-Unmodified-Since`, `If-Match`),
 * the service may return:
 * - `412 Precondition Failed` if the resource changed since the specified condition.
 * - `304 Not Modified` for GET requests if the resource has not changed.
 *
 * The SDK does not automatically retry or resolve conflicts.
 * You should handle these status codes in your application logic.
 */
export async function create(
  context: Client,
  resourceGroupName: string,
  networkManagerName: string,
  workspaceName: string,
  body: VerifierWorkspace,
  options: VerifierWorkspacesCreateOptionalParams = { requestOptions: {} },
): Promise<VerifierWorkspace> {
  const result = await _createSend(
    context,
    resourceGroupName,
    networkManagerName,
    workspaceName,
    body,
    options,
  );
  return _createDeserialize(result);
}

export function _getSend(
  context: Client,
  resourceGroupName: string,
  networkManagerName: string,
  workspaceName: string,
  options: VerifierWorkspacesGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/verifierWorkspaces/{workspaceName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      networkManagerName: networkManagerName,
      workspaceName: workspaceName,
      "api%2Dversion": context.apiVersion ?? "2026-07-01",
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

export async function _getDeserialize(result: PathUncheckedResponse): Promise<VerifierWorkspace> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = commonErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return verifierWorkspaceDeserializer(result.body);
}

/** Gets Verifier Workspace. */
export async function get(
  context: Client,
  resourceGroupName: string,
  networkManagerName: string,
  workspaceName: string,
  options: VerifierWorkspacesGetOptionalParams = { requestOptions: {} },
): Promise<VerifierWorkspace> {
  const result = await _getSend(
    context,
    resourceGroupName,
    networkManagerName,
    workspaceName,
    options,
  );
  return _getDeserialize(result);
}
