// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AzureSupportedClouds } from "./static-helpers/cloudSettingHelpers.js";
import { AzureClouds } from "./static-helpers/cloudSettingHelpers.js";
import type {
  PageSettings,
  ContinuablePage,
  PagedAsyncIterableIterator,
} from "./static-helpers/pagingHelpers.js";

export { Windows365Client } from "./windows365Client.js";
export type {
  Operation,
  OperationDisplay,
  Origin,
  ActionType,
  ErrorResponse,
  ErrorDetail,
  ErrorAdditionalInfo,
  ServiceConnector,
  ServiceConnectorProperties,
  ResourceProvisioningState,
  TargetResourceIdentityMapping,
  ManagedServiceIdentity,
  ManagedServiceIdentityType,
  UserAssignedIdentity,
  TrackedResource,
  Resource,
  SystemData,
  CreatedByType,
  ServiceConnectorUpdate,
  ServiceConnectorUpdateProperties,
} from "./models/index.js";
export {
  KnownOrigin,
  KnownActionType,
  KnownResourceProvisioningState,
  KnownManagedServiceIdentityType,
  KnownCreatedByType,
  KnownVersions,
} from "./models/index.js";
export type { Windows365ClientOptionalParams } from "./api/index.js";
export type { OperationsListOptionalParams } from "./api/operations/index.js";
export type {
  ServiceConnectorListBySubscriptionOptionalParams,
  ServiceConnectorListByResourceGroupOptionalParams,
  ServiceConnectorDeleteOptionalParams,
  ServiceConnectorUpdateOptionalParams,
  ServiceConnectorCreateOrUpdateOptionalParams,
  ServiceConnectorGetOptionalParams,
} from "./api/serviceConnector/index.js";
export type { OperationsOperations, ServiceConnectorOperations } from "./classic/index.js";
export type { PageSettings, ContinuablePage, PagedAsyncIterableIterator };
export { AzureClouds };
export type { AzureSupportedClouds };
export { RestError, isRestError } from "@azure/core-rest-pipeline";
