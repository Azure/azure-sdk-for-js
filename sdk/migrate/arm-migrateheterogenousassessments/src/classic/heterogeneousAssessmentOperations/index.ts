// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  $delete,
  create,
  listByParent,
  get,
} from "../../api/heterogeneousAssessmentOperations/operations.js";
import type {
  HeterogeneousAssessmentOperationsDeleteOptionalParams,
  HeterogeneousAssessmentOperationsCreateOptionalParams,
  HeterogeneousAssessmentOperationsListByParentOptionalParams,
  HeterogeneousAssessmentOperationsGetOptionalParams,
} from "../../api/heterogeneousAssessmentOperations/options.js";
import type { HeterogeneousAssessment } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a HeterogeneousAssessmentOperations operations. */
export interface HeterogeneousAssessmentOperationsOperations {
  /** Delete a HeterogeneousAssessment */
  delete: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: HeterogeneousAssessmentOperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** Create a HeterogeneousAssessment */
  create: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    resource: HeterogeneousAssessment,
    options?: HeterogeneousAssessmentOperationsCreateOptionalParams,
  ) => PollerLike<OperationState<HeterogeneousAssessment>, HeterogeneousAssessment>;
  /** List HeterogeneousAssessment resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: HeterogeneousAssessmentOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<HeterogeneousAssessment>;
  /** Get a HeterogeneousAssessment */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: HeterogeneousAssessmentOperationsGetOptionalParams,
  ) => Promise<HeterogeneousAssessment>;
}

function _getHeterogeneousAssessmentOperations(context: MigrateContext) {
  return {
    delete: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: HeterogeneousAssessmentOperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, assessmentName, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      resource: HeterogeneousAssessment,
      options?: HeterogeneousAssessmentOperationsCreateOptionalParams,
    ) => create(context, resourceGroupName, projectName, assessmentName, resource, options),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: HeterogeneousAssessmentOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: HeterogeneousAssessmentOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentName, options),
  };
}

export function _getHeterogeneousAssessmentOperationsOperations(
  context: MigrateContext,
): HeterogeneousAssessmentOperationsOperations {
  return {
    ..._getHeterogeneousAssessmentOperations(context),
  };
}
