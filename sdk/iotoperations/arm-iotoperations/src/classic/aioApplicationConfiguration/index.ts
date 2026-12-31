// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext } from "../../api/ioTOperationsContext.js";
import {
  listByAioApplicationDefinitionResource,
  $delete,
  createOrUpdate,
  get,
} from "../../api/aioApplicationConfiguration/operations.js";
import type {
  AioApplicationConfigurationListByAioApplicationDefinitionResourceOptionalParams,
  AioApplicationConfigurationDeleteOptionalParams,
  AioApplicationConfigurationCreateOrUpdateOptionalParams,
  AioApplicationConfigurationGetOptionalParams,
} from "../../api/aioApplicationConfiguration/options.js";
import type {
  AioApplicationConfigurationResource,
  AioApplicationConfigurationResourceCreateOrUpdate,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a AioApplicationConfiguration operations. */
export interface AioApplicationConfigurationOperations {
  /** List AioApplicationConfigurationResource resources by AioApplicationDefinitionResource */
  listByAioApplicationDefinitionResource: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationDefinitionName: string,
    options?: AioApplicationConfigurationListByAioApplicationDefinitionResourceOptionalParams,
  ) => PagedAsyncIterableIterator<AioApplicationConfigurationResource>;
  /** Delete a AioApplicationConfigurationResource */
  delete: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationDefinitionName: string,
    aioApplicationConfigurationName: string,
    options?: AioApplicationConfigurationDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Create a AioApplicationConfigurationResource */
  createOrUpdate: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationDefinitionName: string,
    aioApplicationConfigurationName: string,
    resource: AioApplicationConfigurationResourceCreateOrUpdate,
    options?: AioApplicationConfigurationCreateOrUpdateOptionalParams,
  ) => PollerLike<
    OperationState<AioApplicationConfigurationResource>,
    AioApplicationConfigurationResource
  >;
  /** Get a AioApplicationConfigurationResource */
  get: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationDefinitionName: string,
    aioApplicationConfigurationName: string,
    options?: AioApplicationConfigurationGetOptionalParams,
  ) => Promise<AioApplicationConfigurationResource>;
}

function _getAioApplicationConfiguration(context: IoTOperationsContext) {
  return {
    listByAioApplicationDefinitionResource: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationDefinitionName: string,
      options?: AioApplicationConfigurationListByAioApplicationDefinitionResourceOptionalParams,
    ) =>
      listByAioApplicationDefinitionResource(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationDefinitionName,
        options,
      ),
    delete: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationDefinitionName: string,
      aioApplicationConfigurationName: string,
      options?: AioApplicationConfigurationDeleteOptionalParams,
    ) =>
      $delete(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationDefinitionName,
        aioApplicationConfigurationName,
        options,
      ),
    createOrUpdate: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationDefinitionName: string,
      aioApplicationConfigurationName: string,
      resource: AioApplicationConfigurationResourceCreateOrUpdate,
      options?: AioApplicationConfigurationCreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationDefinitionName,
        aioApplicationConfigurationName,
        resource,
        options,
      ),
    get: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationDefinitionName: string,
      aioApplicationConfigurationName: string,
      options?: AioApplicationConfigurationGetOptionalParams,
    ) =>
      get(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationDefinitionName,
        aioApplicationConfigurationName,
        options,
      ),
  };
}

export function _getAioApplicationConfigurationOperations(
  context: IoTOperationsContext,
): AioApplicationConfigurationOperations {
  return {
    ..._getAioApplicationConfiguration(context),
  };
}
