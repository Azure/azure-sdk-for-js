// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext } from "../../api/ioTOperationsContext.js";
import {
  listByInstanceResource,
  $delete,
  createOrUpdate,
  get,
} from "../../api/mcpAuthorizationPolicy/operations.js";
import type {
  McpAuthorizationPolicyListByInstanceResourceOptionalParams,
  McpAuthorizationPolicyDeleteOptionalParams,
  McpAuthorizationPolicyCreateOrUpdateOptionalParams,
  McpAuthorizationPolicyGetOptionalParams,
} from "../../api/mcpAuthorizationPolicy/options.js";
import type {
  McpAuthorizationPolicyResource,
  McpAuthorizationPolicyResourceCreateOrUpdate,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a McpAuthorizationPolicy operations. */
export interface McpAuthorizationPolicyOperations {
  /** List McpAuthorizationPolicyResource resources by InstanceResource */
  listByInstanceResource: (
    resourceGroupName: string,
    instanceName: string,
    options?: McpAuthorizationPolicyListByInstanceResourceOptionalParams,
  ) => PagedAsyncIterableIterator<McpAuthorizationPolicyResource>;
  /** Delete a McpAuthorizationPolicyResource */
  delete: (
    resourceGroupName: string,
    instanceName: string,
    mcpAuthorizationPolicyName: string,
    options?: McpAuthorizationPolicyDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Create a McpAuthorizationPolicyResource */
  createOrUpdate: (
    resourceGroupName: string,
    instanceName: string,
    mcpAuthorizationPolicyName: string,
    resource: McpAuthorizationPolicyResourceCreateOrUpdate,
    options?: McpAuthorizationPolicyCreateOrUpdateOptionalParams,
  ) => PollerLike<OperationState<McpAuthorizationPolicyResource>, McpAuthorizationPolicyResource>;
  /** Get a McpAuthorizationPolicyResource */
  get: (
    resourceGroupName: string,
    instanceName: string,
    mcpAuthorizationPolicyName: string,
    options?: McpAuthorizationPolicyGetOptionalParams,
  ) => Promise<McpAuthorizationPolicyResource>;
}

function _getMcpAuthorizationPolicy(context: IoTOperationsContext) {
  return {
    listByInstanceResource: (
      resourceGroupName: string,
      instanceName: string,
      options?: McpAuthorizationPolicyListByInstanceResourceOptionalParams,
    ) => listByInstanceResource(context, resourceGroupName, instanceName, options),
    delete: (
      resourceGroupName: string,
      instanceName: string,
      mcpAuthorizationPolicyName: string,
      options?: McpAuthorizationPolicyDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, instanceName, mcpAuthorizationPolicyName, options),
    createOrUpdate: (
      resourceGroupName: string,
      instanceName: string,
      mcpAuthorizationPolicyName: string,
      resource: McpAuthorizationPolicyResourceCreateOrUpdate,
      options?: McpAuthorizationPolicyCreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(
        context,
        resourceGroupName,
        instanceName,
        mcpAuthorizationPolicyName,
        resource,
        options,
      ),
    get: (
      resourceGroupName: string,
      instanceName: string,
      mcpAuthorizationPolicyName: string,
      options?: McpAuthorizationPolicyGetOptionalParams,
    ) => get(context, resourceGroupName, instanceName, mcpAuthorizationPolicyName, options),
  };
}

export function _getMcpAuthorizationPolicyOperations(
  context: IoTOperationsContext,
): McpAuthorizationPolicyOperations {
  return {
    ..._getMcpAuthorizationPolicy(context),
  };
}
