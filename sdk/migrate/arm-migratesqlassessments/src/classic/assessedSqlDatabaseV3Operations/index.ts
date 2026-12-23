// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/assessedSqlDatabaseV3Operations/operations.js";
import type {
  AssessedSqlDatabaseV3OperationsListByParentOptionalParams,
  AssessedSqlDatabaseV3OperationsGetOptionalParams,
} from "../../api/assessedSqlDatabaseV3Operations/options.js";
import type { AssessedSqlDatabaseV3 } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a AssessedSqlDatabaseV3Operations operations. */
export interface AssessedSqlDatabaseV3OperationsOperations {
  /** List AssessedSqlDatabaseV3 resources by SqlAssessmentV3 */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: AssessedSqlDatabaseV3OperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<AssessedSqlDatabaseV3>;
  /** Get a AssessedSqlDatabaseV3 */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    assessedSqlDatabaseName: string,
    options?: AssessedSqlDatabaseV3OperationsGetOptionalParams,
  ) => Promise<AssessedSqlDatabaseV3>;
}

function _getAssessedSqlDatabaseV3Operations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: AssessedSqlDatabaseV3OperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, assessmentName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      assessedSqlDatabaseName: string,
      options?: AssessedSqlDatabaseV3OperationsGetOptionalParams,
    ) =>
      get(
        context,
        resourceGroupName,
        projectName,
        assessmentName,
        assessedSqlDatabaseName,
        options,
      ),
  };
}

export function _getAssessedSqlDatabaseV3OperationsOperations(
  context: MigrateContext,
): AssessedSqlDatabaseV3OperationsOperations {
  return {
    ..._getAssessedSqlDatabaseV3Operations(context),
  };
}
