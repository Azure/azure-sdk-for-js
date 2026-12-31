// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface AioConnectorConfigurationListByAioApplicationDefinitionResourceOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface AioConnectorConfigurationDeleteOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface AioConnectorConfigurationCreateOrUpdateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface AioConnectorConfigurationGetOptionalParams extends OperationOptions {}
