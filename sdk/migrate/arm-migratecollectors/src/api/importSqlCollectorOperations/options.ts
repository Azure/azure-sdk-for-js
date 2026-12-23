// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface ImportSqlCollectorOperationsDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface ImportSqlCollectorOperationsCreateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface ImportSqlCollectorOperationsListByParentOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface ImportSqlCollectorOperationsGetOptionalParams extends OperationOptions {}
