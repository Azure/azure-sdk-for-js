// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { StorageContext } from "../../api/storageContext.js";
import {
  latestLinkedSaaS,
  listBySubscription,
  listByResourceGroup,
  $delete,
  update,
  createOrUpdate,
  get,
} from "../../api/fileSystems/operations.js";
import type {
  FileSystemsLatestLinkedSaaSOptionalParams,
  FileSystemsListBySubscriptionOptionalParams,
  FileSystemsListByResourceGroupOptionalParams,
  FileSystemsDeleteOptionalParams,
  FileSystemsUpdateOptionalParams,
  FileSystemsCreateOrUpdateOptionalParams,
  FileSystemsGetOptionalParams,
} from "../../api/fileSystems/options.js";
import type {
  FileSystemResource,
  FileSystemResourceUpdate,
} from "../../models/liftrBase/storage/models.js";
import type { LatestLinkedSaaSResponse } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a FileSystems operations. */
export interface FileSystemsOperations {
  /** Returns the latest SaaS linked to the Dell Storage Resource. */
  latestLinkedSaaS: (
    resourceGroupName: string,
    filesystemName: string,
    options?: FileSystemsLatestLinkedSaaSOptionalParams,
  ) => Promise<LatestLinkedSaaSResponse>;
  /** List FileSystemResource resources by subscription ID */
  listBySubscription: (
    options?: FileSystemsListBySubscriptionOptionalParams,
  ) => PagedAsyncIterableIterator<FileSystemResource>;
  /** List FileSystemResource resources by resource group */
  listByResourceGroup: (
    resourceGroupName: string,
    options?: FileSystemsListByResourceGroupOptionalParams,
  ) => PagedAsyncIterableIterator<FileSystemResource>;
  /** Delete a FileSystemResource */
  delete: (
    resourceGroupName: string,
    filesystemName: string,
    options?: FileSystemsDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Update a FileSystemResource */
  update: (
    resourceGroupName: string,
    filesystemName: string,
    properties: FileSystemResourceUpdate,
    options?: FileSystemsUpdateOptionalParams,
  ) => Promise<FileSystemResource>;
  /** Create a FileSystemResource */
  createOrUpdate: (
    resourceGroupName: string,
    filesystemName: string,
    resource: FileSystemResource,
    options?: FileSystemsCreateOrUpdateOptionalParams,
  ) => PollerLike<OperationState<FileSystemResource>, FileSystemResource>;
  /** Get a FileSystemResource */
  get: (
    resourceGroupName: string,
    filesystemName: string,
    options?: FileSystemsGetOptionalParams,
  ) => Promise<FileSystemResource>;
}

function _getFileSystems(context: StorageContext) {
  return {
    latestLinkedSaaS: (
      resourceGroupName: string,
      filesystemName: string,
      options?: FileSystemsLatestLinkedSaaSOptionalParams,
    ) => latestLinkedSaaS(context, resourceGroupName, filesystemName, options),
    listBySubscription: (options?: FileSystemsListBySubscriptionOptionalParams) =>
      listBySubscription(context, options),
    listByResourceGroup: (
      resourceGroupName: string,
      options?: FileSystemsListByResourceGroupOptionalParams,
    ) => listByResourceGroup(context, resourceGroupName, options),
    delete: (
      resourceGroupName: string,
      filesystemName: string,
      options?: FileSystemsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, filesystemName, options),
    update: (
      resourceGroupName: string,
      filesystemName: string,
      properties: FileSystemResourceUpdate,
      options?: FileSystemsUpdateOptionalParams,
    ) => update(context, resourceGroupName, filesystemName, properties, options),
    createOrUpdate: (
      resourceGroupName: string,
      filesystemName: string,
      resource: FileSystemResource,
      options?: FileSystemsCreateOrUpdateOptionalParams,
    ) => createOrUpdate(context, resourceGroupName, filesystemName, resource, options),
    get: (
      resourceGroupName: string,
      filesystemName: string,
      options?: FileSystemsGetOptionalParams,
    ) => get(context, resourceGroupName, filesystemName, options),
  };
}

export function _getFileSystemsOperations(context: StorageContext): FileSystemsOperations {
  return {
    ..._getFileSystems(context),
  };
}
