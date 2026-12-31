// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext as Client } from "../index.js";
import type {
  AioApplicationDefinitionResource,
  _AioApplicationDefinitionResourceListResult,
  AioApplicationDefinitionResourceCreateOrUpdate,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  aioApplicationDefinitionResourceDeserializer,
  _aioApplicationDefinitionResourceListResultDeserializer,
  aioApplicationDefinitionResourceCreateOrUpdateSerializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  AioApplicationDefinitionListByInstanceResourceOptionalParams,
  AioApplicationDefinitionDeleteOptionalParams,
  AioApplicationDefinitionCreateOrUpdateOptionalParams,
  AioApplicationDefinitionGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _listByInstanceResourceSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  options: AioApplicationDefinitionListByInstanceResourceOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions{?api%2Dversion}",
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
): Promise<_AioApplicationDefinitionResourceListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _aioApplicationDefinitionResourceListResultDeserializer(result.body);
}

/** List AioApplicationDefinitionResource resources by InstanceResource */
export function listByInstanceResource(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  options: AioApplicationDefinitionListByInstanceResourceOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<AioApplicationDefinitionResource> {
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
  aioApplicationDefinitionName: string,
  options: AioApplicationDefinitionDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationDefinitionName: aioApplicationDefinitionName,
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

/** Delete a AioApplicationDefinitionResource */
export function $delete(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  options: AioApplicationDefinitionDeleteOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<void>, void> {
  return getLongRunningPoller(context, _$deleteDeserialize, ["202", "204", "200"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _$deleteSend(context, resourceGroupName, instanceName, aioApplicationDefinitionName, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-12-01-preview",
  }) as PollerLike<OperationState<void>, void>;
}

export function _createOrUpdateSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  resource: AioApplicationDefinitionResourceCreateOrUpdate,
  options: AioApplicationDefinitionCreateOrUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationDefinitionName: aioApplicationDefinitionName,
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
    body: aioApplicationDefinitionResourceCreateOrUpdateSerializer(resource),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<AioApplicationDefinitionResource> {
  const expectedStatuses = ["200", "201", "202"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return aioApplicationDefinitionResourceDeserializer(result.body);
}

/** Create a AioApplicationDefinitionResource */
export function createOrUpdate(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  resource: AioApplicationDefinitionResourceCreateOrUpdate,
  options: AioApplicationDefinitionCreateOrUpdateOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<AioApplicationDefinitionResource>, AioApplicationDefinitionResource> {
  return getLongRunningPoller(context, _createOrUpdateDeserialize, ["200", "201", "202"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _createOrUpdateSend(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationDefinitionName,
        resource,
        options,
      ),
    resourceLocationConfig: "azure-async-operation",
    apiVersion: context.apiVersion ?? "2026-12-01-preview",
  }) as PollerLike<
    OperationState<AioApplicationDefinitionResource>,
    AioApplicationDefinitionResource
  >;
}

export function _getSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  options: AioApplicationDefinitionGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationDefinitionName: aioApplicationDefinitionName,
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
): Promise<AioApplicationDefinitionResource> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return aioApplicationDefinitionResourceDeserializer(result.body);
}

/** Get a AioApplicationDefinitionResource */
export async function get(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  options: AioApplicationDefinitionGetOptionalParams = { requestOptions: {} },
): Promise<AioApplicationDefinitionResource> {
  const result = await _getSend(
    context,
    resourceGroupName,
    instanceName,
    aioApplicationDefinitionName,
    options,
  );
  return _getDeserialize(result);
}
