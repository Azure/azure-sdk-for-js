// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AzureStackHCIContext } from "../../api/azureStackHCIContext.js";
import {
  $delete,
  update,
  createOrUpdate,
  listByClusters,
  get,
} from "../../api/capacitySettings/operations.js";
import type {
  CapacitySettingsDeleteOptionalParams,
  CapacitySettingsUpdateOptionalParams,
  CapacitySettingsCreateOrUpdateOptionalParams,
  CapacitySettingsListByClustersOptionalParams,
  CapacitySettingsGetOptionalParams,
} from "../../api/capacitySettings/options.js";
import type { CapacitySetting, CapacitySettingPatch } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { SimplePollerLike } from "../../static-helpers/simplePollerHelpers.js";
import { getSimplePoller } from "../../static-helpers/simplePollerHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a CapacitySettings operations. */
export interface CapacitySettingsOperations {
  /** Delete the Capacity Settings singleton for a cluster. */
  delete: (
    resourceGroupName: string,
    clusterName: string,
    capacitySettingsName: string,
    options?: CapacitySettingsDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** @deprecated use delete instead */
  beginDelete: (
    resourceGroupName: string,
    clusterName: string,
    capacitySettingsName: string,
    options?: CapacitySettingsDeleteOptionalParams,
  ) => Promise<SimplePollerLike<OperationState<void>, void>>;
  /** @deprecated use delete instead */
  beginDeleteAndWait: (
    resourceGroupName: string,
    clusterName: string,
    capacitySettingsName: string,
    options?: CapacitySettingsDeleteOptionalParams,
  ) => Promise<void>;
  /**
   * Update the applied capacity policy on the Capacity Settings singleton (Day N
   * edits). Only `appliedPolicy` fields are updatable; reported capacity and
   * provisioning state remain service-owned.
   */
  update: (
    resourceGroupName: string,
    clusterName: string,
    capacitySettingsName: string,
    properties: CapacitySettingPatch,
    options?: CapacitySettingsUpdateOptionalParams,
  ) => Promise<CapacitySetting>;
  /**
   * Create or update the Capacity Settings singleton for a cluster. Only
   * `appliedPolicy` fields are client-settable; reported capacity and provisioning
   * state remain service-owned.
   */
  createOrUpdate: (
    resourceGroupName: string,
    clusterName: string,
    capacitySettingsName: string,
    resource: CapacitySetting,
    options?: CapacitySettingsCreateOrUpdateOptionalParams,
  ) => PollerLike<OperationState<CapacitySetting>, CapacitySetting>;
  /** @deprecated use createOrUpdate instead */
  beginCreateOrUpdate: (
    resourceGroupName: string,
    clusterName: string,
    capacitySettingsName: string,
    resource: CapacitySetting,
    options?: CapacitySettingsCreateOrUpdateOptionalParams,
  ) => Promise<SimplePollerLike<OperationState<CapacitySetting>, CapacitySetting>>;
  /** @deprecated use createOrUpdate instead */
  beginCreateOrUpdateAndWait: (
    resourceGroupName: string,
    clusterName: string,
    capacitySettingsName: string,
    resource: CapacitySetting,
    options?: CapacitySettingsCreateOrUpdateOptionalParams,
  ) => Promise<CapacitySetting>;
  /**
   * List the Capacity Settings singletons under a cluster. The collection contains the
   * single `default` resource.
   */
  listByClusters: (
    resourceGroupName: string,
    clusterName: string,
    options?: CapacitySettingsListByClustersOptionalParams,
  ) => PagedAsyncIterableIterator<CapacitySetting>;
  /** Get the Capacity Settings singleton for a cluster. */
  get: (
    resourceGroupName: string,
    clusterName: string,
    capacitySettingsName: string,
    options?: CapacitySettingsGetOptionalParams,
  ) => Promise<CapacitySetting>;
}

function _getCapacitySettings(context: AzureStackHCIContext) {
  return {
    delete: (
      resourceGroupName: string,
      clusterName: string,
      capacitySettingsName: string,
      options?: CapacitySettingsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, clusterName, capacitySettingsName, options),
    beginDelete: async (
      resourceGroupName: string,
      clusterName: string,
      capacitySettingsName: string,
      options?: CapacitySettingsDeleteOptionalParams,
    ) => {
      const poller = $delete(
        context,
        resourceGroupName,
        clusterName,
        capacitySettingsName,
        options,
      );
      await poller.submitted();
      return getSimplePoller(poller);
    },
    beginDeleteAndWait: async (
      resourceGroupName: string,
      clusterName: string,
      capacitySettingsName: string,
      options?: CapacitySettingsDeleteOptionalParams,
    ) => {
      return await $delete(context, resourceGroupName, clusterName, capacitySettingsName, options);
    },
    update: (
      resourceGroupName: string,
      clusterName: string,
      capacitySettingsName: string,
      properties: CapacitySettingPatch,
      options?: CapacitySettingsUpdateOptionalParams,
    ) => update(context, resourceGroupName, clusterName, capacitySettingsName, properties, options),
    createOrUpdate: (
      resourceGroupName: string,
      clusterName: string,
      capacitySettingsName: string,
      resource: CapacitySetting,
      options?: CapacitySettingsCreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(
        context,
        resourceGroupName,
        clusterName,
        capacitySettingsName,
        resource,
        options,
      ),
    beginCreateOrUpdate: async (
      resourceGroupName: string,
      clusterName: string,
      capacitySettingsName: string,
      resource: CapacitySetting,
      options?: CapacitySettingsCreateOrUpdateOptionalParams,
    ) => {
      const poller = createOrUpdate(
        context,
        resourceGroupName,
        clusterName,
        capacitySettingsName,
        resource,
        options,
      );
      await poller.submitted();
      return getSimplePoller(poller);
    },
    beginCreateOrUpdateAndWait: async (
      resourceGroupName: string,
      clusterName: string,
      capacitySettingsName: string,
      resource: CapacitySetting,
      options?: CapacitySettingsCreateOrUpdateOptionalParams,
    ) => {
      return await createOrUpdate(
        context,
        resourceGroupName,
        clusterName,
        capacitySettingsName,
        resource,
        options,
      );
    },
    listByClusters: (
      resourceGroupName: string,
      clusterName: string,
      options?: CapacitySettingsListByClustersOptionalParams,
    ) => listByClusters(context, resourceGroupName, clusterName, options),
    get: (
      resourceGroupName: string,
      clusterName: string,
      capacitySettingsName: string,
      options?: CapacitySettingsGetOptionalParams,
    ) => get(context, resourceGroupName, clusterName, capacitySettingsName, options),
  };
}

export function _getCapacitySettingsOperations(
  context: AzureStackHCIContext,
): CapacitySettingsOperations {
  return {
    ..._getCapacitySettings(context),
  };
}
