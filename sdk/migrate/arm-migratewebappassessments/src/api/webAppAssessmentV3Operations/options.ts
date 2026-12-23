// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface WebAppAssessmentV3OperationsDownloadUrlOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface WebAppAssessmentV3OperationsDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface WebAppAssessmentV3OperationsCreateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface WebAppAssessmentV3OperationsListByParentOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface WebAppAssessmentV3OperationsGetOptionalParams extends OperationOptions {}
