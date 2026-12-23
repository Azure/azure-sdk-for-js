// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/webAppAssessmentV3SummaryOperations/operations.js";
import type {
  WebAppAssessmentV3SummaryOperationsListByParentOptionalParams,
  WebAppAssessmentV3SummaryOperationsGetOptionalParams,
} from "../../api/webAppAssessmentV3SummaryOperations/options.js";
import type { WebAppAssessmentV3Summary } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a WebAppAssessmentV3SummaryOperations operations. */
export interface WebAppAssessmentV3SummaryOperationsOperations {
  /** List WebAppAssessmentV3Summary resources by WebAppAssessmentV3 */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: WebAppAssessmentV3SummaryOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<WebAppAssessmentV3Summary>;
  /** Get a WebAppAssessmentV3Summary */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    summaryName: string,
    options?: WebAppAssessmentV3SummaryOperationsGetOptionalParams,
  ) => Promise<WebAppAssessmentV3Summary>;
}

function _getWebAppAssessmentV3SummaryOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: WebAppAssessmentV3SummaryOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, assessmentName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      summaryName: string,
      options?: WebAppAssessmentV3SummaryOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentName, summaryName, options),
  };
}

export function _getWebAppAssessmentV3SummaryOperationsOperations(
  context: MigrateContext,
): WebAppAssessmentV3SummaryOperationsOperations {
  return {
    ..._getWebAppAssessmentV3SummaryOperations(context),
  };
}
