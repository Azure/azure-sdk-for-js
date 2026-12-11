// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface EntityListDiagnosisOptionalParams extends OperationOptions {
  /** Maximum dependency depth for the whole diagnosis across all pages, from 0 through 10; defaults to 10. The root is depth 0; 0 returns only the root fragment with dependency summaries. Continuation never resets depth or extends scope. */
  maxDepth?: number;
  /** An opaque string value that identifies the next page of the diagnosis. */
  nextMarker?: string;
  /** As-of time for the diagnosis. If not specified, the latest time is resolved on the first page and reused by all pages. */
  timestamp?: Date;
}

/** Optional parameters. */
export interface EntityGetOptionalParams extends OperationOptions {
  /** Timestamp to use for the operation. When specified, the version of the entity at this point in time is retrieved. If not specified, the latest version is used. */
  timestamp?: Date;
}
