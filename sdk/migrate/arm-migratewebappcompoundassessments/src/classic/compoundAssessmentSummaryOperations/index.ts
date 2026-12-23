// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/compoundAssessmentSummaryOperations/operations.js";
import type {
  CompoundAssessmentSummaryOperationsListByParentOptionalParams,
  CompoundAssessmentSummaryOperationsGetOptionalParams,
} from "../../api/compoundAssessmentSummaryOperations/options.js";
import type { WebAppCompoundAssessmentSummary } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a CompoundAssessmentSummaryOperations operations. */
export interface CompoundAssessmentSummaryOperationsOperations {
  /** List WebAppCompoundAssessmentSummary resources by CompoundAssessment */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    compoundAssessmentName: string,
    options?: CompoundAssessmentSummaryOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<WebAppCompoundAssessmentSummary>;
  /** Get a WebAppCompoundAssessmentSummary */
  get: (
    resourceGroupName: string,
    projectName: string,
    compoundAssessmentName: string,
    summaryName: string,
    options?: CompoundAssessmentSummaryOperationsGetOptionalParams,
  ) => Promise<WebAppCompoundAssessmentSummary>;
}

function _getCompoundAssessmentSummaryOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      compoundAssessmentName: string,
      options?: CompoundAssessmentSummaryOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, compoundAssessmentName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      compoundAssessmentName: string,
      summaryName: string,
      options?: CompoundAssessmentSummaryOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, compoundAssessmentName, summaryName, options),
  };
}

export function _getCompoundAssessmentSummaryOperationsOperations(
  context: MigrateContext,
): CompoundAssessmentSummaryOperationsOperations {
  return {
    ..._getCompoundAssessmentSummaryOperations(context),
  };
}
