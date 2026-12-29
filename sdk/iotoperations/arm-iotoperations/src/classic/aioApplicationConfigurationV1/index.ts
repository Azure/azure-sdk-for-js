// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext } from "../../api/ioTOperationsContext.js";
import {
  listByAioApplicationProfileResource,
  $delete,
  createOrUpdate,
  get,
} from "../../api/aioApplicationConfigurationV1/operations.js";
import type {
  AioApplicationConfigurationV1ListByAioApplicationProfileResourceOptionalParams,
  AioApplicationConfigurationV1DeleteOptionalParams,
  AioApplicationConfigurationV1CreateOrUpdateOptionalParams,
  AioApplicationConfigurationV1GetOptionalParams,
} from "../../api/aioApplicationConfigurationV1/options.js";
import type {
  AioApplicationConfigurationV1Resource,
  AioApplicationConfigurationV1ResourceCreateOrUpdate,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a AioApplicationConfigurationV1 operations. */
export interface AioApplicationConfigurationV1Operations {
  /** List AioApplicationConfigurationV1Resource resources by AioApplicationProfileResource */
  listByAioApplicationProfileResource: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationProfileName: string,
    options?: AioApplicationConfigurationV1ListByAioApplicationProfileResourceOptionalParams,
  ) => PagedAsyncIterableIterator<AioApplicationConfigurationV1Resource>;
  /** Delete a AioApplicationConfigurationV1Resource */
  delete: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationProfileName: string,
    aioApplicationConfigurationName: string,
    options?: AioApplicationConfigurationV1DeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Create a AioApplicationConfigurationV1Resource */
  createOrUpdate: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationProfileName: string,
    aioApplicationConfigurationName: string,
    resource: AioApplicationConfigurationV1ResourceCreateOrUpdate,
    options?: AioApplicationConfigurationV1CreateOrUpdateOptionalParams,
  ) => PollerLike<
    OperationState<AioApplicationConfigurationV1Resource>,
    AioApplicationConfigurationV1Resource
  >;
  /** Get a AioApplicationConfigurationV1Resource */
  get: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationProfileName: string,
    aioApplicationConfigurationName: string,
    options?: AioApplicationConfigurationV1GetOptionalParams,
  ) => Promise<AioApplicationConfigurationV1Resource>;
}

function _getAioApplicationConfigurationV1(context: IoTOperationsContext) {
  return {
    listByAioApplicationProfileResource: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationProfileName: string,
      options?: AioApplicationConfigurationV1ListByAioApplicationProfileResourceOptionalParams,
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
      aioApplicationConfigurationName: string,
      options?: AioApplicationConfigurationV1DeleteOptionalParams,
    ) =>
      $delete(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationProfileName,
        aioApplicationConfigurationName,
        options,
      ),
    createOrUpdate: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationProfileName: string,
      aioApplicationConfigurationName: string,
      resource: AioApplicationConfigurationV1ResourceCreateOrUpdate,
      options?: AioApplicationConfigurationV1CreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationProfileName,
        aioApplicationConfigurationName,
        resource,
        options,
      ),
    get: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationProfileName: string,
      aioApplicationConfigurationName: string,
      options?: AioApplicationConfigurationV1GetOptionalParams,
    ) =>
      get(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationProfileName,
        aioApplicationConfigurationName,
        options,
      ),
  };
}

export function _getAioApplicationConfigurationV1Operations(
  context: IoTOperationsContext,
): AioApplicationConfigurationV1Operations {
  return {
    ..._getAioApplicationConfigurationV1(context),
  };
}
