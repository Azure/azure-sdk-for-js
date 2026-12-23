// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface AssessmentProjectsOperationsListBySubscriptionOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface AssessmentProjectsOperationsListByParentOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface AssessmentProjectsOperationsDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface AssessmentProjectsOperationsUpdateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface AssessmentProjectsOperationsCreateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface AssessmentProjectsOperationsGetOptionalParams extends OperationOptions {}
