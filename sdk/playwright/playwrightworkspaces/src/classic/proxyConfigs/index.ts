// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PlaywrightContext } from "../../api/playwrightContext.js";
import {
  list,
  deleteProxyConfig,
  get,
  update,
  createOrReplace,
} from "../../api/proxyConfigs/operations.js";
import {
  ProxyConfigsListOptionalParams,
  ProxyConfigsDeleteOptionalParams,
  ProxyConfigsGetOptionalParams,
  ProxyConfigsUpdateOptionalParams,
  ProxyConfigsCreateOrReplaceOptionalParams,
} from "../../api/proxyConfigs/options.js";
import { ProxyConfig } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ProxyConfigs operations. */
export interface ProxyConfigsOperations {
  /** Lists saved proxy configurations. Supports query parameters like top, skip, and filter. Default page size is 10. Use nextLink in response to fetch additional results. */
  list: (
    workspaceId: string,
    options?: ProxyConfigsListOptionalParams,
  ) => PagedAsyncIterableIterator<ProxyConfig>;
  /** Deletes a proxy configuration. */
  deleteProxyConfig: (
    workspaceId: string,
    proxyConfigId: string,
    options?: ProxyConfigsDeleteOptionalParams,
  ) => Promise<void>;
  /** Gets a saved proxy configuration. */
  get: (
    workspaceId: string,
    proxyConfigId: string,
    options?: ProxyConfigsGetOptionalParams,
  ) => Promise<ProxyConfig>;
  /** Updates an existing proxy configuration and returns it. */
  update: (
    workspaceId: string,
    proxyConfigId: string,
    resource: ProxyConfig,
    options?: ProxyConfigsUpdateOptionalParams,
  ) => Promise<ProxyConfig>;
  /** Creates or replaces a proxy configuration and returns it. */
  createOrReplace: (
    workspaceId: string,
    proxyConfigId: string,
    resource: ProxyConfig,
    options?: ProxyConfigsCreateOrReplaceOptionalParams,
  ) => Promise<ProxyConfig>;
}

function _getProxyConfigs(context: PlaywrightContext) {
  return {
    list: (workspaceId: string, options?: ProxyConfigsListOptionalParams) =>
      list(context, workspaceId, options),
    deleteProxyConfig: (
      workspaceId: string,
      proxyConfigId: string,
      options?: ProxyConfigsDeleteOptionalParams,
    ) => deleteProxyConfig(context, workspaceId, proxyConfigId, options),
    get: (workspaceId: string, proxyConfigId: string, options?: ProxyConfigsGetOptionalParams) =>
      get(context, workspaceId, proxyConfigId, options),
    update: (
      workspaceId: string,
      proxyConfigId: string,
      resource: ProxyConfig,
      options?: ProxyConfigsUpdateOptionalParams,
    ) => update(context, workspaceId, proxyConfigId, resource, options),
    createOrReplace: (
      workspaceId: string,
      proxyConfigId: string,
      resource: ProxyConfig,
      options?: ProxyConfigsCreateOrReplaceOptionalParams,
    ) => createOrReplace(context, workspaceId, proxyConfigId, resource, options),
  };
}

export function _getProxyConfigsOperations(context: PlaywrightContext): ProxyConfigsOperations {
  return {
    ..._getProxyConfigs(context),
  };
}
