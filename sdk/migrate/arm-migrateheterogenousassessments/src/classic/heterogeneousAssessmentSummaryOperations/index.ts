// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  listByParent,
  get,
} from "../../api/heterogeneousAssessmentSummaryOperations/operations.js";
import type {
  HeterogeneousAssessmentSummaryOperationsListByParentOptionalParams,
  HeterogeneousAssessmentSummaryOperationsGetOptionalParams,
} from "../../api/heterogeneousAssessmentSummaryOperations/options.js";
import type { HeterogeneousAssessmentSummary } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a HeterogeneousAssessmentSummaryOperations operations. */
export interface HeterogeneousAssessmentSummaryOperationsOperations {
  /** List HeterogeneousAssessmentSummary resources by HeterogeneousAssessment */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: HeterogeneousAssessmentSummaryOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<HeterogeneousAssessmentSummary>;
  /** Get a HeterogeneousAssessmentSummary */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    summaryName: string,
    options?: HeterogeneousAssessmentSummaryOperationsGetOptionalParams,
  ) => Promise<HeterogeneousAssessmentSummary>;
}

function _getHeterogeneousAssessmentSummaryOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: HeterogeneousAssessmentSummaryOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, assessmentName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      summaryName: string,
      options?: HeterogeneousAssessmentSummaryOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentName, summaryName, options),
  };
}

export function _getHeterogeneousAssessmentSummaryOperationsOperations(
  context: MigrateContext,
): HeterogeneousAssessmentSummaryOperationsOperations {
  return {
    ..._getHeterogeneousAssessmentSummaryOperations(context),
  };
}
