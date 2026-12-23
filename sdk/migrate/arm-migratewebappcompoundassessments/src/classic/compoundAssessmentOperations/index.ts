// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  downloadUrl,
  $delete,
  create,
  listByParent,
  get,
} from "../../api/compoundAssessmentOperations/operations.js";
import type {
  CompoundAssessmentOperationsDownloadUrlOptionalParams,
  CompoundAssessmentOperationsDeleteOptionalParams,
  CompoundAssessmentOperationsCreateOptionalParams,
  CompoundAssessmentOperationsListByParentOptionalParams,
  CompoundAssessmentOperationsGetOptionalParams,
} from "../../api/compoundAssessmentOperations/options.js";
import type { CompoundAssessment, DownloadUrl } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a CompoundAssessmentOperations operations. */
export interface CompoundAssessmentOperationsOperations {
  /** A long-running resource action. */
  downloadUrl: (
    resourceGroupName: string,
    projectName: string,
    compoundAssessmentName: string,
    body: Record<string, any>,
    options?: CompoundAssessmentOperationsDownloadUrlOptionalParams,
  ) => PollerLike<OperationState<DownloadUrl>, DownloadUrl>;
  /** Delete a CompoundAssessment */
  delete: (
    resourceGroupName: string,
    projectName: string,
    compoundAssessmentName: string,
    options?: CompoundAssessmentOperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** Create a CompoundAssessment */
  create: (
    resourceGroupName: string,
    projectName: string,
    compoundAssessmentName: string,
    resource: CompoundAssessment,
    options?: CompoundAssessmentOperationsCreateOptionalParams,
  ) => PollerLike<OperationState<CompoundAssessment>, CompoundAssessment>;
  /** List CompoundAssessment resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: CompoundAssessmentOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<CompoundAssessment>;
  /** Get a CompoundAssessment */
  get: (
    resourceGroupName: string,
    projectName: string,
    compoundAssessmentName: string,
    options?: CompoundAssessmentOperationsGetOptionalParams,
  ) => Promise<CompoundAssessment>;
}

function _getCompoundAssessmentOperations(context: MigrateContext) {
  return {
    downloadUrl: (
      resourceGroupName: string,
      projectName: string,
      compoundAssessmentName: string,
      body: Record<string, any>,
      options?: CompoundAssessmentOperationsDownloadUrlOptionalParams,
    ) =>
      downloadUrl(context, resourceGroupName, projectName, compoundAssessmentName, body, options),
    delete: (
      resourceGroupName: string,
      projectName: string,
      compoundAssessmentName: string,
      options?: CompoundAssessmentOperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, compoundAssessmentName, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      compoundAssessmentName: string,
      resource: CompoundAssessment,
      options?: CompoundAssessmentOperationsCreateOptionalParams,
    ) => create(context, resourceGroupName, projectName, compoundAssessmentName, resource, options),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: CompoundAssessmentOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      compoundAssessmentName: string,
      options?: CompoundAssessmentOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, compoundAssessmentName, options),
  };
}

export function _getCompoundAssessmentOperationsOperations(
  context: MigrateContext,
): CompoundAssessmentOperationsOperations {
  return {
    ..._getCompoundAssessmentOperations(context),
  };
}
