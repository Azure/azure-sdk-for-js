// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface WebAppCollectorOperationsDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface WebAppCollectorOperationsCreateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface WebAppCollectorOperationsListByParentOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface WebAppCollectorOperationsGetOptionalParams extends OperationOptions {}
