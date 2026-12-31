// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { FoundryLocalContext as Client } from "../index.js";
import type {
  ModelDeployment,
  ModelDeploymentUpdate,
  _ModelDeploymentListResult,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  modelDeploymentSerializer,
  modelDeploymentDeserializer,
  modelDeploymentUpdateSerializer,
  _modelDeploymentListResultDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  ModelDeploymentsListByModelsServiceOptionalParams,
  ModelDeploymentsUpdateOptionalParams,
  ModelDeploymentsDeleteOptionalParams,
  ModelDeploymentsCreateOrUpdateOptionalParams,
  ModelDeploymentsGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _listByModelsServiceSend(
  context: Client,
  resourceGroupName: string,
  modelsServiceName: string,
  options: ModelDeploymentsListByModelsServiceOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FoundryLocal/modelsServices/{modelsServiceName}/modelDeployments{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      modelsServiceName: modelsServiceName,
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

export async function _listByModelsServiceDeserialize(
  result: PathUncheckedResponse,
): Promise<_ModelDeploymentListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _modelDeploymentListResultDeserializer(result.body);
}

/** List ModelDeployment resources by ModelsService */
export function listByModelsService(
  context: Client,
  resourceGroupName: string,
  modelsServiceName: string,
  options: ModelDeploymentsListByModelsServiceOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<ModelDeployment> {
  return buildPagedAsyncIterator(
    context,
    () => _listByModelsServiceSend(context, resourceGroupName, modelsServiceName, options),
    _listByModelsServiceDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-12-01-preview",
    },
  );
}

export function _updateSend(
  context: Client,
  resourceGroupName: string,
  modelsServiceName: string,
  modelDeploymentName: string,
  properties: ModelDeploymentUpdate,
  options: ModelDeploymentsUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FoundryLocal/modelsServices/{modelsServiceName}/modelDeployments/{modelDeploymentName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      modelsServiceName: modelsServiceName,
      modelDeploymentName: modelDeploymentName,
      "api%2Dversion": context.apiVersion ?? "2026-12-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).patch({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: modelDeploymentUpdateSerializer(properties),
  });
}

export async function _updateDeserialize(result: PathUncheckedResponse): Promise<ModelDeployment> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return modelDeploymentDeserializer(result.body);
}

/** Update a ModelDeployment */
export function update(
  context: Client,
  resourceGroupName: string,
  modelsServiceName: string,
  modelDeploymentName: string,
  properties: ModelDeploymentUpdate,
  options: ModelDeploymentsUpdateOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<ModelDeployment>, ModelDeployment> {
  return getLongRunningPoller(context, _updateDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _updateSend(
        context,
        resourceGroupName,
        modelsServiceName,
        modelDeploymentName,
        properties,
        options,
      ),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-12-01-preview",
  }) as PollerLike<OperationState<ModelDeployment>, ModelDeployment>;
}

export function _$deleteSend(
  context: Client,
  resourceGroupName: string,
  modelsServiceName: string,
  modelDeploymentName: string,
  options: ModelDeploymentsDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FoundryLocal/modelsServices/{modelsServiceName}/modelDeployments/{modelDeploymentName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      modelsServiceName: modelsServiceName,
      modelDeploymentName: modelDeploymentName,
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

/** Delete a ModelDeployment */
export function $delete(
  context: Client,
  resourceGroupName: string,
  modelsServiceName: string,
  modelDeploymentName: string,
  options: ModelDeploymentsDeleteOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<void>, void> {
  return getLongRunningPoller(context, _$deleteDeserialize, ["202", "204", "200"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _$deleteSend(context, resourceGroupName, modelsServiceName, modelDeploymentName, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-12-01-preview",
  }) as PollerLike<OperationState<void>, void>;
}

export function _createOrUpdateSend(
  context: Client,
  resourceGroupName: string,
  modelsServiceName: string,
  modelDeploymentName: string,
  resource: ModelDeployment,
  options: ModelDeploymentsCreateOrUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FoundryLocal/modelsServices/{modelsServiceName}/modelDeployments/{modelDeploymentName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      modelsServiceName: modelsServiceName,
      modelDeploymentName: modelDeploymentName,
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
    body: modelDeploymentSerializer(resource),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<ModelDeployment> {
  const expectedStatuses = ["200", "201", "202"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return modelDeploymentDeserializer(result.body);
}

/** Create a ModelDeployment */
export function createOrUpdate(
  context: Client,
  resourceGroupName: string,
  modelsServiceName: string,
  modelDeploymentName: string,
  resource: ModelDeployment,
  options: ModelDeploymentsCreateOrUpdateOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<ModelDeployment>, ModelDeployment> {
  return getLongRunningPoller(context, _createOrUpdateDeserialize, ["200", "201", "202"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _createOrUpdateSend(
        context,
        resourceGroupName,
        modelsServiceName,
        modelDeploymentName,
        resource,
        options,
      ),
    resourceLocationConfig: "azure-async-operation",
    apiVersion: context.apiVersion ?? "2026-12-01-preview",
  }) as PollerLike<OperationState<ModelDeployment>, ModelDeployment>;
}

export function _getSend(
  context: Client,
  resourceGroupName: string,
  modelsServiceName: string,
  modelDeploymentName: string,
  options: ModelDeploymentsGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FoundryLocal/modelsServices/{modelsServiceName}/modelDeployments/{modelDeploymentName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      modelsServiceName: modelsServiceName,
      modelDeploymentName: modelDeploymentName,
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

export async function _getDeserialize(result: PathUncheckedResponse): Promise<ModelDeployment> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return modelDeploymentDeserializer(result.body);
}

/** Get a ModelDeployment */
export async function get(
  context: Client,
  resourceGroupName: string,
  modelsServiceName: string,
  modelDeploymentName: string,
  options: ModelDeploymentsGetOptionalParams = { requestOptions: {} },
): Promise<ModelDeployment> {
  const result = await _getSend(
    context,
    resourceGroupName,
    modelsServiceName,
    modelDeploymentName,
    options,
  );
  return _getDeserialize(result);
}
