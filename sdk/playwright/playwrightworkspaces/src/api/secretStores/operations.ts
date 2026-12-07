// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PlaywrightContext as Client } from "../index.js";
import {
  SecretStore,
  secretStoreSerializer,
  secretStoreDeserializer,
  _PagedSecretStore,
  _pagedSecretStoreDeserializer,
} from "../../models/models.js";
import {
  PagedAsyncIterableIterator,
  buildPagedAsyncIterator,
} from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import {
  SecretStoresDeleteOptionalParams,
  SecretStoresListOptionalParams,
  SecretStoresGetOptionalParams,
  SecretStoresCreateOrUpdateOptionalParams,
} from "./options.js";
import {
  StreamableMethod,
  PathUncheckedResponse,
  createRestError,
  operationOptionsToRequestParameters,
} from "@azure-rest/core-client";

export function _deleteSecretStoreSend(
  context: Client,
  secretStoreId: string,
  options: SecretStoresDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/secret-stores/{secretStoreId}{?api%2Dversion}",
    {
      secretStoreId: secretStoreId,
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

export async function _deleteSecretStoreDeserialize(result: PathUncheckedResponse): Promise<void> {
  const expectedStatuses = ["204"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return;
}

/** Deletes the secret store with the specified ID. */
export async function deleteSecretStore(
  context: Client,
  secretStoreId: string,
  options: SecretStoresDeleteOptionalParams = { requestOptions: {} },
): Promise<void> {
  const result = await _deleteSecretStoreSend(context, secretStoreId, options);
  return _deleteSecretStoreDeserialize(result);
}

export function _listSend(
  context: Client,
  options: SecretStoresListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/secret-stores{?api%2Dversion}",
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

export async function _listDeserialize(result: PathUncheckedResponse): Promise<_PagedSecretStore> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return _pagedSecretStoreDeserializer(result.body);
}

/** Lists secret stores, using nextLink to retrieve additional pages. */
export function list(
  context: Client,
  options: SecretStoresListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<SecretStore> {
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
  secretStoreId: string,
  options: SecretStoresGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/secret-stores/{secretStoreId}{?api%2Dversion}",
    {
      secretStoreId: secretStoreId,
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

export async function _getDeserialize(result: PathUncheckedResponse): Promise<SecretStore> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return secretStoreDeserializer(result.body);
}

/** Gets the secret store with the specified ID. */
export async function get(
  context: Client,
  secretStoreId: string,
  options: SecretStoresGetOptionalParams = { requestOptions: {} },
): Promise<SecretStore> {
  const result = await _getSend(context, secretStoreId, options);
  return _getDeserialize(result);
}

export function _createOrUpdateSend(
  context: Client,
  secretStoreId: string,
  resource: SecretStore,
  options: SecretStoresCreateOrUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/secret-stores/{secretStoreId}{?api%2Dversion}",
    {
      secretStoreId: secretStoreId,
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
    body: secretStoreSerializer(resource),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<SecretStore> {
  const expectedStatuses = ["201", "200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return secretStoreDeserializer(result.body);
}

/** Creates or updates a secret store with the specified ID. Omitted properties remain unchanged on update. */
export async function createOrUpdate(
  context: Client,
  secretStoreId: string,
  resource: SecretStore,
  options: SecretStoresCreateOrUpdateOptionalParams = { requestOptions: {} },
): Promise<SecretStore> {
  const result = await _createOrUpdateSend(context, secretStoreId, resource, options);
  return _createOrUpdateDeserialize(result);
}
