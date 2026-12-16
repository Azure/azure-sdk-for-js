// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface DataAnnotationsListOptionalParams extends OperationOptions {
  /** Start of the requested window (UTC); defaults to 24 hours before now when omitted. */
  startAt?: Date;
  /** End of the requested window (UTC); defaults to now when omitted. */
  endAt?: Date;
  /** Maximum page size of annotations to return; defaults to 100 when omitted. */
  maxPageSize?: number;
  /** An opaque string value that identifies the portion of the result set to be returned with the next operation. */
  nextMarker?: string;
}
