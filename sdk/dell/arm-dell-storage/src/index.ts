// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AzureSupportedClouds } from "./static-helpers/cloudSettingHelpers.js";
import { AzureClouds } from "./static-helpers/cloudSettingHelpers.js";
import type {
  PageSettings,
  ContinuablePage,
  PagedAsyncIterableIterator,
} from "./static-helpers/pagingHelpers.js";

export { StorageClient } from "./storageClient.js";
export type { RestorePollerOptions } from "./restorePollerHelpers.js";
export { restorePoller } from "./restorePollerHelpers.js";
export type {
  Operation,
  OperationDisplay,
  Origin,
  ActionType,
  ErrorResponse,
  ErrorDetail,
  ErrorAdditionalInfo,
  ManagedServiceIdentity,
  ManagedServiceIdentityType,
  UserAssignedIdentity,
  TrackedResource,
  Resource,
  SystemData,
  CreatedByType,
  LatestLinkedSaaSResponse,
} from "./models/index.js";
export {
  KnownOrigin,
  KnownActionType,
  KnownManagedServiceIdentityType,
  KnownCreatedByType,
  KnownVersions,
} from "./models/index.js";
export type {
  MarketplaceDetails,
  MarketplaceSubscriptionStatus,
  ProvisioningState,
  UserDetails,
  EncryptionProperties,
  ResourceEncryptionType,
  EncryptionIdentityProperties,
  EncryptionIdentityType,
  EncryptionUpdateProperties,
  EncryptionIdentityUpdateProperties,
} from "./models/liftrBase/index.js";
export {
  KnownMarketplaceSubscriptionStatus,
  KnownProvisioningState,
  KnownResourceEncryptionType,
  KnownEncryptionIdentityType,
} from "./models/liftrBase/index.js";
export type {
  FileSystemResource,
  FileSystemResourceProperties,
  Capacity,
  FileSystemResourceUpdate,
  ManagedServiceIdentityUpdate,
  FileSystemResourceUpdateProperties,
} from "./models/liftrBase/storage/index.js";
export type { StorageClientOptionalParams } from "./api/index.js";
export type {
  FileSystemsLatestLinkedSaaSOptionalParams,
  FileSystemsListBySubscriptionOptionalParams,
  FileSystemsListByResourceGroupOptionalParams,
  FileSystemsDeleteOptionalParams,
  FileSystemsUpdateOptionalParams,
  FileSystemsCreateOrUpdateOptionalParams,
  FileSystemsGetOptionalParams,
} from "./api/fileSystems/index.js";
export type { OperationsListOptionalParams } from "./api/operations/index.js";
export type { FileSystemsOperations, OperationsOperations } from "./classic/index.js";
export type { PageSettings, ContinuablePage, PagedAsyncIterableIterator };
export { AzureClouds };
export type { AzureSupportedClouds };
export { RestError, isRestError } from "@azure/core-rest-pipeline";
