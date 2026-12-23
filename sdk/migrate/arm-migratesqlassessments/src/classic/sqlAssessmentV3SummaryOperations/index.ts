// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/sqlAssessmentV3SummaryOperations/operations.js";
import type {
  SqlAssessmentV3SummaryOperationsListByParentOptionalParams,
  SqlAssessmentV3SummaryOperationsGetOptionalParams,
} from "../../api/sqlAssessmentV3SummaryOperations/options.js";
import type { SqlAssessmentV3Summary } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a SqlAssessmentV3SummaryOperations operations. */
export interface SqlAssessmentV3SummaryOperationsOperations {
  /** List SqlAssessmentV3Summary resources by SqlAssessmentV3 */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: SqlAssessmentV3SummaryOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<SqlAssessmentV3Summary>;
  /** Get a SqlAssessmentV3Summary */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    summaryName: string,
    options?: SqlAssessmentV3SummaryOperationsGetOptionalParams,
  ) => Promise<SqlAssessmentV3Summary>;
}

function _getSqlAssessmentV3SummaryOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: SqlAssessmentV3SummaryOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, assessmentName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      summaryName: string,
      options?: SqlAssessmentV3SummaryOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentName, summaryName, options),
  };
}

export function _getSqlAssessmentV3SummaryOperationsOperations(
  context: MigrateContext,
): SqlAssessmentV3SummaryOperationsOperations {
  return {
    ..._getSqlAssessmentV3SummaryOperations(context),
  };
}
