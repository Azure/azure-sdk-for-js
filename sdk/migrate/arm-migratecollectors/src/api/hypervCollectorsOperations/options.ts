// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface HypervCollectorsOperationsDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface HypervCollectorsOperationsCreateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface HypervCollectorsOperationsListByParentOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface HypervCollectorsOperationsGetOptionalParams extends OperationOptions {}
