// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  $delete,
  create,
  listByParent,
  get,
} from "../../api/vmwareCollectorsOperations/operations.js";
import type {
  VmwareCollectorsOperationsDeleteOptionalParams,
  VmwareCollectorsOperationsCreateOptionalParams,
  VmwareCollectorsOperationsListByParentOptionalParams,
  VmwareCollectorsOperationsGetOptionalParams,
} from "../../api/vmwareCollectorsOperations/options.js";
import type { VmwareCollector } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a VmwareCollectorsOperations operations. */
export interface VmwareCollectorsOperationsOperations {
  /** Delete a VmwareCollector */
  delete: (
    resourceGroupName: string,
    projectName: string,
    vmWareCollectorName: string,
    options?: VmwareCollectorsOperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** Create a VmwareCollector */
  create: (
    resourceGroupName: string,
    projectName: string,
    vmWareCollectorName: string,
    resource: VmwareCollector,
    options?: VmwareCollectorsOperationsCreateOptionalParams,
  ) => PollerLike<OperationState<VmwareCollector>, VmwareCollector>;
  /** List VmwareCollector resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: VmwareCollectorsOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<VmwareCollector>;
  /** Get a VmwareCollector */
  get: (
    resourceGroupName: string,
    projectName: string,
    vmWareCollectorName: string,
    options?: VmwareCollectorsOperationsGetOptionalParams,
  ) => Promise<VmwareCollector>;
}

function _getVmwareCollectorsOperations(context: MigrateContext) {
  return {
    delete: (
      resourceGroupName: string,
      projectName: string,
      vmWareCollectorName: string,
      options?: VmwareCollectorsOperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, vmWareCollectorName, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      vmWareCollectorName: string,
      resource: VmwareCollector,
      options?: VmwareCollectorsOperationsCreateOptionalParams,
    ) => create(context, resourceGroupName, projectName, vmWareCollectorName, resource, options),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: VmwareCollectorsOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      vmWareCollectorName: string,
      options?: VmwareCollectorsOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, vmWareCollectorName, options),
  };
}

export function _getVmwareCollectorsOperationsOperations(
  context: MigrateContext,
): VmwareCollectorsOperationsOperations {
  return {
    ..._getVmwareCollectorsOperations(context),
  };
}
