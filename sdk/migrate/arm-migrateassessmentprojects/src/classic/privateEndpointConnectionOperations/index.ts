// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  $delete,
  update,
  listByParent,
  get,
} from "../../api/privateEndpointConnectionOperations/operations.js";
import type {
  PrivateEndpointConnectionOperationsDeleteOptionalParams,
  PrivateEndpointConnectionOperationsUpdateOptionalParams,
  PrivateEndpointConnectionOperationsListByParentOptionalParams,
  PrivateEndpointConnectionOperationsGetOptionalParams,
} from "../../api/privateEndpointConnectionOperations/options.js";
import type { PrivateEndpointConnection } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a PrivateEndpointConnectionOperations operations. */
export interface PrivateEndpointConnectionOperationsOperations {
  /** Delete a PrivateEndpointConnection */
  delete: (
    resourceGroupName: string,
    projectName: string,
    privateEndpointConnectionName: string,
    options?: PrivateEndpointConnectionOperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** Create a PrivateEndpointConnection */
  update: (
    resourceGroupName: string,
    projectName: string,
    privateEndpointConnectionName: string,
    resource: PrivateEndpointConnection,
    options?: PrivateEndpointConnectionOperationsUpdateOptionalParams,
  ) => PollerLike<OperationState<PrivateEndpointConnection>, PrivateEndpointConnection>;
  /** List PrivateEndpointConnection resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: PrivateEndpointConnectionOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<PrivateEndpointConnection>;
  /** Get a PrivateEndpointConnection */
  get: (
    resourceGroupName: string,
    projectName: string,
    privateEndpointConnectionName: string,
    options?: PrivateEndpointConnectionOperationsGetOptionalParams,
  ) => Promise<PrivateEndpointConnection>;
}

function _getPrivateEndpointConnectionOperations(context: MigrateContext) {
  return {
    delete: (
      resourceGroupName: string,
      projectName: string,
      privateEndpointConnectionName: string,
      options?: PrivateEndpointConnectionOperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, privateEndpointConnectionName, options),
    update: (
      resourceGroupName: string,
      projectName: string,
      privateEndpointConnectionName: string,
      resource: PrivateEndpointConnection,
      options?: PrivateEndpointConnectionOperationsUpdateOptionalParams,
    ) =>
      update(
        context,
        resourceGroupName,
        projectName,
        privateEndpointConnectionName,
        resource,
        options,
      ),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: PrivateEndpointConnectionOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      privateEndpointConnectionName: string,
      options?: PrivateEndpointConnectionOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, privateEndpointConnectionName, options),
  };
}

export function _getPrivateEndpointConnectionOperationsOperations(
  context: MigrateContext,
): PrivateEndpointConnectionOperationsOperations {
  return {
    ..._getPrivateEndpointConnectionOperations(context),
  };
}
