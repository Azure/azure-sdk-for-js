// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PlaywrightContext as Client } from "../index.js";
import {
  BrowserSession,
  browserSessionDeserializer,
  _PagedBrowserSession,
  _pagedBrowserSessionDeserializer,
  PatchRequestBrowserSession,
  patchRequestBrowserSessionSerializer,
  patchRequestBrowserSessionDeserializer,
} from "../../models/models.js";
import {
  PagedAsyncIterableIterator,
  buildPagedAsyncIterator,
} from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import {
  BrowserSessionsCreateOrUpdateOptionalParams,
  BrowserSessionsListOptionalParams,
  BrowserSessionsGetOptionalParams,
} from "./options.js";
import {
  StreamableMethod,
  PathUncheckedResponse,
  createRestError,
  operationOptionsToRequestParameters,
} from "@azure-rest/core-client";

export function _createOrUpdateSend(
  context: Client,
  workspaceId: string,
  sessionId: string,
  resource: PatchRequestBrowserSession,
  options: BrowserSessionsCreateOrUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/playwrightworkspaces/{workspaceId}/browser-sessions/{sessionId}{?api%2Dversion}",
    {
      workspaceId: workspaceId,
      sessionId: sessionId,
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
    body: patchRequestBrowserSessionSerializer(resource),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<PatchRequestBrowserSession> {
  const expectedStatuses = ["201", "200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return patchRequestBrowserSessionDeserializer(result.body);
}

/** Creates or updates a browser session for the specified session and workspace ID. The sourceId and sourceType are supplied through request headers. Requires Bearer JWT access token provided by Entra ID. */
export async function createOrUpdate(
  context: Client,
  workspaceId: string,
  sessionId: string,
  resource: PatchRequestBrowserSession,
  options: BrowserSessionsCreateOrUpdateOptionalParams = { requestOptions: {} },
): Promise<PatchRequestBrowserSession> {
  const result = await _createOrUpdateSend(context, workspaceId, sessionId, resource, options);
  return _createOrUpdateDeserialize(result);
}

export function _listSend(
  context: Client,
  workspaceId: string,
  options: BrowserSessionsListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/playwrightworkspaces/{workspaceId}/browser-sessions{?api%2Dversion}",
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

export async function _listDeserialize(
  result: PathUncheckedResponse,
): Promise<_PagedBrowserSession> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return _pagedBrowserSessionDeserializer(result.body);
}

/** Lists browser sessions for the specified workspace ID. Supports OData query parameters such as $filter and $top. Default page size is 10. Use nextLink in response to fetch additional results. Requires Bearer JWT access token provided by Entra ID. */
export function list(
  context: Client,
  workspaceId: string,
  options: BrowserSessionsListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<BrowserSession> {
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

export function _getSend(
  context: Client,
  workspaceId: string,
  sessionId: string,
  options: BrowserSessionsGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/playwrightworkspaces/{workspaceId}/browser-sessions/{sessionId}{?api%2Dversion}",
    {
      workspaceId: workspaceId,
      sessionId: sessionId,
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

export async function _getDeserialize(result: PathUncheckedResponse): Promise<BrowserSession> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return browserSessionDeserializer(result.body);
}

/** Get a browser session for the specified session and workspace ID. Requires Bearer JWT access token provided by Entra ID. */
export async function get(
  context: Client,
  workspaceId: string,
  sessionId: string,
  options: BrowserSessionsGetOptionalParams = { requestOptions: {} },
): Promise<BrowserSession> {
  const result = await _getSend(context, workspaceId, sessionId, options);
  return _getDeserialize(result);
}
