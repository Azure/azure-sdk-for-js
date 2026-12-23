// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface AKSAssessmentOperationsDownloadUrlOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface AKSAssessmentOperationsDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface AKSAssessmentOperationsListByParentOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface AKSAssessmentOperationsGetOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface AKSAssessmentOperationsCreateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}
