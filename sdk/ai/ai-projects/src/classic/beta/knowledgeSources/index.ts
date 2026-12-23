// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AIProjectContext } from "../../../api/aiProjectContext.js";
import {
  deleteFile,
  listFiles,
  uploadFile,
  deleteKnowledgeSource,
  getStatus,
  list,
  get,
  update,
  create,
} from "../../../api/beta/knowledgeSources/operations.js";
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
} from "../../../api/beta/knowledgeSources/options.js";
import type {
  KnowledgeSourceUnion,
  KnowledgeSourceFile,
  KnowledgeSourceUpdate,
  KnowledgeSourceListItem,
  KnowledgeSourceStatusResult,
} from "../../../models/models.js";
import type { PagedAsyncIterableIterator } from "@azure/core-paging";

/** Interface representing a BetaKnowledgeSources operations. */
export interface BetaKnowledgeSourcesOperations {
  /** Delete a file by the identifier returned in its metadata. */
  deleteFile: (
    name: string,
    fileId: string,
    options?: BetaKnowledgeSourcesDeleteFileOptionalParams,
  ) => Promise<void>;
  /** List files with server-driven continuation. File operations require a File source. */
  listFiles: (
    name: string,
    options?: BetaKnowledgeSourcesListFilesOptionalParams,
  ) => PagedAsyncIterableIterator<KnowledgeSourceFile>;
  /** Upload one file to a File source. Upload acceptance does not mean ingestion has completed. */
  uploadFile: (
    name: string,
    contentDisposition: string,
    content: Uint8Array,
    options?: BetaKnowledgeSourcesUploadFileOptionalParams,
  ) => Promise<KnowledgeSourceFile>;
  /** Delete an unused source. This does not cascade into shared knowledge bases or customer-owned content. */
  deleteKnowledgeSource: (
    name: string,
    options?: BetaKnowledgeSourcesDeleteOptionalParams,
  ) => Promise<void>;
  /** Read synchronization diagnostics and optional unavailability details. A null status does not establish retrieval readiness. */
  getStatus: (
    name: string,
    options?: BetaKnowledgeSourcesGetStatusOptionalParams,
  ) => Promise<KnowledgeSourceStatusResult>;
  /** List source summaries without eagerly fetching source details or files. */
  list: (
    options?: BetaKnowledgeSourcesListOptionalParams,
  ) => PagedAsyncIterableIterator<KnowledgeSourceListItem>;
  /** Read a source without exposing its backing Search endpoint, credentials or identity configuration. */
  get: (
    name: string,
    options?: BetaKnowledgeSourcesGetOptionalParams,
  ) => Promise<KnowledgeSourceUnion>;
  /** Update mutable fields with the existing named POST contract. Caller If-Match is not supported. */
  update: (
    name: string,
    knowledgeSource: KnowledgeSourceUpdate,
    options?: BetaKnowledgeSourcesUpdateOptionalParams,
  ) => Promise<KnowledgeSourceUnion>;
  /** Create a source. Provision source connections and permissions explicitly before this call. */
  create: (
    knowledgeSource: KnowledgeSourceUnion,
    options?: BetaKnowledgeSourcesCreateOptionalParams,
  ) => Promise<KnowledgeSourceUnion>;
}

export function _getBetaKnowledgeSourcesOperations(
  context: AIProjectContext,
): BetaKnowledgeSourcesOperations {
  return {
    deleteFile: (
      name: string,
      fileId: string,
      options?: BetaKnowledgeSourcesDeleteFileOptionalParams,
    ) => deleteFile(context, name, fileId, options),
    listFiles: (name: string, options?: BetaKnowledgeSourcesListFilesOptionalParams) =>
      listFiles(context, name, options),
    uploadFile: (
      name: string,
      contentDisposition: string,
      content: Uint8Array,
      options?: BetaKnowledgeSourcesUploadFileOptionalParams,
    ) => uploadFile(context, name, contentDisposition, content, options),
    deleteKnowledgeSource: (name: string, options?: BetaKnowledgeSourcesDeleteOptionalParams) =>
      deleteKnowledgeSource(context, name, options),
    getStatus: (name: string, options?: BetaKnowledgeSourcesGetStatusOptionalParams) =>
      getStatus(context, name, options),
    list: (options?: BetaKnowledgeSourcesListOptionalParams) => list(context, options),
    get: (name: string, options?: BetaKnowledgeSourcesGetOptionalParams) =>
      get(context, name, options),
    update: (
      name: string,
      knowledgeSource: KnowledgeSourceUpdate,
      options?: BetaKnowledgeSourcesUpdateOptionalParams,
    ) => update(context, name, knowledgeSource, options),
    create: (
      knowledgeSource: KnowledgeSourceUnion,
      options?: BetaKnowledgeSourcesCreateOptionalParams,
    ) => create(context, knowledgeSource, options),
  };
}
