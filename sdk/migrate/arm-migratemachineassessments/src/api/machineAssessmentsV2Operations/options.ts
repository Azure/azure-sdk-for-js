// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface MachineAssessmentsV2OperationsDownloadUrlOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface MachineAssessmentsV2OperationsDeleteOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface MachineAssessmentsV2OperationsCreateOptionalParams extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
}

/** Optional parameters. */
export interface MachineAssessmentsV2OperationsListByParentOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface MachineAssessmentsV2OperationsGetOptionalParams extends OperationOptions {}
