// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext } from "../../api/sqlManagementContext.js";
import {
  createOrUpdate,
  listByManagedInstance,
  get,
} from "../../api/managedInstanceServerProtectionSettings/operations.js";
import type {
  ManagedInstanceServerProtectionSettingsCreateOrUpdateOptionalParams,
  ManagedInstanceServerProtectionSettingsListByManagedInstanceOptionalParams,
  ManagedInstanceServerProtectionSettingsGetOptionalParams,
} from "../../api/managedInstanceServerProtectionSettings/options.js";
import type {
  ManagedInstanceServerProtectionSettings,
  ServerProtectionSettingsName,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { SimplePollerLike } from "../../static-helpers/simplePollerHelpers.js";
import { getSimplePoller } from "../../static-helpers/simplePollerHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a ManagedInstanceServerProtectionSettings operations. */
export interface ManagedInstanceServerProtectionSettingsOperations {
  /**
   * Updates managed instance server protection setting. Returns HTTP 202 with
   * operation metadata and polling headers while the update is in progress,
   * or HTTP 200 with the resource when the update has completed.
   */
  createOrUpdate: (
    resourceGroupName: string,
    managedInstanceName: string,
    serverProtectionSettingsName: ServerProtectionSettingsName,
    parameters: ManagedInstanceServerProtectionSettings,
    options?: ManagedInstanceServerProtectionSettingsCreateOrUpdateOptionalParams,
  ) => PollerLike<
    OperationState<ManagedInstanceServerProtectionSettings>,
    ManagedInstanceServerProtectionSettings
  >;
  /** @deprecated use createOrUpdate instead */
  beginCreateOrUpdate: (
    resourceGroupName: string,
    managedInstanceName: string,
    serverProtectionSettingsName: ServerProtectionSettingsName,
    parameters: ManagedInstanceServerProtectionSettings,
    options?: ManagedInstanceServerProtectionSettingsCreateOrUpdateOptionalParams,
  ) => Promise<
    SimplePollerLike<
      OperationState<ManagedInstanceServerProtectionSettings>,
      ManagedInstanceServerProtectionSettings
    >
  >;
  /** @deprecated use createOrUpdate instead */
  beginCreateOrUpdateAndWait: (
    resourceGroupName: string,
    managedInstanceName: string,
    serverProtectionSettingsName: ServerProtectionSettingsName,
    parameters: ManagedInstanceServerProtectionSettings,
    options?: ManagedInstanceServerProtectionSettingsCreateOrUpdateOptionalParams,
  ) => Promise<ManagedInstanceServerProtectionSettings>;
  /** Lists the managed instance's server protection settings. The collection contains the default resource. */
  listByManagedInstance: (
    resourceGroupName: string,
    managedInstanceName: string,
    options?: ManagedInstanceServerProtectionSettingsListByManagedInstanceOptionalParams,
  ) => PagedAsyncIterableIterator<ManagedInstanceServerProtectionSettings>;
  /** Gets a managed instance's server protection settings. */
  get: (
    resourceGroupName: string,
    managedInstanceName: string,
    serverProtectionSettingsName: ServerProtectionSettingsName,
    options?: ManagedInstanceServerProtectionSettingsGetOptionalParams,
  ) => Promise<ManagedInstanceServerProtectionSettings>;
}

function _getManagedInstanceServerProtectionSettings(context: SqlManagementContext) {
  return {
    createOrUpdate: (
      resourceGroupName: string,
      managedInstanceName: string,
      serverProtectionSettingsName: ServerProtectionSettingsName,
      parameters: ManagedInstanceServerProtectionSettings,
      options?: ManagedInstanceServerProtectionSettingsCreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(
        context,
        resourceGroupName,
        managedInstanceName,
        serverProtectionSettingsName,
        parameters,
        options,
      ),
    beginCreateOrUpdate: async (
      resourceGroupName: string,
      managedInstanceName: string,
      serverProtectionSettingsName: ServerProtectionSettingsName,
      parameters: ManagedInstanceServerProtectionSettings,
      options?: ManagedInstanceServerProtectionSettingsCreateOrUpdateOptionalParams,
    ) => {
      const poller = createOrUpdate(
        context,
        resourceGroupName,
        managedInstanceName,
        serverProtectionSettingsName,
        parameters,
        options,
      );
      await poller.submitted();
      return getSimplePoller(poller);
    },
    beginCreateOrUpdateAndWait: async (
      resourceGroupName: string,
      managedInstanceName: string,
      serverProtectionSettingsName: ServerProtectionSettingsName,
      parameters: ManagedInstanceServerProtectionSettings,
      options?: ManagedInstanceServerProtectionSettingsCreateOrUpdateOptionalParams,
    ) => {
      return await createOrUpdate(
        context,
        resourceGroupName,
        managedInstanceName,
        serverProtectionSettingsName,
        parameters,
        options,
      );
    },
    listByManagedInstance: (
      resourceGroupName: string,
      managedInstanceName: string,
      options?: ManagedInstanceServerProtectionSettingsListByManagedInstanceOptionalParams,
    ) => listByManagedInstance(context, resourceGroupName, managedInstanceName, options),
    get: (
      resourceGroupName: string,
      managedInstanceName: string,
      serverProtectionSettingsName: ServerProtectionSettingsName,
      options?: ManagedInstanceServerProtectionSettingsGetOptionalParams,
    ) =>
      get(context, resourceGroupName, managedInstanceName, serverProtectionSettingsName, options),
  };
}

export function _getManagedInstanceServerProtectionSettingsOperations(
  context: SqlManagementContext,
): ManagedInstanceServerProtectionSettingsOperations {
  return {
    ..._getManagedInstanceServerProtectionSettings(context),
  };
}
