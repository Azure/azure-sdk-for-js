// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface TcbBaselinesGetOptionalParams extends OperationOptions {
  /**
   * When specified, returns only the baseline with this baseline version.
   * When omitted, all baselines are returned.
   */
  baselineVersion?: string;
}
