// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext as Client } from "../index.js";
import type {
  AioConnectorConfigurationResource,
  _AioConnectorConfigurationResourceListResult,
  AioConnectorConfigurationResourceCreateOrUpdate,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  aioConnectorConfigurationResourceDeserializer,
  _aioConnectorConfigurationResourceListResultDeserializer,
  aioConnectorConfigurationResourceCreateOrUpdateSerializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  AioConnectorConfigurationListByAioApplicationDefinitionResourceOptionalParams,
  AioConnectorConfigurationDeleteOptionalParams,
  AioConnectorConfigurationCreateOrUpdateOptionalParams,
  AioConnectorConfigurationGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _listByAioApplicationDefinitionResourceSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  options: AioConnectorConfigurationListByAioApplicationDefinitionResourceOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}/aioConnectorConfigurations{?api%2Dversion}",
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
): Promise<_AioConnectorConfigurationResourceListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _aioConnectorConfigurationResourceListResultDeserializer(result.body);
}

/** List AioConnectorConfigurationResource resources by AioApplicationDefinitionResource */
export function listByAioApplicationDefinitionResource(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  options: AioConnectorConfigurationListByAioApplicationDefinitionResourceOptionalParams = {
    requestOptions: {},
  },
): PagedAsyncIterableIterator<AioConnectorConfigurationResource> {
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
  aioConnectorConfigurationName: string,
  options: AioConnectorConfigurationDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}/aioConnectorConfigurations/{aioConnectorConfigurationName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationDefinitionName: aioApplicationDefinitionName,
      aioConnectorConfigurationName: aioConnectorConfigurationName,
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

/** Delete a AioConnectorConfigurationResource */
export function $delete(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  aioConnectorConfigurationName: string,
  options: AioConnectorConfigurationDeleteOptionalParams = { requestOptions: {} },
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
        aioConnectorConfigurationName,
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
  aioConnectorConfigurationName: string,
  resource: AioConnectorConfigurationResourceCreateOrUpdate,
  options: AioConnectorConfigurationCreateOrUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}/aioConnectorConfigurations/{aioConnectorConfigurationName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationDefinitionName: aioApplicationDefinitionName,
      aioConnectorConfigurationName: aioConnectorConfigurationName,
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
    body: aioConnectorConfigurationResourceCreateOrUpdateSerializer(resource),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<AioConnectorConfigurationResource> {
  const expectedStatuses = ["200", "201", "202"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return aioConnectorConfigurationResourceDeserializer(result.body);
}

/** Create a AioConnectorConfigurationResource */
export function createOrUpdate(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  aioConnectorConfigurationName: string,
  resource: AioConnectorConfigurationResourceCreateOrUpdate,
  options: AioConnectorConfigurationCreateOrUpdateOptionalParams = { requestOptions: {} },
): PollerLike<
  OperationState<AioConnectorConfigurationResource>,
  AioConnectorConfigurationResource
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
        aioConnectorConfigurationName,
        resource,
        options,
      ),
    resourceLocationConfig: "azure-async-operation",
    apiVersion: context.apiVersion ?? "2026-12-01-preview",
  }) as PollerLike<
    OperationState<AioConnectorConfigurationResource>,
    AioConnectorConfigurationResource
  >;
}

export function _getSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  aioConnectorConfigurationName: string,
  options: AioConnectorConfigurationGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}/aioConnectorConfigurations/{aioConnectorConfigurationName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationDefinitionName: aioApplicationDefinitionName,
      aioConnectorConfigurationName: aioConnectorConfigurationName,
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
): Promise<AioConnectorConfigurationResource> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return aioConnectorConfigurationResourceDeserializer(result.body);
}

/** Get a AioConnectorConfigurationResource */
export async function get(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationDefinitionName: string,
  aioConnectorConfigurationName: string,
  options: AioConnectorConfigurationGetOptionalParams = { requestOptions: {} },
): Promise<AioConnectorConfigurationResource> {
  const result = await _getSend(
    context,
    resourceGroupName,
    instanceName,
    aioApplicationDefinitionName,
    aioConnectorConfigurationName,
    options,
  );
  return _getDeserialize(result);
}
