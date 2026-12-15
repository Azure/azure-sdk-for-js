// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { PaloAltoNetworksCloudngfwContext } from "../../api/paloAltoNetworksCloudngfwContext.js";
import {
  listByFirewall,
  $delete,
  createOrUpdate,
  get,
} from "../../api/aiGatewayLogSettingsResources/operations.js";
import type {
  AiGatewayLogSettingsResourcesListByFirewallOptionalParams,
  AiGatewayLogSettingsResourcesDeleteOptionalParams,
  AiGatewayLogSettingsResourcesCreateOrUpdateOptionalParams,
  AiGatewayLogSettingsResourcesGetOptionalParams,
} from "../../api/aiGatewayLogSettingsResources/options.js";
import type { AiGatewayLogSettingsResource } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a AiGatewayLogSettingsResources operations. */
export interface AiGatewayLogSettingsResourcesOperations {
  /** List the AI Gateway log settings under a firewall. The resource is a singleton (name is fixed to 'default'), so the response contains at most one entry. */
  listByFirewall: (
    resourceGroupName: string,
    firewallName: string,
    options?: AiGatewayLogSettingsResourcesListByFirewallOptionalParams,
  ) => PagedAsyncIterableIterator<AiGatewayLogSettingsResource>;
  /** Delete the AI Gateway log settings for a firewall. SYNC — returns 200 on success or 204 when nothing is configured. */
  delete: (
    resourceGroupName: string,
    firewallName: string,
    options?: AiGatewayLogSettingsResourcesDeleteOptionalParams,
  ) => Promise<void>;
  /** Create or update the AI Gateway log settings for a firewall. SYNC — waits for the partner to apply the settings, then returns 201 on create or 200 on update. Failures are returned as an error response. */
  createOrUpdate: (
    resourceGroupName: string,
    firewallName: string,
    resource: AiGatewayLogSettingsResource,
    options?: AiGatewayLogSettingsResourcesCreateOrUpdateOptionalParams,
  ) => Promise<AiGatewayLogSettingsResource>;
  /** Get the AI Gateway log settings for a firewall. Returns 200 OK when settings exist, or 404 when no settings exist. */
  get: (
    resourceGroupName: string,
    firewallName: string,
    options?: AiGatewayLogSettingsResourcesGetOptionalParams,
  ) => Promise<AiGatewayLogSettingsResource>;
}

function _getAiGatewayLogSettingsResources(context: PaloAltoNetworksCloudngfwContext) {
  return {
    listByFirewall: (
      resourceGroupName: string,
      firewallName: string,
      options?: AiGatewayLogSettingsResourcesListByFirewallOptionalParams,
    ) => listByFirewall(context, resourceGroupName, firewallName, options),
    delete: (
      resourceGroupName: string,
      firewallName: string,
      options?: AiGatewayLogSettingsResourcesDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, firewallName, options),
    createOrUpdate: (
      resourceGroupName: string,
      firewallName: string,
      resource: AiGatewayLogSettingsResource,
      options?: AiGatewayLogSettingsResourcesCreateOrUpdateOptionalParams,
    ) => createOrUpdate(context, resourceGroupName, firewallName, resource, options),
    get: (
      resourceGroupName: string,
      firewallName: string,
      options?: AiGatewayLogSettingsResourcesGetOptionalParams,
    ) => get(context, resourceGroupName, firewallName, options),
  };
}

export function _getAiGatewayLogSettingsResourcesOperations(
  context: PaloAltoNetworksCloudngfwContext,
): AiGatewayLogSettingsResourcesOperations {
  return {
    ..._getAiGatewayLogSettingsResources(context),
  };
}
