// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AIProjectContext } from "../../../api/aiProjectContext.js";
import {
  deleteKnowledgeBase,
  list,
  get,
  createOrUpdate,
  create,
} from "../../../api/beta/knowledgeBases/operations.js";
import type {
  BetaKnowledgeBasesDeleteOptionalParams,
  BetaKnowledgeBasesListOptionalParams,
  BetaKnowledgeBasesGetOptionalParams,
  BetaKnowledgeBasesCreateOrUpdateOptionalParams,
  BetaKnowledgeBasesCreateOptionalParams,
} from "../../../api/beta/knowledgeBases/options.js";
import type { KnowledgeBase } from "../../../models/models.js";
import type { PagedAsyncIterableIterator } from "@azure/core-paging";

/** Interface representing a BetaKnowledgeBases operations. */
export interface BetaKnowledgeBasesOperations {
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
  deleteKnowledgeBase: (
    name: string,
    options?: BetaKnowledgeBasesDeleteOptionalParams,
  ) => Promise<void>;
  /** List saved definitions with lazy, server-driven continuation. */
  list: (
    options?: BetaKnowledgeBasesListOptionalParams,
  ) => PagedAsyncIterableIterator<KnowledgeBase>;
  /** Read the saved configuration, not the knowledge-base content. */
  get: (name: string, options?: BetaKnowledgeBasesGetOptionalParams) => Promise<KnowledgeBase>;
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
  createOrUpdate: (
    name: string,
    knowledgeBase: KnowledgeBase,
    options?: BetaKnowledgeBasesCreateOrUpdateOptionalParams,
  ) => Promise<KnowledgeBase>;
  /** Create a knowledge base. A duplicate name does not overwrite the saved definition. */
  create: (
    knowledgeBase: KnowledgeBase,
    options?: BetaKnowledgeBasesCreateOptionalParams,
  ) => Promise<KnowledgeBase>;
}

export function _getBetaKnowledgeBasesOperations(
  context: AIProjectContext,
): BetaKnowledgeBasesOperations {
  return {
    deleteKnowledgeBase: (name: string, options?: BetaKnowledgeBasesDeleteOptionalParams) =>
      deleteKnowledgeBase(context, name, options),
    list: (options?: BetaKnowledgeBasesListOptionalParams) => list(context, options),
    get: (name: string, options?: BetaKnowledgeBasesGetOptionalParams) =>
      get(context, name, options),
    createOrUpdate: (
      name: string,
      knowledgeBase: KnowledgeBase,
      options?: BetaKnowledgeBasesCreateOrUpdateOptionalParams,
    ) => createOrUpdate(context, name, knowledgeBase, options),
    create: (knowledgeBase: KnowledgeBase, options?: BetaKnowledgeBasesCreateOptionalParams) =>
      create(context, knowledgeBase, options),
  };
}
