// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface HeterogeneousAssessmentOperationsDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface HeterogeneousAssessmentOperationsCreateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface HeterogeneousAssessmentOperationsListByParentOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface HeterogeneousAssessmentOperationsGetOptionalParams extends OperationOptions {}
