// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  $delete,
  create,
  listByParent,
  get,
} from "../../api/hypervCollectorsOperations/operations.js";
import type {
  HypervCollectorsOperationsDeleteOptionalParams,
  HypervCollectorsOperationsCreateOptionalParams,
  HypervCollectorsOperationsListByParentOptionalParams,
  HypervCollectorsOperationsGetOptionalParams,
} from "../../api/hypervCollectorsOperations/options.js";
import type { HypervCollector } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a HypervCollectorsOperations operations. */
export interface HypervCollectorsOperationsOperations {
  /** Delete a HypervCollector */
  delete: (
    resourceGroupName: string,
    projectName: string,
    hypervCollectorName: string,
    options?: HypervCollectorsOperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** Create a HypervCollector */
  create: (
    resourceGroupName: string,
    projectName: string,
    hypervCollectorName: string,
    resource: HypervCollector,
    options?: HypervCollectorsOperationsCreateOptionalParams,
  ) => PollerLike<OperationState<HypervCollector>, HypervCollector>;
  /** List HypervCollector resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: HypervCollectorsOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<HypervCollector>;
  /** Get a HypervCollector */
  get: (
    resourceGroupName: string,
    projectName: string,
    hypervCollectorName: string,
    options?: HypervCollectorsOperationsGetOptionalParams,
  ) => Promise<HypervCollector>;
}

function _getHypervCollectorsOperations(context: MigrateContext) {
  return {
    delete: (
      resourceGroupName: string,
      projectName: string,
      hypervCollectorName: string,
      options?: HypervCollectorsOperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, hypervCollectorName, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      hypervCollectorName: string,
      resource: HypervCollector,
      options?: HypervCollectorsOperationsCreateOptionalParams,
    ) => create(context, resourceGroupName, projectName, hypervCollectorName, resource, options),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: HypervCollectorsOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      hypervCollectorName: string,
      options?: HypervCollectorsOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, hypervCollectorName, options),
  };
}

export function _getHypervCollectorsOperationsOperations(
  context: MigrateContext,
): HypervCollectorsOperationsOperations {
  return {
    ..._getHypervCollectorsOperations(context),
  };
}
