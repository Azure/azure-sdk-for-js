// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PlaywrightContext as Client } from "../index.js";
import {
  BrowserProfile,
  browserProfileSerializer,
  browserProfileDeserializer,
  _PagedBrowserProfile,
  _pagedBrowserProfileDeserializer,
} from "../../models/models.js";
import {
  PagedAsyncIterableIterator,
  buildPagedAsyncIterator,
} from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import {
  BrowserProfilesDeleteOptionalParams,
  BrowserProfilesListOptionalParams,
  BrowserProfilesGetOptionalParams,
  BrowserProfilesCreateOrUpdateOptionalParams,
} from "./options.js";
import {
  StreamableMethod,
  PathUncheckedResponse,
  createRestError,
  operationOptionsToRequestParameters,
} from "@azure-rest/core-client";

export function _deleteBrowserProfileSend(
  context: Client,
  browserProfileId: string,
  options: BrowserProfilesDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/browser-profiles/{browserProfileId}{?api%2Dversion}",
    {
      browserProfileId: browserProfileId,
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

export async function _deleteBrowserProfileDeserialize(
  result: PathUncheckedResponse,
): Promise<void> {
  const expectedStatuses = ["204"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return;
}

/** Deletes the browser profile with the specified ID. */
export async function deleteBrowserProfile(
  context: Client,
  browserProfileId: string,
  options: BrowserProfilesDeleteOptionalParams = { requestOptions: {} },
): Promise<void> {
  const result = await _deleteBrowserProfileSend(context, browserProfileId, options);
  return _deleteBrowserProfileDeserialize(result);
}

export function _listSend(
  context: Client,
  options: BrowserProfilesListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/browser-profiles{?api%2Dversion}",
    {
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
): Promise<_PagedBrowserProfile> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return _pagedBrowserProfileDeserializer(result.body);
}

/** Lists browser profiles. Follow the nextLink URL in the response to retrieve the next page. */
export function list(
  context: Client,
  options: BrowserProfilesListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<BrowserProfile> {
  return buildPagedAsyncIterator(
    context,
    () => _listSend(context, options),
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
  browserProfileId: string,
  options: BrowserProfilesGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/browser-profiles/{browserProfileId}{?api%2Dversion}",
    {
      browserProfileId: browserProfileId,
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

export async function _getDeserialize(result: PathUncheckedResponse): Promise<BrowserProfile> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return browserProfileDeserializer(result.body);
}

/** Gets the browser profile with the specified ID. */
export async function get(
  context: Client,
  browserProfileId: string,
  options: BrowserProfilesGetOptionalParams = { requestOptions: {} },
): Promise<BrowserProfile> {
  const result = await _getSend(context, browserProfileId, options);
  return _getDeserialize(result);
}

export function _createOrUpdateSend(
  context: Client,
  browserProfileId: string,
  resource: BrowserProfile,
  options: BrowserProfilesCreateOrUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/browser-profiles/{browserProfileId}{?api%2Dversion}",
    {
      browserProfileId: browserProfileId,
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
    body: browserProfileSerializer(resource),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<BrowserProfile> {
  const expectedStatuses = ["201", "200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return browserProfileDeserializer(result.body);
}

/** Creates or updates a browser profile with the specified ID. Omitted properties remain unchanged on update. */
export async function createOrUpdate(
  context: Client,
  browserProfileId: string,
  resource: BrowserProfile,
  options: BrowserProfilesCreateOrUpdateOptionalParams = { requestOptions: {} },
): Promise<BrowserProfile> {
  const result = await _createOrUpdateSend(context, browserProfileId, resource, options);
  return _createOrUpdateDeserialize(result);
}
