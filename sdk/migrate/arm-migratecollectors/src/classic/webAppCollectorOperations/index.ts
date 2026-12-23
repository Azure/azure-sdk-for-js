// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  $delete,
  create,
  listByParent,
  get,
} from "../../api/webAppCollectorOperations/operations.js";
import type {
  WebAppCollectorOperationsDeleteOptionalParams,
  WebAppCollectorOperationsCreateOptionalParams,
  WebAppCollectorOperationsListByParentOptionalParams,
  WebAppCollectorOperationsGetOptionalParams,
} from "../../api/webAppCollectorOperations/options.js";
import type { WebAppCollector } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a WebAppCollectorOperations operations. */
export interface WebAppCollectorOperationsOperations {
  /** Delete a WebAppCollector */
  delete: (
    resourceGroupName: string,
    projectName: string,
    collectorName: string,
    options?: WebAppCollectorOperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** Create a WebAppCollector */
  create: (
    resourceGroupName: string,
    projectName: string,
    collectorName: string,
    resource: WebAppCollector,
    options?: WebAppCollectorOperationsCreateOptionalParams,
  ) => PollerLike<OperationState<WebAppCollector>, WebAppCollector>;
  /** List WebAppCollector resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: WebAppCollectorOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<WebAppCollector>;
  /** Get a WebAppCollector */
  get: (
    resourceGroupName: string,
    projectName: string,
    collectorName: string,
    options?: WebAppCollectorOperationsGetOptionalParams,
  ) => Promise<WebAppCollector>;
}

function _getWebAppCollectorOperations(context: MigrateContext) {
  return {
    delete: (
      resourceGroupName: string,
      projectName: string,
      collectorName: string,
      options?: WebAppCollectorOperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, collectorName, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      collectorName: string,
      resource: WebAppCollector,
      options?: WebAppCollectorOperationsCreateOptionalParams,
    ) => create(context, resourceGroupName, projectName, collectorName, resource, options),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: WebAppCollectorOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      collectorName: string,
      options?: WebAppCollectorOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, collectorName, options),
  };
}

export function _getWebAppCollectorOperationsOperations(
  context: MigrateContext,
): WebAppCollectorOperationsOperations {
  return {
    ..._getWebAppCollectorOperations(context),
  };
}
