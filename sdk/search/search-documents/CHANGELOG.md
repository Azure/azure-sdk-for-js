# Release History

## 13.2.0-beta.2 (Unreleased)

### Features Added

### Breaking Changes

### Bugs Fixed

- Fixed `odata` formatting `Date` values with `Date.prototype.toString()`, which is not a valid `Edm.DateTimeOffset` literal and depends on the local time zone. `Date` values are now formatted as unquoted ISO 8601 UTC literals, for example `2024-01-02T03:04:05.678Z`. [#41125](https://github.com/Azure/azure-sdk-for-js/issues/41125)

### Other Changes

## 13.2.0-beta.1 (2026-11-14)

### Features Added

- Added input-only types for random scoring, compatible vectorizers and ingestion models, additional knowledge-source kinds, agentic queries, image vector queries, and strict post-filtering while retaining October GA aliases and response contracts. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)
- Added `KnowledgeBaseInput` and `KnowledgeBaseModelInput` for Azure OpenAI, Microsoft Retriever 1, and OpenAI-compatible model inputs to knowledge-base create/create-or-update methods. The legacy `KnowledgeBaseModel` alias, `KnowledgeBase.models` field, response types, and wire behavior remain unchanged. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)
- Carried forward typed protocol SSE retrieval, the root `KnownContentUnderstandingSkillChunkingMethod` export, released body-first protocol operation overloads, legacy listing APIs, and legacy TypeScript protocol-subpath resolution from the `2026-10-01` GA SDK. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Added support for `2026-11-01-preview`, generated from Azure/azure-rest-api-specs commit `b41ba04c0219f6622b7f5214fc020f90bad339ae` (PR #47300). This is now the default service version; explicit stable and older preview versions remain selectable.
- Added `SearchClient.graph` with typed graph rows, provenance, statistics, diagnostics, explain plans, and structured query errors, plus graph index profiles and knowledge source graph extraction/retrieval configuration.
- Added topic-graph `none`, `diverse`, and `balanced` vector queries, topic graph profiles, and per-field/per-knowledge-source configuration.
- Added knowledge base tools, tool-scoped retrieval, graph-search activities/references, facet-based filter hint `autoConfiguration`, protocol-level OpenAI-compatible models/vectorizers and Microsoft Retriever 1, and ingestion cache settings.
- Added asynchronous File ingestion and replacement pollers, paged ingestion operation diagnostics, and file capacity/graph ingestion statistics. Pollers use `@azure/core-lro`; keep the poller unawaited to observe progress or call `pollUntilDone`.
- Added protocol-level agentic queries, query options/diagnostics, `moreLikeThis`, GPT-6 model names, Content Understanding model options, OneLake security fields, ACL refresh settings, and expanded SharePoint content containers.

### Breaking Changes

- Removed the older preview constants `KnownVersions.V20251101Preview`, `V20260501Preview`, and `V20260801Preview` from `@azure/search-documents/models`. Callers using these constants must pass the corresponding API-version strings instead. The April and October GA constants remain available, and explicit older preview API-version strings remain accepted by the clients. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)

### Bugs Fixed

- Preserved binary-image vector query content through search and graph requests, guarded MCP and Work IQ sample cleanup, and corrected graph provenance and request-time query hints in the November sample. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)
- Prevented File, Freshness, and Knowledge Base Configuration samples from deleting unowned resources, and separated embedding/chat model names from deployment aliases in the affected examples. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)
- Preserved graph projection columns named `provenance` and original HTTP errors when graph error responses contain plain text or malformed diagnostics. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)
- Fixed text-vector query rewrite serialization for search and graph queries, preserved AML vectorizer authentication during index read/update round trips, and corrected the documented protocol document-count return type. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)
- Preserved additional knowledge-source kinds during convenience get/list conversion and forwarded per-operation headers, timeouts, and response callbacks through fresh and resumed File ingestion polls. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)
- Fixed legacy semantic-field continuation tokens, preserved custom knowledge-store parameters in skillset round trips, and corrected preview sample resource cleanup and embedding-model configuration. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)
- Kept `VectorQueryKind`, `BaseVectorQuery.kind`, and `VectorFilterMode` closed to October GA values while retaining preview known values and protocol models. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)
- Preserved October GA's numeric protocol `getDocumentCount` result and legacy listing result/option exports. Body-first protocol calls remain supported alongside name-first preview calls. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Preserved October GA's closed convenience unions for scoring functions, knowledge bases and sources, vectorizers, vector queries, and search query types. Preview alternatives use separate additive input types rather than widening GA contracts. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Preserved GA ETag round-tripping, document fields that share metadata names, custom analyzers/vectorizers/skill aliases, dynamic indexer configuration, resource continuation tokens, search continuation parameters, delete options, and semantic query options. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Validated SSE response content types, closed terminal/invalid streams, and preserved HTTP errors for malformed JSON error bodies on Node.js and browser transports. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)
- Restored required GA scoring fields and their protocol serialization, including unrecognized scoring-function kinds. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Fixed service-statistics deserialization for GA responses without knowledge counters; preview knowledge counters are optional and preserved when returned. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)
- Preserved streaming and pagination customizations during regeneration, including continuation and cancellation for the new ingestion-operation listing.

### Other Changes

- Added an end-to-end synthetic Topic Graph sample covering sidecar linkage, search modes, and stored/runtime knowledge-source overrides; corrected sample diversity pool sizes. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)
- Added the preview activity duration name `elapsedMs` while retaining `elapsedInMs` for existing callers. Retained optional indexed-ingestion query hints, request-time overrides, and their wire mappings for older preview versions even though the November service contract no longer includes them. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)
- Added offline HTTP/serialization/polling coverage and a November preview sample. Release date remains unconfirmed.
- Refreshed November preview test recordings and re-enabled four semantic search and knowledge retrieval cases after successful PPE re-recording. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)
- Added recorded integration coverage for graph queries and errors, tool-scoped retrieval, Microsoft Retriever 1, agentic diagnostics, query-hint auto-configuration, and File ingestion/replacement LROs. [#40458](https://github.com/Azure/azure-sdk-for-js/pull/40458)

## 13.1.0 (2026-11-13)

### Features Added

- Added support for the `2026-10-01` GA service API. The changes below are relative to the previous stable package, `13.0.0`. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Added similar-document search with `SearchOptions.moreLikeThis`, and query-source authorization and elevated-read options for search and document lookup. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Added index and field permission-filter configuration, SharePoint connector application registration, SharePoint site URL and organization-access expiration fields, data-source and knowledge-source ingestion permission options, and federated managed-identity authentication. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Added indexed SharePoint, indexed SQL, and File knowledge sources. File sources support multipart upload, in-place updates, deletion, prefix-filtered listing, CORS configuration, file metadata, and capacity reporting. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Added knowledge base answer and retrieval instructions, output modes, low and medium reasoning effort, CORS configuration, message-based retrieval, and output-document limits. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Added typed server-sent event retrieval through `KnowledgeRetrievalClient.retrieveStream` and the protocol client, including start, activity, answer, references, error, and completion events. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Added source-specific retrieval activity records, model query-planning and answer-synthesis activity records, model metadata, activity timestamps and warnings, and citation URLs on indexed references. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Added per-source retrieval controls (`alwaysQuerySource`, `failOnError`, and `maxOutputDocuments`), a base filter for search-index knowledge sources, ADLS Gen2 configuration, private ingestion networking, and Web source count, freshness, language, and market options. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Added server-driven resource listing with `search`, `pageSize`, and `searchType` options, index statistics summary listing, indexer resynchronization, and per-indexer and service-wide indexer runtime reporting. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Added ADLS Gen2 ACL refresh with `IndexingParametersConfiguration.refreshAllAcls`, Content Understanding model/deployment selection and token-based chunking, keyword tokenizer buffer size, and GPT-5.4, GPT-5.5, and GPT-5.6 model names. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Added correctly cased `CreateOrUpdateDataSourceConnectionOptions` and `CreateOrUpdateIndexerOptions` names while retaining the previous names as deprecated aliases, and a knowledge-base-object overload of `createOrUpdateKnowledgeBase`. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)

### Breaking Changes

- Changed the default service API version to `2026-10-01`. The public surface now follows that GA specification; the removals below were present in stable `13.0.0`. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Removed `VectorizableImageUrlQuery` and `VectorizableImageBinaryQuery` and the `ImageUrl`/`ImageBinary` members of `KnownVectorQueryKind`. `VectorQuery` now accepts raw vectors and text queries only. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Removed `KnownVectorFilterMode.StrictPostFilter` and the corresponding `strictPostFilter` value from `VectorFilterMode`. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Removed `AzureMachineLearningVectorizer`, its parameter union and base/key/token/no-auth parameter types, `AIFoundryModelCatalogName`, and `KnownAIFoundryModelCatalogName`. `VectorSearchVectorizer` now accepts Azure OpenAI and custom Web API vectorizers. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Removed `QueryRewrites` and `GenerativeQueryRewrites`, and the `queryRewrites` properties of `SemanticSearchOptions` and `VectorizableTextQuery`. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Removed `DocumentDebugInfo.semantic`, `SemanticDebugInfo`, and `QueryResultDocumentSemanticField`. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Renamed `KnowledgeSourceStatistics.totalSynchronizations` to `totalSynchronization`. Removed `KnowledgeBaseAgenticReasoningActivityRecord.retrievalReasoningEffort`. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Removed `SimpleField.hasSensitivityLabel` and the standalone `SearchIndexerKnowledgeStoreParameters` type. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Raised the minimum supported Node.js version from 20 to 22. [#38887](https://github.com/Azure/azure-sdk-for-js/pull/38887)

### Bugs Fixed

- Exported `KnownContentUnderstandingSkillChunkingMethod` from the package root. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Fixed a `TypeError` when document lookup or other operations receive an empty error response body. These operations now throw a `RestError` with the HTTP status code. [#38842](https://github.com/Azure/azure-sdk-for-js/issues/38842)
- Preserved document fields named `score` in search results and `text` in suggestions, and separated `@search.*` metadata from document contents. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Corrected ETag mapping so resources returned by index, indexer, and skillset operations support conditional updates and deletes with `onlyIfUnchanged`. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Correctly serialized custom Web API vectorizer parameters, PII skill masking characters and categories, and Split skill page lengths. Preserved custom analyzer tokenizer names and custom indexer configuration during read/update round trips. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Fixed resource listing continuation, preserved continuation tokens on mapped resource pages, and retained the original query parameters when resuming searches. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Forwarded request options, cancellation, callbacks, and partial-failure handling from the document-array overload of `deleteDocuments`. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Honored an explicitly supplied semantic answer threshold of zero and forwarded explicitly supplied semantic fields. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Preserved ingestion settings and generated resource names in knowledge-source conversions. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Added type-resolution mappings for protocol and model subpaths when using legacy TypeScript module resolution. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)

### Other Changes

- Updated TypeScript and JavaScript samples and README snippets for the new GA features. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)
- Generated from TypeSpec commit `f7e255087383277d1799db710d0470ca47a1a636` in `Azure/azure-rest-api-specs`. [#40171](https://github.com/Azure/azure-sdk-for-js/pull/40171)

## 13.1.0-beta.2 (2026-08-31)

### Features Added

- Regenerated from the `2026-08-01-preview` Search service API at commit `9b7dfbd6ad0ba29c60142de066dc993433e3a8a7`.
- Added typed server-sent event retrieval through `KnowledgeRetrievalClient.retrieveStream`, including typed start/activity/answer/reference/error/completion events and `200`/`206` completion status values.
- Added File knowledge source CORS options, multipart upload and in-place update APIs, relative-path/custom metadata, prefix-filtered paging, and read-only parsing/extraction modes selected by the service.
- Added `auto` retrieval reasoning, knowledge base `retrieveDefaults` and metadata-only `tags`, per-source `resultsProcessing`/`neverQuerySource`, and private ingestion `networkAccessMode`.
- Added stored `queryHints`, request-time `queryHintOverrides`, query-hint processing diagnostics, served-image diagnostics, and Search-owned `citationUrl` values on supported indexed references.
- Added Work IQ bring-your-own Microsoft Entra application parameters and a separate `queryWorkIQSourceAuthorization` user assertion option.
- Added server-driven `search`, `pageSize`, and `searchType` listing options and continuation across indexes, aliases, synonym maps, indexers, data sources, skillsets, knowledge bases, knowledge sources, files, and index statistics.
- Added activity start/completion timestamps, structured activity `model` metadata, Work IQ sensitivity-label metadata, `maxVectorIndexSizePerIndexInBytes`, and GPT-5.6 SOL/Terra/Luna model names.
- Exported all concrete activity/reference union members, query-hint/image-serving helpers, known activity/reference enums, File/MCP request types, and other new August model types from the package root.
- Added `logicalReasoningEffort` to `KnowledgeBaseAgenticReasoningActivityRecord` as an additive post-cut preview field; it is not used in August samples.

### Breaking Changes

- `WorkIQKnowledgeSource.workIQParameters` is now required.
- Renamed the root convenience property `McpServerKnowledgeSourceParameters.serverURL` to `serverUrl`; the raw protocol subpath retains the generated wire-oriented name.
- Removed preview offset listing options (`top`, `skip`, and `count`) in favor of server-driven cursor pagination.
- Removed `WorkIQAttribution`/`KnowledgeBaseWorkIQReference.attributions` and `McpServerToolInclusionMode`; use Work IQ sensitivity metadata and `resultsProcessing` respectively.
- Replaced activity `modelName` with structured `model` metadata and renamed indexer status `totalSynchronizations` to `totalSynchronization`.
- `KnowledgeBaseActivityRecordModel.modelName`, `KnowledgeBaseStreamErrorEvent.error`, `ServedImage.imagePath`, and `ServedImage.sizeBytes` are now required.

### Bugs Fixed

- Fixed `SearchIndexerClient.resetDocuments` so `dataSourceDocumentIds` is forwarded to the service.
- Fixed continuation for every generated paged operation by reading the deserialized `nextLink`/`odataNextLink` property instead of its wire name.
- Fixed convenience conversions that dropped query hints, ingestion settings, and generated resource names from indexed knowledge sources.

### Other Changes

- Expanded README snippets and TypeScript/JavaScript samples for File lifecycle, query hints, private ingestion, retrieval defaults/controls/citations, Work IQ BYO Entra authentication, typed streaming, cursor pagination, service limits, and knowledge base tags.

## 13.1.0-beta.1 (2026-06-01)

### Features Added

- Regenerated from the `2026-05-01-preview` Search service API.
- Added `resetSkills` method to `SearchIndexerClient` to selectively re-execute specified skills in a skillset.
- Added `resetDocuments` method to `SearchIndexerClient` to selectively re-ingest specific documents in the data source.
- Added `resyncIndexer` method to `SearchIndexerClient` to re-sync pre-defined options (e.g., permissions) from the data source.
- Added `listIndexStatsSummary` method to `SearchIndexClient` to retrieve paged statistics summaries for all indexes in the service.
- Added new knowledge source kinds: `IndexedSharePoint`, `RemoteSharePoint`, `WorkIQ`, `FabricDataAgent`, and `FabricOntology`, along with corresponding `KnowledgeBaseReference` types.
- Added `KnowledgeBaseModelQueryPlanningActivityRecord` and `KnowledgeBaseModelAnswerSynthesisActivityRecord` activity record types.
- Added `KnowledgeRetrievalLowReasoningEffort` and `KnowledgeRetrievalMediumReasoningEffort` reasoning effort variants for knowledge retrieval, along with `KnowledgeRetrievalOutputMode`.
- Added `PurviewSensitivityLabelInfo` on knowledge base reference and response types for Purview sensitivity labeling.
- Added `messages`, `maxOutputDocuments`, `maxOutputSize`, `outputMode`, and `retrievalReasoningEffort` properties to `KnowledgeBaseRetrievalRequest`.
- Added `alwaysQuerySource`, `enableImageServing`, `failOnError`, and `maxOutputDocuments` properties to `BaseKnowledgeSourceParams`.
- Added `ContentUnderstandingSkillChunkingMethod` and corresponding `method` property on `ContentUnderstandingSkillChunkingProperties`.
- Added `mode` (`IndexingMode`), `statusDetail` (`IndexerExecutionStatusDetail`), `IndexerCurrentState`, and `IndexerRuntime` properties surfaced on indexer execution results.
- Added `warning` to `BaseKnowledgeBaseActivityRecord`.
- Added `hybridSearch` option on `BaseSearchRequestOptions` to configure hybrid search behaviors.
- Added `querySourceAuthorization` and `enableElevatedRead` options on `BaseSearchRequestOptions` and `GetDocumentOptions` to issue queries with a query-source token and to bypass document-level permission checks.
- Added `querySourceAuthorization` option on `RetrieveOptions` for knowledge base retrieval.
- Added preview-only configuration properties on `KnowledgeBase`: `outputMode`, `retrievalReasoningEffort`, `retrievalInstructions`, `answerInstructions`, and `corsOptions`.
- Added new public knowledge source kinds: `IndexedSharePointKnowledgeSource`, `RemoteSharePointKnowledgeSource`, `WorkIQKnowledgeSource`, `FabricDataAgentKnowledgeSource`, and `FabricOntologyKnowledgeSource` (and their `*Parameters` companions).
- Exported `KnownKnowledgeRetrievalOutputMode`, `KnownKnowledgeRetrievalReasoningEffortKind`, `KnownIndexedSharePointContainerName`, and `IndexedSharePointContainerName` enums.

### Breaking Changes

- `queryRewrites` on `SemanticSearchOptions` is now serialized to the new wire string format (e.g., `generative|count-3`); the public `GenerativeQueryRewrites` shape is unchanged but consumers reading raw request bodies should expect the new format.

### Bugs Fixed

- Fixed argument order in `SearchIndexClient.deleteKnowledgeSourceFile` so the underlying request now targets the correct file (previously the `name` and `fileId` arguments were swapped on the wire, causing deletes to silently no-op).

## 13.0.0 (2026-05-01)

### Features Added

- Added `debug` property to `BaseSearchRequestOptions` to enable debug mode for non-semantic search queries.
- Added `oversampling` property to `BaseVectorQuery` for vector search oversampling configuration.
- Added `KnowledgeRetrievalClient` for agentic retrieval operations on knowledge bases.
- Added support for knowledge sources with multiple kinds: `searchIndex`, `azureBlob`, `indexedOneLake`, and `web`.
- Added `ContentUnderstandingSkill` for enhanced content extraction and understanding in indexer pipelines.
- Added `KnowledgeBase` management APIs to `SearchIndexClient` for creating, updating, and deleting knowledge bases.
- Added knowledge source status tracking via `getKnowledgeSourceStatus` method.

### Breaking Changes

- Upgraded from beta to stable release with API refinements.
- Removed preview-only properties from `KnowledgeBase` interface: `retrievalReasoningEffort`, `outputMode`, `retrievalInstructions`, `answerInstructions`.

### Bugs Fixed

- Fixed `VectorizableImageBinaryQuery` to properly map `binaryImage` property to the service's `base64Image` field.

### Other Changes

- Removed empty `DebugInfo` interface that provided no value.
- Regenerated from latest TypeSpec spec with `KnowledgeBaseModelWebSummarizationActivityRecord` moved to correct location.
- Code is now generated from TypeSpec to align with the latest service definitions and code generation pipeline.

## 12.3.0-beta.1 (2025-11-17)

### Features Added

- Add support for elevated read for document retrieval operations [#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Add support for new facet results: avg, min, max, cardinality [#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Add new knowledge source kinds types: `web`, `remoteSharePoint`, `indexedSharePoint`, `indexedOneLake`.[#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Added support for `sharepoint` data source type in `SearchIndexerDataSourceType`.
- Add support for indexers runtime [#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Add support for purview in search indexes [#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Add new property in service limits [#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Add new `ContentUnderstandingSkill` in skills [#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Added `product` scoring function aggregation type in `ScoringFunctionAggregation`. [#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Added support for new Azure OpenAI models: `gpt-5`, `gpt-5-mini`, `gpt-5-nano` in `AzureOpenAIModelName`.[#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Added `maxCumulativeIndexerRuntimeSeconds` property in `ServiceLimits` for runtime constraints.[#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Added enhanced knowledge source configuration options:[#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
  - `sourceDataFields`, `searchFields`, `semanticConfigurationName` in `SearchIndexKnowledgeSourceParameters`
  - `isADLSGen2`, `ingestionParameters` in `AzureBlobKnowledgeSourceParameters`
- Added optional parameter `x-ms-enable-elevated-read` for document retrieval operations with elevated permissions.[#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Added support for partial content responses (HTTP 206) in knowledge base operations.[#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Added `error` property in `KnowledgeBaseActivityRecord` for improved error tracking.[#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Added enhanced knowledge source parameters: `includeReferences`, `includeReferenceSourceData`, `alwaysQuerySource`, `rerankerThreshold` in `SearchIndexKnowledgeSourceParams`.[#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Added new method `getKnowledgeSourceStatus` to search index client. [#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)

### Breaking Changes

- Renamed KnowledgeAgent* -> KnowledgeBase* [#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Renamed Knowledge Agent to Knowledge Base across all APIs and models:[#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
  - All `KnowledgeAgent*` classes renamed to `KnowledgeBase*` equivalents
  - API paths changed from `/agents` to `/knowledgebases`
  - All agent-related activity record types updated with new naming convention
- Removed deprecated Knowledge Agent configuration models:[#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
  - `KnowledgeAgentOutputConfiguration`
  - `KnowledgeAgentRequestLimits`
  - `KnowledgeAgentModel`
  - `KnowledgeAgentModelKind`
  - `KnowledgeAgentAzureOpenAIModel`
- Removed properties from `KnowledgeSourceReference`:[#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
  - `includeReferences`
  - `includeReferenceSourceData`
  - `alwaysQuerySource`
  - `maxSubQueries`
  - `rerankerThreshold`
- Removed `sourceDataSelect` property from `SearchIndexKnowledgeSourceParameters`.[#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
- Removed properties from `AzureBlobKnowledgeSourceParameters`:[#36262](https://github.com/Azure/azure-sdk-for-js/pull/36262)
  - `identity`
  - `embeddingModel`
  - `chatCompletionModel`
  - `ingestionSchedule`
  - `disableImageVerbalization`

## 12.2.0-beta.3 (2025-10-07)

### Features Added

- Added API for listing index statistics [#34408](https://github.com/Azure/azure-sdk-for-js/pull/34408)
- Added semantic ranking based on scoring profile boosted score [#34408](https://github.com/Azure/azure-sdk-for-js/pull/34408)
- Added agentic retrieval functionality through `KnowledgeRetrievalClient` and `KnowledgeAgent` [#34408](https://github.com/Azure/azure-sdk-for-js/pull/34408)
- Added ACL functionality for indexer ingestion [#34408](https://github.com/Azure/azure-sdk-for-js/pull/34408)
- Added document-level access control [#34408](https://github.com/Azure/azure-sdk-for-js/pull/34408)
- Added support for vector fields in top-level complex fields [#34408](https://github.com/Azure/azure-sdk-for-js/pull/34408)
- Added `ChatCompletionSkill` as a variant of `WebAPISkill` [#34408](https://github.com/Azure/azure-sdk-for-js/pull/34408)
- Added `strictPostFilter` option for filtering on global top results [#35924](https://github.com/Azure/azure-sdk-for-js/pull/35924)

## 12.2.0-beta.2 (2024-11-25)

### Features Added

- Added generative query rewriting for semantic and vectorized text queries [#31792](https://github.com/Azure/azure-sdk-for-js/pull/31792)
  - Use the new `queryRewrites` field in `SemanticSearchOptions` and `VectorizedTextQuery`.
- Added hierarchical aggregation and facet filtering [#31792](https://github.com/Azure/azure-sdk-for-js/pull/31792)
  - `FacetResult` now includes a recursive `facets` field.
- Added configuration for storing vectors in their uncompressed state for rescoring [#31792](https://github.com/Azure/azure-sdk-for-js/pull/31792)
  - Configure through `VectorSearchCompression.rescoringOptions`.
- Added Markdown parsing mode for indexers [#31792](https://github.com/Azure/azure-sdk-for-js/pull/31792)
  - Configure through the `markdownParsingSubmode` and `markdownHeaderDepth` properties of `IndexingParametersConfiguration`.
- Added `DocumentIntelligenceLayoutSkill` [#31792](https://github.com/Azure/azure-sdk-for-js/pull/31792)
- Added subdomain billing for skillsets [#31792](https://github.com/Azure/azure-sdk-for-js/pull/31792)

### Bugs Fixed

- Fixed the type of `SearchResult.documentDebugInfo` to not erroneously describe it as an array [#31792](https://github.com/Azure/azure-sdk-for-js/pull/31792)

## 12.2.0-beta.1 (2024-09-25)

### Breaking Changes

- Added trivial API changes to align with the latest stable release [#31133](https://github.com/Azure/azure-sdk-for-js/pull/31133)

### Features Added

- `SplitSkill` can now be configured to use Azure OpenAI through `SplitSkill.AzureOpenAITokenizerParameters`
- Vector queries allow for filters to be overridden through `VectorQuery.filterOverride`
- Vector fields with compression now have a `VectorSearchCompression.truncationDimension` configuration option

## 12.1.0 (2024-07-24)

### Features Added

- Added support for text queries against vector fields [#30494](https://github.com/Azure/azure-sdk-for-js/pull/29597)
  - Create text queries against vector fields with the `VectorizedTextQuery` variant of `VectorQuery`. Such queries are supported by configuring the corresponding index field with a `VectorSearchVectorizer`. This configuration describes a delegate, which the service uses to generate vector embeddings for the query text.
- Added `AzureOpenAIEmbeddingSkill` to allow for `SearchIndexer`s to populate embedding fields at index-time.
- Added index configuration for vector quantization through `VectorSearchCompression`

### Bugs Fixed

- Improved serialization performance on large payloads [#29597](https://github.com/Azure/azure-sdk-for-js/pull/29597)

### Note

- This GA release introduces bug fixes, convenience improvements, and select features from prior beta releases. Except for the features listed in these release notes, no preview features are being pulled into this release.

## 12.1.0-beta.2 (2024-05-20)

### Breaking Changes

- Fixed an incorrect enum variant in `KnownVectorQueryKind` [#29601](https://github.com/Azure/azure-sdk-for-js/pull/29601)

### Bugs Fixed

- Fixed serialization performance on large payloads [#29597](https://github.com/Azure/azure-sdk-for-js/pull/29597)

### Features Added

- Enhance vector search support for image data [#29594](https://github.com/Azure/azure-sdk-for-js/pull/29594)
  - `AIServicesVisionVectorizer` leverages your Azure AI Vision deployment to generate embeddings from image data or text provided at query ime
  - `VisionVectorizeSkill` allows for indexers to do the same
  - Vector queries now have the ability to accept an image in the form of a URL or base64 encoded string
- Add support for enrichment of search results with your own ML model [#29594](https://github.com/Azure/azure-sdk-for-js/pull/29594)
  - `AzureMachineLearningVectorizer` leverages your Azure AI Foundry model deployment to generate embeddings for text provided at query time
- Add support for search indexers to use OneLake as a data source [#29594](https://github.com/Azure/azure-sdk-for-js/pull/29594)
- Add support for search score and vector similarity to be used as a threshold on the results of vector queries [#29594](https://github.com/Azure/azure-sdk-for-js/pull/29594)
- Add support for hybrid search [#29594](https://github.com/Azure/azure-sdk-for-js/pull/29594)

## 12.1.0-beta.1 (2024-02-06)

### Breaking Changes

- Refactor in alignment with v12 [#28576](https://github.com/Azure/azure-sdk-for-js/pull/28576)
  - Replace or replace the following types/properties
    - Use `ExhaustiveKnnAlgorithmConfiguration` in place of
      - `ExhaustiveKnnVectorSearchAlgorithmConfiguration`
    - Use `HnswAlgorithmConfiguration` in place of
      - `HnswVectorSearchAlgorithmConfiguration`
    - Use `PIIDetectionSkill.categories` in place of
      - `PIIDetectionSkill.piiCategories`
    - Use `QueryAnswer` in place of
      - `Answers`
      - `AnswersOption`
      - `QueryAnswerType`
    - Use `QueryAnswerResult` in place of
      - `AnswerResult`
    - Use `QueryCaption` in place of
      - `Captions`
        - `QueryCaptionType`
    - Use `QueryCaptionResult` in place of
      - `CaptionResult`
    - Use `SearchRequestOptions.VectorSearchOptions.filterMode` in place of
      - `SearchRequestOptions.vectorFilterMode`
    - Use `SearchRequestOptions.VectorSearchOptions.queries` in place of
      - `SearchRequestOptions.vectorQueries`
    - Use `SearchRequestOptions.semanticSearchOptions.answers` in place of
      - `SearchRequestOptions.answers`
    - Use `SearchRequestOptions.semanticSearchOptions.captions` in place of
      - `SearchRequestOptions.captions`
    - Use `SearchRequestOptions.semanticSearchOptions.configurationName` in place of
      - `SearchRequestOptions.semanticConfiguration`
    - Use `SearchRequestOptions.semanticSearchOptions.debugMode` in place of
      - `SearchRequestOptions.debugMode`
    - Use `SearchRequestOptions.semanticSearchOptions.errorMode` in place of
      - `SearchRequestOptions.semanticErrorHandlingMode`
    - Use `SearchRequestOptions.semanticSearchOptions.maxWaitInMilliseconds` in place of
      - `SearchRequestOptions.semanticMaxWaitInMilliseconds`
    - Use `SearchRequestOptions.semanticSearchOptions.semanticFields` in place of
      - `SearchRequestOptions.semanticFields`
    - Use `SearchRequestOptions.semanticSearchOptions.semanticQuery` in place of
      - `SearchRequestOptions.semanticQuery`
    - Use `SemanticErrorMode` in place of
      - `SemanticErrorHandlingMode`
    - Use `SemanticErrorReason` in place of
      - `SemanticPartialResponseReason`
    - Use `SemanticPrioritizedFields` in place of
      - `PrioritizedFields`
    - Use `SemanticSearch` in place of
      - `SemanticSettings`
    - Use `SemanticSearchResultsType` in place of
      - `SemanticPartialResponseType`
    - Use `SimpleField.vectorSearchProfileName` in place of
      - `SimpleField.vectorSearchProfile`
    - Use `VectorSearchProfile.algorithmConfigurationName` in place of
      - `VectorSearchProfile.algorithm`
  - Narrow some enum property types to the respective string literal union
    - `BlobIndexerDataToExtract`
    - `BlobIndexerImageAction`
    - `BlobIndexerParsingMode`
    - `BlobIndexerPDFTextRotationAlgorithm`
    - `CustomEntityLookupSkillLanguage`
    - `EntityCategory`
    - `EntityRecognitionSkillLanguage`
    - `ImageAnalysisSkillLanguage`
    - `ImageDetail`
    - `IndexerExecutionEnvironment`
    - `KeyPhraseExtractionSkillLanguage`
    - `OcrSkillLanguage`
    - `RegexFlags`
    - `SearchIndexerDataSourceType`
    - `SentimentSkillLanguage`
    - `SplitSkillLanguage`
    - `TextSplitMode`
    - `TextTranslationSkillLanguage`
    - `VisualFeature`
  - Remove `KnownLexicalAnalyzerName` as a duplicate of `KnownAnalyzerNames`
  - Remove `KnownCharFilterName` as a duplicate of `KnownCharFilterNames`
  - Remove `KnownTokenFilterName` as a duplicate of `KnownTokenFilterNames`
  - Remove `SearchRequest` as a duplicate of `SearchRequestOptions`

### Features Added

- Add vector compression [#28772](https://github.com/Azure/azure-sdk-for-js/pull/28772)
  - Service-side scalar quantization of your vector data
  - Optional reranking with full-precision vectors
  - Optional oversampling of documents when reranking compressed vectors
- Add `Edm.Half`, `Edm.Int16`, and `Edm.SByte` vector spaces [#28772](https://github.com/Azure/azure-sdk-for-js/pull/28772)
- Add non-persistent vector usage through `SimpleField.stored` [#28772](https://github.com/Azure/azure-sdk-for-js/pull/28772)
- Expose the internal HTTP pipeline to allow users to send raw requests with it

## 12.0.0 (2023-11-13)

### Features Added

- Added support for vector search
- Added support for semantic search and reranking
- New `SearchIndexerSkill`s
  - `EntityLinkingSkill`
  - `EntityRecognitionSkillV3`
  - `PIIDetectionSkill`
  - `SentimentSkillV3`

### Breaking Changes

- Minor type changes
  - All nullable optional properties can no longer be assigned `null`. Use `undefined` instead.
  - Updated specific property types for enhanced precision, replacing `any` with more defined types.
- Narrowed some enum property types to the respective string literal union
  - `BlobIndexerDataToExtract`
  - `BlobIndexerImageAction`
  - `BlobIndexerParsingMode`
  - `BlobIndexerPDFTextRotationAlgorithm`
  - `CustomEntityLookupSkillLanguage`
  - `EntityCategory`
  - `EntityRecognitionSkillLanguage`
  - `ImageAnalysisSkillLanguage`
  - `ImageDetail`
  - `IndexerExecutionEnvironment`
  - `KeyPhraseExtractionSkillLanguage`
  - `OcrSkillLanguage`
  - `RegexFlags`
  - `SearchIndexerDataSourceType`
  - `SentimentSkillLanguage`
  - `SplitSkillLanguage`
  - `TextSplitMode`
  - `TextTranslationSkillLanguage`
  - `VisualFeature`
- Removed `KnownLexicalAnalyzerName` as a duplicate of `KnownAnalyzerNames`
- Removed `KnownCharFilterName` as a duplicate of `KnownCharFilterNames`
- Removed `KnownTokenFilterName` as a duplicate of `KnownTokenFilterNames`
- Removed `SearchRequest` as a duplicate of `SearchRequestOptions`
- Added type narrowing for response types based on `select`ed fields
- For types that are generic on a model type, the model type is now constrained to extend `object`

### Other Changes

- Deprecated `apiVersion` in favor of `serviceVersion` in clients:
  - `SearchClient`
  - `SearchIndexClient`
  - `SearchIndexerClient`

### Note

- This GA release introduces bug fixes, convenience improvements, and select features from prior beta releases. Except for the features listed in these release notes, no preview features are being pulled into this release.

## 12.0.0-beta.4 (2023-10-11)

### Features Added

- Added support for text based vector queries backed by a vectorizer [#27338](https://github.com/Azure/azure-sdk-for-js/pull/27338)
- Added exhaustive k-nearest neighbors search algorithm for vector search [#27338](https://github.com/Azure/azure-sdk-for-js/pull/27338)
- Added `SearchOptions.semanticQuery`, which allows for using an independent text query for semantic search features [#27338](https://github.com/Azure/azure-sdk-for-js/pull/27338)
- Added support for `AzureOpenAIEmbeddingSkill`, which generates text embeddings through the Azure OpenAI service. [#27338](https://github.com/Azure/azure-sdk-for-js/pull/27338)
- Added `SearchIndexerSkillset.IndexProjections`, which specifies additional projections to secondary search indexes. [#27338](https://github.com/Azure/azure-sdk-for-js/pull/27338)

### Breaking Changes

- `SearchOptions.vector` has been abstracted into `SearchOptions.vectorQueries` [#27338](https://github.com/Azure/azure-sdk-for-js/pull/27338)
- `SearchField.vectorSearchConfiguration` has been abstracted into `SearchField.vectorSearchProfile` [#27338](https://github.com/Azure/azure-sdk-for-js/pull/27338)
- `VectorSearch.algorithmConfiguration` has been renamed to `VectorSearch.algorithms` [#27338](https://github.com/Azure/azure-sdk-for-js/pull/27338)

## 11.3.3 (2023-09-27)

### Bugs Fixed

- Fix some `SearchIndex` fields being improperly serialized.[#27238](https://github.com/Azure/azure-sdk-for-js/pull/27238)

## 12.0.0-beta.3 (2023-08-10)

### Features Added

- Add multi-vector search. [#26765](https://github.com/Azure/azure-sdk-for-js/pull/26765)

### Breaking Changes

- Change vector option `SearchOptions.vector` to array of vectors option
  `SearchOptions.vectors`. [#26765](https://github.com/Azure/azure-sdk-for-js/pull/26765)

## 12.0.0-beta.2 (2023-07-11)

### Features Added

- Add vector search. [#26069](https://github.com/Azure/azure-sdk-for-js/pull/26069)

### Bugs Fixed

- Fix compiler errors when using `SearchClient` without defined model. [#25999](https://github.com/Azure/azure-sdk-for-js/pull/25999)
- Fix all clients adding one or more duplicate user agents. [#26298](https://github.com/Azure/azure-sdk-for-js/pull/26298)
- Fix serializerOptions and onResponse options for SearchClient methods. [#26327](https://github.com/Azure/azure-sdk-for-js/pull/26327)

## 11.3.2 (2023-06-06)

### Bugs Fixed

- Fix ISO8601 deserialization. [#25802](https://github.com/Azure/azure-sdk-for-js/pull/25802)
- Fix all clients adding one or more duplicate user agents. [#26298](https://github.com/Azure/azure-sdk-for-js/pull/26298)
- Fix `serializerOptions` and `onResponse` options for SearchClient methods. [#26327](https://github.com/Azure/azure-sdk-for-js/pull/26327)
- Fix discarded user-defined `onResponse` callback. [#24479](https://github.com/Azure/azure-sdk-for-js/pull/24479)
- Fix type error on `select` statement with nested fields. [#26407](https://github.com/Azure/azure-sdk-for-js/pull/26407)

### Other Changes

- Add deprecation warning to `EntityRecognitionSkill` and `SentimentSkill` [#25686](https://github.com/Azure/azure-sdk-for-js/pull/25686)

## 12.0.0-beta.1 (2023-05-09)

### Features Added

- Enable `OcrSkill` and `ImageAnalysisSkill`. [#23495](https://github.com/Azure/azure-sdk-for-js/pull/23495)

### Breaking Changes

- Update `SearchIndexerDataNoneIdentity.odatatype`. [#23495](https://github.com/Azure/azure-sdk-for-js/pull/23495)
- Fix `SearchClient.getDocument` returning documents that contain fields which were not selected [#23627](https://github.com/Azure/azure-sdk-for-js/pull/23627)
- Add type narrowing to returned documents [#23627](https://github.com/Azure/azure-sdk-for-js/pull/23627)
  - Add breaking type parameters to these types:
    - `AutocompleteOptions`
    - `AutocompleteRequest`
    - `GetDocumentOptions`
    - `SearchIterator`
    - `SearchOptions`
    - `SearchRequestOptions`
    - `SuggestOptions`
    - `SuggestRequest`

### Bugs Fixed

- Allow nested field names to be specified in `select` and `searchFields` options [#23627](https://github.com/Azure/azure-sdk-for-js/pull/23627)
  - Affects these types:
    - `AutocompleteRequest`
    - `SearchRequestOptions`
    - `SuggestRequest`
- Fix discarded user-defined `onResponse` callback [#24479](https://github.com/Azure/azure-sdk-for-js/pull/24479)
- Fix ISO8601 deserialization [#25801](https://github.com/Azure/azure-sdk-for-js/pull/25801)

### Other Changes

- Add `object` type constraint to `IndexDocumentsClient` and its dependencies [#23627](https://github.com/Azure/azure-sdk-for-js/pull/23627)
  - Affects these types:
    - `IndexDocumentsClient`
    - `SearchClient`
    - `SearchDocumentsPageResult`
    - `SearchDocumentsResult`
    - `SearchIndexClient.getSearchClient`
    - `SearchIndexingBufferedSender`
    - `SearchResult`
    - `SuggestDocumentsResult`
    - `SuggestResult`

- Add deprecation warning to `EntityRecognitionSkill` and `SentimentSkill` [#25686](https://github.com/Azure/azure-sdk-for-js/pull/25686)

## 11.3.1 (2022-11-18)

### Bugs Fixed

- Addressed an issue where `similarity` settings on indexes wouldn't populate correctly. See [#23811](https://github.com/Azure/azure-sdk-for-js/issues/23811)

## 11.3.0 (2022-09-06)

### Features Added

- Enabled national cloud support for Azure Search SDK. Please refer [#22887](https://github.com/Azure/azure-sdk-for-js/pull/22887) for further details.
- Support for TokenCredential has been added. With this addition, the Search SDK supports authentication via AAD.

### Bugs Fixed

- Converted the complex fields correctly within the Search Fields. Please refer [#16489](https://github.com/Azure/azure-sdk-for-js/issues/16489) for more details.
- Fixed the typos `anayzerName` to `analyzerName` in `convertFieldsToPublic` method of `serviceUtils.ts`.
- Fixed the issue with the presence of recursive structure while uploading documents. Please refer [#15656](https://github.com/Azure/azure-sdk-for-js/issues/15656) for further details.

### Note

- This GA release includes AAD with multi-cloud support and all the bug fixes since the last [11.2.0](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/search/search-documents/CHANGELOG.md#1120-2021-06-08) GA release. Other preview features and breaking changes from the [11.3.0-beta.1](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/search/search-documents/CHANGELOG.md#1130-beta1-2021-07-07) to [11.3.0-beta.8](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/search/search-documents/CHANGELOG.md#1130-beta8-unreleased) releases are not included in this GA release.

- Add deprecation warning to `EntityRecognitionSkill` and `SentimentSkill` [#25686](https://github.com/Azure/azure-sdk-for-js/pull/25686)

## 11.3.0-beta.8 (2022-09-06)

- Added `core-http-compat` dependency
- Enabled national cloud support for Azure Search SDK. Please refer [#22887](https://github.com/Azure/azure-sdk-for-js/pull/22887) for further details.

## 11.3.0-beta.7 (2022-03-08)

### Features Added

- Added new APIs `createAlias`, `createOrUpdateAlias`, `deleteAlias`, `getAlias` & `listAliases` operations to the `SearchIndexClient`.

## 11.3.0-beta.6 (2022-02-08)

### Features Added

- Added new type of SearchIndexer skill - `AzureMachineLearningSkill`. Please refer [#20183](https://github.com/Azure/azure-sdk-for-js/pull/20183) for further details.

### Other Changes

- Deprecated `SearchClientOptions.apiVersion` in favor of `SearchClientOptions.serviceVersion`.
  - `apiVersion` will continue to be supported in version 11.x; however, customers are encouraged to migrate to `serviceVersion` instead which is more consistent with the rest of our client libraries.

## 11.3.0-beta.5 (2021-11-09)

### Features Added

- Added `semanticConfiguration` property to `SearchRequest` object.
- Several new languages are added to the `KnownQueryLanguage` object.
- Added `semanticSettings` property to `SearchIndex` object.

### Breaking Changes

- Renamed `IndexerCurrentState` property to `IndexerState` property.
- Renamed `AllDocsInitialChangeTrackingState` property to `AllDocumentsInitialChangeTrackingState` property.
- Renamed `AllDocsFinalChangeTrackingState` property to `AllDocumentsFinalChangeTrackingState` property.
- Renamed `ResetDocsInitialChangeTrackingState` property to `ResetDocumentsInitialChangeTrackingState` property.
- Renamed `ResetDocsFinalChangeTrackingState` property to `ResetDocumentsFinalChangeTrackingState` property.
- Renamed `SkillNames` property to `ResetSkillsOptions` (with a `SkillNames` property)
- Renamed `ResetDocs` method to `ResetDocuments` in the SDK client.

### Bugs Fixed

- Fixed the issue with the presence of recursive structure while uploading documents. Please refer [#15656](https://github.com/Azure/azure-sdk-for-js/issues/15656) for further details.

## 11.3.0-beta.4 (2021-10-05)

### Features Added

- Added properties `currentState` & `statusDetail` to the `IndexerExecutionResult` object.
- Added operations `resetDocs` & `resetSkills` to the `SearchIndexerClient` class.

### Breaking Changes

- Changed property `ignoreResetRequirements` to `skipIndexerResetRequirementForCache` in `CreateorUpdateDataSourceConnectionOptions`, `CreateorUpdateIndexerOptions` & `CreateOrUpdateSkillsetOptions` objects.
- Changed the type of `answers` property from `Answers` to `QueryAnswerType`, in the `SearchRequest` object.
- Changed the type of `captions` property from `Captions` to `QueryCaptionType`, in the `SearchRequest` object.
- Changed the type of `speller` property from `Speller` to `QuerySpellerType`, in the `SearchRequest` object.
- Changed the underlying dependency of the SDK from `core-http` to `core-rest-pipeline` package.

## 11.3.0-beta.3 (2021-09-07)

### Features Added

- Added a new property `normalizerName` to the `AnalyzeRequest` object.
- Added 2 new properties `captions` & `semanticFields` to the `SearchRequestOptions` object.

## 11.3.0-beta.2 (2021-08-10)

### Features Added

- Added a new parameter `ignoreResetRequirements` for the `createOrUpdate` operation of Data Sources.
- Added new parameters `ignoreResetRequirements` & `disableCacheReprocessingChangeDetection` for the `createOrUpdate` operation of Indexers and Skillsets.

### Bugs Fixed

- Converted the complex fields correctly within the Search Fields. Please refer [#16489](https://github.com/Azure/azure-sdk-for-js/issues/16489) for more details.
- Fixed the typos `anayzerName` to `analyzerName` and `normalizerNames` to `normalizerName` in `convertFieldsToPublic` method of `serviceUtils.ts`.

### Other Changes

- Removed the `| null` from the definitions of the optional values. Please refer [#16694](https://github.com/Azure/azure-sdk-for-js/pull/16694) for more details.

## 11.3.0-beta.1 (2021-07-07)

- With the dropping of support for Node.js versions that are no longer in LTS, the dependency on `@types/node` has been updated to version 12. Read our [support policy](https://github.com/Azure/azure-sdk-for-js/blob/main/SUPPORT.md) for more details.
- Updated our internal core package dependencies to their latest versions in order to add support for Opentelemetry 1.0.0 which is compatible with the latest versions of our other client libraries.
- Changed TS compilation target to ES2017 in order to produce smaller bundles and use more native platform features
- Regenerated the search SDK with the latest swaggers that includes the following changes:
  - Support for `TokenCredential` has been added. With this addition, the Search SDK supports authentication via AAD.
  - Identity types - `SearchIndexerDataNoneIdentity` & `SearchIndexerDataUserAssignedIdentity` have been added.
  - The following new skills have been added:
    - SentimentSkill(V3)
    - EntityLinkingSkill(V3)
    - EntityRecognitionSkill(V3)
    - PIIDetectionSkill
  - A new property `lineEnding` has been added to the skill `OcrSkill`.

## 11.2.0 (2021-06-08)

The list of changes in 11.2.0 since 11.1.0 & 11.2.0-beta.2 are provided below:

**Changes since 11.1.0**

- Added support for Knowledge Store feature through the new `SearchIndexerKnowledgeStore` in the `SearchIndexerSkillset` object.
- The `skillsetCounter` property in `ServiceCounters` object has been made optional.
- Added Support for new datasource `adlsgen2`. Please refer [#14620](https://github.com/Azure/azure-sdk-for-js/pull/14620) for further details.
- Added Support for new skills such as `CustomEntityLookupSkill`, `DocumentExtractionSkill`, etc. Please refer [#14620](https://github.com/Azure/azure-sdk-for-js/pull/14620) for further details.

**Changes since 11.2.0-beta.2**

- Removed Support for Semantic Search and introduced new properties in `SearchOptions`, `SearchRequest`, `SearchResult` and `SearchDocumentsResult` objects.
- Removed Support for normalizers `LexicalNormalizer` & `CustomNormalizer`. Please refer [#14620](https://github.com/Azure/azure-sdk-for-js/pull/14620) for further details.

## 11.2.0-beta.2 (2021-05-11)

- Added Support for Semantic Search and introduced new properties in `SearchOptions`, `SearchRequest`, `SearchResult` and `SearchDocumentsResult` objects.
- Added support for Knowledge Store feature through the new `SearchIndexerKnowledgeStore` in the `SearchIndexerSkillset` object.
- The `skillsetCounter` property in `ServiceCounters` object has been made optional.

## 11.2.0-beta.1 (2021-04-06)

- Added Support for new skills such as `CustomEntityLookupSkill`, `DocumentExtractionSkill`, etc. Please refer [#14620](https://github.com/Azure/azure-sdk-for-js/pull/14620) for further details.
- Added Support for new datasource `adlsgen2`. Please refer [#14620](https://github.com/Azure/azure-sdk-for-js/pull/14620) for further details.
- Added Support for normalizers `LexicalNormalizer` & `CustomNormalizer`. Please refer [#14620](https://github.com/Azure/azure-sdk-for-js/pull/14620) for further details.

## 11.1.0 (2021-02-11)

- The list of changes in 11.1.0 since 11.0.3 & 11.1.0-beta.2 are provided below:

**Changes since 11.0.3**

- Added Batching ability to the search SDK. The `SearchIndexingBufferedSender` class enables the user to perform indexing documents in batch mode. There are several user configurable properties such as `autoFlush`, `flushWindowInMs`, `throttlingDelayInMs`, etc.
- The types `BlobIndexerDataToExtract`, `BlobIndexerImageAction`, `BlobIndexerParsingMode`, `BlobIndexerPDFTextRotationAlgorithm` have changed from union of string literals to string. This is to support the service definition for these types to be extensible enums. The documentation on methods that use these have been updated with known values that can be used for these types.

**Changes since 11.1.0-beta.2**

- [Breaking] Hidden the constructor of `SearchIndexingBufferedSender` and made it to an interface. Please refer [#11785](https://github.com/Azure/azure-sdk-for-js/pull/11785) for further details.
- Added `encryptionKey` property to `SearchIndexerDataSource`, `SearchIndexer` and `SearchIndexerSkillSet` objects. Please refer [#12275](https://github.com/Azure/azure-sdk-for-js/pull/12275) for further details.
- Added user configurable properties such as `flushWindowInMs`, `initialBatchActionCount`, `maxRetries`, etc to the `SearchIndexingBufferedSenderOptions` object. Please refer [#12297](https://github.com/Azure/azure-sdk-for-js/pull/12297) for further details.

## 11.1.0-beta.1 (2020-10-05)

- Added Batching ability to the search SDK. Please refer [#11544](https://github.com/Azure/azure-sdk-for-js/pull/11544) for further details.
- Regenerated the search SDK using the latest swaggers. Please refer [#11533](https://github.com/Azure/azure-sdk-for-js/pull/11533) for further details.
- Fixed the testcases to ensure success in CI. Please refer [#11518](https://github.com/Azure/azure-sdk-for-js/pull/11518) for further details.
- Added more test cases for odata scenario. Please refer [#11321](https://github.com/Azure/azure-sdk-for-js/pull/11321) for further details.

## 11.0.3 (2020-08-04)

- Fixed the parented tracing span in the searchClient.search API. Please refer [#10442](https://github.com/Azure/azure-sdk-for-js/issues/10442) for further details.

## 11.0.2 (2020-07-31)

- Fixed the samples in the Readme File. Please refer [#10383](https://github.com/Azure/azure-sdk-for-js/pull/10383) for further details.

## 11.0.1 (2020-07-20)

- [BugFix] Set the correct continuation token in the search documrnts API. Please refer [#10146](https://github.com/Azure/azure-sdk-for-js/pull/10146) for further details.

## 11.0.0 (2020-07-06)

- Set `ConnectionString` value to `<unchanged>` in `SearchIndexerDataSourceConnection`, if the value is not set by the user.
- [Breaking] In Suggest API & Search API return values, a new property called `document` is introduced. All user-defined fields are moved inside this `document` property.
- [Breaking] In `analyzeText` API, the `text` parameter is moved from method level to inside `options` bag.
- [Breaking] In `search` API, `includeTotalResultCount` property is renamed to `includeTotalCount`.
- [Breaking] In `ServiceCounters`, the `skillsetCounter` property has been removed.
- [Breaking] Modified the names of several properties. Please refer [#9321](https://github.com/Azure/azure-sdk-for-js/issues/9321) for a detailed list of renames.

## 1.0.0-preview.4 (2020-06-08)

- [Breaking] Changed `ListIndexes` operation to a pageable operation.
- [Breaking] Added `onlyIfUnchanged` parameter for CreateOrUpdate and Delete operations.
- [Breaking] Removed `$select` property for the List operations.
- [Breaking] Refactored `SearchServiceClient` and split it to `SearchIndexClient` and `SearchIndexerClient` and changed `SearchIndexClient` class to `SearchClient` class.
- [Breaking] Moved non-optional parameters from options bag.
- [Breaking] Renamed `countDocuments` method to `getDocumentsCount` method.
- [Breaking] In `search` method, moved the `searchText` parameter from the options bag to method parameter.
- [Breaking] In `indexDocuments` method, the options parameter is renamed to `IndexDocumentsOptions`.
- [Breaking] Modified `deleteDocuments` method to get documents as a parameter.
- [Breaking] In `getIndexStatistics` method, renamed the return type from `GetIndexStatisticsResult` to `SearchIndexStatistics`.
- [Breaking] In `getServiceStatistics` method, renamed the return type from `ServiceStatistics` to `SearchServiceStatistics`.
- [Breaking] Modified `DataSource` model name to `DataSourceConnection`. Changed all references in the method names, parameters, etc.
- [Breaking] Renamed `SimpleDataType` model to `SearchFieldDataType` model.
- [Breaking] Modified the names of several models & parameters. Please refer [#8984](https://github.com/Azure/azure-sdk-for-js/issues/8984), [#9037](https://github.com/Azure/azure-sdk-for-js/issues/9037) and [#8383](https://github.com/Azure/azure-sdk-for-js/issues/8383) for a detailed list of renames.
- Added separate methods for getting just names such as `listIndexesNames`, `listSynonymMapsNames`, etc.
- Added `getSearchClient` method to the `SearchIndexClient` class.

## 1.0.0-preview.3 (2020-05-05)

- Added support for Indexers API (Create, Get, List, etc.)
- Added support for Datasources API.(Create, Get, List, etc.)
- Fixed a bug where GeographyPoints were serialized incorrectly causing latitude and longitude to be flipped.

## 1.0.0-preview.2 (2020-04-06)

- [Breaking] Package renamed to `@azure/search-documents` and version number reset to `1.0.0-preview.2`.
- Support for index management operations using the `SearchServiceClient`.
- [Breaking] `indexDocuments` on `SearchIndexClient` now takes an `IndexDocumentsBatch` object instead of a raw action array. This new type helps compose an array of actions to be performed on the index.
- [Breaking] In `SearchIndexClient`, removed options `mergeIfExists` and `uploadIfNotExists` on `uploadDocuments` and `mergeDocuments` and replaced them with new helper `mergeOrUploadDocuments`.
- The type `IndexAction` was renamed to `IndexDocumentsAction`.
- [Breaking] Removed `SearchApiKeyCredential` and replaced with `AzureKeyCredential`.
- [Breaking] Search results accessed `byPage` now have an opaque `continuationToken` in place of `nextLink` and `nextPageParameters`.

## 11.0.0-preview.1 (2020-03-09)

- Initial implementation of the data-plane Cognitive Search Client. The version number starts at 11 to align with client libraries in other languages.
- This first preview has support for document operations on an index, such as querying and document management.
