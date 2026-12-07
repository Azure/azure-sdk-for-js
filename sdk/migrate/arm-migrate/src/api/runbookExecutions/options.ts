// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface RunbookExecutionsGenerateUploadUrlOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface RunbookExecutionsGenerateDownloadUrlOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface RunbookExecutionsProvideApprovalOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface RunbookExecutionsUpdateStepStatusOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface RunbookExecutionsPerformActionOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface RunbookExecutionsUpdateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface RunbookExecutionsListByParentOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface RunbookExecutionsGetOptionalParams extends OperationOptions {}
