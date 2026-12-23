// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AIProjectContext as Client } from "../../index.js";
import type { KnowledgeBase, _KnowledgeListResultKnowledgeBase } from "../../../models/models.js";
import {
  apiErrorResponseDeserializer,
  knowledgeBaseSerializer,
  knowledgeBaseDeserializer,
  _knowledgeListResultKnowledgeBaseDeserializer,
} from "../../../models/models.js";
import type { PagedAsyncIterableIterator } from "@azure/core-paging";
import { buildPagedAsyncIterator } from "../../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../../static-helpers/urlTemplate.js";
import type {
  BetaKnowledgeBasesDeleteOptionalParams,
  BetaKnowledgeBasesListOptionalParams,
  BetaKnowledgeBasesGetOptionalParams,
  BetaKnowledgeBasesCreateOrUpdateOptionalParams,
  BetaKnowledgeBasesCreateOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _deleteKnowledgeBaseSend(
  context: Client,
  name: string,
  options: BetaKnowledgeBasesDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/knowledge_bases/{name}{?api%2Dversion}",
    {
      name: name,
      "api%2Dversion": context.apiVersion ?? "v1",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).delete({
    ...operationOptionsToRequestParameters(options),
    headers: {
      ...(options?.ifMatch !== undefined ? { "if-match": options?.ifMatch } : {}),
      ...(options?.ifNoneMatch !== undefined ? { "if-none-match": options?.ifNoneMatch } : {}),
      ...options.requestOptions?.headers,
      "foundry-features": "Knowledge=V2Preview",
    },
  });
}

export async function _deleteKnowledgeBaseDeserialize(
  result: PathUncheckedResponse,
): Promise<void> {
  const expectedStatuses = ["204"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = apiErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return;
}

/**
 * Delete a knowledge-base definition without deleting shared sources or customer content.
 *
 * **Important:** If you set conditional headers (e.g., `If-Unmodified-Since`, `If-Match`),
 * the service may return:
 * - `412 Precondition Failed` if the resource changed since the specified condition.
 * - `304 Not Modified` for GET requests if the resource has not changed.
 *
 * The SDK does not automatically retry or resolve conflicts.
 * You should handle these status codes in your application logic.
 */
export async function deleteKnowledgeBase(
  context: Client,
  name: string,
  options: BetaKnowledgeBasesDeleteOptionalParams = { requestOptions: {} },
): Promise<void> {
  const result = await _deleteKnowledgeBaseSend(context, name, options);
  return _deleteKnowledgeBaseDeserialize(result);
}

export function _listSend(
  context: Client,
  options: BetaKnowledgeBasesListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/knowledge_bases{?limit,search,search_type,api%2Dversion}",
    {
      limit: options?.limit,
      search: options?.search,
      search_type: options?.searchType,
      "api%2Dversion": context.apiVersion ?? "v1",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: {
      accept: "application/json",
      ...options.requestOptions?.headers,
      "foundry-features": "Knowledge=V2Preview",
    },
  });
}

export async function _listDeserialize(
  result: PathUncheckedResponse,
): Promise<_KnowledgeListResultKnowledgeBase> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = apiErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _knowledgeListResultKnowledgeBaseDeserializer(result.body);
}

/** List saved definitions with lazy, server-driven continuation. */
export function list(
  context: Client,
  options: BetaKnowledgeBasesListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<KnowledgeBase> {
  return buildPagedAsyncIterator(
    context,
    () => _listSend(context, options),
    _listDeserialize,
    ["200"],
    {
      itemName: "data",
      nextLinkName: "next_link",
      nextPageRequestOptions: {
        ...operationOptionsToRequestParameters(options),
        headers: {
          accept: "application/json",
          ...options.requestOptions?.headers,
          "foundry-features": "Knowledge=V2Preview",
        },
      },
    },
  );
}

export function _getSend(
  context: Client,
  name: string,
  options: BetaKnowledgeBasesGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/knowledge_bases/{name}{?api%2Dversion}",
    {
      name: name,
      "api%2Dversion": context.apiVersion ?? "v1",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: {
      accept: "application/json",
      ...options.requestOptions?.headers,
      "foundry-features": "Knowledge=V2Preview",
    },
  });
}

export async function _getDeserialize(result: PathUncheckedResponse): Promise<KnowledgeBase> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = apiErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return knowledgeBaseDeserializer(result.body);
}

/** Read the saved configuration, not the knowledge-base content. */
export async function get(
  context: Client,
  name: string,
  options: BetaKnowledgeBasesGetOptionalParams = { requestOptions: {} },
): Promise<KnowledgeBase> {
  const result = await _getSend(context, name, options);
  return _getDeserialize(result);
}

export function _createOrUpdateSend(
  context: Client,
  name: string,
  knowledgeBase: KnowledgeBase,
  options: BetaKnowledgeBasesCreateOrUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/knowledge_bases/{name}{?api%2Dversion}",
    {
      name: name,
      "api%2Dversion": context.apiVersion ?? "v1",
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
      ...(options?.ifNoneMatch !== undefined ? { "if-none-match": options?.ifNoneMatch } : {}),
      accept: "application/json",
      ...options.requestOptions?.headers,
      "foundry-features": "Knowledge=V2Preview",
    },
    body: knowledgeBaseSerializer(knowledgeBase),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<KnowledgeBase> {
  const expectedStatuses = ["200", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = apiErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return knowledgeBaseDeserializer(result.body);
}

/**
 * Create or fully replace a definition, honoring caller-supplied preconditions.
 *
 * **Important:** If you set conditional headers (e.g., `If-Unmodified-Since`, `If-Match`),
 * the service may return:
 * - `412 Precondition Failed` if the resource changed since the specified condition.
 * - `304 Not Modified` for GET requests if the resource has not changed.
 *
 * The SDK does not automatically retry or resolve conflicts.
 * You should handle these status codes in your application logic.
 */
export async function createOrUpdate(
  context: Client,
  name: string,
  knowledgeBase: KnowledgeBase,
  options: BetaKnowledgeBasesCreateOrUpdateOptionalParams = { requestOptions: {} },
): Promise<KnowledgeBase> {
  const result = await _createOrUpdateSend(context, name, knowledgeBase, options);
  return _createOrUpdateDeserialize(result);
}

export function _createSend(
  context: Client,
  knowledgeBase: KnowledgeBase,
  options: BetaKnowledgeBasesCreateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/knowledge_bases{?api%2Dversion}",
    {
      "api%2Dversion": context.apiVersion ?? "v1",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: {
      accept: "application/json",
      ...options.requestOptions?.headers,
      "foundry-features": "Knowledge=V2Preview",
    },
    body: knowledgeBaseSerializer(knowledgeBase),
  });
}

export async function _createDeserialize(result: PathUncheckedResponse): Promise<KnowledgeBase> {
  const expectedStatuses = ["201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = apiErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return knowledgeBaseDeserializer(result.body);
}

/** Create a knowledge base. A duplicate name does not overwrite the saved definition. */
export async function create(
  context: Client,
  knowledgeBase: KnowledgeBase,
  options: BetaKnowledgeBasesCreateOptionalParams = { requestOptions: {} },
): Promise<KnowledgeBase> {
  const result = await _createSend(context, knowledgeBase, options);
  return _createDeserialize(result);
}
