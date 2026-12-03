// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { Windows365Context } from "../../api/windows365Context.js";
import {
  listBySubscription,
  listByResourceGroup,
  $delete,
  update,
  createOrUpdate,
  get,
} from "../../api/serviceConnector/operations.js";
import type {
  ServiceConnectorListBySubscriptionOptionalParams,
  ServiceConnectorListByResourceGroupOptionalParams,
  ServiceConnectorDeleteOptionalParams,
  ServiceConnectorUpdateOptionalParams,
  ServiceConnectorCreateOrUpdateOptionalParams,
  ServiceConnectorGetOptionalParams,
} from "../../api/serviceConnector/options.js";
import type { ServiceConnector, ServiceConnectorUpdate } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ServiceConnector operations. */
export interface ServiceConnectorOperations {
  /** List service connector resources by subscription. */
  listBySubscription: (
    options?: ServiceConnectorListBySubscriptionOptionalParams,
  ) => PagedAsyncIterableIterator<ServiceConnector>;
  /** List service connector resources by resource group. */
  listByResourceGroup: (
    resourceGroupName: string,
    options?: ServiceConnectorListByResourceGroupOptionalParams,
  ) => PagedAsyncIterableIterator<ServiceConnector>;
  /** Delete a service connector resource. */
  delete: (
    resourceGroupName: string,
    serviceConnectorName: string,
    options?: ServiceConnectorDeleteOptionalParams,
  ) => Promise<void>;
  /** Update a service connector resource. */
  update: (
    resourceGroupName: string,
    serviceConnectorName: string,
    properties: ServiceConnectorUpdate,
    options?: ServiceConnectorUpdateOptionalParams,
  ) => Promise<ServiceConnector>;
  /** Create or replace a service connector resource. */
  createOrUpdate: (
    resourceGroupName: string,
    serviceConnectorName: string,
    resource: ServiceConnector,
    options?: ServiceConnectorCreateOrUpdateOptionalParams,
  ) => Promise<ServiceConnector>;
  /** Get a service connector resource. */
  get: (
    resourceGroupName: string,
    serviceConnectorName: string,
    options?: ServiceConnectorGetOptionalParams,
  ) => Promise<ServiceConnector>;
}

function _getServiceConnector(context: Windows365Context) {
  return {
    listBySubscription: (options?: ServiceConnectorListBySubscriptionOptionalParams) =>
      listBySubscription(context, options),
    listByResourceGroup: (
      resourceGroupName: string,
      options?: ServiceConnectorListByResourceGroupOptionalParams,
    ) => listByResourceGroup(context, resourceGroupName, options),
    delete: (
      resourceGroupName: string,
      serviceConnectorName: string,
      options?: ServiceConnectorDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, serviceConnectorName, options),
    update: (
      resourceGroupName: string,
      serviceConnectorName: string,
      properties: ServiceConnectorUpdate,
      options?: ServiceConnectorUpdateOptionalParams,
    ) => update(context, resourceGroupName, serviceConnectorName, properties, options),
    createOrUpdate: (
      resourceGroupName: string,
      serviceConnectorName: string,
      resource: ServiceConnector,
      options?: ServiceConnectorCreateOrUpdateOptionalParams,
    ) => createOrUpdate(context, resourceGroupName, serviceConnectorName, resource, options),
    get: (
      resourceGroupName: string,
      serviceConnectorName: string,
      options?: ServiceConnectorGetOptionalParams,
    ) => get(context, resourceGroupName, serviceConnectorName, options),
  };
}

export function _getServiceConnectorOperations(
  context: Windows365Context,
): ServiceConnectorOperations {
  return {
    ..._getServiceConnector(context),
  };
}
