// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface VmwareCollectorsOperationsDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface VmwareCollectorsOperationsCreateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface VmwareCollectorsOperationsListByParentOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface VmwareCollectorsOperationsGetOptionalParams extends OperationOptions {}
