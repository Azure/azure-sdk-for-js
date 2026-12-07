// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext as Client } from "../index.js";
import {
  errorResponseDeserializer,
  InventoryWindowsRole,
  inventoryWindowsRoleDeserializer,
  _InventoryWindowsRoleList,
  _inventoryWindowsRoleListDeserializer,
} from "../../models/models.js";
import {
  PagedAsyncIterableIterator,
  buildPagedAsyncIterator,
} from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import {
  VirtualMachineInventoryWindowsRolesListOptionalParams,
  VirtualMachineInventoryWindowsRolesGetOptionalParams,
} from "./options.js";
import {
  StreamableMethod,
  PathUncheckedResponse,
  createRestError,
  operationOptionsToRequestParameters,
} from "@azure-rest/core-client";

export function _listSend(
  context: Client,
  resourceGroupName: string,
  vmName: string,
  options: VirtualMachineInventoryWindowsRolesListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/windowsRoles{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      vmName: vmName,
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

export async function _listDeserialize(
  result: PathUncheckedResponse,
): Promise<_InventoryWindowsRoleList> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _inventoryWindowsRoleListDeserializer(result.body);
}

/** Lists the Windows roles of a virtual machine. */
export function list(
  context: Client,
  resourceGroupName: string,
  vmName: string,
  options: VirtualMachineInventoryWindowsRolesListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<InventoryWindowsRole> {
  return buildPagedAsyncIterator(
    context,
    () => _listSend(context, resourceGroupName, vmName, options),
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
  vmName: string,
  windowsRoleName: string,
  options: VirtualMachineInventoryWindowsRolesGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/windowsRoles/{windowsRoleName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      vmName: vmName,
      windowsRoleName: windowsRoleName,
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

export async function _getDeserialize(
  result: PathUncheckedResponse,
): Promise<InventoryWindowsRole> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return inventoryWindowsRoleDeserializer(result.body);
}

/** Gets a Windows role of a virtual machine. */
export async function get(
  context: Client,
  resourceGroupName: string,
  vmName: string,
  windowsRoleName: string,
  options: VirtualMachineInventoryWindowsRolesGetOptionalParams = { requestOptions: {} },
): Promise<InventoryWindowsRole> {
  const result = await _getSend(context, resourceGroupName, vmName, windowsRoleName, options);
  return _getDeserialize(result);
}
