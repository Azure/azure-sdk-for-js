// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  $delete,
  create,
  listByParent,
  get,
} from "../../api/serverCollectorsOperations/operations.js";
import type {
  ServerCollectorsOperationsDeleteOptionalParams,
  ServerCollectorsOperationsCreateOptionalParams,
  ServerCollectorsOperationsListByParentOptionalParams,
  ServerCollectorsOperationsGetOptionalParams,
} from "../../api/serverCollectorsOperations/options.js";
import type { ServerCollector } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a ServerCollectorsOperations operations. */
export interface ServerCollectorsOperationsOperations {
  /** Delete a ServerCollector */
  delete: (
    resourceGroupName: string,
    projectName: string,
    serverCollectorName: string,
    options?: ServerCollectorsOperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** Create a ServerCollector */
  create: (
    resourceGroupName: string,
    projectName: string,
    serverCollectorName: string,
    resource: ServerCollector,
    options?: ServerCollectorsOperationsCreateOptionalParams,
  ) => PollerLike<OperationState<ServerCollector>, ServerCollector>;
  /** List ServerCollector resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: ServerCollectorsOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<ServerCollector>;
  /** Get a ServerCollector */
  get: (
    resourceGroupName: string,
    projectName: string,
    serverCollectorName: string,
    options?: ServerCollectorsOperationsGetOptionalParams,
  ) => Promise<ServerCollector>;
}

function _getServerCollectorsOperations(context: MigrateContext) {
  return {
    delete: (
      resourceGroupName: string,
      projectName: string,
      serverCollectorName: string,
      options?: ServerCollectorsOperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, serverCollectorName, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      serverCollectorName: string,
      resource: ServerCollector,
      options?: ServerCollectorsOperationsCreateOptionalParams,
    ) => create(context, resourceGroupName, projectName, serverCollectorName, resource, options),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: ServerCollectorsOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      serverCollectorName: string,
      options?: ServerCollectorsOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, serverCollectorName, options),
  };
}

export function _getServerCollectorsOperationsOperations(
  context: MigrateContext,
): ServerCollectorsOperationsOperations {
  return {
    ..._getServerCollectorsOperations(context),
  };
}
