// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { TrainingJobType, TrainingJobListViewType } from "../../../models/models.js";
import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface BetaTrainingJobsCancelOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface BetaTrainingJobsDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface BetaTrainingJobsCreateOrUpdateOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface BetaTrainingJobsGetArtifactContentInformationOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface BetaTrainingJobsListArtifactsOptionalParams extends OperationOptions {
  /** Optional directory path relative to the job's artifact container. A non-empty path is treated as a directory prefix with a trailing slash; for example, `outputs` selects artifacts under `outputs/`, not `outputs-extra/`. */
  path?: string;
  /** An opaque continuation token supplied in the preceding response's `nextLink`. Prefer following `nextLink` unchanged rather than constructing this parameter. */
  skipToken?: string;
  /** Maximum number of artifacts in one page, from 1 to 500. The service may return fewer items and uses 100 when omitted. Values outside this range are rejected with 400; valid values are supported by this FTJ-only API. */
  maxPageSize?: number;
}

/** Optional parameters. */
export interface BetaTrainingJobsGetOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface BetaTrainingJobsListOptionalParams extends OperationOptions {
  /** Filter by job type (e.g. 'Command'). */
  jobType?: TrainingJobType;
  /** Filter jobs by the presence of a tag key, regardless of its value (e.g., 'framework'). */
  tag?: string;
  /** Legacy-compatible archive view. FTJ jobs are never archived: ActiveOnly (the default) and All return the same non-deleted jobs, and ArchivedOnly returns an empty page after validation of the other query options. */
  listViewType?: TrainingJobListViewType;
  /** Comma-separated exact user-property filters in 'key=value' format (e.g., 'prop1=value1,prop2=value2'). All valid filters must match. Entries without both a key and a value are ignored. */
  properties?: string;
}
