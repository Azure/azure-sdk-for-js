// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface McpAuthorizationPolicyListByInstanceResourceOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface McpAuthorizationPolicyDeleteOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface McpAuthorizationPolicyCreateOrUpdateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface McpAuthorizationPolicyGetOptionalParams extends OperationOptions {}
