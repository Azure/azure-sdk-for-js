// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/aksOptionsOperations/operations.js";
import type {
  AKSOptionsOperationsListByParentOptionalParams,
  AKSOptionsOperationsGetOptionalParams,
} from "../../api/aksOptionsOperations/options.js";
import type { AKSAssessmentOptions } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a AKSOptionsOperations operations. */
export interface AKSOptionsOperationsOperations {
  /** List AKSAssessmentOptions resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: AKSOptionsOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<AKSAssessmentOptions>;
  /** Get a AKSAssessmentOptions */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentOptionsName: string,
    options?: AKSOptionsOperationsGetOptionalParams,
  ) => Promise<AKSAssessmentOptions>;
}

function _getAKSOptionsOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: AKSOptionsOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentOptionsName: string,
      options?: AKSOptionsOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentOptionsName, options),
  };
}

export function _getAKSOptionsOperationsOperations(
  context: MigrateContext,
): AKSOptionsOperationsOperations {
  return {
    ..._getAKSOptionsOperations(context),
  };
}
