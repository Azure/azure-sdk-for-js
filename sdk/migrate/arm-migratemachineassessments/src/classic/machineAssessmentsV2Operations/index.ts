// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  downloadUrl,
  $delete,
  create,
  listByParent,
  get,
} from "../../api/machineAssessmentsV2Operations/operations.js";
import type {
  MachineAssessmentsV2OperationsDownloadUrlOptionalParams,
  MachineAssessmentsV2OperationsDeleteOptionalParams,
  MachineAssessmentsV2OperationsCreateOptionalParams,
  MachineAssessmentsV2OperationsListByParentOptionalParams,
  MachineAssessmentsV2OperationsGetOptionalParams,
} from "../../api/machineAssessmentsV2Operations/options.js";
import type { MachineAssessmentV2, DownloadUrl } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a MachineAssessmentsV2Operations operations. */
export interface MachineAssessmentsV2OperationsOperations {
  /** Get the URL for downloading the assessment in a report format. */
  downloadUrl: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    body: Record<string, any>,
    options?: MachineAssessmentsV2OperationsDownloadUrlOptionalParams,
  ) => PollerLike<OperationState<DownloadUrl>, DownloadUrl>;
  /** Delete a MachineAssessmentV2 */
  delete: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: MachineAssessmentsV2OperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** Create a MachineAssessmentV2 */
  create: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    resource: MachineAssessmentV2,
    options?: MachineAssessmentsV2OperationsCreateOptionalParams,
  ) => PollerLike<OperationState<MachineAssessmentV2>, MachineAssessmentV2>;
  /** List MachineAssessmentV2 resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: MachineAssessmentsV2OperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<MachineAssessmentV2>;
  /** Get a MachineAssessmentV2 */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: MachineAssessmentsV2OperationsGetOptionalParams,
  ) => Promise<MachineAssessmentV2>;
}

function _getMachineAssessmentsV2Operations(context: MigrateContext) {
  return {
    downloadUrl: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      body: Record<string, any>,
      options?: MachineAssessmentsV2OperationsDownloadUrlOptionalParams,
    ) => downloadUrl(context, resourceGroupName, projectName, assessmentName, body, options),
    delete: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: MachineAssessmentsV2OperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, assessmentName, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      resource: MachineAssessmentV2,
      options?: MachineAssessmentsV2OperationsCreateOptionalParams,
    ) => create(context, resourceGroupName, projectName, assessmentName, resource, options),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: MachineAssessmentsV2OperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: MachineAssessmentsV2OperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentName, options),
  };
}

export function _getMachineAssessmentsV2OperationsOperations(
  context: MigrateContext,
): MachineAssessmentsV2OperationsOperations {
  return {
    ..._getMachineAssessmentsV2Operations(context),
  };
}
