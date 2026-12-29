// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface AioApplicationConfigurationV1ListByAioApplicationProfileResourceOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface AioApplicationConfigurationV1DeleteOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface AioApplicationConfigurationV1CreateOrUpdateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface AioApplicationConfigurationV1GetOptionalParams extends OperationOptions {}
