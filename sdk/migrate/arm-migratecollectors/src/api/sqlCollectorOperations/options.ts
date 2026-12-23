// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface SqlCollectorOperationsDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface SqlCollectorOperationsCreateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface SqlCollectorOperationsListByParentOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface SqlCollectorOperationsGetOptionalParams extends OperationOptions {}
