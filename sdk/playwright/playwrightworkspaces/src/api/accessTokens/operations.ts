// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PlaywrightContext as Client } from "../index.js";
import {
  AccessToken,
  accessTokenSerializer,
  accessTokenDeserializer,
  _PagedAccessToken,
  _pagedAccessTokenDeserializer,
} from "../../models/models.js";
import {
  PagedAsyncIterableIterator,
  buildPagedAsyncIterator,
} from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import {
  AccessTokensListOptionalParams,
  AccessTokensDeleteOptionalParams,
  AccessTokensGetOptionalParams,
  AccessTokensCreateOrReplaceOptionalParams,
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
  options: AccessTokensListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/playwrightworkspaces/{workspaceId}/access-tokens{?api%2Dversion}",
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

export async function _listDeserialize(result: PathUncheckedResponse): Promise<_PagedAccessToken> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return _pagedAccessTokenDeserializer(result.body);
}

/** Lists access tokens for the specified workspace ID. Supports OData query parameters: $select, $filter, $orderby, $top, and $skip. Default page size is 10. Use nextLink in response to fetch additional results. Requires Bearer JWT access token provided by Entra ID. */
export function list(
  context: Client,
  workspaceId: string,
  options: AccessTokensListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<AccessToken> {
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

export function _deleteAccessTokenSend(
  context: Client,
  workspaceId: string,
  accessTokenId: string,
  options: AccessTokensDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/playwrightworkspaces/{workspaceId}/access-tokens/{accessTokenId}{?api%2Dversion}",
    {
      workspaceId: workspaceId,
      accessTokenId: accessTokenId,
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

export async function _deleteAccessTokenDeserialize(result: PathUncheckedResponse): Promise<void> {
  const expectedStatuses = ["204"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return;
}

/** Deletes an access token for the workspace with the specified access token ID. Requires Bearer JWT access token provided by Entra ID. */
export async function deleteAccessToken(
  context: Client,
  workspaceId: string,
  accessTokenId: string,
  options: AccessTokensDeleteOptionalParams = { requestOptions: {} },
): Promise<void> {
  const result = await _deleteAccessTokenSend(context, workspaceId, accessTokenId, options);
  return _deleteAccessTokenDeserialize(result);
}

export function _getSend(
  context: Client,
  workspaceId: string,
  accessTokenId: string,
  options: AccessTokensGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/playwrightworkspaces/{workspaceId}/access-tokens/{accessTokenId}{?api%2Dversion}",
    {
      workspaceId: workspaceId,
      accessTokenId: accessTokenId,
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

export async function _getDeserialize(result: PathUncheckedResponse): Promise<AccessToken> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return accessTokenDeserializer(result.body);
}

/** Gets an access token for the workspace with the specified access token ID. Requires Bearer JWT access token provided by Entra ID. */
export async function get(
  context: Client,
  workspaceId: string,
  accessTokenId: string,
  options: AccessTokensGetOptionalParams = { requestOptions: {} },
): Promise<AccessToken> {
  const result = await _getSend(context, workspaceId, accessTokenId, options);
  return _getDeserialize(result);
}

export function _createOrReplaceSend(
  context: Client,
  workspaceId: string,
  accessTokenId: string,
  resource: AccessToken,
  options: AccessTokensCreateOrReplaceOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/playwrightworkspaces/{workspaceId}/access-tokens/{accessTokenId}{?api%2Dversion}",
    {
      workspaceId: workspaceId,
      accessTokenId: accessTokenId,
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
    body: accessTokenSerializer(resource),
  });
}

export async function _createOrReplaceDeserialize(
  result: PathUncheckedResponse,
): Promise<AccessToken> {
  const expectedStatuses = ["201", "200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return accessTokenDeserializer(result.body);
}

/** Creates an access token for the workspace with the specified access token ID and name. The ID and name must be unique among active access tokens for the user within a Playwright workspace. Requires Bearer JWT access token provided by Entra ID. */
export async function createOrReplace(
  context: Client,
  workspaceId: string,
  accessTokenId: string,
  resource: AccessToken,
  options: AccessTokensCreateOrReplaceOptionalParams = { requestOptions: {} },
): Promise<AccessToken> {
  const result = await _createOrReplaceSend(context, workspaceId, accessTokenId, resource, options);
  return _createOrReplaceDeserialize(result);
}
