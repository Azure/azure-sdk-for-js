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
  CompoundAssessment,
  CompoundAssessmentProperties,
  ProvisioningState,
  TargetAssessmentArmIds,
  CompoundAssessmentDetails,
  AssessmentStatus,
  ProxyResource,
  Resource,
  SystemData,
  CreatedByType,
  ErrorResponse,
  ErrorDetail,
  ErrorAdditionalInfo,
  DownloadUrl,
  WebAppCompoundAssessmentSummary,
  WebAppCompoundAssessmentSummaryProperties,
  SummaryType,
  SourceDetails,
  AssessmentSource,
  MigrateWorkloadType,
  MigrationPlatform,
  TargetDetails,
  AzureTarget,
  TargetSourcePair,
  MigrationDetails,
  NameValuePairCloudSuitabilityCommon,
  CloudSuitabilityCommon,
  MigrationType,
  ManagementDetails,
  AzureManagementOfferingType,
  CostDetailsCommon,
  SavingsOptions,
  NameValuePairCostType,
  CostType,
  SavingsDetailsCommon,
  NameValuePairSavingsType,
  SavingsType,
  DiscoveredLightSummary,
  WebAppsPerType,
  WebAppType,
  WebServersPerType,
  WebServerType,
} from "./models/index.js";
export {
  KnownProvisioningState,
  KnownAssessmentStatus,
  KnownCreatedByType,
  KnownSummaryType,
  KnownAssessmentSource,
  KnownMigrateWorkloadType,
  KnownMigrationPlatform,
  KnownAzureTarget,
  KnownCloudSuitabilityCommon,
  KnownMigrationType,
  KnownAzureManagementOfferingType,
  KnownSavingsOptions,
  KnownCostType,
  KnownSavingsType,
  KnownWebAppType,
  KnownWebServerType,
  KnownWacaApiVersions,
} from "./models/index.js";
export type { MigrateClientOptionalParams } from "./api/index.js";
export type {
  CompoundAssessmentOperationsDownloadUrlOptionalParams,
  CompoundAssessmentOperationsDeleteOptionalParams,
  CompoundAssessmentOperationsCreateOptionalParams,
  CompoundAssessmentOperationsListByParentOptionalParams,
  CompoundAssessmentOperationsGetOptionalParams,
} from "./api/compoundAssessmentOperations/index.js";
export type {
  CompoundAssessmentSummaryOperationsListByParentOptionalParams,
  CompoundAssessmentSummaryOperationsGetOptionalParams,
} from "./api/compoundAssessmentSummaryOperations/index.js";
export type {
  CompoundAssessmentOperationsOperations,
  CompoundAssessmentSummaryOperationsOperations,
} from "./classic/index.js";
export type { PageSettings, ContinuablePage, PagedAsyncIterableIterator };
export { AzureClouds };
export type { AzureSupportedClouds };
export { RestError, isRestError } from "@azure/core-rest-pipeline";
