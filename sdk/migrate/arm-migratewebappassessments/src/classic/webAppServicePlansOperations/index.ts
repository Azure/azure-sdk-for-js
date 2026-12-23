// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/webAppServicePlansOperations/operations.js";
import type {
  WebAppServicePlansOperationsListByParentOptionalParams,
  WebAppServicePlansOperationsGetOptionalParams,
} from "../../api/webAppServicePlansOperations/options.js";
import type { WebAppServicePlanV3 } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a WebAppServicePlansOperations operations. */
export interface WebAppServicePlansOperationsOperations {
  /** List WebAppServicePlanV3 resources by WebAppAssessmentV3 */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: WebAppServicePlansOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<WebAppServicePlanV3>;
  /** Get a WebAppServicePlanV3 */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    servicePlanName: string,
    options?: WebAppServicePlansOperationsGetOptionalParams,
  ) => Promise<WebAppServicePlanV3>;
}

function _getWebAppServicePlansOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: WebAppServicePlansOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, assessmentName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      servicePlanName: string,
      options?: WebAppServicePlansOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentName, servicePlanName, options),
  };
}

export function _getWebAppServicePlansOperationsOperations(
  context: MigrateContext,
): WebAppServicePlansOperationsOperations {
  return {
    ..._getWebAppServicePlansOperations(context),
  };
}
