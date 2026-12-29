// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext as Client } from "../index.js";
import type {
  AioApplicationConfigurationResource,
  _AioApplicationConfigurationResourceListResult,
  AioApplicationConfigurationResourceCreateOrUpdate,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  aioApplicationConfigurationResourceDeserializer,
  _aioApplicationConfigurationResourceListResultDeserializer,
  aioApplicationConfigurationResourceCreateOrUpdateSerializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  AioApplicationConfigurationListByAioApplicationDefinitionResourceOptionalParams,
  AioApplicationConfigurationDeleteOptionalParams,
  AioApplicationConfigurationCreateOrUpdateOptionalParams,
  AioApplicationConfigurationGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _listByAioApplicationDefinitionResourceSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  options: AioApplicationConfigurationListByAioApplicationDefinitionResourceOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}/aioApplicationConfigurations{?api%2Dversion}",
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

export async function _listByAioApplicationDefinitionResourceDeserialize(
  result: PathUncheckedResponse,
): Promise<_AioApplicationConfigurationResourceListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _aioApplicationConfigurationResourceListResultDeserializer(result.body);
}

/** List AioApplicationConfigurationResource resources by AioApplicationDefinitionResource */
export function listByAioApplicationDefinitionResource(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  options: AioApplicationConfigurationListByAioApplicationDefinitionResourceOptionalParams = {
    requestOptions: {},
  },
): PagedAsyncIterableIterator<AioApplicationConfigurationResource> {
  return buildPagedAsyncIterator(
    context,
    () =>
      _listByAioApplicationDefinitionResourceSend(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationDefinitionName,
        options,
      ),
    _listByAioApplicationDefinitionResourceDeserialize,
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
  aioApplicationConfigurationName: string,
  options: AioApplicationConfigurationDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}/aioApplicationConfigurations/{aioApplicationConfigurationName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationDefinitionName: aioApplicationDefinitionName,
      aioApplicationConfigurationName: aioApplicationConfigurationName,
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

/** Delete a AioApplicationConfigurationResource */
export function $delete(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  aioApplicationConfigurationName: string,
  options: AioApplicationConfigurationDeleteOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<void>, void> {
  return getLongRunningPoller(context, _$deleteDeserialize, ["202", "204", "200"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _$deleteSend(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationDefinitionName,
        aioApplicationConfigurationName,
        options,
      ),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-12-01-preview",
  }) as PollerLike<OperationState<void>, void>;
}

export function _createOrUpdateSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  aioApplicationConfigurationName: string,
  resource: AioApplicationConfigurationResourceCreateOrUpdate,
  options: AioApplicationConfigurationCreateOrUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}/aioApplicationConfigurations/{aioApplicationConfigurationName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationDefinitionName: aioApplicationDefinitionName,
      aioApplicationConfigurationName: aioApplicationConfigurationName,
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
    body: aioApplicationConfigurationResourceCreateOrUpdateSerializer(resource),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<AioApplicationConfigurationResource> {
  const expectedStatuses = ["200", "201", "202"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return aioApplicationConfigurationResourceDeserializer(result.body);
}

/** Create a AioApplicationConfigurationResource */
export function createOrUpdate(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  aioApplicationConfigurationName: string,
  resource: AioApplicationConfigurationResourceCreateOrUpdate,
  options: AioApplicationConfigurationCreateOrUpdateOptionalParams = { requestOptions: {} },
): PollerLike<
  OperationState<AioApplicationConfigurationResource>,
  AioApplicationConfigurationResource
> {
  return getLongRunningPoller(context, _createOrUpdateDeserialize, ["200", "201", "202"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _createOrUpdateSend(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationDefinitionName,
        aioApplicationConfigurationName,
        resource,
        options,
      ),
    resourceLocationConfig: "azure-async-operation",
    apiVersion: context.apiVersion ?? "2026-12-01-preview",
  }) as PollerLike<
    OperationState<AioApplicationConfigurationResource>,
    AioApplicationConfigurationResource
  >;
}

export function _getSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  aioApplicationConfigurationName: string,
  options: AioApplicationConfigurationGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}/aioApplicationConfigurations/{aioApplicationConfigurationName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationDefinitionName: aioApplicationDefinitionName,
      aioApplicationConfigurationName: aioApplicationConfigurationName,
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
): Promise<AioApplicationConfigurationResource> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return aioApplicationConfigurationResourceDeserializer(result.body);
}

/** Get a AioApplicationConfigurationResource */
export async function get(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  aioApplicationConfigurationName: string,
  options: AioApplicationConfigurationGetOptionalParams = { requestOptions: {} },
): Promise<AioApplicationConfigurationResource> {
  const result = await _getSend(
    context,
    resourceGroupName,
    instanceName,
    aioApplicationDefinitionName,
    aioApplicationConfigurationName,
    options,
  );
  return _getDeserialize(result);
}
