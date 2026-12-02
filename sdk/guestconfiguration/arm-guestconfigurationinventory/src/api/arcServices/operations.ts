// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext as Client } from "../index.js";
import type { Service, _ServiceList } from "../../models/models.js";
import {
  errorResponseDeserializer,
  serviceDeserializer,
  _serviceListDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type { ArcServicesListOptionalParams, ArcServicesGetOptionalParams } from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listSend(
  context: Client,
  resourceGroupName: string,
  machineName: string,
  options: ArcServicesListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/services{?api%2Dversion}",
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

export async function _listDeserialize(result: PathUncheckedResponse): Promise<_ServiceList> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _serviceListDeserializer(result.body);
}

/** List all service inventory items for an Arc machine. */
export function list(
  context: Client,
  resourceGroupName: string,
  machineName: string,
  options: ArcServicesListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<Service> {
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
  serviceName: string,
  options: ArcServicesGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/services/{serviceName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      machineName: machineName,
      serviceName: serviceName,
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

export async function _getDeserialize(result: PathUncheckedResponse): Promise<Service> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return serviceDeserializer(result.body);
}

/** Get a specific service inventory item for an Arc machine. */
export async function get(
  context: Client,
  resourceGroupName: string,
  machineName: string,
  serviceName: string,
  options: ArcServicesGetOptionalParams = { requestOptions: {} },
): Promise<Service> {
  const result = await _getSend(context, resourceGroupName, machineName, serviceName, options);
  return _getDeserialize(result);
}
