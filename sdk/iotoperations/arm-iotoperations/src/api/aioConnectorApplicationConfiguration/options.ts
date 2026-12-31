// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface AioConnectorApplicationConfigurationListByAioApplicationProfileResourceOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface AioConnectorApplicationConfigurationDeleteOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface AioConnectorApplicationConfigurationCreateOrUpdateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface AioConnectorApplicationConfigurationGetOptionalParams extends OperationOptions {}
