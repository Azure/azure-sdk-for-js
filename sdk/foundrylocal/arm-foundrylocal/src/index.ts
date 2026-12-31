// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AzureSupportedClouds } from "./static-helpers/cloudSettingHelpers.js";
import { AzureClouds } from "./static-helpers/cloudSettingHelpers.js";
import type {
  PageSettings,
  ContinuablePage,
  PagedAsyncIterableIterator,
} from "./static-helpers/pagingHelpers.js";

export { FoundryLocalClient } from "./foundryLocalClient.js";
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
  ModelDeployment,
  ModelDeploymentProperties,
  ProvisioningState,
  DeploymentModel,
  DeploymentModelUnion,
  ModelKind,
  CatalogModel,
  CustomModel,
  CustomModelSource,
  CustomModelSourceUnion,
  CustomModelSourceKind,
  AzureMlCustomModelSource,
  MaasModel,
  MaasFormat,
  MaasSku,
  ComputeType,
  WorkloadType,
  RuntimeType,
  VllmConfig,
  EppConfig,
  ResourceRequirements,
  ResourceRequests,
  ResourceLimits,
  Toleration,
  TolerationOperator,
  TolerationEffect,
  EndpointConfig,
  EndpointExposure,
  ModelDeploymentStatus,
  ModelDeploymentPhase,
  ModelDeploymentCondition,
  ModelDeploymentConditionType,
  ModelDeploymentConditionStatus,
  ResolvedModel,
  ExtendedLocation,
  ExtendedLocationType,
  TrackedResource,
  Resource,
  SystemData,
  CreatedByType,
  ModelDeploymentUpdate,
  ModelDeploymentUpdateProperties,
  EndpointConfigUpdate,
  ModelsService,
  ModelsServiceProperties,
  ModelsServiceStatus,
  ModelsServiceUpdate,
  ModelsServiceUpdateProperties,
} from "./models/index.js";
export {
  KnownOrigin,
  KnownActionType,
  KnownProvisioningState,
  KnownModelKind,
  KnownCustomModelSourceKind,
  KnownMaasFormat,
  KnownComputeType,
  KnownWorkloadType,
  KnownRuntimeType,
  KnownTolerationOperator,
  KnownTolerationEffect,
  KnownEndpointExposure,
  KnownModelDeploymentPhase,
  KnownModelDeploymentConditionType,
  KnownModelDeploymentConditionStatus,
  KnownExtendedLocationType,
  KnownCreatedByType,
  KnownVersions,
} from "./models/index.js";
export type { FoundryLocalClientOptionalParams } from "./api/index.js";
export type {
  ModelDeploymentsListByModelsServiceOptionalParams,
  ModelDeploymentsUpdateOptionalParams,
  ModelDeploymentsDeleteOptionalParams,
  ModelDeploymentsCreateOrUpdateOptionalParams,
  ModelDeploymentsGetOptionalParams,
} from "./api/modelDeployments/index.js";
export type {
  ModelsServicesListBySubscriptionOptionalParams,
  ModelsServicesListByResourceGroupOptionalParams,
  ModelsServicesDeleteOptionalParams,
  ModelsServicesUpdateOptionalParams,
  ModelsServicesCreateOrUpdateOptionalParams,
  ModelsServicesGetOptionalParams,
} from "./api/modelsServices/index.js";
export type { OperationsListOptionalParams } from "./api/operations/index.js";
export type {
  ModelDeploymentsOperations,
  ModelsServicesOperations,
  OperationsOperations,
} from "./classic/index.js";
export type { PageSettings, ContinuablePage, PagedAsyncIterableIterator };
export { AzureClouds };
export type { AzureSupportedClouds };
export { RestError, isRestError } from "@azure/core-rest-pipeline";
