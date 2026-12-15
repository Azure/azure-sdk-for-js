// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { PaloAltoNetworksCloudngfwContext as Client } from "../index.js";
import type {
  AiGatewayLogSettingsResource,
  _AiGatewayLogSettingsResourceListResult,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  aiGatewayLogSettingsResourceSerializer,
  aiGatewayLogSettingsResourceDeserializer,
  _aiGatewayLogSettingsResourceListResultDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  AiGatewayLogSettingsResourcesListByFirewallOptionalParams,
  AiGatewayLogSettingsResourcesDeleteOptionalParams,
  AiGatewayLogSettingsResourcesCreateOrUpdateOptionalParams,
  AiGatewayLogSettingsResourcesGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listByFirewallSend(
  context: Client,
  resourceGroupName: string,
  firewallName: string,
  options: AiGatewayLogSettingsResourcesListByFirewallOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/aiGatewayLogSettings{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      firewallName: firewallName,
      "api%2Dversion": context.apiVersion ?? "2026-11-27-preview",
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

export async function _listByFirewallDeserialize(
  result: PathUncheckedResponse,
): Promise<_AiGatewayLogSettingsResourceListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _aiGatewayLogSettingsResourceListResultDeserializer(result.body);
}

/** List the AI Gateway log settings under a firewall. The resource is a singleton (name is fixed to 'default'), so the response contains at most one entry. */
export function listByFirewall(
  context: Client,
  resourceGroupName: string,
  firewallName: string,
  options: AiGatewayLogSettingsResourcesListByFirewallOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<AiGatewayLogSettingsResource> {
  return buildPagedAsyncIterator(
    context,
    () => _listByFirewallSend(context, resourceGroupName, firewallName, options),
    _listByFirewallDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-11-27-preview",
    },
  );
}

export function _$deleteSend(
  context: Client,
  resourceGroupName: string,
  firewallName: string,
  options: AiGatewayLogSettingsResourcesDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/aiGatewayLogSettings/default{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      firewallName: firewallName,
      "api%2Dversion": context.apiVersion ?? "2026-11-27-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).delete({ ...operationOptionsToRequestParameters(options) });
}

export async function _$deleteDeserialize(result: PathUncheckedResponse): Promise<void> {
  const expectedStatuses = ["200", "204"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return;
}

/** Delete the AI Gateway log settings for a firewall. SYNC — returns 200 on success or 204 when nothing is configured. */
export async function $delete(
  context: Client,
  resourceGroupName: string,
  firewallName: string,
  options: AiGatewayLogSettingsResourcesDeleteOptionalParams = { requestOptions: {} },
): Promise<void> {
  const result = await _$deleteSend(context, resourceGroupName, firewallName, options);
  return _$deleteDeserialize(result);
}

export function _createOrUpdateSend(
  context: Client,
  resourceGroupName: string,
  firewallName: string,
  resource: AiGatewayLogSettingsResource,
  options: AiGatewayLogSettingsResourcesCreateOrUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/aiGatewayLogSettings/default{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      firewallName: firewallName,
      "api%2Dversion": context.apiVersion ?? "2026-11-27-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).put({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: aiGatewayLogSettingsResourceSerializer(resource),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<AiGatewayLogSettingsResource> {
  const expectedStatuses = ["200", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return aiGatewayLogSettingsResourceDeserializer(result.body);
}

/** Create or update the AI Gateway log settings for a firewall. SYNC — waits for the partner to apply the settings, then returns 201 on create or 200 on update. Failures are returned as an error response. */
export async function createOrUpdate(
  context: Client,
  resourceGroupName: string,
  firewallName: string,
  resource: AiGatewayLogSettingsResource,
  options: AiGatewayLogSettingsResourcesCreateOrUpdateOptionalParams = { requestOptions: {} },
): Promise<AiGatewayLogSettingsResource> {
  const result = await _createOrUpdateSend(
    context,
    resourceGroupName,
    firewallName,
    resource,
    options,
  );
  return _createOrUpdateDeserialize(result);
}

export function _getSend(
  context: Client,
  resourceGroupName: string,
  firewallName: string,
  options: AiGatewayLogSettingsResourcesGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/aiGatewayLogSettings/default{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      firewallName: firewallName,
      "api%2Dversion": context.apiVersion ?? "2026-11-27-preview",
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
): Promise<AiGatewayLogSettingsResource> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return aiGatewayLogSettingsResourceDeserializer(result.body);
}

/** Get the AI Gateway log settings for a firewall. Returns 200 OK when settings exist, or 404 when no settings exist. */
export async function get(
  context: Client,
  resourceGroupName: string,
  firewallName: string,
  options: AiGatewayLogSettingsResourcesGetOptionalParams = { requestOptions: {} },
): Promise<AiGatewayLogSettingsResource> {
  const result = await _getSend(context, resourceGroupName, firewallName, options);
  return _getDeserialize(result);
}
