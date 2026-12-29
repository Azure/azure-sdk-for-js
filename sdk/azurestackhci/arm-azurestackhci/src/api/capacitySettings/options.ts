// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface CapacitySettingsDeleteOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface CapacitySettingsUpdateOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface CapacitySettingsCreateOrUpdateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface CapacitySettingsListByClustersOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface CapacitySettingsGetOptionalParams extends OperationOptions {}
