// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext } from "../../api/sqlManagementContext.js";
import {
  createOrUpdate,
  listByServer,
  get,
} from "../../api/serverProtectionSettings/operations.js";
import type {
  ServerProtectionSettingsCreateOrUpdateOptionalParams,
  ServerProtectionSettingsListByServerOptionalParams,
  ServerProtectionSettingsGetOptionalParams,
} from "../../api/serverProtectionSettings/options.js";
import type {
  ServerProtectionSettingsName,
  ServerProtectionSettings,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { SimplePollerLike } from "../../static-helpers/simplePollerHelpers.js";
import { getSimplePoller } from "../../static-helpers/simplePollerHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a ServerProtectionSettings operations. */
export interface ServerProtectionSettingsOperations {
  /**
   * Updates a server's protection settings. Returns HTTP 200 with the resource
   * if the update has completed, or HTTP 202 with operation metadata and polling
   * headers while it is pending. The same response contract applies to repeated
   * values. Follow
   * Azure-AsyncOperation for operation status: HTTP 200 with status InProgress,
   * Succeeded, Failed, or Canceled and error details on failure. The Location
   * endpoint returns HTTP 202 while pending, HTTP 200 with the complete settings
   * resource on success, or an appropriate HTTP error with the standard error
   * body on failure. Resource GET and LIST return HTTP 200 with the persisted
   * flag while the operation is pending. Requests to disable protection after opt-in are
   * rejected. This proxy resource does not expose provisioningState; update status
   * is available only through the operation polling endpoints.
   */
  createOrUpdate: (
    resourceGroupName: string,
    serverName: string,
    serverProtectionSettingsName: ServerProtectionSettingsName,
    parameters: ServerProtectionSettings,
    options?: ServerProtectionSettingsCreateOrUpdateOptionalParams,
  ) => PollerLike<OperationState<ServerProtectionSettings>, ServerProtectionSettings>;
  /** @deprecated use createOrUpdate instead */
  beginCreateOrUpdate: (
    resourceGroupName: string,
    serverName: string,
    serverProtectionSettingsName: ServerProtectionSettingsName,
    parameters: ServerProtectionSettings,
    options?: ServerProtectionSettingsCreateOrUpdateOptionalParams,
  ) => Promise<
    SimplePollerLike<OperationState<ServerProtectionSettings>, ServerProtectionSettings>
  >;
  /** @deprecated use createOrUpdate instead */
  beginCreateOrUpdateAndWait: (
    resourceGroupName: string,
    serverName: string,
    serverProtectionSettingsName: ServerProtectionSettingsName,
    parameters: ServerProtectionSettings,
    options?: ServerProtectionSettingsCreateOrUpdateOptionalParams,
  ) => Promise<ServerProtectionSettings>;
  /** Lists the logical server's persisted protection settings. The collection contains the default resource. */
  listByServer: (
    resourceGroupName: string,
    serverName: string,
    options?: ServerProtectionSettingsListByServerOptionalParams,
  ) => PagedAsyncIterableIterator<ServerProtectionSettings>;
  /** Gets the logical server's persisted protection settings, independently of pending updates. */
  get: (
    resourceGroupName: string,
    serverName: string,
    serverProtectionSettingsName: ServerProtectionSettingsName,
    options?: ServerProtectionSettingsGetOptionalParams,
  ) => Promise<ServerProtectionSettings>;
}

function _getServerProtectionSettings(context: SqlManagementContext) {
  return {
    createOrUpdate: (
      resourceGroupName: string,
      serverName: string,
      serverProtectionSettingsName: ServerProtectionSettingsName,
      parameters: ServerProtectionSettings,
      options?: ServerProtectionSettingsCreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(
        context,
        resourceGroupName,
        serverName,
        serverProtectionSettingsName,
        parameters,
        options,
      ),
    beginCreateOrUpdate: async (
      resourceGroupName: string,
      serverName: string,
      serverProtectionSettingsName: ServerProtectionSettingsName,
      parameters: ServerProtectionSettings,
      options?: ServerProtectionSettingsCreateOrUpdateOptionalParams,
    ) => {
      const poller = createOrUpdate(
        context,
        resourceGroupName,
        serverName,
        serverProtectionSettingsName,
        parameters,
        options,
      );
      await poller.submitted();
      return getSimplePoller(poller);
    },
    beginCreateOrUpdateAndWait: async (
      resourceGroupName: string,
      serverName: string,
      serverProtectionSettingsName: ServerProtectionSettingsName,
      parameters: ServerProtectionSettings,
      options?: ServerProtectionSettingsCreateOrUpdateOptionalParams,
    ) => {
      return await createOrUpdate(
        context,
        resourceGroupName,
        serverName,
        serverProtectionSettingsName,
        parameters,
        options,
      );
    },
    listByServer: (
      resourceGroupName: string,
      serverName: string,
      options?: ServerProtectionSettingsListByServerOptionalParams,
    ) => listByServer(context, resourceGroupName, serverName, options),
    get: (
      resourceGroupName: string,
      serverName: string,
      serverProtectionSettingsName: ServerProtectionSettingsName,
      options?: ServerProtectionSettingsGetOptionalParams,
    ) => get(context, resourceGroupName, serverName, serverProtectionSettingsName, options),
  };
}

export function _getServerProtectionSettingsOperations(
  context: SqlManagementContext,
): ServerProtectionSettingsOperations {
  return {
    ..._getServerProtectionSettings(context),
  };
}
