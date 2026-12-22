// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AzureSupportedClouds } from "./static-helpers/cloudSettingHelpers.js";
import { AzureClouds } from "./static-helpers/cloudSettingHelpers.js";
import type {
  PageSettings,
  ContinuablePage,
  PagedAsyncIterableIterator,
} from "./static-helpers/pagingHelpers.js";

export { ComputeRecommenderManagementClient } from "./computeRecommenderManagementClient.js";
export type {
  Operation,
  OperationDisplay,
  Origin,
  ActionType,
  ErrorResponse,
  ErrorDetail,
  ErrorAdditionalInfo,
  SpotPlacementScoresBase,
  PlacementScoresProperties,
  ProxyResource,
  Resource,
  SystemData,
  CreatedByType,
  SpotPlacementScoresInput,
  ResourceSize,
  SpotPlacementPriority,
  SpotPlacementScoresResponse,
  PlacementScore,
  PlacementScoreValue,
  ComputePlacementScoresBase,
  ComputePlacementScoresInput,
  ComputePlacementScoresResponse,
} from "./models/index.js";
export {
  KnownOrigin,
  KnownActionType,
  KnownCreatedByType,
  KnownSpotPlacementPriority,
  KnownPlacementScoreValue,
  KnownVersions,
} from "./models/index.js";
export type { ComputeRecommenderManagementClientOptionalParams } from "./api/index.js";
export type {
  ComputePlacementScoresPostOptionalParams,
  ComputePlacementScoresGetOptionalParams,
} from "./api/computePlacementScores/index.js";
export type { OperationsListOptionalParams } from "./api/operations/index.js";
export type {
  SpotPlacementScoresPostOptionalParams,
  SpotPlacementScoresGetOptionalParams,
} from "./api/spotPlacementScores/index.js";
export type {
  ComputePlacementScoresOperations,
  OperationsOperations,
  SpotPlacementScoresOperations,
} from "./classic/index.js";
export type { PageSettings, ContinuablePage, PagedAsyncIterableIterator };
export { AzureClouds };
export type { AzureSupportedClouds };
export { RestError, isRestError } from "@azure/core-rest-pipeline";
