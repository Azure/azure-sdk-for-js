// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AIProjectContext as Client } from "../../index.js";
import type {
  KnowledgeSourceUnion,
  KnowledgeSourceFile,
  KnowledgeSourceUpdate,
  _KnowledgeListResultKnowledgeSourceListItem,
  KnowledgeSourceListItem,
  KnowledgeSourceStatusResult,
  _KnowledgeListResultKnowledgeSourceFile,
} from "../../../models/models.js";
import {
  apiErrorResponseDeserializer,
  knowledgeSourceUnionSerializer,
  knowledgeSourceUnionDeserializer,
  knowledgeSourceFileDeserializer,
  knowledgeSourceUpdateSerializer,
  _knowledgeListResultKnowledgeSourceListItemDeserializer,
  knowledgeSourceStatusResultDeserializer,
  _knowledgeListResultKnowledgeSourceFileDeserializer,
} from "../../../models/models.js";
import type { PagedAsyncIterableIterator } from "@azure/core-paging";
import { buildPagedAsyncIterator } from "../../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../../static-helpers/urlTemplate.js";
import type {
  BetaKnowledgeSourcesDeleteFileOptionalParams,
  BetaKnowledgeSourcesListFilesOptionalParams,
  BetaKnowledgeSourcesUploadFileOptionalParams,
  BetaKnowledgeSourcesDeleteOptionalParams,
  BetaKnowledgeSourcesGetStatusOptionalParams,
  BetaKnowledgeSourcesListOptionalParams,
  BetaKnowledgeSourcesGetOptionalParams,
  BetaKnowledgeSourcesUpdateOptionalParams,
  BetaKnowledgeSourcesCreateOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _deleteFileSend(
  context: Client,
  name: string,
  fileId: string,
  options: BetaKnowledgeSourcesDeleteFileOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/knowledge_sources/{name}/files/{file_id}{?api%2Dversion}",
    {
      name: name,
      file_id: fileId,
      "api%2Dversion": context.apiVersion ?? "v1",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).delete({
    ...operationOptionsToRequestParameters(options),
    headers: { ...options.requestOptions?.headers, "foundry-features": "Knowledge=V2Preview" },
  });
}

export async function _deleteFileDeserialize(result: PathUncheckedResponse): Promise<void> {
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

/** Delete a file by the identifier returned in its metadata. */
export async function deleteFile(
  context: Client,
  name: string,
  fileId: string,
  options: BetaKnowledgeSourcesDeleteFileOptionalParams = { requestOptions: {} },
): Promise<void> {
  const result = await _deleteFileSend(context, name, fileId, options);
  return _deleteFileDeserialize(result);
}

export function _listFilesSend(
  context: Client,
  name: string,
  options: BetaKnowledgeSourcesListFilesOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/knowledge_sources/{name}/files{?limit,search,search_type,prefix,api%2Dversion}",
    {
      name: name,
      limit: options?.limit,
      search: options?.search,
      search_type: options?.searchType,
      prefix: options?.prefix,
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

export async function _listFilesDeserialize(
  result: PathUncheckedResponse,
): Promise<_KnowledgeListResultKnowledgeSourceFile> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = apiErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _knowledgeListResultKnowledgeSourceFileDeserializer(result.body);
}

/** List files with server-driven continuation. File operations require a File source. */
export function listFiles(
  context: Client,
  name: string,
  options: BetaKnowledgeSourcesListFilesOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<KnowledgeSourceFile> {
  return buildPagedAsyncIterator(
    context,
    () => _listFilesSend(context, name, options),
    _listFilesDeserialize,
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

export function _uploadFileSend(
  context: Client,
  name: string,
  contentDisposition: string,
  content: Uint8Array,
  options: BetaKnowledgeSourcesUploadFileOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/knowledge_sources/{name}/files{?api%2Dversion}",
    {
      name: name,
      "api%2Dversion": context.apiVersion ?? "v1",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/octet-stream",
    headers: {
      "content-disposition": contentDisposition,
      accept: "application/json",
      ...options.requestOptions?.headers,
      "foundry-features": "Knowledge=V2Preview",
    },
    body: content,
  });
}

export async function _uploadFileDeserialize(
  result: PathUncheckedResponse,
): Promise<KnowledgeSourceFile> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = apiErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return knowledgeSourceFileDeserializer(result.body);
}

/** Upload one file to a File source. Upload acceptance does not mean ingestion has completed. */
export async function uploadFile(
  context: Client,
  name: string,
  contentDisposition: string,
  content: Uint8Array,
  options: BetaKnowledgeSourcesUploadFileOptionalParams = { requestOptions: {} },
): Promise<KnowledgeSourceFile> {
  const result = await _uploadFileSend(context, name, contentDisposition, content, options);
  return _uploadFileDeserialize(result);
}

export function _deleteKnowledgeSourceSend(
  context: Client,
  name: string,
  options: BetaKnowledgeSourcesDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/knowledge_sources/{name}{?api%2Dversion}",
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
    headers: { ...options.requestOptions?.headers, "foundry-features": "Knowledge=V2Preview" },
  });
}

export async function _deleteKnowledgeSourceDeserialize(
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

/** Delete an unused source. This does not cascade into shared knowledge bases or customer-owned content. */
export async function deleteKnowledgeSource(
  context: Client,
  name: string,
  options: BetaKnowledgeSourcesDeleteOptionalParams = { requestOptions: {} },
): Promise<void> {
  const result = await _deleteKnowledgeSourceSend(context, name, options);
  return _deleteKnowledgeSourceDeserialize(result);
}

export function _getStatusSend(
  context: Client,
  name: string,
  options: BetaKnowledgeSourcesGetStatusOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/knowledge_sources/{name}/status{?api%2Dversion}",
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

export async function _getStatusDeserialize(
  result: PathUncheckedResponse,
): Promise<KnowledgeSourceStatusResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = apiErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return knowledgeSourceStatusResultDeserializer(result.body);
}

/** Read synchronization diagnostics and optional unavailability details. A null status does not establish retrieval readiness. */
export async function getStatus(
  context: Client,
  name: string,
  options: BetaKnowledgeSourcesGetStatusOptionalParams = { requestOptions: {} },
): Promise<KnowledgeSourceStatusResult> {
  const result = await _getStatusSend(context, name, options);
  return _getStatusDeserialize(result);
}

export function _listSend(
  context: Client,
  options: BetaKnowledgeSourcesListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/knowledge_sources{?limit,search,search_type,api%2Dversion}",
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
): Promise<_KnowledgeListResultKnowledgeSourceListItem> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = apiErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _knowledgeListResultKnowledgeSourceListItemDeserializer(result.body);
}

/** List source summaries without eagerly fetching source details or files. */
export function list(
  context: Client,
  options: BetaKnowledgeSourcesListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<KnowledgeSourceListItem> {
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
  options: BetaKnowledgeSourcesGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/knowledge_sources/{name}{?api%2Dversion}",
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

export async function _getDeserialize(
  result: PathUncheckedResponse,
): Promise<KnowledgeSourceUnion> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = apiErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return knowledgeSourceUnionDeserializer(result.body);
}

/** Read a source without exposing its backing Search endpoint, credentials or identity configuration. */
export async function get(
  context: Client,
  name: string,
  options: BetaKnowledgeSourcesGetOptionalParams = { requestOptions: {} },
): Promise<KnowledgeSourceUnion> {
  const result = await _getSend(context, name, options);
  return _getDeserialize(result);
}

export function _updateSend(
  context: Client,
  name: string,
  knowledgeSource: KnowledgeSourceUpdate,
  options: BetaKnowledgeSourcesUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/knowledge_sources/{name}{?api%2Dversion}",
    {
      name: name,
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
    body: knowledgeSourceUpdateSerializer(knowledgeSource),
  });
}

export async function _updateDeserialize(
  result: PathUncheckedResponse,
): Promise<KnowledgeSourceUnion> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = apiErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return knowledgeSourceUnionDeserializer(result.body);
}

/** Update mutable fields with the existing named POST contract. Caller If-Match is not supported. */
export async function update(
  context: Client,
  name: string,
  knowledgeSource: KnowledgeSourceUpdate,
  options: BetaKnowledgeSourcesUpdateOptionalParams = { requestOptions: {} },
): Promise<KnowledgeSourceUnion> {
  const result = await _updateSend(context, name, knowledgeSource, options);
  return _updateDeserialize(result);
}

export function _createSend(
  context: Client,
  knowledgeSource: KnowledgeSourceUnion,
  options: BetaKnowledgeSourcesCreateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/knowledge_sources{?api%2Dversion}",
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
    body: knowledgeSourceUnionSerializer(knowledgeSource),
  });
}

export async function _createDeserialize(
  result: PathUncheckedResponse,
): Promise<KnowledgeSourceUnion> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = apiErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return knowledgeSourceUnionDeserializer(result.body);
}

/** Create a source. Provision source connections and permissions explicitly before this call. */
export async function create(
  context: Client,
  knowledgeSource: KnowledgeSourceUnion,
  options: BetaKnowledgeSourcesCreateOptionalParams = { requestOptions: {} },
): Promise<KnowledgeSourceUnion> {
  const result = await _createSend(context, knowledgeSource, options);
  return _createDeserialize(result);
}
