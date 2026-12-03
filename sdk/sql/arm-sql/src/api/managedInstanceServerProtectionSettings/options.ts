// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface ManagedInstanceServerProtectionSettingsCreateOrUpdateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface ManagedInstanceServerProtectionSettingsListByManagedInstanceOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface ManagedInstanceServerProtectionSettingsGetOptionalParams extends OperationOptions {}
