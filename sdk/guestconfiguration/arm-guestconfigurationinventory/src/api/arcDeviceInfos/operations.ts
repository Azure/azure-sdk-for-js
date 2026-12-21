// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext as Client } from "../index.js";
import type { DeviceInfo, _DeviceInfoList } from "../../models/models.js";
import {
  errorResponseDeserializer,
  deviceInfoDeserializer,
  _deviceInfoListDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  ArcDeviceInfosListOptionalParams,
  ArcDeviceInfosGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listSend(
  context: Client,
  resourceGroupName: string,
  machineName: string,
  options: ArcDeviceInfosListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/deviceInfos{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      machineName: machineName,
      "api%2Dversion": context.apiVersion ?? "2026-03-19-preview",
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

export async function _listDeserialize(result: PathUncheckedResponse): Promise<_DeviceInfoList> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _deviceInfoListDeserializer(result.body);
}

/** List all device info inventory items for an Arc machine. */
export function list(
  context: Client,
  resourceGroupName: string,
  machineName: string,
  options: ArcDeviceInfosListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<DeviceInfo> {
  return buildPagedAsyncIterator(
    context,
    () => _listSend(context, resourceGroupName, machineName, options),
    _listDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-03-19-preview",
    },
  );
}

export function _getSend(
  context: Client,
  resourceGroupName: string,
  machineName: string,
  deviceInfoName: string,
  options: ArcDeviceInfosGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/deviceInfos/{deviceInfoName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      machineName: machineName,
      deviceInfoName: deviceInfoName,
      "api%2Dversion": context.apiVersion ?? "2026-03-19-preview",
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

export async function _getDeserialize(result: PathUncheckedResponse): Promise<DeviceInfo> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return deviceInfoDeserializer(result.body);
}

/** Get a specific device info inventory item for an Arc machine. */
export async function get(
  context: Client,
  resourceGroupName: string,
  machineName: string,
  deviceInfoName: string,
  options: ArcDeviceInfosGetOptionalParams = { requestOptions: {} },
): Promise<DeviceInfo> {
  const result = await _getSend(context, resourceGroupName, machineName, deviceInfoName, options);
  return _getDeserialize(result);
}
