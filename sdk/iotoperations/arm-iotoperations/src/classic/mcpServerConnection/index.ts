// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext } from "../../api/ioTOperationsContext.js";
import {
  listByInstanceResource,
  $delete,
  createOrUpdate,
  get,
} from "../../api/mcpServerConnection/operations.js";
import type {
  McpServerConnectionListByInstanceResourceOptionalParams,
  McpServerConnectionDeleteOptionalParams,
  McpServerConnectionCreateOrUpdateOptionalParams,
  McpServerConnectionGetOptionalParams,
} from "../../api/mcpServerConnection/options.js";
import type {
  McpServerConnectionResource,
  McpServerConnectionResourceCreateOrUpdate,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a McpServerConnection operations. */
export interface McpServerConnectionOperations {
  /** List McpServerConnectionResource resources by InstanceResource */
  listByInstanceResource: (
    resourceGroupName: string,
    instanceName: string,
    options?: McpServerConnectionListByInstanceResourceOptionalParams,
  ) => PagedAsyncIterableIterator<McpServerConnectionResource>;
  /** Delete a McpServerConnectionResource */
  delete: (
    resourceGroupName: string,
    instanceName: string,
    mcpServerConnectionName: string,
    options?: McpServerConnectionDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Create a McpServerConnectionResource */
  createOrUpdate: (
    resourceGroupName: string,
    instanceName: string,
    mcpServerConnectionName: string,
    resource: McpServerConnectionResourceCreateOrUpdate,
    options?: McpServerConnectionCreateOrUpdateOptionalParams,
  ) => PollerLike<OperationState<McpServerConnectionResource>, McpServerConnectionResource>;
  /** Get a McpServerConnectionResource */
  get: (
    resourceGroupName: string,
    instanceName: string,
    mcpServerConnectionName: string,
    options?: McpServerConnectionGetOptionalParams,
  ) => Promise<McpServerConnectionResource>;
}

function _getMcpServerConnection(context: IoTOperationsContext) {
  return {
    listByInstanceResource: (
      resourceGroupName: string,
      instanceName: string,
      options?: McpServerConnectionListByInstanceResourceOptionalParams,
    ) => listByInstanceResource(context, resourceGroupName, instanceName, options),
    delete: (
      resourceGroupName: string,
      instanceName: string,
      mcpServerConnectionName: string,
      options?: McpServerConnectionDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, instanceName, mcpServerConnectionName, options),
    createOrUpdate: (
      resourceGroupName: string,
      instanceName: string,
      mcpServerConnectionName: string,
      resource: McpServerConnectionResourceCreateOrUpdate,
      options?: McpServerConnectionCreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(
        context,
        resourceGroupName,
        instanceName,
        mcpServerConnectionName,
        resource,
        options,
      ),
    get: (
      resourceGroupName: string,
      instanceName: string,
      mcpServerConnectionName: string,
      options?: McpServerConnectionGetOptionalParams,
    ) => get(context, resourceGroupName, instanceName, mcpServerConnectionName, options),
  };
}

export function _getMcpServerConnectionOperations(
  context: IoTOperationsContext,
): McpServerConnectionOperations {
  return {
    ..._getMcpServerConnection(context),
  };
}
