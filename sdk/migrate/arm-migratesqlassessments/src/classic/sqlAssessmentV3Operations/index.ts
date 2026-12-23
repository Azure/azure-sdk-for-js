// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  downloadUrl,
  $delete,
  create,
  listByParent,
  get,
} from "../../api/sqlAssessmentV3Operations/operations.js";
import type {
  SqlAssessmentV3OperationsDownloadUrlOptionalParams,
  SqlAssessmentV3OperationsDeleteOptionalParams,
  SqlAssessmentV3OperationsCreateOptionalParams,
  SqlAssessmentV3OperationsListByParentOptionalParams,
  SqlAssessmentV3OperationsGetOptionalParams,
} from "../../api/sqlAssessmentV3Operations/options.js";
import type { SqlAssessmentV3, DownloadUrl } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a SqlAssessmentV3Operations operations. */
export interface SqlAssessmentV3OperationsOperations {
  /** Get the URL for downloading the assessment in a report format. */
  downloadUrl: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    body: Record<string, any>,
    options?: SqlAssessmentV3OperationsDownloadUrlOptionalParams,
  ) => PollerLike<OperationState<DownloadUrl>, DownloadUrl>;
  /** Delete a SqlAssessmentV3 */
  delete: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: SqlAssessmentV3OperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** Create a SqlAssessmentV3 */
  create: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    resource: SqlAssessmentV3,
    options?: SqlAssessmentV3OperationsCreateOptionalParams,
  ) => PollerLike<OperationState<SqlAssessmentV3>, SqlAssessmentV3>;
  /** List SqlAssessmentV3 resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: SqlAssessmentV3OperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<SqlAssessmentV3>;
  /** Get a SqlAssessmentV3 */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: SqlAssessmentV3OperationsGetOptionalParams,
  ) => Promise<SqlAssessmentV3>;
}

function _getSqlAssessmentV3Operations(context: MigrateContext) {
  return {
    downloadUrl: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      body: Record<string, any>,
      options?: SqlAssessmentV3OperationsDownloadUrlOptionalParams,
    ) => downloadUrl(context, resourceGroupName, projectName, assessmentName, body, options),
    delete: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: SqlAssessmentV3OperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, assessmentName, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      resource: SqlAssessmentV3,
      options?: SqlAssessmentV3OperationsCreateOptionalParams,
    ) => create(context, resourceGroupName, projectName, assessmentName, resource, options),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: SqlAssessmentV3OperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: SqlAssessmentV3OperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentName, options),
  };
}

export function _getSqlAssessmentV3OperationsOperations(
  context: MigrateContext,
): SqlAssessmentV3OperationsOperations {
  return {
    ..._getSqlAssessmentV3Operations(context),
  };
}
