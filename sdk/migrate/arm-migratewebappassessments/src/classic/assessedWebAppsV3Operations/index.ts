// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/assessedWebAppsV3Operations/operations.js";
import type {
  AssessedWebAppsV3OperationsListByParentOptionalParams,
  AssessedWebAppsV3OperationsGetOptionalParams,
} from "../../api/assessedWebAppsV3Operations/options.js";
import type { AssessedWebAppV3 } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a AssessedWebAppsV3Operations operations. */
export interface AssessedWebAppsV3OperationsOperations {
  /** List AssessedWebAppV3 resources by WebAppAssessmentV3 */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: AssessedWebAppsV3OperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<AssessedWebAppV3>;
  /** Get a AssessedWebAppV3 */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    assessedWebAppName: string,
    options?: AssessedWebAppsV3OperationsGetOptionalParams,
  ) => Promise<AssessedWebAppV3>;
}

function _getAssessedWebAppsV3Operations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: AssessedWebAppsV3OperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, assessmentName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      assessedWebAppName: string,
      options?: AssessedWebAppsV3OperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentName, assessedWebAppName, options),
  };
}

export function _getAssessedWebAppsV3OperationsOperations(
  context: MigrateContext,
): AssessedWebAppsV3OperationsOperations {
  return {
    ..._getAssessedWebAppsV3Operations(context),
  };
}
