// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext } from "../../api/ioTOperationsContext.js";
import {
  listByInstanceResource,
  $delete,
  createOrUpdate,
  get,
} from "../../api/aioApplicationProfile/operations.js";
import type {
  AioApplicationProfileListByInstanceResourceOptionalParams,
  AioApplicationProfileDeleteOptionalParams,
  AioApplicationProfileCreateOrUpdateOptionalParams,
  AioApplicationProfileGetOptionalParams,
} from "../../api/aioApplicationProfile/options.js";
import type {
  AioApplicationProfileResource,
  AioApplicationProfileResourceCreateOrUpdate,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a AioApplicationProfile operations. */
export interface AioApplicationProfileOperations {
  /** List AioApplicationProfileResource resources by InstanceResource */
  listByInstanceResource: (
    resourceGroupName: string,
    instanceName: string,
    options?: AioApplicationProfileListByInstanceResourceOptionalParams,
  ) => PagedAsyncIterableIterator<AioApplicationProfileResource>;
  /** Delete a AioApplicationProfileResource */
  delete: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationProfileName: string,
    options?: AioApplicationProfileDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Create a AioApplicationProfileResource */
  createOrUpdate: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationProfileName: string,
    resource: AioApplicationProfileResourceCreateOrUpdate,
    options?: AioApplicationProfileCreateOrUpdateOptionalParams,
  ) => PollerLike<OperationState<AioApplicationProfileResource>, AioApplicationProfileResource>;
  /** Get a AioApplicationProfileResource */
  get: (
    resourceGroupName: string,
    instanceName: string,
    aioApplicationProfileName: string,
    options?: AioApplicationProfileGetOptionalParams,
  ) => Promise<AioApplicationProfileResource>;
}

function _getAioApplicationProfile(context: IoTOperationsContext) {
  return {
    listByInstanceResource: (
      resourceGroupName: string,
      instanceName: string,
      options?: AioApplicationProfileListByInstanceResourceOptionalParams,
    ) => listByInstanceResource(context, resourceGroupName, instanceName, options),
    delete: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationProfileName: string,
      options?: AioApplicationProfileDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, instanceName, aioApplicationProfileName, options),
    createOrUpdate: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationProfileName: string,
      resource: AioApplicationProfileResourceCreateOrUpdate,
      options?: AioApplicationProfileCreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(
        context,
        resourceGroupName,
        instanceName,
        aioApplicationProfileName,
        resource,
        options,
      ),
    get: (
      resourceGroupName: string,
      instanceName: string,
      aioApplicationProfileName: string,
      options?: AioApplicationProfileGetOptionalParams,
    ) => get(context, resourceGroupName, instanceName, aioApplicationProfileName, options),
  };
}

export function _getAioApplicationProfileOperations(
  context: IoTOperationsContext,
): AioApplicationProfileOperations {
  return {
    ..._getAioApplicationProfile(context),
  };
}
