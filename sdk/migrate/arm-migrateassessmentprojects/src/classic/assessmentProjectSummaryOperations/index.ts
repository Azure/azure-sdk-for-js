// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/assessmentProjectSummaryOperations/operations.js";
import type {
  AssessmentProjectSummaryOperationsListByParentOptionalParams,
  AssessmentProjectSummaryOperationsGetOptionalParams,
} from "../../api/assessmentProjectSummaryOperations/options.js";
import type { AssessmentProjectSummary } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a AssessmentProjectSummaryOperations operations. */
export interface AssessmentProjectSummaryOperationsOperations {
  /** List AssessmentProjectSummary resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: AssessmentProjectSummaryOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<AssessmentProjectSummary>;
  /** Get a AssessmentProjectSummary */
  get: (
    resourceGroupName: string,
    projectName: string,
    projectSummaryName: string,
    options?: AssessmentProjectSummaryOperationsGetOptionalParams,
  ) => Promise<AssessmentProjectSummary>;
}

function _getAssessmentProjectSummaryOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: AssessmentProjectSummaryOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      projectSummaryName: string,
      options?: AssessmentProjectSummaryOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, projectSummaryName, options),
  };
}

export function _getAssessmentProjectSummaryOperationsOperations(
  context: MigrateContext,
): AssessmentProjectSummaryOperationsOperations {
  return {
    ..._getAssessmentProjectSummaryOperations(context),
  };
}
