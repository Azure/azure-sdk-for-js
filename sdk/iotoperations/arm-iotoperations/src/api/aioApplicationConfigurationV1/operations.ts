// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext as Client } from "../index.js";
import type {
  AioApplicationConfigurationV1Resource,
  _AioApplicationConfigurationV1ResourceListResult,
  AioApplicationConfigurationV1ResourceCreateOrUpdate,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  aioApplicationConfigurationV1ResourceDeserializer,
  _aioApplicationConfigurationV1ResourceListResultDeserializer,
  aioApplicationConfigurationV1ResourceCreateOrUpdateSerializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  AioApplicationConfigurationV1ListByAioApplicationProfileResourceOptionalParams,
  AioApplicationConfigurationV1DeleteOptionalParams,
  AioApplicationConfigurationV1CreateOrUpdateOptionalParams,
  AioApplicationConfigurationV1GetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _listByAioApplicationProfileResourceSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationProfileName: string,
  options: AioApplicationConfigurationV1ListByAioApplicationProfileResourceOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriApplicationProfiles/{aioApplicationProfileName}/akriEdgeApplicationConfigurations{?api%2Dversion}",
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
): Promise<_AioApplicationConfigurationV1ResourceListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _aioApplicationConfigurationV1ResourceListResultDeserializer(result.body);
}

/** List AioApplicationConfigurationV1Resource resources by AioApplicationProfileResource */
export function listByAioApplicationProfileResource(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationProfileName: string,
  options: AioApplicationConfigurationV1ListByAioApplicationProfileResourceOptionalParams = {
    requestOptions: {},
  },
): PagedAsyncIterableIterator<AioApplicationConfigurationV1Resource> {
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
  aioApplicationConfigurationName: string,
  options: AioApplicationConfigurationV1DeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriApplicationProfiles/{aioApplicationProfileName}/akriEdgeApplicationConfigurations/{aioApplicationConfigurationName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationProfileName: aioApplicationProfileName,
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

/** Delete a AioApplicationConfigurationV1Resource */
export function $delete(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationProfileName: string,
  aioApplicationConfigurationName: string,
  options: AioApplicationConfigurationV1DeleteOptionalParams = { requestOptions: {} },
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
  aioApplicationProfileName: string,
  aioApplicationConfigurationName: string,
  resource: AioApplicationConfigurationV1ResourceCreateOrUpdate,
  options: AioApplicationConfigurationV1CreateOrUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriApplicationProfiles/{aioApplicationProfileName}/akriEdgeApplicationConfigurations/{aioApplicationConfigurationName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationProfileName: aioApplicationProfileName,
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
    body: aioApplicationConfigurationV1ResourceCreateOrUpdateSerializer(resource),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<AioApplicationConfigurationV1Resource> {
  const expectedStatuses = ["200", "201", "202"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return aioApplicationConfigurationV1ResourceDeserializer(result.body);
}

/** Create a AioApplicationConfigurationV1Resource */
export function createOrUpdate(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationProfileName: string,
  aioApplicationConfigurationName: string,
  resource: AioApplicationConfigurationV1ResourceCreateOrUpdate,
  options: AioApplicationConfigurationV1CreateOrUpdateOptionalParams = { requestOptions: {} },
): PollerLike<
  OperationState<AioApplicationConfigurationV1Resource>,
  AioApplicationConfigurationV1Resource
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
        aioApplicationConfigurationName,
        resource,
        options,
      ),
    resourceLocationConfig: "azure-async-operation",
    apiVersion: context.apiVersion ?? "2026-12-01-preview",
  }) as PollerLike<
    OperationState<AioApplicationConfigurationV1Resource>,
    AioApplicationConfigurationV1Resource
  >;
}

export function _getSend(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationProfileName: string,
  aioApplicationConfigurationName: string,
  options: AioApplicationConfigurationV1GetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriApplicationProfiles/{aioApplicationProfileName}/akriEdgeApplicationConfigurations/{aioApplicationConfigurationName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      instanceName: instanceName,
      aioApplicationProfileName: aioApplicationProfileName,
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
): Promise<AioApplicationConfigurationV1Resource> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return aioApplicationConfigurationV1ResourceDeserializer(result.body);
}

/** Get a AioApplicationConfigurationV1Resource */
export async function get(
  context: Client,
  resourceGroupName: string,
  instanceName: string,
  aioApplicationProfileName: string,
  aioApplicationConfigurationName: string,
  options: AioApplicationConfigurationV1GetOptionalParams = { requestOptions: {} },
): Promise<AioApplicationConfigurationV1Resource> {
  const result = await _getSend(
    context,
    resourceGroupName,
    instanceName,
    aioApplicationProfileName,
    aioApplicationConfigurationName,
    options,
  );
  return _getDeserialize(result);
}
