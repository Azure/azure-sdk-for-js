// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { FoundryLocalContext } from "../../api/foundryLocalContext.js";
import {
  listBySubscription,
  listByResourceGroup,
  $delete,
  update,
  createOrUpdate,
  get,
} from "../../api/modelsServices/operations.js";
import type {
  ModelsServicesListBySubscriptionOptionalParams,
  ModelsServicesListByResourceGroupOptionalParams,
  ModelsServicesDeleteOptionalParams,
  ModelsServicesUpdateOptionalParams,
  ModelsServicesCreateOrUpdateOptionalParams,
  ModelsServicesGetOptionalParams,
} from "../../api/modelsServices/options.js";
import type { ModelsService, ModelsServiceUpdate } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a ModelsServices operations. */
export interface ModelsServicesOperations {
  /** List ModelsService resources by subscription ID */
  listBySubscription: (
    options?: ModelsServicesListBySubscriptionOptionalParams,
  ) => PagedAsyncIterableIterator<ModelsService>;
  /** List ModelsService resources by resource group */
  listByResourceGroup: (
    resourceGroupName: string,
    options?: ModelsServicesListByResourceGroupOptionalParams,
  ) => PagedAsyncIterableIterator<ModelsService>;
  /** Delete a ModelsService */
  delete: (
    resourceGroupName: string,
    modelsServiceName: string,
    options?: ModelsServicesDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Update a ModelsService */
  update: (
    resourceGroupName: string,
    modelsServiceName: string,
    properties: ModelsServiceUpdate,
    options?: ModelsServicesUpdateOptionalParams,
  ) => PollerLike<OperationState<ModelsService>, ModelsService>;
  /** Create a ModelsService */
  createOrUpdate: (
    resourceGroupName: string,
    modelsServiceName: string,
    resource: ModelsService,
    options?: ModelsServicesCreateOrUpdateOptionalParams,
  ) => PollerLike<OperationState<ModelsService>, ModelsService>;
  /** Get a ModelsService */
  get: (
    resourceGroupName: string,
    modelsServiceName: string,
    options?: ModelsServicesGetOptionalParams,
  ) => Promise<ModelsService>;
}

function _getModelsServices(context: FoundryLocalContext) {
  return {
    listBySubscription: (options?: ModelsServicesListBySubscriptionOptionalParams) =>
      listBySubscription(context, options),
    listByResourceGroup: (
      resourceGroupName: string,
      options?: ModelsServicesListByResourceGroupOptionalParams,
    ) => listByResourceGroup(context, resourceGroupName, options),
    delete: (
      resourceGroupName: string,
      modelsServiceName: string,
      options?: ModelsServicesDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, modelsServiceName, options),
    update: (
      resourceGroupName: string,
      modelsServiceName: string,
      properties: ModelsServiceUpdate,
      options?: ModelsServicesUpdateOptionalParams,
    ) => update(context, resourceGroupName, modelsServiceName, properties, options),
    createOrUpdate: (
      resourceGroupName: string,
      modelsServiceName: string,
      resource: ModelsService,
      options?: ModelsServicesCreateOrUpdateOptionalParams,
    ) => createOrUpdate(context, resourceGroupName, modelsServiceName, resource, options),
    get: (
      resourceGroupName: string,
      modelsServiceName: string,
      options?: ModelsServicesGetOptionalParams,
    ) => get(context, resourceGroupName, modelsServiceName, options),
  };
}

export function _getModelsServicesOperations(
  context: FoundryLocalContext,
): ModelsServicesOperations {
  return {
    ..._getModelsServices(context),
  };
}
