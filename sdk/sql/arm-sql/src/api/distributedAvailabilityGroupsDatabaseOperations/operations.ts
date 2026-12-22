// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext as Client } from "../index.js";
import type {
  DistributedAvailabilityGroupDatabaseOperation,
  _DistributedAvailabilityGroupDatabaseOperationListResult,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  distributedAvailabilityGroupDatabaseOperationDeserializer,
  _distributedAvailabilityGroupDatabaseOperationListResultDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  DistributedAvailabilityGroupsDatabaseOperationsListByDistributedAvailabilityGroupOptionalParams,
  DistributedAvailabilityGroupsDatabaseOperationsGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listByDistributedAvailabilityGroupSend(
  context: Client,
  resourceGroupName: string,
  managedInstanceName: string,
  distributedAvailabilityGroupName: string,
  options: DistributedAvailabilityGroupsDatabaseOperationsListByDistributedAvailabilityGroupOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/distributedAvailabilityGroups/{distributedAvailabilityGroupName}/databaseOperations{?api%2Dversion,%24filter}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      managedInstanceName: managedInstanceName,
      distributedAvailabilityGroupName: distributedAvailabilityGroupName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
      "%24filter": options?.filter,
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

export async function _listByDistributedAvailabilityGroupDeserialize(
  result: PathUncheckedResponse,
): Promise<_DistributedAvailabilityGroupDatabaseOperationListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _distributedAvailabilityGroupDatabaseOperationListResultDeserializer(result.body);
}

/** Gets a list of database operations for the distributed availability group. */
export function listByDistributedAvailabilityGroup(
  context: Client,
  resourceGroupName: string,
  managedInstanceName: string,
  distributedAvailabilityGroupName: string,
  options: DistributedAvailabilityGroupsDatabaseOperationsListByDistributedAvailabilityGroupOptionalParams = {
    requestOptions: {},
  },
): PagedAsyncIterableIterator<DistributedAvailabilityGroupDatabaseOperation> {
  return buildPagedAsyncIterator(
    context,
    () =>
      _listByDistributedAvailabilityGroupSend(
        context,
        resourceGroupName,
        managedInstanceName,
        distributedAvailabilityGroupName,
        options,
      ),
    _listByDistributedAvailabilityGroupDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-11-01-preview",
    },
  );
}

export function _getSend(
  context: Client,
  resourceGroupName: string,
  managedInstanceName: string,
  distributedAvailabilityGroupName: string,
  operationId: string,
  options: DistributedAvailabilityGroupsDatabaseOperationsGetOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/distributedAvailabilityGroups/{distributedAvailabilityGroupName}/databaseOperations/{operationId}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      managedInstanceName: managedInstanceName,
      distributedAvailabilityGroupName: distributedAvailabilityGroupName,
      operationId: operationId,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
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
): Promise<DistributedAvailabilityGroupDatabaseOperation> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return distributedAvailabilityGroupDatabaseOperationDeserializer(result.body);
}

/** Gets a database operation of the distributed availability group. */
export async function get(
  context: Client,
  resourceGroupName: string,
  managedInstanceName: string,
  distributedAvailabilityGroupName: string,
  operationId: string,
  options: DistributedAvailabilityGroupsDatabaseOperationsGetOptionalParams = {
    requestOptions: {},
  },
): Promise<DistributedAvailabilityGroupDatabaseOperation> {
  const result = await _getSend(
    context,
    resourceGroupName,
    managedInstanceName,
    distributedAvailabilityGroupName,
    operationId,
    options,
  );
  return _getDeserialize(result);
}
