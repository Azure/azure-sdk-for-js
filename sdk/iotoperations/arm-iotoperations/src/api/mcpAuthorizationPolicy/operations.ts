// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext as Client } from "../index.js";
import type {
  McpAuthorizationPolicyResource,
  _McpAuthorizationPolicyResourceListResult,
  McpAuthorizationPolicyResourceCreateOrUpdate,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  mcpAuthorizationPolicyResourceDeserializer,
  _mcpAuthorizationPolicyResourceListResultDeserializer,
  mcpAuthorizationPolicyResourceCreateOrUpdateSerializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  McpAuthorizationPolicyListByInstanceResourceOptionalParams,
  McpAuthorizationPolicyDeleteOptionalParams,
  McpAuthorizationPolicyCreateOrUpdateOptionalParams,
  McpAuthorizationPolicyGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _listByInstanceResourceSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  options: McpAuthorizationPolicyListByInstanceResourceOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpAuthorizationPolicies{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      "api%2Dversion": context.apiVersion ?? "2026-12-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _listByInstanceResourceDeserialize(
  result: PathUncheckedResponse,
): Promise<_McpAuthorizationPolicyResourceListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _mcpAuthorizationPolicyResourceListResultDeserializer(result.body);
}

/** List McpAuthorizationPolicyResource resources by InstanceResource */
export function listByInstanceResource(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  options: McpAuthorizationPolicyListByInstanceResourceOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<McpAuthorizationPolicyResource> {
  return buildPagedAsyncIterator(
    context,
    () => _listByInstanceResourceSend(context, resourceGroupName, instanceName, options),
    _listByInstanceResourceDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-12-01-preview",
    },
  );
}

export function _$deleteSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  mcpAuthorizationPolicyName: string,
  options: McpAuthorizationPolicyDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpAuthorizationPolicies/{mcpAuthorizationPolicyName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      mcpAuthorizationPolicyName: mcpAuthorizationPolicyName,
      "api%2Dversion": context.apiVersion ?? "2026-12-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).delete({ ...operationOptionsToRequestParameters(options) });
}

export async function _$deleteDeserialize(result: PathUncheckedResponse): Promise<void> {
  const expectedStatuses = ["202", "204", "200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return;
}

/** Delete a McpAuthorizationPolicyResource */
export function $delete(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  mcpAuthorizationPolicyName: string,
  options: McpAuthorizationPolicyDeleteOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<void>, void> {
  return getLongRunningPoller(context, _$deleteDeserialize, ["202", "204", "200"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _$deleteSend(context, resourceGroupName, instanceName, mcpAuthorizationPolicyName, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-12-01-preview",
  }) as PollerLike<OperationState<void>, void>;
}

export function _createOrUpdateSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  mcpAuthorizationPolicyName: string,
  resource: McpAuthorizationPolicyResourceCreateOrUpdate,
  options: McpAuthorizationPolicyCreateOrUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpAuthorizationPolicies/{mcpAuthorizationPolicyName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      mcpAuthorizationPolicyName: mcpAuthorizationPolicyName,
      "api%2Dversion": context.apiVersion ?? "2026-12-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).put({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: mcpAuthorizationPolicyResourceCreateOrUpdateSerializer(resource),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<McpAuthorizationPolicyResource> {
  const expectedStatuses = ["200", "201", "202"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return mcpAuthorizationPolicyResourceDeserializer(result.body);
}

/** Create a McpAuthorizationPolicyResource */
export function createOrUpdate(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  mcpAuthorizationPolicyName: string,
  resource: McpAuthorizationPolicyResourceCreateOrUpdate,
  options: McpAuthorizationPolicyCreateOrUpdateOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<McpAuthorizationPolicyResource>, McpAuthorizationPolicyResource> {
  return getLongRunningPoller(context, _createOrUpdateDeserialize, ["200", "201", "202"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _createOrUpdateSend(
        context,
        resourceGroupName,
        instanceName,
        mcpAuthorizationPolicyName,
        resource,
        options,
      ),
    resourceLocationConfig: "azure-async-operation",
    apiVersion: context.apiVersion ?? "2026-12-01-preview",
  }) as PollerLike<OperationState<McpAuthorizationPolicyResource>, McpAuthorizationPolicyResource>;
}

export function _getSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  mcpAuthorizationPolicyName: string,
  options: McpAuthorizationPolicyGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpAuthorizationPolicies/{mcpAuthorizationPolicyName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      mcpAuthorizationPolicyName: mcpAuthorizationPolicyName,
      "api%2Dversion": context.apiVersion ?? "2026-12-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _getDeserialize(
  result: PathUncheckedResponse,
): Promise<McpAuthorizationPolicyResource> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return mcpAuthorizationPolicyResourceDeserializer(result.body);
}

/** Get a McpAuthorizationPolicyResource */
export async function get(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  mcpAuthorizationPolicyName: string,
  options: McpAuthorizationPolicyGetOptionalParams = { requestOptions: {} },
): Promise<McpAuthorizationPolicyResource> {
  const result = await _getSend(
    context,
    resourceGroupName,
    instanceName,
    mcpAuthorizationPolicyName,
    options,
  );
  return _getDeserialize(result);
}
