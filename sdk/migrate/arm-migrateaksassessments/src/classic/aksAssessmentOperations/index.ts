// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  downloadUrl,
  $delete,
  listByParent,
  get,
  create,
} from "../../api/aksAssessmentOperations/operations.js";
import type {
  AKSAssessmentOperationsDownloadUrlOptionalParams,
  AKSAssessmentOperationsDeleteOptionalParams,
  AKSAssessmentOperationsListByParentOptionalParams,
  AKSAssessmentOperationsGetOptionalParams,
  AKSAssessmentOperationsCreateOptionalParams,
} from "../../api/aksAssessmentOperations/options.js";
import type { AKSAssessment, DownloadUrl } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a AKSAssessmentOperations operations. */
export interface AKSAssessmentOperationsOperations {
  /** Get URL for downloading AKS Assessment Report. */
  downloadUrl: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    body: Record<string, any>,
    options?: AKSAssessmentOperationsDownloadUrlOptionalParams,
  ) => PollerLike<OperationState<DownloadUrl>, DownloadUrl>;
  /** Delete a AKSAssessment */
  delete: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: AKSAssessmentOperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** List AKSAssessment resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: AKSAssessmentOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<AKSAssessment>;
  /** Get a AKSAssessment */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: AKSAssessmentOperationsGetOptionalParams,
  ) => Promise<AKSAssessment>;
  /** Create a AKSAssessment */
  create: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    resource: AKSAssessment,
    options?: AKSAssessmentOperationsCreateOptionalParams,
  ) => PollerLike<OperationState<AKSAssessment>, AKSAssessment>;
}

function _getAKSAssessmentOperations(context: MigrateContext) {
  return {
    downloadUrl: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      body: Record<string, any>,
      options?: AKSAssessmentOperationsDownloadUrlOptionalParams,
    ) => downloadUrl(context, resourceGroupName, projectName, assessmentName, body, options),
    delete: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: AKSAssessmentOperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, assessmentName, options),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: AKSAssessmentOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: AKSAssessmentOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentName, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      resource: AKSAssessment,
      options?: AKSAssessmentOperationsCreateOptionalParams,
    ) => create(context, resourceGroupName, projectName, assessmentName, resource, options),
  };
}

export function _getAKSAssessmentOperationsOperations(
  context: MigrateContext,
): AKSAssessmentOperationsOperations {
  return {
    ..._getAKSAssessmentOperations(context),
  };
}
