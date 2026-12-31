// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MissionContext } from "../../api/missionContext.js";
import {
  listBySubscription,
  listByResourceGroup,
  $delete,
  update,
  createOrUpdate,
  get,
} from "../../api/serviceCatalog/operations.js";
import type {
  ServiceCatalogListBySubscriptionOptionalParams,
  ServiceCatalogListByResourceGroupOptionalParams,
  ServiceCatalogDeleteOptionalParams,
  ServiceCatalogUpdateOptionalParams,
  ServiceCatalogCreateOrUpdateOptionalParams,
  ServiceCatalogGetOptionalParams,
} from "../../api/serviceCatalog/options.js";
import type { ServiceCatalogResource, ServiceCatalogPatchModel } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a ServiceCatalog operations. */
export interface ServiceCatalogOperations {
  /** List ServiceCatalogResource resources by subscription ID */
  listBySubscription: (
    options?: ServiceCatalogListBySubscriptionOptionalParams,
  ) => PagedAsyncIterableIterator<ServiceCatalogResource>;
  /** List ServiceCatalogResource resources by resource group */
  listByResourceGroup: (
    resourceGroupName: string,
    options?: ServiceCatalogListByResourceGroupOptionalParams,
  ) => PagedAsyncIterableIterator<ServiceCatalogResource>;
  /** Delete a ServiceCatalogResource */
  delete: (
    resourceGroupName: string,
    serviceCatalogName: string,
    options?: ServiceCatalogDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Update a ServiceCatalogResource */
  update: (
    resourceGroupName: string,
    serviceCatalogName: string,
    properties: ServiceCatalogPatchModel,
    options?: ServiceCatalogUpdateOptionalParams,
  ) => PollerLike<OperationState<ServiceCatalogResource>, ServiceCatalogResource>;
  /** Create a ServiceCatalogResource */
  createOrUpdate: (
    resourceGroupName: string,
    serviceCatalogName: string,
    resource: ServiceCatalogResource,
    options?: ServiceCatalogCreateOrUpdateOptionalParams,
  ) => PollerLike<OperationState<ServiceCatalogResource>, ServiceCatalogResource>;
  /** Get a ServiceCatalogResource */
  get: (
    resourceGroupName: string,
    serviceCatalogName: string,
    options?: ServiceCatalogGetOptionalParams,
  ) => Promise<ServiceCatalogResource>;
}

function _getServiceCatalog(context: MissionContext) {
  return {
    listBySubscription: (options?: ServiceCatalogListBySubscriptionOptionalParams) =>
      listBySubscription(context, options),
    listByResourceGroup: (
      resourceGroupName: string,
      options?: ServiceCatalogListByResourceGroupOptionalParams,
    ) => listByResourceGroup(context, resourceGroupName, options),
    delete: (
      resourceGroupName: string,
      serviceCatalogName: string,
      options?: ServiceCatalogDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, serviceCatalogName, options),
    update: (
      resourceGroupName: string,
      serviceCatalogName: string,
      properties: ServiceCatalogPatchModel,
      options?: ServiceCatalogUpdateOptionalParams,
    ) => update(context, resourceGroupName, serviceCatalogName, properties, options),
    createOrUpdate: (
      resourceGroupName: string,
      serviceCatalogName: string,
      resource: ServiceCatalogResource,
      options?: ServiceCatalogCreateOrUpdateOptionalParams,
    ) => createOrUpdate(context, resourceGroupName, serviceCatalogName, resource, options),
    get: (
      resourceGroupName: string,
      serviceCatalogName: string,
      options?: ServiceCatalogGetOptionalParams,
    ) => get(context, resourceGroupName, serviceCatalogName, options),
  };
}

export function _getServiceCatalogOperations(context: MissionContext): ServiceCatalogOperations {
  return {
    ..._getServiceCatalog(context),
  };
}
