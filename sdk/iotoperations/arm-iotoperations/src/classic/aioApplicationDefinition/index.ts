// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext } from "../../api/ioTOperationsContext.js";
import {
  listByInstanceResource,
  $delete,
  createOrUpdate,
  get,
} from "../../api/aioApplicationDefinition/operations.js";
import type {
  AioApplicationDefinitionListByInstanceResourceOptionalParams,
  AioApplicationDefinitionDeleteOptionalParams,
  AioApplicationDefinitionCreateOrUpdateOptionalParams,
  AioApplicationDefinitionGetOptionalParams,
} from "../../api/aioApplicationDefinition/options.js";
import type {
  AioApplicationDefinitionResource,
  AioApplicationDefinitionResourceCreateOrUpdate,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a AioApplicationDefinition operations. */
export interface AioApplicationDefinitionOperations {
  /** List AioApplicationDefinitionResource resources by InstanceResource */
  listByInstanceResource: (
    resourceGroupName: string,
    instanceName: string,
    options?: AioApplicationDefinitionListByInstanceResourceOptionalParams,
  ) => PagedAsyncIterableIterator<AioApplicationDefinitionResource>;
  /** Delete a AioApplicationDefinitionResource */
  delete: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationDefinitionName: string,
    options?: AioApplicationDefinitionDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Create a AioApplicationDefinitionResource */
  createOrUpdate: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationDefinitionName: string,
    resource: AioApplicationDefinitionResourceCreateOrUpdate,
    options?: AioApplicationDefinitionCreateOrUpdateOptionalParams,
  ) => PollerLike<
    OperationState<AioApplicationDefinitionResource>,
    AioApplicationDefinitionResource
  >;
  /** Get a AioApplicationDefinitionResource */
  get: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationDefinitionName: string,
    options?: AioApplicationDefinitionGetOptionalParams,
  ) => Promise<AioApplicationDefinitionResource>;
}

function _getAioApplicationDefinition(context: IoTOperationsContext) {
  return {
    listByInstanceResource: (
      resourceGroupName: string,
      instanceName: string,
      options?: AioApplicationDefinitionListByInstanceResourceOptionalParams,
    ) => listByInstanceResource(context, resourceGroupName, instanceName, options),
    delete: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationDefinitionName: string,
      options?: AioApplicationDefinitionDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, instanceName, aioApplicationDefinitionName, options),
    createOrUpdate: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationDefinitionName: string,
      resource: AioApplicationDefinitionResourceCreateOrUpdate,
      options?: AioApplicationDefinitionCreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationDefinitionName,
        resource,
        options,
      ),
    get: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationDefinitionName: string,
      options?: AioApplicationDefinitionGetOptionalParams,
    ) => get(context, resourceGroupName, instanceName, aioApplicationDefinitionName, options),
  };
}

export function _getAioApplicationDefinitionOperations(
  context: IoTOperationsContext,
): AioApplicationDefinitionOperations {
  return {
    ..._getAioApplicationDefinition(context),
  };
}
