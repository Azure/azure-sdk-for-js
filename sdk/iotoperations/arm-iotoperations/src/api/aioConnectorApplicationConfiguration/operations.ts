// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext as Client } from "../index.js";
import type {
  AioConnectorApplicationConfigurationResource,
  _AioConnectorApplicationConfigurationResourceListResult,
  AioConnectorApplicationConfigurationResourceCreateOrUpdate,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  aioConnectorApplicationConfigurationResourceDeserializer,
  _aioConnectorApplicationConfigurationResourceListResultDeserializer,
  aioConnectorApplicationConfigurationResourceCreateOrUpdateSerializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  AioConnectorApplicationConfigurationListByAioApplicationProfileResourceOptionalParams,
  AioConnectorApplicationConfigurationDeleteOptionalParams,
  AioConnectorApplicationConfigurationCreateOrUpdateOptionalParams,
  AioConnectorApplicationConfigurationGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _listByAioApplicationProfileResourceSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationProfileName: string,
  options: AioConnectorApplicationConfigurationListByAioApplicationProfileResourceOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriApplicationProfiles/{aioApplicationProfileName}/akriConnectorApplicationConfigurations{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationProfileName: aioApplicationProfileName,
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

export async function _listByAioApplicationProfileResourceDeserialize(
  result: PathUncheckedResponse,
): Promise<_AioConnectorApplicationConfigurationResourceListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _aioConnectorApplicationConfigurationResourceListResultDeserializer(result.body);
}

/** List AioConnectorApplicationConfigurationResource resources by AioApplicationProfileResource */
export function listByAioApplicationProfileResource(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationProfileName: string,
  options: AioConnectorApplicationConfigurationListByAioApplicationProfileResourceOptionalParams = {
    requestOptions: {},
  },
): PagedAsyncIterableIterator<AioConnectorApplicationConfigurationResource> {
  return buildPagedAsyncIterator(
    context,
    () =>
      _listByAioApplicationProfileResourceSend(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationProfileName,
        options,
      ),
    _listByAioApplicationProfileResourceDeserialize,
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
  aioApplicationProfileName: string,
  aioConnectorApplicationConfigurationName: string,
  options: AioConnectorApplicationConfigurationDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriApplicationProfiles/{aioApplicationProfileName}/akriConnectorApplicationConfigurations/{aioConnectorApplicationConfigurationName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationProfileName: aioApplicationProfileName,
      aioConnectorApplicationConfigurationName: aioConnectorApplicationConfigurationName,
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

/** Delete a AioConnectorApplicationConfigurationResource */
export function $delete(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationProfileName: string,
  aioConnectorApplicationConfigurationName: string,
  options: AioConnectorApplicationConfigurationDeleteOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<void>, void> {
  return getLongRunningPoller(context, _$deleteDeserialize, ["202", "204", "200"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _$deleteSend(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationProfileName,
        aioConnectorApplicationConfigurationName,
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
  aioApplicationProfileName: string,
  aioConnectorApplicationConfigurationName: string,
  resource: AioConnectorApplicationConfigurationResourceCreateOrUpdate,
  options: AioConnectorApplicationConfigurationCreateOrUpdateOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriApplicationProfiles/{aioApplicationProfileName}/akriConnectorApplicationConfigurations/{aioConnectorApplicationConfigurationName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationProfileName: aioApplicationProfileName,
      aioConnectorApplicationConfigurationName: aioConnectorApplicationConfigurationName,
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
    body: aioConnectorApplicationConfigurationResourceCreateOrUpdateSerializer(resource),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<AioConnectorApplicationConfigurationResource> {
  const expectedStatuses = ["200", "201", "202"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return aioConnectorApplicationConfigurationResourceDeserializer(result.body);
}

/** Create a AioConnectorApplicationConfigurationResource */
export function createOrUpdate(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationProfileName: string,
  aioConnectorApplicationConfigurationName: string,
  resource: AioConnectorApplicationConfigurationResourceCreateOrUpdate,
  options: AioConnectorApplicationConfigurationCreateOrUpdateOptionalParams = {
    requestOptions: {},
  },
): PollerLike<
  OperationState<AioConnectorApplicationConfigurationResource>,
  AioConnectorApplicationConfigurationResource
> {
  return getLongRunningPoller(context, _createOrUpdateDeserialize, ["200", "201", "202"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _createOrUpdateSend(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationProfileName,
        aioConnectorApplicationConfigurationName,
        resource,
        options,
      ),
    resourceLocationConfig: "azure-async-operation",
    apiVersion: context.apiVersion ?? "2026-12-01-preview",
  }) as PollerLike<
    OperationState<AioConnectorApplicationConfigurationResource>,
    AioConnectorApplicationConfigurationResource
  >;
}

export function _getSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationProfileName: string,
  aioConnectorApplicationConfigurationName: string,
  options: AioConnectorApplicationConfigurationGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriApplicationProfiles/{aioApplicationProfileName}/akriConnectorApplicationConfigurations/{aioConnectorApplicationConfigurationName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationProfileName: aioApplicationProfileName,
      aioConnectorApplicationConfigurationName: aioConnectorApplicationConfigurationName,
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
): Promise<AioConnectorApplicationConfigurationResource> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return aioConnectorApplicationConfigurationResourceDeserializer(result.body);
}

/** Get a AioConnectorApplicationConfigurationResource */
export async function get(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationProfileName: string,
  aioConnectorApplicationConfigurationName: string,
  options: AioConnectorApplicationConfigurationGetOptionalParams = { requestOptions: {} },
): Promise<AioConnectorApplicationConfigurationResource> {
  const result = await _getSend(
    context,
    resourceGroupName,
    instanceName,
    aioApplicationProfileName,
    aioConnectorApplicationConfigurationName,
    options,
  );
  return _getDeserialize(result);
}
