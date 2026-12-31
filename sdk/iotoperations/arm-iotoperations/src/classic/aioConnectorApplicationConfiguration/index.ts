// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext } from "../../api/ioTOperationsContext.js";
import {
  listByAioApplicationProfileResource,
  $delete,
  createOrUpdate,
  get,
} from "../../api/aioConnectorApplicationConfiguration/operations.js";
import type {
  AioConnectorApplicationConfigurationListByAioApplicationProfileResourceOptionalParams,
  AioConnectorApplicationConfigurationDeleteOptionalParams,
  AioConnectorApplicationConfigurationCreateOrUpdateOptionalParams,
  AioConnectorApplicationConfigurationGetOptionalParams,
} from "../../api/aioConnectorApplicationConfiguration/options.js";
import type {
  AioConnectorApplicationConfigurationResource,
  AioConnectorApplicationConfigurationResourceCreateOrUpdate,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a AioConnectorApplicationConfiguration operations. */
export interface AioConnectorApplicationConfigurationOperations {
  /** List AioConnectorApplicationConfigurationResource resources by AioApplicationProfileResource */
  listByAioApplicationProfileResource: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationProfileName: string,
    options?: AioConnectorApplicationConfigurationListByAioApplicationProfileResourceOptionalParams,
  ) => PagedAsyncIterableIterator<AioConnectorApplicationConfigurationResource>;
  /** Delete a AioConnectorApplicationConfigurationResource */
  delete: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationProfileName: string,
    aioConnectorApplicationConfigurationName: string,
    options?: AioConnectorApplicationConfigurationDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Create a AioConnectorApplicationConfigurationResource */
  createOrUpdate: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationProfileName: string,
    aioConnectorApplicationConfigurationName: string,
    resource: AioConnectorApplicationConfigurationResourceCreateOrUpdate,
    options?: AioConnectorApplicationConfigurationCreateOrUpdateOptionalParams,
  ) => PollerLike<
    OperationState<AioConnectorApplicationConfigurationResource>,
    AioConnectorApplicationConfigurationResource
  >;
  /** Get a AioConnectorApplicationConfigurationResource */
  get: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationProfileName: string,
    aioConnectorApplicationConfigurationName: string,
    options?: AioConnectorApplicationConfigurationGetOptionalParams,
  ) => Promise<AioConnectorApplicationConfigurationResource>;
}

function _getAioConnectorApplicationConfiguration(context: IoTOperationsContext) {
  return {
    listByAioApplicationProfileResource: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationProfileName: string,
      options?: AioConnectorApplicationConfigurationListByAioApplicationProfileResourceOptionalParams,
    ) =>
      listByAioApplicationProfileResource(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationProfileName,
        options,
      ),
    delete: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationProfileName: string,
      aioConnectorApplicationConfigurationName: string,
      options?: AioConnectorApplicationConfigurationDeleteOptionalParams,
    ) =>
      $delete(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationProfileName,
        aioConnectorApplicationConfigurationName,
        options,
      ),
    createOrUpdate: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationProfileName: string,
      aioConnectorApplicationConfigurationName: string,
      resource: AioConnectorApplicationConfigurationResourceCreateOrUpdate,
      options?: AioConnectorApplicationConfigurationCreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationProfileName,
        aioConnectorApplicationConfigurationName,
        resource,
        options,
      ),
    get: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationProfileName: string,
      aioConnectorApplicationConfigurationName: string,
      options?: AioConnectorApplicationConfigurationGetOptionalParams,
    ) =>
      get(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationProfileName,
        aioConnectorApplicationConfigurationName,
        options,
      ),
  };
}

export function _getAioConnectorApplicationConfigurationOperations(
  context: IoTOperationsContext,
): AioConnectorApplicationConfigurationOperations {
  return {
    ..._getAioConnectorApplicationConfiguration(context),
  };
}
