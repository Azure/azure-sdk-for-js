// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/machineAssessmentV2SummaryOperations/operations.js";
import type {
  MachineAssessmentV2SummaryOperationsListByParentOptionalParams,
  MachineAssessmentV2SummaryOperationsGetOptionalParams,
} from "../../api/machineAssessmentV2SummaryOperations/options.js";
import type { MachineAssessmentV2Summary } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a MachineAssessmentV2SummaryOperations operations. */
export interface MachineAssessmentV2SummaryOperationsOperations {
  /** List MachineAssessmentV2Summary resources by MachineAssessmentV2 */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: MachineAssessmentV2SummaryOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<MachineAssessmentV2Summary>;
  /** Get a MachineAssessmentV2Summary */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    summaryName: string,
    options?: MachineAssessmentV2SummaryOperationsGetOptionalParams,
  ) => Promise<MachineAssessmentV2Summary>;
}

function _getMachineAssessmentV2SummaryOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: MachineAssessmentV2SummaryOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, assessmentName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      summaryName: string,
      options?: MachineAssessmentV2SummaryOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentName, summaryName, options),
  };
}

export function _getMachineAssessmentV2SummaryOperationsOperations(
  context: MigrateContext,
): MachineAssessmentV2SummaryOperationsOperations {
  return {
    ..._getMachineAssessmentV2SummaryOperations(context),
  };
}
