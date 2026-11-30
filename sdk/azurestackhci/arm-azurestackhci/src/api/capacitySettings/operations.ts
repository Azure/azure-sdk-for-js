// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AzureStackHCIContext as Client } from "../index.js";
import type {
  CapacitySetting,
  _CapacitySettingListResult,
  CapacitySettingPatch,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  capacitySettingSerializer,
  capacitySettingDeserializer,
  _capacitySettingListResultDeserializer,
  capacitySettingPatchSerializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  CapacitySettingsDeleteOptionalParams,
  CapacitySettingsUpdateOptionalParams,
  CapacitySettingsCreateOrUpdateOptionalParams,
  CapacitySettingsListByClustersOptionalParams,
  CapacitySettingsGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _$deleteSend(
  context: Client,
  resourceGroupName: string,
  clusterName: string,
  capacitySettingsName: string,
  options: CapacitySettingsDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/capacitySettings/{capacitySettingsName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      clusterName: clusterName,
      capacitySettingsName: capacitySettingsName,
      "api%2Dversion": context.apiVersion ?? "2027-01-01",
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

/** Delete the Capacity Settings singleton for a cluster. */
export function $delete(
  context: Client,
  resourceGroupName: string,
  clusterName: string,
  capacitySettingsName: string,
  options: CapacitySettingsDeleteOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<void>, void> {
  return getLongRunningPoller(context, _$deleteDeserialize, ["202", "204", "200"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _$deleteSend(context, resourceGroupName, clusterName, capacitySettingsName, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2027-01-01",
  }) as PollerLike<OperationState<void>, void>;
}

export function _updateSend(
  context: Client,
  resourceGroupName: string,
  clusterName: string,
  capacitySettingsName: string,
  properties: CapacitySettingPatch,
  options: CapacitySettingsUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/capacitySettings/{capacitySettingsName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      clusterName: clusterName,
      capacitySettingsName: capacitySettingsName,
      "api%2Dversion": context.apiVersion ?? "2027-01-01",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).patch({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: capacitySettingPatchSerializer(properties),
  });
}

export async function _updateDeserialize(result: PathUncheckedResponse): Promise<CapacitySetting> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return capacitySettingDeserializer(result.body);
}

/**
 * Update the applied capacity policy on the Capacity Settings singleton (Day N
 * edits). Only `appliedPolicy` fields are updatable; reported capacity and
 * provisioning state remain service-owned.
 */
export async function update(
  context: Client,
  resourceGroupName: string,
  clusterName: string,
  capacitySettingsName: string,
  properties: CapacitySettingPatch,
  options: CapacitySettingsUpdateOptionalParams = { requestOptions: {} },
): Promise<CapacitySetting> {
  const result = await _updateSend(
    context,
    resourceGroupName,
    clusterName,
    capacitySettingsName,
    properties,
    options,
  );
  return _updateDeserialize(result);
}

export function _createOrUpdateSend(
  context: Client,
  resourceGroupName: string,
  clusterName: string,
  capacitySettingsName: string,
  resource: CapacitySetting,
  options: CapacitySettingsCreateOrUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/capacitySettings/{capacitySettingsName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      clusterName: clusterName,
      capacitySettingsName: capacitySettingsName,
      "api%2Dversion": context.apiVersion ?? "2027-01-01",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).put({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: capacitySettingSerializer(resource),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<CapacitySetting> {
  const expectedStatuses = ["200", "201", "202"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return capacitySettingDeserializer(result.body);
}

/**
 * Create or update the Capacity Settings singleton for a cluster. Only
 * `appliedPolicy` fields are client-settable; reported capacity and provisioning
 * state remain service-owned.
 */
export function createOrUpdate(
  context: Client,
  resourceGroupName: string,
  clusterName: string,
  capacitySettingsName: string,
  resource: CapacitySetting,
  options: CapacitySettingsCreateOrUpdateOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<CapacitySetting>, CapacitySetting> {
  return getLongRunningPoller(context, _createOrUpdateDeserialize, ["200", "201", "202"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _createOrUpdateSend(
        context,
        resourceGroupName,
        clusterName,
        capacitySettingsName,
        resource,
        options,
      ),
    resourceLocationConfig: "azure-async-operation",
    apiVersion: context.apiVersion ?? "2027-01-01",
  }) as PollerLike<OperationState<CapacitySetting>, CapacitySetting>;
}

export function _listByClustersSend(
  context: Client,
  resourceGroupName: string,
  clusterName: string,
  options: CapacitySettingsListByClustersOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/capacitySettings{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      clusterName: clusterName,
      "api%2Dversion": context.apiVersion ?? "2027-01-01",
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

export async function _listByClustersDeserialize(
  result: PathUncheckedResponse,
): Promise<_CapacitySettingListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _capacitySettingListResultDeserializer(result.body);
}

/**
 * List the Capacity Settings singletons under a cluster. The collection contains the
 * single `default` resource.
 */
export function listByClusters(
  context: Client,
  resourceGroupName: string,
  clusterName: string,
  options: CapacitySettingsListByClustersOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<CapacitySetting> {
  return buildPagedAsyncIterator(
    context,
    () => _listByClustersSend(context, resourceGroupName, clusterName, options),
    _listByClustersDeserialize,
    ["200"],
    { itemName: "value", nextLinkName: "nextLink", apiVersion: context.apiVersion ?? "2027-01-01" },
  );
}

export function _getSend(
  context: Client,
  resourceGroupName: string,
  clusterName: string,
  capacitySettingsName: string,
  options: CapacitySettingsGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/capacitySettings/{capacitySettingsName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      clusterName: clusterName,
      capacitySettingsName: capacitySettingsName,
      "api%2Dversion": context.apiVersion ?? "2027-01-01",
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

export async function _getDeserialize(result: PathUncheckedResponse): Promise<CapacitySetting> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return capacitySettingDeserializer(result.body);
}

/** Get the Capacity Settings singleton for a cluster. */
export async function get(
  context: Client,
  resourceGroupName: string,
  clusterName: string,
  capacitySettingsName: string,
  options: CapacitySettingsGetOptionalParams = { requestOptions: {} },
): Promise<CapacitySetting> {
  const result = await _getSend(
    context,
    resourceGroupName,
    clusterName,
    capacitySettingsName,
    options,
  );
  return _getDeserialize(result);
}
