// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/assessedSqlMachinesV3Operations/operations.js";
import type {
  AssessedSqlMachinesV3OperationsListByParentOptionalParams,
  AssessedSqlMachinesV3OperationsGetOptionalParams,
} from "../../api/assessedSqlMachinesV3Operations/options.js";
import type { AssessedSqlMachineV3 } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a AssessedSqlMachinesV3Operations operations. */
export interface AssessedSqlMachinesV3OperationsOperations {
  /** List AssessedSqlMachineV3 resources by SqlAssessmentV3 */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: AssessedSqlMachinesV3OperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<AssessedSqlMachineV3>;
  /** Get a AssessedSqlMachineV3 */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    assessedSqlMachineName: string,
    options?: AssessedSqlMachinesV3OperationsGetOptionalParams,
  ) => Promise<AssessedSqlMachineV3>;
}

function _getAssessedSqlMachinesV3Operations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: AssessedSqlMachinesV3OperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, assessmentName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      assessedSqlMachineName: string,
      options?: AssessedSqlMachinesV3OperationsGetOptionalParams,
    ) =>
      get(context, resourceGroupName, projectName, assessmentName, assessedSqlMachineName, options),
  };
}

export function _getAssessedSqlMachinesV3OperationsOperations(
  context: MigrateContext,
): AssessedSqlMachinesV3OperationsOperations {
  return {
    ..._getAssessedSqlMachinesV3Operations(context),
  };
}
