// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface AioApplicationConfigurationListByAioApplicationDefinitionResourceOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface AioApplicationConfigurationDeleteOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface AioApplicationConfigurationCreateOrUpdateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface AioApplicationConfigurationGetOptionalParams extends OperationOptions {}
