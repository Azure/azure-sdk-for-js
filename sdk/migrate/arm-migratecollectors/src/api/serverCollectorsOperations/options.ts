// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface ServerCollectorsOperationsDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface ServerCollectorsOperationsCreateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface ServerCollectorsOperationsListByParentOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface ServerCollectorsOperationsGetOptionalParams extends OperationOptions {}
