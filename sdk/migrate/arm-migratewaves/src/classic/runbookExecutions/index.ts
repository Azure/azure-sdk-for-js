// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateWavesManagementContext } from "../../api/migrateWavesManagementContext.js";
import {
  provideApproval,
  updateStepStatus,
  performAction,
  generateUploadUrl,
  generateDownloadUrl,
  update,
  listByParent,
  get,
} from "../../api/runbookExecutions/operations.js";
import type {
  RunbookExecutionsProvideApprovalOptionalParams,
  RunbookExecutionsUpdateStepStatusOptionalParams,
  RunbookExecutionsPerformActionOptionalParams,
  RunbookExecutionsGenerateUploadUrlOptionalParams,
  RunbookExecutionsGenerateDownloadUrlOptionalParams,
  RunbookExecutionsUpdateOptionalParams,
  RunbookExecutionsListByParentOptionalParams,
  RunbookExecutionsGetOptionalParams,
} from "../../api/runbookExecutions/options.js";
import type {
  RunbookExecution,
  ArtifactUploadUrlRequest,
  ArtifactUploadUrlResponse,
  ArtifactDownloadUrlRequestUnion,
  ArtifactDownloadUrlResponse,
  RunbookExecutionPatch,
  RunbookExecutionActionRequest,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a RunbookExecutions operations. */
export interface RunbookExecutionsOperations {
  /** Provides an approval decision for a step in the runbook execution. */
  provideApproval: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    runbookExecutionName: string,
    body: RunbookExecutionActionRequest,
    options?: RunbookExecutionsProvideApprovalOptionalParams,
  ) => PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
  /** Updates the status of a step in the runbook execution. */
  updateStepStatus: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    runbookExecutionName: string,
    body: RunbookExecutionActionRequest,
    options?: RunbookExecutionsUpdateStepStatusOptionalParams,
  ) => PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
  /** Performs an action on the runbook execution. */
  performAction: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    runbookExecutionName: string,
    body: RunbookExecutionActionRequest,
    options?: RunbookExecutionsPerformActionOptionalParams,
  ) => PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
  /** Generates an upload URL for runbook execution artifact content. */
  generateUploadUrl: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    runbookExecutionName: string,
    body: ArtifactUploadUrlRequest,
    options?: RunbookExecutionsGenerateUploadUrlOptionalParams,
  ) => Promise<ArtifactUploadUrlResponse>;
  /** Generates a download URL for runbook execution artifact content. */
  generateDownloadUrl: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    runbookExecutionName: string,
    body: ArtifactDownloadUrlRequestUnion,
    options?: RunbookExecutionsGenerateDownloadUrlOptionalParams,
  ) => Promise<ArtifactDownloadUrlResponse>;
  /** Updates a runbook execution. */
  update: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    runbookExecutionName: string,
    properties: RunbookExecutionPatch,
    options?: RunbookExecutionsUpdateOptionalParams,
  ) => PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
  /** Lists executions of a runbook. */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    options?: RunbookExecutionsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<RunbookExecution>;
  /** Gets a runbook execution. */
  get: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    runbookExecutionName: string,
    options?: RunbookExecutionsGetOptionalParams,
  ) => Promise<RunbookExecution>;
}

function _getRunbookExecutions(context: MigrateWavesManagementContext) {
  return {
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
    generateUploadUrl: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      runbookExecutionName: string,
      body: ArtifactUploadUrlRequest,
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
      body: ArtifactDownloadUrlRequestUnion,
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
    update: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      runbookExecutionName: string,
      properties: RunbookExecutionPatch,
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
  context: MigrateWavesManagementContext,
): RunbookExecutionsOperations {
  return {
    ..._getRunbookExecutions(context),
  };
}
