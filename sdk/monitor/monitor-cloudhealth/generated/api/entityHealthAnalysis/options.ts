// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface EntityHealthAnalysisGetHealthAnalysisOptionalParams extends OperationOptions {
  /** End of the requested analysis window (UTC); defaults to now when omitted. Must be no more than 30 days in the past. */
  endAt?: Date;
  /** Timestamp to use for the operation. When specified, the version of the resource at this point in time is retrieved. If not specified, the latest version is used. */
  timestamp?: Date;
}
