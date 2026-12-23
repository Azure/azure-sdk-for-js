// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import type { SearchIndexInput } from "../models/azure/search/documents/indexes/inputModels.js";

import type { SearchIndexContext, SearchIndexClientOptionalParams } from "./api/index.js";
import { createSearchIndex } from "./api/index.js";
import type {
  ListSynonymMapsResult,
  SynonymMap,
  SearchIndex,
  SearchIndexResponse,
  GetIndexStatisticsResult,
  AnalyzeTextOptions,
  AnalyzeResult,
  SearchAlias,
  KnowledgeBase,
  KnowledgeSourceUnion,
  KnowledgeSourceFile,
  UploadKnowledgeSourceFileMultipartRequest,
  KnowledgeSourceFileIngestionOperation,
  UpdateKnowledgeSourceFileRequest,
  SearchServiceStatistics,
  IndexStatisticsSummary,
} from "../models/azure/search/documents/indexes/models.js";
import type { KnowledgeSourceStatus } from "../models/azure/search/documents/knowledgeBases/models.js";
import type { PagedAsyncIterableIterator } from "../static-helpers/pagingHelpers.js";
import {
  getSynonymMaps,
  listIndexStatsSummary,
  getServiceStatistics,
  listKnowledgeSourceFileIngestionOperations,
  getKnowledgeSourceFileIngestionOperation,
  ingestKnowledgeSourceFileReplacement,
  updateKnowledgeSourceFile,
  deleteKnowledgeSourceFile,
  listKnowledgeSourceFiles,
  ingestKnowledgeSourceFileMultipart,
  uploadKnowledgeSourceFileMultipart,
  uploadKnowledgeSourceFile,
  getKnowledgeSourceStatus,
  createKnowledgeSource,
  listKnowledgeSources,
  getKnowledgeSource,
  deleteKnowledgeSource,
  createOrUpdateKnowledgeSource,
  createKnowledgeBase,
  listKnowledgeBases,
  getKnowledgeBase,
  deleteKnowledgeBase,
  createOrUpdateKnowledgeBase,
  createAlias,
  listAliases,
  getAlias,
  deleteAlias,
  createOrUpdateAlias,
  analyzeText,
  getIndexStatistics,
  createIndex,
  listIndexesWithSelectedProperties,
  listIndexes,
  getIndex,
  deleteIndex,
  createOrUpdateIndex,
  createSynonymMap,
  listSynonymMaps,
  getSynonymMap,
  deleteSynonymMap,
  createOrUpdateSynonymMap,
} from "./api/operations.js";
import type {
  GetSynonymMapsOptionalParams,
  ListIndexStatsSummaryOptionalParams,
  GetServiceStatisticsOptionalParams,
  ListKnowledgeSourceFileIngestionOperationsOptionalParams,
  GetKnowledgeSourceFileIngestionOperationOptionalParams,
  IngestKnowledgeSourceFileReplacementOptionalParams,
  UpdateKnowledgeSourceFileOptionalParams,
  DeleteKnowledgeSourceFileOptionalParams,
  ListKnowledgeSourceFilesOptionalParams,
  IngestKnowledgeSourceFileMultipartOptionalParams,
  UploadKnowledgeSourceFileMultipartOptionalParams,
  UploadKnowledgeSourceFileOptionalParams,
  GetKnowledgeSourceStatusOptionalParams,
  CreateKnowledgeSourceOptionalParams,
  ListKnowledgeSourcesOptionalParams,
  GetKnowledgeSourceOptionalParams,
  DeleteKnowledgeSourceOptionalParams,
  CreateOrUpdateKnowledgeSourceOptionalParams,
  CreateKnowledgeBaseOptionalParams,
  ListKnowledgeBasesOptionalParams,
  GetKnowledgeBaseOptionalParams,
  DeleteKnowledgeBaseOptionalParams,
  CreateOrUpdateKnowledgeBaseOptionalParams,
  CreateAliasOptionalParams,
  ListAliasesOptionalParams,
  GetAliasOptionalParams,
  DeleteAliasOptionalParams,
  CreateOrUpdateAliasOptionalParams,
  AnalyzeTextOptionalParams,
  GetIndexStatisticsOptionalParams,
  CreateIndexOptionalParams,
  ListIndexesWithSelectedPropertiesOptionalParams,
  ListIndexesOptionalParams,
  GetIndexOptionalParams,
  DeleteIndexOptionalParams,
  CreateOrUpdateIndexOptionalParams,
  CreateSynonymMapOptionalParams,
  ListSynonymMapsOptionalParams,
  GetSynonymMapOptionalParams,
  DeleteSynonymMapOptionalParams,
  CreateOrUpdateSynonymMapOptionalParams,
} from "./api/options.js";
import type { KeyCredential, TokenCredential } from "@azure/core-auth";
import type { PollerLike, OperationState } from "@azure/core-lro";
import type { Pipeline } from "@azure/core-rest-pipeline";

export { KnownSearchAudience } from "./api/searchIndexContext.js";
export type {
  SearchIndexClientOptionalParams,
  SearchIndexClientServiceConfiguration,
} from "./api/searchIndexContext.js";

export class SearchIndexClient {
  private _client: SearchIndexContext;
  /** The pipeline used by this client to make requests */
  public readonly pipeline: Pipeline;

  constructor(
    endpointParam: string,
    credential: KeyCredential | TokenCredential,
    options: SearchIndexClientOptionalParams = {},
  ) {
    this._client = createSearchIndex(endpointParam, credential, options);
    this.pipeline = this._client.pipeline;
  }

  /** Lists all resources in the legacy result wrapper, following continuation pages. */
  getSynonymMaps(
    options: GetSynonymMapsOptionalParams = { requestOptions: {} },
  ): Promise<ListSynonymMapsResult> {
    return getSynonymMaps(this._client, options);
  }

  /** Retrieves a summary of statistics for all indexes in the search service. */
  listIndexStatsSummary(
    options: ListIndexStatsSummaryOptionalParams = { requestOptions: {} },
  ): PagedAsyncIterableIterator<IndexStatisticsSummary> {
    return listIndexStatsSummary(this._client, options);
  }

  /** Gets service level statistics for a search service. */
  getServiceStatistics(
    options: GetServiceStatisticsOptionalParams = { requestOptions: {} },
  ): Promise<SearchServiceStatistics> {
    return getServiceStatistics(this._client, options);
  }

  /** Lists retained file ingestion operations for this knowledge source. */
  listKnowledgeSourceFileIngestionOperations(
    name: string,
    options: ListKnowledgeSourceFileIngestionOperationsOptionalParams = { requestOptions: {} },
  ): PagedAsyncIterableIterator<KnowledgeSourceFileIngestionOperation> {
    return listKnowledgeSourceFileIngestionOperations(this._client, name, options);
  }

  /** Gets the status and, when successful, the result of a file ingestion operation. */
  getKnowledgeSourceFileIngestionOperation(
    name: string,
    operationId: string,
    options: GetKnowledgeSourceFileIngestionOperationOptionalParams = { requestOptions: {} },
  ): Promise<KnowledgeSourceFileIngestionOperation> {
    return getKnowledgeSourceFileIngestionOperation(this._client, name, operationId, options);
  }

  /** Starts asynchronous ingestion that replaces an existing file in a File knowledge source, processed on a Content Processor. Poll the returned operation to retrieve the updated file. */
  ingestKnowledgeSourceFileReplacement(
    name: string,
    fileId: string,
    body: UpdateKnowledgeSourceFileRequest,
    options: IngestKnowledgeSourceFileReplacementOptionalParams = { requestOptions: {} },
  ): PollerLike<OperationState<KnowledgeSourceFile>, KnowledgeSourceFile> {
    return ingestKnowledgeSourceFileReplacement(this._client, name, fileId, body, options);
  }

  /** Updates an existing file in a File knowledge source in place, replacing its indexed content. Uses multipart/form-data: a JSON 'metadata' part (file name and custom metadata) and a 'content' part with the raw file bytes. */
  updateKnowledgeSourceFile(
    name: string,
    fileId: string,
    body: UpdateKnowledgeSourceFileRequest,
    options: UpdateKnowledgeSourceFileOptionalParams = { requestOptions: {} },
  ): Promise<KnowledgeSourceFile> {
    return updateKnowledgeSourceFile(this._client, name, fileId, body, options);
  }

  /** Deletes a file from a File knowledge source and removes all indexed content derived from it. */
  deleteKnowledgeSourceFile(
    name: string,
    fileId: string,
    options: DeleteKnowledgeSourceFileOptionalParams = { requestOptions: {} },
  ): Promise<void> {
    return deleteKnowledgeSourceFile(this._client, name, fileId, options);
  }

  /** Lists all files in a File knowledge source. */
  listKnowledgeSourceFiles(
    name: string,
    options: ListKnowledgeSourceFilesOptionalParams = { requestOptions: {} },
  ): PagedAsyncIterableIterator<KnowledgeSourceFile> {
    return listKnowledgeSourceFiles(this._client, name, options);
  }

  /** Starts asynchronous ingestion of a new file into a File knowledge source, processed on a Content Processor. Poll the returned operation to retrieve the created file. */
  ingestKnowledgeSourceFileMultipart(
    name: string,
    body: UploadKnowledgeSourceFileMultipartRequest,
    options: IngestKnowledgeSourceFileMultipartOptionalParams = { requestOptions: {} },
  ): PollerLike<OperationState<KnowledgeSourceFile>, KnowledgeSourceFile> {
    return ingestKnowledgeSourceFileMultipart(this._client, name, body, options);
  }

  /** Uploads a file to a File knowledge source using multipart/form-data: a JSON 'metadata' part (file name and custom metadata) and a 'content' part with the raw file bytes. */
  uploadKnowledgeSourceFileMultipart(
    name: string,
    body: UploadKnowledgeSourceFileMultipartRequest,
    options: UploadKnowledgeSourceFileMultipartOptionalParams = { requestOptions: {} },
  ): Promise<KnowledgeSourceFile> {
    return uploadKnowledgeSourceFileMultipart(this._client, name, body, options);
  }

  /** Uploads a file to a File knowledge source for processing and indexing. */
  uploadKnowledgeSourceFile(
    name: string,
    contentDisposition: string,
    file: Uint8Array,
    options: UploadKnowledgeSourceFileOptionalParams = { requestOptions: {} },
  ): Promise<KnowledgeSourceFile> {
    return uploadKnowledgeSourceFile(this._client, name, contentDisposition, file, options);
  }

  /** Retrieves the status of a knowledge source. */
  getKnowledgeSourceStatus(
    name: string,
    options: GetKnowledgeSourceStatusOptionalParams = { requestOptions: {} },
  ): Promise<KnowledgeSourceStatus> {
    return getKnowledgeSourceStatus(this._client, name, options);
  }

  /** Creates a new knowledge source. */
  createKnowledgeSource(
    knowledgeSource: KnowledgeSourceUnion,
    options: CreateKnowledgeSourceOptionalParams = { requestOptions: {} },
  ): Promise<KnowledgeSourceUnion> {
    return createKnowledgeSource(this._client, knowledgeSource, options);
  }

  /** Lists all knowledge sources available for a search service. */
  listKnowledgeSources(
    options: ListKnowledgeSourcesOptionalParams = { requestOptions: {} },
  ): PagedAsyncIterableIterator<KnowledgeSourceUnion> {
    return listKnowledgeSources(this._client, options);
  }

  /** Retrieves a knowledge source definition. */
  getKnowledgeSource(
    name: string,
    options: GetKnowledgeSourceOptionalParams = { requestOptions: {} },
  ): Promise<KnowledgeSourceUnion> {
    return getKnowledgeSource(this._client, name, options);
  }

  /** Deletes an existing knowledge source. */
  deleteKnowledgeSource(
    name: string,
    options: DeleteKnowledgeSourceOptionalParams = { requestOptions: {} },
  ): Promise<void> {
    return deleteKnowledgeSource(this._client, name, options);
  }

  /** Creates a new knowledge source or updates an knowledge source if it already exists. */
  createOrUpdateKnowledgeSource(
    knowledgeSource: KnowledgeSourceUnion,
    name: string,
    options?: CreateOrUpdateKnowledgeSourceOptionalParams,
  ): Promise<KnowledgeSourceUnion>;

  /** Accepts the resource name before the request body. */
  createOrUpdateKnowledgeSource(
    name: string,
    knowledgeSource: KnowledgeSourceUnion,
    options?: CreateOrUpdateKnowledgeSourceOptionalParams,
  ): Promise<KnowledgeSourceUnion>;

  createOrUpdateKnowledgeSource(
    nameOrKnowledgeSource: string | KnowledgeSourceUnion,
    knowledgeSourceOrName: KnowledgeSourceUnion | string,
    options: CreateOrUpdateKnowledgeSourceOptionalParams = { requestOptions: {} },
  ): Promise<KnowledgeSourceUnion> {
    const name =
      typeof nameOrKnowledgeSource === "string"
        ? nameOrKnowledgeSource
        : (knowledgeSourceOrName as string);
    const knowledgeSource =
      typeof nameOrKnowledgeSource === "string"
        ? (knowledgeSourceOrName as KnowledgeSourceUnion)
        : nameOrKnowledgeSource;
    return createOrUpdateKnowledgeSource(this._client, name, knowledgeSource, options);
  }

  /** Creates a new knowledge base. */
  createKnowledgeBase(
    knowledgeBase: KnowledgeBase,
    options: CreateKnowledgeBaseOptionalParams = { requestOptions: {} },
  ): Promise<KnowledgeBase> {
    return createKnowledgeBase(this._client, knowledgeBase, options);
  }

  /** Lists all knowledge bases available for a search service. */
  listKnowledgeBases(
    options: ListKnowledgeBasesOptionalParams = { requestOptions: {} },
  ): PagedAsyncIterableIterator<KnowledgeBase> {
    return listKnowledgeBases(this._client, options);
  }

  /** Retrieves a knowledge base definition. */
  getKnowledgeBase(
    name: string,
    options: GetKnowledgeBaseOptionalParams = { requestOptions: {} },
  ): Promise<KnowledgeBase> {
    return getKnowledgeBase(this._client, name, options);
  }

  /** Deletes a knowledge base. */
  deleteKnowledgeBase(
    name: string,
    options: DeleteKnowledgeBaseOptionalParams = { requestOptions: {} },
  ): Promise<void> {
    return deleteKnowledgeBase(this._client, name, options);
  }

  /** Creates a new knowledge base or updates a knowledge base if it already exists. */
  createOrUpdateKnowledgeBase(
    knowledgeBase: KnowledgeBase,
    name: string,
    options?: CreateOrUpdateKnowledgeBaseOptionalParams,
  ): Promise<KnowledgeBase>;

  /** Accepts the resource name before the request body. */
  createOrUpdateKnowledgeBase(
    name: string,
    knowledgeBase: KnowledgeBase,
    options?: CreateOrUpdateKnowledgeBaseOptionalParams,
  ): Promise<KnowledgeBase>;

  createOrUpdateKnowledgeBase(
    nameOrKnowledgeBase: string | KnowledgeBase,
    knowledgeBaseOrName: KnowledgeBase | string,
    options: CreateOrUpdateKnowledgeBaseOptionalParams = { requestOptions: {} },
  ): Promise<KnowledgeBase> {
    const name =
      typeof nameOrKnowledgeBase === "string"
        ? nameOrKnowledgeBase
        : (knowledgeBaseOrName as string);
    const knowledgeBase =
      typeof nameOrKnowledgeBase === "string"
        ? (knowledgeBaseOrName as KnowledgeBase)
        : nameOrKnowledgeBase;
    return createOrUpdateKnowledgeBase(this._client, name, knowledgeBase, options);
  }

  /** Creates a new search alias. */
  createAlias(
    alias: SearchAlias,
    options: CreateAliasOptionalParams = { requestOptions: {} },
  ): Promise<SearchAlias> {
    return createAlias(this._client, alias, options);
  }

  /** Lists all aliases available for a search service. */
  listAliases(
    options: ListAliasesOptionalParams = { requestOptions: {} },
  ): PagedAsyncIterableIterator<SearchAlias> {
    return listAliases(this._client, options);
  }

  /** Retrieves an alias definition. */
  getAlias(
    name: string,
    options: GetAliasOptionalParams = { requestOptions: {} },
  ): Promise<SearchAlias> {
    return getAlias(this._client, name, options);
  }

  /** Deletes a search alias and its associated mapping to an index. This operation is permanent, with no recovery option. The mapped index is untouched by this operation. */
  deleteAlias(
    name: string,
    options: DeleteAliasOptionalParams = { requestOptions: {} },
  ): Promise<void> {
    return deleteAlias(this._client, name, options);
  }

  /** Creates a new search alias or updates an alias if it already exists. */
  createOrUpdateAlias(
    alias: SearchAlias,
    name: string,
    options?: CreateOrUpdateAliasOptionalParams,
  ): Promise<SearchAlias>;

  /** Accepts the resource name before the request body. */
  createOrUpdateAlias(
    name: string,
    alias: SearchAlias,
    options?: CreateOrUpdateAliasOptionalParams,
  ): Promise<SearchAlias>;

  createOrUpdateAlias(
    nameOrAlias: string | SearchAlias,
    aliasOrName: SearchAlias | string,
    options: CreateOrUpdateAliasOptionalParams = { requestOptions: {} },
  ): Promise<SearchAlias> {
    const name = typeof nameOrAlias === "string" ? nameOrAlias : (aliasOrName as string);
    const alias = typeof nameOrAlias === "string" ? (aliasOrName as SearchAlias) : nameOrAlias;
    return createOrUpdateAlias(this._client, name, alias, options);
  }

  /**
   * Shows how an analyzer breaks text into tokens.
   * @remarks Preserves the body-first argument order shipped in version 13.0.0.
   */
  analyzeText(
    request: AnalyzeTextOptions,
    name: string,
    options?: AnalyzeTextOptionalParams,
  ): Promise<AnalyzeResult>;

  /** Shows how an analyzer breaks text into tokens, using the index name first. */
  analyzeText(
    name: string,
    request: AnalyzeTextOptions,
    options?: AnalyzeTextOptionalParams,
  ): Promise<AnalyzeResult>;

  analyzeText(
    nameOrRequest: string | AnalyzeTextOptions,
    requestOrName: AnalyzeTextOptions | string,
    options: AnalyzeTextOptionalParams = { requestOptions: {} },
  ): Promise<AnalyzeResult> {
    const name = typeof nameOrRequest === "string" ? nameOrRequest : (requestOrName as string);
    const request =
      typeof nameOrRequest === "string" ? (requestOrName as AnalyzeTextOptions) : nameOrRequest;
    return analyzeText(this._client, name, request, options);
  }

  /** Returns statistics for the given index, including a document count and storage usage. */
  getIndexStatistics(
    name: string,
    options: GetIndexStatisticsOptionalParams = { requestOptions: {} },
  ): Promise<GetIndexStatisticsResult> {
    return getIndexStatistics(this._client, name, options);
  }

  /** Creates a new search index. */
  createIndex(
    index: SearchIndex | SearchIndexInput,
    options: CreateIndexOptionalParams = { requestOptions: {} },
  ): Promise<SearchIndex> {
    return createIndex(this._client, index, options);
  }

  /** Lists all indexes available for a search service. */
  listIndexesWithSelectedProperties(
    options: ListIndexesWithSelectedPropertiesOptionalParams = { requestOptions: {} },
  ): PagedAsyncIterableIterator<SearchIndexResponse> {
    return listIndexesWithSelectedProperties(this._client, options);
  }

  /** Lists all indexes available for a search service. */
  listIndexes(
    options: ListIndexesOptionalParams = { requestOptions: {} },
  ): PagedAsyncIterableIterator<SearchIndex> {
    return listIndexes(this._client, options);
  }

  /** Retrieves an index definition. */
  getIndex(
    name: string,
    options: GetIndexOptionalParams = { requestOptions: {} },
  ): Promise<SearchIndex> {
    return getIndex(this._client, name, options);
  }

  /** Deletes a search index and all the documents it contains. This operation is permanent, with no recovery option. Make sure you have a master copy of your index definition, data ingestion code, and a backup of the primary data source in case you need to re-build the index. */
  deleteIndex(
    name: string,
    options: DeleteIndexOptionalParams = { requestOptions: {} },
  ): Promise<void> {
    return deleteIndex(this._client, name, options);
  }

  /**
   * Creates a new search index or updates an index if it already exists.
   * @remarks Preserves the body-first argument order shipped in version 13.0.0.
   */
  createOrUpdateIndex(
    index: SearchIndex | SearchIndexInput,
    name: string,
    options?: CreateOrUpdateIndexOptionalParams,
  ): Promise<SearchIndex>;

  /** Creates or updates a search index, using the index name first. */
  createOrUpdateIndex(
    name: string,
    index: SearchIndex | SearchIndexInput,
    options?: CreateOrUpdateIndexOptionalParams,
  ): Promise<SearchIndex>;

  createOrUpdateIndex(
    nameOrIndex: string | SearchIndex | SearchIndexInput,
    indexOrName: SearchIndex | SearchIndexInput | string,
    options: CreateOrUpdateIndexOptionalParams = { requestOptions: {} },
  ): Promise<SearchIndex> {
    const name = typeof nameOrIndex === "string" ? nameOrIndex : (indexOrName as string);
    const index = typeof nameOrIndex === "string" ? (indexOrName as SearchIndexInput) : nameOrIndex;
    return createOrUpdateIndex(this._client, name, index, options);
  }

  /** Creates a new synonym map. */
  createSynonymMap(
    synonymMap: SynonymMap,
    options: CreateSynonymMapOptionalParams = { requestOptions: {} },
  ): Promise<SynonymMap> {
    return createSynonymMap(this._client, synonymMap, options);
  }

  /** Lists all synonym maps available for a search service. */
  listSynonymMaps(
    options: ListSynonymMapsOptionalParams = { requestOptions: {} },
  ): PagedAsyncIterableIterator<SynonymMap> {
    return listSynonymMaps(this._client, options);
  }

  /** Retrieves a synonym map definition. */
  getSynonymMap(
    name: string,
    options: GetSynonymMapOptionalParams = { requestOptions: {} },
  ): Promise<SynonymMap> {
    return getSynonymMap(this._client, name, options);
  }

  /** Deletes a synonym map. */
  deleteSynonymMap(
    name: string,
    options: DeleteSynonymMapOptionalParams = { requestOptions: {} },
  ): Promise<void> {
    return deleteSynonymMap(this._client, name, options);
  }

  /** Creates a new synonym map or updates a synonym map if it already exists. */
  createOrUpdateSynonymMap(
    synonymMap: SynonymMap,
    name: string,
    options?: CreateOrUpdateSynonymMapOptionalParams,
  ): Promise<SynonymMap>;

  /** Accepts the resource name before the request body. */
  createOrUpdateSynonymMap(
    name: string,
    synonymMap: SynonymMap,
    options?: CreateOrUpdateSynonymMapOptionalParams,
  ): Promise<SynonymMap>;

  createOrUpdateSynonymMap(
    nameOrSynonymMap: string | SynonymMap,
    synonymMapOrName: SynonymMap | string,
    options: CreateOrUpdateSynonymMapOptionalParams = { requestOptions: {} },
  ): Promise<SynonymMap> {
    const name =
      typeof nameOrSynonymMap === "string" ? nameOrSynonymMap : (synonymMapOrName as string);
    const synonymMap =
      typeof nameOrSynonymMap === "string" ? (synonymMapOrName as SynonymMap) : nameOrSynonymMap;
    return createOrUpdateSynonymMap(this._client, name, synonymMap, options);
  }
}
