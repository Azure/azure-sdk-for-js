// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext } from "../../api/ioTOperationsContext.js";
import {
  listByInstanceResource,
  $delete,
  createOrUpdate,
  get,
} from "../../api/edgeRegistry/operations.js";
import type {
  EdgeRegistryListByInstanceResourceOptionalParams,
  EdgeRegistryDeleteOptionalParams,
  EdgeRegistryCreateOrUpdateOptionalParams,
  EdgeRegistryGetOptionalParams,
} from "../../api/edgeRegistry/options.js";
import type {
  EdgeRegistryResource,
  EdgeRegistryResourceCreateOrUpdate,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a EdgeRegistry operations. */
export interface EdgeRegistryOperations {
  /** List EdgeRegistryResource resources by InstanceResource */
  listByInstanceResource: (
    resourceGroupName: string,
    instanceName: string,
    options?: EdgeRegistryListByInstanceResourceOptionalParams,
  ) => PagedAsyncIterableIterator<EdgeRegistryResource>;
  /** Delete a EdgeRegistryResource */
  delete: (
    resourceGroupName: string,
    instanceName: string,
    edgeRegistryName: string,
    options?: EdgeRegistryDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Create a EdgeRegistryResource */
  createOrUpdate: (
    resourceGroupName: string,
    instanceName: string,
    edgeRegistryName: string,
    resource: EdgeRegistryResourceCreateOrUpdate,
    options?: EdgeRegistryCreateOrUpdateOptionalParams,
  ) => PollerLike<OperationState<EdgeRegistryResource>, EdgeRegistryResource>;
  /** Get a EdgeRegistryResource */
  get: (
    resourceGroupName: string,
    instanceName: string,
    edgeRegistryName: string,
    options?: EdgeRegistryGetOptionalParams,
  ) => Promise<EdgeRegistryResource>;
}

function _getEdgeRegistry(context: IoTOperationsContext) {
  return {
    listByInstanceResource: (
      resourceGroupName: string,
      instanceName: string,
      options?: EdgeRegistryListByInstanceResourceOptionalParams,
    ) => listByInstanceResource(context, resourceGroupName, instanceName, options),
    delete: (
      resourceGroupName: string,
      instanceName: string,
      edgeRegistryName: string,
      options?: EdgeRegistryDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, instanceName, edgeRegistryName, options),
    createOrUpdate: (
      resourceGroupName: string,
      instanceName: string,
      edgeRegistryName: string,
      resource: EdgeRegistryResourceCreateOrUpdate,
      options?: EdgeRegistryCreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(context, resourceGroupName, instanceName, edgeRegistryName, resource, options),
    get: (
      resourceGroupName: string,
      instanceName: string,
      edgeRegistryName: string,
      options?: EdgeRegistryGetOptionalParams,
    ) => get(context, resourceGroupName, instanceName, edgeRegistryName, options),
  };
}

export function _getEdgeRegistryOperations(context: IoTOperationsContext): EdgeRegistryOperations {
  return {
    ..._getEdgeRegistry(context),
  };
}
