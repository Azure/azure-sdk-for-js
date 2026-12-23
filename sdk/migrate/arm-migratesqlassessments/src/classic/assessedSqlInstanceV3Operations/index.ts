// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/assessedSqlInstanceV3Operations/operations.js";
import type {
  AssessedSqlInstanceV3OperationsListByParentOptionalParams,
  AssessedSqlInstanceV3OperationsGetOptionalParams,
} from "../../api/assessedSqlInstanceV3Operations/options.js";
import type { AssessedSqlInstanceV3 } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a AssessedSqlInstanceV3Operations operations. */
export interface AssessedSqlInstanceV3OperationsOperations {
  /** List AssessedSqlInstanceV3 resources by SqlAssessmentV3 */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: AssessedSqlInstanceV3OperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<AssessedSqlInstanceV3>;
  /** Get a AssessedSqlInstanceV3 */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    assessedSqlInstanceName: string,
    options?: AssessedSqlInstanceV3OperationsGetOptionalParams,
  ) => Promise<AssessedSqlInstanceV3>;
}

function _getAssessedSqlInstanceV3Operations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: AssessedSqlInstanceV3OperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, assessmentName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      assessedSqlInstanceName: string,
      options?: AssessedSqlInstanceV3OperationsGetOptionalParams,
    ) =>
      get(
        context,
        resourceGroupName,
        projectName,
        assessmentName,
        assessedSqlInstanceName,
        options,
      ),
  };
}

export function _getAssessedSqlInstanceV3OperationsOperations(
  context: MigrateContext,
): AssessedSqlInstanceV3OperationsOperations {
  return {
    ..._getAssessedSqlInstanceV3Operations(context),
  };
}
