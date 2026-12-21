// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface TopQueriesQueryTextListByQueryOptionalParams extends OperationOptions {
  /** Whether to include query text in the response. Defaults to false. */
  includeQueryText?: boolean;
}
