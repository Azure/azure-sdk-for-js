// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface CompoundAssessmentOperationsDownloadUrlOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface CompoundAssessmentOperationsDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface CompoundAssessmentOperationsCreateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface CompoundAssessmentOperationsListByParentOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface CompoundAssessmentOperationsGetOptionalParams extends OperationOptions {}
