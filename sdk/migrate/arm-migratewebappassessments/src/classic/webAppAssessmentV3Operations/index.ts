// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  downloadUrl,
  $delete,
  create,
  listByParent,
  get,
} from "../../api/webAppAssessmentV3Operations/operations.js";
import type {
  WebAppAssessmentV3OperationsDownloadUrlOptionalParams,
  WebAppAssessmentV3OperationsDeleteOptionalParams,
  WebAppAssessmentV3OperationsCreateOptionalParams,
  WebAppAssessmentV3OperationsListByParentOptionalParams,
  WebAppAssessmentV3OperationsGetOptionalParams,
} from "../../api/webAppAssessmentV3Operations/options.js";
import type { WebAppAssessmentV3, DownloadUrl } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a WebAppAssessmentV3Operations operations. */
export interface WebAppAssessmentV3OperationsOperations {
  /** A long-running resource action. */
  downloadUrl: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    body: Record<string, any>,
    options?: WebAppAssessmentV3OperationsDownloadUrlOptionalParams,
  ) => PollerLike<OperationState<DownloadUrl>, DownloadUrl>;
  /** Delete a WebAppAssessmentV3 */
  delete: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: WebAppAssessmentV3OperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** Create a WebAppAssessmentV3 */
  create: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    resource: WebAppAssessmentV3,
    options?: WebAppAssessmentV3OperationsCreateOptionalParams,
  ) => PollerLike<OperationState<WebAppAssessmentV3>, WebAppAssessmentV3>;
  /** List WebAppAssessmentV3 resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: WebAppAssessmentV3OperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<WebAppAssessmentV3>;
  /** Get a WebAppAssessmentV3 */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: WebAppAssessmentV3OperationsGetOptionalParams,
  ) => Promise<WebAppAssessmentV3>;
}

function _getWebAppAssessmentV3Operations(context: MigrateContext) {
  return {
    downloadUrl: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      body: Record<string, any>,
      options?: WebAppAssessmentV3OperationsDownloadUrlOptionalParams,
    ) => downloadUrl(context, resourceGroupName, projectName, assessmentName, body, options),
    delete: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: WebAppAssessmentV3OperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, assessmentName, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      resource: WebAppAssessmentV3,
      options?: WebAppAssessmentV3OperationsCreateOptionalParams,
    ) => create(context, resourceGroupName, projectName, assessmentName, resource, options),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: WebAppAssessmentV3OperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: WebAppAssessmentV3OperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentName, options),
  };
}

export function _getWebAppAssessmentV3OperationsOperations(
  context: MigrateContext,
): WebAppAssessmentV3OperationsOperations {
  return {
    ..._getWebAppAssessmentV3Operations(context),
  };
}
