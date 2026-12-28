// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { KnowledgeSearchType } from "../../../models/models.js";
import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface BetaKnowledgeSourcesDeleteFileOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface BetaKnowledgeSourcesListFilesOptionalParams extends OperationOptions {
  /** The requested page size, from 1 to 3,000. The service can return fewer items. */
  limit?: number;
  /** Filter resources by name. */
  search?: string;
  /** Name matching mode. If omitted, the service defaults to prefix. */
  searchType?: KnowledgeSearchType;
  /** A directory-like prefix of file paths to list. */
  prefix?: string;
}

/** Optional parameters. */
export interface BetaKnowledgeSourcesUploadFileOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface BetaKnowledgeSourcesDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface BetaKnowledgeSourcesGetStatusOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface BetaKnowledgeSourcesListOptionalParams extends OperationOptions {
  /** The requested page size, from 1 to 3,000. The service can return fewer items. */
  limit?: number;
  /** Filter resources by name. */
  search?: string;
  /** Name matching mode. If omitted, the service defaults to prefix. */
  searchType?: KnowledgeSearchType;
}

/** Optional parameters. */
export interface BetaKnowledgeSourcesGetOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface BetaKnowledgeSourcesUpdateOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface BetaKnowledgeSourcesCreateOptionalParams extends OperationOptions {}
