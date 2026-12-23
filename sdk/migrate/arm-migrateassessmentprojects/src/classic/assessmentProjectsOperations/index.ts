// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  listBySubscription,
  listByParent,
  $delete,
  update,
  create,
  get,
} from "../../api/assessmentProjectsOperations/operations.js";
import type {
  AssessmentProjectsOperationsListBySubscriptionOptionalParams,
  AssessmentProjectsOperationsListByParentOptionalParams,
  AssessmentProjectsOperationsDeleteOptionalParams,
  AssessmentProjectsOperationsUpdateOptionalParams,
  AssessmentProjectsOperationsCreateOptionalParams,
  AssessmentProjectsOperationsGetOptionalParams,
} from "../../api/assessmentProjectsOperations/options.js";
import type { AssessmentProject, AssessmentProjectUpdate } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a AssessmentProjectsOperations operations. */
export interface AssessmentProjectsOperationsOperations {
  /** List AssessmentProject resources by subscription ID */
  listBySubscription: (
    options?: AssessmentProjectsOperationsListBySubscriptionOptionalParams,
  ) => PagedAsyncIterableIterator<AssessmentProject>;
  /** List AssessmentProject resources by resource group */
  listByParent: (
    resourceGroupName: string,
    options?: AssessmentProjectsOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<AssessmentProject>;
  /** Delete a AssessmentProject */
  delete: (
    resourceGroupName: string,
    projectName: string,
    options?: AssessmentProjectsOperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** Update a AssessmentProject */
  update: (
    resourceGroupName: string,
    projectName: string,
    properties: AssessmentProjectUpdate,
    options?: AssessmentProjectsOperationsUpdateOptionalParams,
  ) => PollerLike<OperationState<AssessmentProject>, AssessmentProject>;
  /** Create a AssessmentProject */
  create: (
    resourceGroupName: string,
    projectName: string,
    resource: AssessmentProject,
    options?: AssessmentProjectsOperationsCreateOptionalParams,
  ) => PollerLike<OperationState<AssessmentProject>, AssessmentProject>;
  /** Get a AssessmentProject */
  get: (
    resourceGroupName: string,
    projectName: string,
    options?: AssessmentProjectsOperationsGetOptionalParams,
  ) => Promise<AssessmentProject>;
}

function _getAssessmentProjectsOperations(context: MigrateContext) {
  return {
    listBySubscription: (options?: AssessmentProjectsOperationsListBySubscriptionOptionalParams) =>
      listBySubscription(context, options),
    listByParent: (
      resourceGroupName: string,
      options?: AssessmentProjectsOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, options),
    delete: (
      resourceGroupName: string,
      projectName: string,
      options?: AssessmentProjectsOperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, options),
    update: (
      resourceGroupName: string,
      projectName: string,
      properties: AssessmentProjectUpdate,
      options?: AssessmentProjectsOperationsUpdateOptionalParams,
    ) => update(context, resourceGroupName, projectName, properties, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      resource: AssessmentProject,
      options?: AssessmentProjectsOperationsCreateOptionalParams,
    ) => create(context, resourceGroupName, projectName, resource, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      options?: AssessmentProjectsOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, options),
  };
}

export function _getAssessmentProjectsOperationsOperations(
  context: MigrateContext,
): AssessmentProjectsOperationsOperations {
  return {
    ..._getAssessmentProjectsOperations(context),
  };
}
