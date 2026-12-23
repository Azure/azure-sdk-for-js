// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface PrivateEndpointConnectionOperationsDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface PrivateEndpointConnectionOperationsUpdateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface PrivateEndpointConnectionOperationsListByParentOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface PrivateEndpointConnectionOperationsGetOptionalParams extends OperationOptions {}
