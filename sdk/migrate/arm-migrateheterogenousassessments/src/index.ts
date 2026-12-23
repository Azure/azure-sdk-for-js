// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AzureSupportedClouds } from "./static-helpers/cloudSettingHelpers.js";
import { AzureClouds } from "./static-helpers/cloudSettingHelpers.js";
import type {
  PageSettings,
  ContinuablePage,
  PagedAsyncIterableIterator,
} from "./static-helpers/pagingHelpers.js";

export { MigrateClient } from "./migrateClient.js";
export type { RestorePollerOptions } from "./restorePollerHelpers.js";
export { restorePoller } from "./restorePollerHelpers.js";
export type {
  HeterogeneousAssessment,
  HeterogeneousAssessmentProperties,
  ProvisioningState,
  AssessmentStatus,
  AssessmentSizingCriterion,
  ProxyResource,
  Resource,
  SystemData,
  CreatedByType,
  ErrorResponse,
  ErrorDetail,
  ErrorAdditionalInfo,
  HeterogeneousAssessmentSummary,
  HeterogeneousAssessmentSummaryProperties,
  SummaryType,
  MigrationTypeSummaries,
  MigrationType,
  MigrationPlatform,
  NameValuePairCloudSuitabilityCommon,
  CloudSuitabilityCommon,
  CostComponent,
  CostComponentName,
  SavingComponent,
  SavingComponentName,
} from "./models/index.js";
export {
  KnownProvisioningState,
  KnownAssessmentStatus,
  KnownAssessmentSizingCriterion,
  KnownCreatedByType,
  KnownSummaryType,
  KnownMigrationType,
  KnownMigrationPlatform,
  KnownCloudSuitabilityCommon,
  KnownCostComponentName,
  KnownSavingComponentName,
  KnownHaApiVersions,
} from "./models/index.js";
export type { MigrateClientOptionalParams } from "./api/index.js";
export type {
  HeterogeneousAssessmentOperationsDeleteOptionalParams,
  HeterogeneousAssessmentOperationsCreateOptionalParams,
  HeterogeneousAssessmentOperationsListByParentOptionalParams,
  HeterogeneousAssessmentOperationsGetOptionalParams,
} from "./api/heterogeneousAssessmentOperations/index.js";
export type {
  HeterogeneousAssessmentSummaryOperationsListByParentOptionalParams,
  HeterogeneousAssessmentSummaryOperationsGetOptionalParams,
} from "./api/heterogeneousAssessmentSummaryOperations/index.js";
export type {
  HeterogeneousAssessmentOperationsOperations,
  HeterogeneousAssessmentSummaryOperationsOperations,
} from "./classic/index.js";
export type { PageSettings, ContinuablePage, PagedAsyncIterableIterator };
export { AzureClouds };
export type { AzureSupportedClouds };
export { RestError, isRestError } from "@azure/core-rest-pipeline";
