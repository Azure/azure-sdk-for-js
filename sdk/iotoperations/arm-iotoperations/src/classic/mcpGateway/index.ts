// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext } from "../../api/ioTOperationsContext.js";
import {
  listByInstanceResource,
  $delete,
  createOrUpdate,
  get,
} from "../../api/mcpGateway/operations.js";
import type {
  McpGatewayListByInstanceResourceOptionalParams,
  McpGatewayDeleteOptionalParams,
  McpGatewayCreateOrUpdateOptionalParams,
  McpGatewayGetOptionalParams,
} from "../../api/mcpGateway/options.js";
import type { McpGatewayResource, McpGatewayResourceCreateOrUpdate } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a McpGateway operations. */
export interface McpGatewayOperations {
  /** List McpGatewayResource resources by InstanceResource */
  listByInstanceResource: (
    resourceGroupName: string,
    instanceName: string,
    options?: McpGatewayListByInstanceResourceOptionalParams,
  ) => PagedAsyncIterableIterator<McpGatewayResource>;
  /** Delete a McpGatewayResource */
  delete: (
    resourceGroupName: string,
    instanceName: string,
    mcpGatewayName: string,
    options?: McpGatewayDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Create a McpGatewayResource */
  createOrUpdate: (
    resourceGroupName: string,
    instanceName: string,
    mcpGatewayName: string,
    resource: McpGatewayResourceCreateOrUpdate,
    options?: McpGatewayCreateOrUpdateOptionalParams,
  ) => PollerLike<OperationState<McpGatewayResource>, McpGatewayResource>;
  /** Get a McpGatewayResource */
  get: (
    resourceGroupName: string,
    instanceName: string,
    mcpGatewayName: string,
    options?: McpGatewayGetOptionalParams,
  ) => Promise<McpGatewayResource>;
}

function _getMcpGateway(context: IoTOperationsContext) {
  return {
    listByInstanceResource: (
      resourceGroupName: string,
      instanceName: string,
      options?: McpGatewayListByInstanceResourceOptionalParams,
    ) => listByInstanceResource(context, resourceGroupName, instanceName, options),
    delete: (
      resourceGroupName: string,
      instanceName: string,
      mcpGatewayName: string,
      options?: McpGatewayDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, instanceName, mcpGatewayName, options),
    createOrUpdate: (
      resourceGroupName: string,
      instanceName: string,
      mcpGatewayName: string,
      resource: McpGatewayResourceCreateOrUpdate,
      options?: McpGatewayCreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(context, resourceGroupName, instanceName, mcpGatewayName, resource, options),
    get: (
      resourceGroupName: string,
      instanceName: string,
      mcpGatewayName: string,
      options?: McpGatewayGetOptionalParams,
    ) => get(context, resourceGroupName, instanceName, mcpGatewayName, options),
  };
}

export function _getMcpGatewayOperations(context: IoTOperationsContext): McpGatewayOperations {
  return {
    ..._getMcpGateway(context),
  };
}
