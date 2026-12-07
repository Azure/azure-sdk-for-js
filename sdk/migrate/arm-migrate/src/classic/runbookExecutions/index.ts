// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  generateUploadUrl,
  generateDownloadUrl,
  provideApproval,
  updateStepStatus,
  performAction,
  update,
  listByParent,
  get,
} from "../../api/runbookExecutions/operations.js";
import type {
  RunbookExecutionsGenerateUploadUrlOptionalParams,
  RunbookExecutionsGenerateDownloadUrlOptionalParams,
  RunbookExecutionsProvideApprovalOptionalParams,
  RunbookExecutionsUpdateStepStatusOptionalParams,
  RunbookExecutionsPerformActionOptionalParams,
  RunbookExecutionsUpdateOptionalParams,
  RunbookExecutionsListByParentOptionalParams,
  RunbookExecutionsGetOptionalParams,
} from "../../api/runbookExecutions/options.js";
import type {
  RunbookExecution,
  GenerateDownloadUrlRequest,
  GenerateDownloadUrlResponse,
  GenerateUploadUrlRequest,
  GenerateUploadUrlResponse,
  RunbookExecutionUpdate,
  RunbookExecutionActionRequest,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a RunbookExecutions operations. */
export interface RunbookExecutionsOperations {
  /** Get a URL to upload runbook execution content. */
  generateUploadUrl: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    runbookExecutionName: string,
    body: GenerateUploadUrlRequest,
    options?: RunbookExecutionsGenerateUploadUrlOptionalParams,
  ) => Promise<GenerateUploadUrlResponse>;
  /** Get a URL to download runbook execution content. */
  generateDownloadUrl: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    runbookExecutionName: string,
    body: GenerateDownloadUrlRequest,
    options?: RunbookExecutionsGenerateDownloadUrlOptionalParams,
  ) => Promise<GenerateDownloadUrlResponse>;
  /** Approve a step of a runbook execution that is waiting for approval. */
  provideApproval: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    runbookExecutionName: string,
    body: RunbookExecutionActionRequest,
    options?: RunbookExecutionsProvideApprovalOptionalParams,
  ) => PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
  /** Update the status of a step of a runbook execution. */
  updateStepStatus: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    runbookExecutionName: string,
    body: RunbookExecutionActionRequest,
    options?: RunbookExecutionsUpdateStepStatusOptionalParams,
  ) => PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
  /** Perform an action on a runbook execution. */
  performAction: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    runbookExecutionName: string,
    body: RunbookExecutionActionRequest,
    options?: RunbookExecutionsPerformActionOptionalParams,
  ) => PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
  /** Update a runbook execution. */
  update: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    runbookExecutionName: string,
    properties: RunbookExecutionUpdate,
    options?: RunbookExecutionsUpdateOptionalParams,
  ) => PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
  /** List RunbookExecution resources by Runbook */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    options?: RunbookExecutionsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<RunbookExecution>;
  /** Get a RunbookExecution */
  get: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    runbookExecutionName: string,
    options?: RunbookExecutionsGetOptionalParams,
  ) => Promise<RunbookExecution>;
}

function _getRunbookExecutions(context: MigrateContext) {
  return {
    generateUploadUrl: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      runbookExecutionName: string,
      body: GenerateUploadUrlRequest,
      options?: RunbookExecutionsGenerateUploadUrlOptionalParams,
    ) =>
      generateUploadUrl(
        context,
        resourceGroupName,
        projectName,
        runbookName,
        runbookExecutionName,
        body,
        options,
      ),
    generateDownloadUrl: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      runbookExecutionName: string,
      body: GenerateDownloadUrlRequest,
      options?: RunbookExecutionsGenerateDownloadUrlOptionalParams,
    ) =>
      generateDownloadUrl(
        context,
        resourceGroupName,
        projectName,
        runbookName,
        runbookExecutionName,
        body,
        options,
      ),
    provideApproval: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      runbookExecutionName: string,
      body: RunbookExecutionActionRequest,
      options?: RunbookExecutionsProvideApprovalOptionalParams,
    ) =>
      provideApproval(
        context,
        resourceGroupName,
        projectName,
        runbookName,
        runbookExecutionName,
        body,
        options,
      ),
    updateStepStatus: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      runbookExecutionName: string,
      body: RunbookExecutionActionRequest,
      options?: RunbookExecutionsUpdateStepStatusOptionalParams,
    ) =>
      updateStepStatus(
        context,
        resourceGroupName,
        projectName,
        runbookName,
        runbookExecutionName,
        body,
        options,
      ),
    performAction: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      runbookExecutionName: string,
      body: RunbookExecutionActionRequest,
      options?: RunbookExecutionsPerformActionOptionalParams,
    ) =>
      performAction(
        context,
        resourceGroupName,
        projectName,
        runbookName,
        runbookExecutionName,
        body,
        options,
      ),
    update: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      runbookExecutionName: string,
      properties: RunbookExecutionUpdate,
      options?: RunbookExecutionsUpdateOptionalParams,
    ) =>
      update(
        context,
        resourceGroupName,
        projectName,
        runbookName,
        runbookExecutionName,
        properties,
        options,
      ),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      options?: RunbookExecutionsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, runbookName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      runbookExecutionName: string,
      options?: RunbookExecutionsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, runbookName, runbookExecutionName, options),
  };
}

export function _getRunbookExecutionsOperations(
  context: MigrateContext,
): RunbookExecutionsOperations {
  return {
    ..._getRunbookExecutions(context),
  };
}
