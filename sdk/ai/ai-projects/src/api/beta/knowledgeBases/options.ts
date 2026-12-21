// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { KnowledgeSearchType } from "../../../models/models.js";
import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface BetaKnowledgeBasesDeleteOptionalParams extends OperationOptions {
  /** The ETag required for deletion. */
  ifMatch?: string;
  /** An ETag that must not match the saved definition. */
  ifNoneMatch?: string;
}

/** Optional parameters. */
export interface BetaKnowledgeBasesListOptionalParams extends OperationOptions {
  /** The requested page size, from 1 to 3,000. The service can return fewer items. */
  limit?: number;
  /** Filter resources by name. */
  search?: string;
  /** Name matching mode. If omitted, the service defaults to prefix. */
  searchType?: KnowledgeSearchType;
}

/** Optional parameters. */
export interface BetaKnowledgeBasesGetOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface BetaKnowledgeBasesCreateOrUpdateOptionalParams extends OperationOptions {
  /** The ETag required for replacement, or '*' to require an existing definition. */
  ifMatch?: string;
  /** Set to '*' to require that no definition already exists. */
  ifNoneMatch?: string;
}

/** Optional parameters. */
export interface BetaKnowledgeBasesCreateOptionalParams extends OperationOptions {}
