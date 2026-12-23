// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/assessedMachinesV2Operations/operations.js";
import type {
  AssessedMachinesV2OperationsListByParentOptionalParams,
  AssessedMachinesV2OperationsGetOptionalParams,
} from "../../api/assessedMachinesV2Operations/options.js";
import type { AssessedMachineV2 } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a AssessedMachinesV2Operations operations. */
export interface AssessedMachinesV2OperationsOperations {
  /** List AssessedMachineV2 resources by MachineAssessmentV2 */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: AssessedMachinesV2OperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<AssessedMachineV2>;
  /** Get a AssessedMachineV2 */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    assessedMachineName: string,
    options?: AssessedMachinesV2OperationsGetOptionalParams,
  ) => Promise<AssessedMachineV2>;
}

function _getAssessedMachinesV2Operations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: AssessedMachinesV2OperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, assessmentName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      assessedMachineName: string,
      options?: AssessedMachinesV2OperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentName, assessedMachineName, options),
  };
}

export function _getAssessedMachinesV2OperationsOperations(
  context: MigrateContext,
): AssessedMachinesV2OperationsOperations {
  return {
    ..._getAssessedMachinesV2Operations(context),
  };
}
