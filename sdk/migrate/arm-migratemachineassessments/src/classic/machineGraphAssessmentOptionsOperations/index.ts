// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/machineGraphAssessmentOptionsOperations/operations.js";
import type {
  MachineGraphAssessmentOptionsOperationsListByParentOptionalParams,
  MachineGraphAssessmentOptionsOperationsGetOptionalParams,
} from "../../api/machineGraphAssessmentOptionsOperations/options.js";
import type { MachineGraphAssessmentOptions } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a MachineGraphAssessmentOptionsOperations operations. */
export interface MachineGraphAssessmentOptionsOperationsOperations {
  /** List MachineGraphAssessmentOptions resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: MachineGraphAssessmentOptionsOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<MachineGraphAssessmentOptions>;
  /** Get a MachineGraphAssessmentOptions */
  get: (
    resourceGroupName: string,
    projectName: string,
    options?: MachineGraphAssessmentOptionsOperationsGetOptionalParams,
  ) => Promise<MachineGraphAssessmentOptions>;
}

function _getMachineGraphAssessmentOptionsOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: MachineGraphAssessmentOptionsOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      options?: MachineGraphAssessmentOptionsOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, options),
  };
}

export function _getMachineGraphAssessmentOptionsOperationsOperations(
  context: MigrateContext,
): MachineGraphAssessmentOptionsOperationsOperations {
  return {
    ..._getMachineGraphAssessmentOptionsOperations(context),
  };
}
