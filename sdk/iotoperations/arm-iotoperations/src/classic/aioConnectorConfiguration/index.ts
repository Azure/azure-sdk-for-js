// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext } from "../../api/ioTOperationsContext.js";
import {
  listByAioApplicationDefinitionResource,
  $delete,
  createOrUpdate,
  get,
} from "../../api/aioConnectorConfiguration/operations.js";
import type {
  AioConnectorConfigurationListByAioApplicationDefinitionResourceOptionalParams,
  AioConnectorConfigurationDeleteOptionalParams,
  AioConnectorConfigurationCreateOrUpdateOptionalParams,
  AioConnectorConfigurationGetOptionalParams,
} from "../../api/aioConnectorConfiguration/options.js";
import type {
  AioConnectorConfigurationResource,
  AioConnectorConfigurationResourceCreateOrUpdate,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a AioConnectorConfiguration operations. */
export interface AioConnectorConfigurationOperations {
  /** List AioConnectorConfigurationResource resources by AioApplicationDefinitionResource */
  listByAioApplicationDefinitionResource: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationDefinitionName: string,
    options?: AioConnectorConfigurationListByAioApplicationDefinitionResourceOptionalParams,
  ) => PagedAsyncIterableIterator<AioConnectorConfigurationResource>;
  /** Delete a AioConnectorConfigurationResource */
  delete: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationDefinitionName: string,
    aioConnectorConfigurationName: string,
    options?: AioConnectorConfigurationDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Create a AioConnectorConfigurationResource */
  createOrUpdate: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationDefinitionName: string,
    aioConnectorConfigurationName: string,
    resource: AioConnectorConfigurationResourceCreateOrUpdate,
    options?: AioConnectorConfigurationCreateOrUpdateOptionalParams,
  ) => PollerLike<
    OperationState<AioConnectorConfigurationResource>,
    AioConnectorConfigurationResource
  >;
  /** Get a AioConnectorConfigurationResource */
  get: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationDefinitionName: string,
    aioConnectorConfigurationName: string,
    options?: AioConnectorConfigurationGetOptionalParams,
  ) => Promise<AioConnectorConfigurationResource>;
}

function _getAioConnectorConfiguration(context: IoTOperationsContext) {
  return {
    listByAioApplicationDefinitionResource: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationDefinitionName: string,
      options?: AioConnectorConfigurationListByAioApplicationDefinitionResourceOptionalParams,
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
      aioConnectorConfigurationName: string,
      options?: AioConnectorConfigurationDeleteOptionalParams,
    ) =>
      $delete(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationDefinitionName,
        aioConnectorConfigurationName,
        options,
      ),
    createOrUpdate: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationDefinitionName: string,
      aioConnectorConfigurationName: string,
      resource: AioConnectorConfigurationResourceCreateOrUpdate,
      options?: AioConnectorConfigurationCreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationDefinitionName,
        aioConnectorConfigurationName,
        resource,
        options,
      ),
    get: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationDefinitionName: string,
      aioConnectorConfigurationName: string,
      options?: AioConnectorConfigurationGetOptionalParams,
    ) =>
      get(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationDefinitionName,
        aioConnectorConfigurationName,
        options,
      ),
  };
}

export function _getAioConnectorConfigurationOperations(
  context: IoTOperationsContext,
): AioConnectorConfigurationOperations {
  return {
    ..._getAioConnectorConfiguration(context),
  };
}
