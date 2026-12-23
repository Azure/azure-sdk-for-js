// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/aksSummaryOperations/operations.js";
import type {
  AKSSummaryOperationsListByParentOptionalParams,
  AKSSummaryOperationsGetOptionalParams,
} from "../../api/aksSummaryOperations/options.js";
import type { AKSSummary } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a AKSSummaryOperations operations. */
export interface AKSSummaryOperationsOperations {
  /** List AKSSummary resources by AKSAssessment */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: AKSSummaryOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<AKSSummary>;
  /** Get a AKSSummary */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    summaryName: string,
    options?: AKSSummaryOperationsGetOptionalParams,
  ) => Promise<AKSSummary>;
}

function _getAKSSummaryOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: AKSSummaryOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, assessmentName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      summaryName: string,
      options?: AKSSummaryOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentName, summaryName, options),
  };
}

export function _getAKSSummaryOperationsOperations(
  context: MigrateContext,
): AKSSummaryOperationsOperations {
  return {
    ..._getAKSSummaryOperations(context),
  };
}
