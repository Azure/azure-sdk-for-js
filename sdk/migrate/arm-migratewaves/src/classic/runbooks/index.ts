// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateWavesManagementContext } from "../../api/migrateWavesManagementContext.js";
import {
  splitWorkstream,
  mergeWorkstreams,
  deleteStep,
  updateStep,
  addStep,
  validateInput,
  generateDownloadUrl,
  generateUploadUrl,
  regenerate,
  execute,
  $delete,
  listByParent,
  get,
  create,
} from "../../api/runbooks/operations.js";
import type {
  RunbooksSplitWorkstreamOptionalParams,
  RunbooksMergeWorkstreamsOptionalParams,
  RunbooksDeleteStepOptionalParams,
  RunbooksUpdateStepOptionalParams,
  RunbooksAddStepOptionalParams,
  RunbooksValidateInputOptionalParams,
  RunbooksGenerateDownloadUrlOptionalParams,
  RunbooksGenerateUploadUrlOptionalParams,
  RunbooksRegenerateOptionalParams,
  RunbooksExecuteOptionalParams,
  RunbooksDeleteOptionalParams,
  RunbooksListByParentOptionalParams,
  RunbooksGetOptionalParams,
  RunbooksCreateOptionalParams,
} from "../../api/runbooks/options.js";
import type {
  Runbook,
  RunbookExecution,
  ArtifactUploadUrlRequest,
  ArtifactUploadUrlResponse,
  ArtifactDownloadUrlRequestUnion,
  ArtifactDownloadUrlResponse,
  RunbookStepAddRequestUnion,
  RunbookStepUpdateRequest,
  RunbookStepDeleteRequest,
  RunbookWorkstreamsMergeRequest,
  RunbookWorkstreamSplitRequest,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a Runbooks operations. */
export interface RunbooksOperations {
  /** Splits selected steps into a new runbook workstream. */
  splitWorkstream: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    body: RunbookWorkstreamSplitRequest,
    options?: RunbooksSplitWorkstreamOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
  /** Merges multiple runbook workstreams into one workstream. */
  mergeWorkstreams: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    body: RunbookWorkstreamsMergeRequest,
    options?: RunbooksMergeWorkstreamsOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
  /** Deletes a step from the runbook. */
  deleteStep: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    body: RunbookStepDeleteRequest,
    options?: RunbooksDeleteStepOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
  /** Updates a step in the runbook. */
  updateStep: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    body: RunbookStepUpdateRequest,
    options?: RunbooksUpdateStepOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
  /** Adds a step to the runbook. */
  addStep: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    body: RunbookStepAddRequestUnion,
    options?: RunbooksAddStepOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
  /** Validates the runbook input and returns the validated runbook. */
  validateInput: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    options?: RunbooksValidateInputOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
  /** Generates a download URL for runbook artifact content. */
  generateDownloadUrl: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    body: ArtifactDownloadUrlRequestUnion,
    options?: RunbooksGenerateDownloadUrlOptionalParams,
  ) => Promise<ArtifactDownloadUrlResponse>;
  /** Generates an upload URL for runbook artifact content. */
  generateUploadUrl: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    body: ArtifactUploadUrlRequest,
    options?: RunbooksGenerateUploadUrlOptionalParams,
  ) => Promise<ArtifactUploadUrlResponse>;
  /** Regenerates the runbook from its current scope and configuration. */
  regenerate: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    options?: RunbooksRegenerateOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
  /** Starts an execution of the runbook. */
  execute: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    options?: RunbooksExecuteOptionalParams,
  ) => PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
  /** Deletes a runbook. */
  delete: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    options?: RunbooksDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Lists runbooks in a migrate project. */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: RunbooksListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<Runbook>;
  /** Gets a runbook. */
  get: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    options?: RunbooksGetOptionalParams,
  ) => Promise<Runbook>;
  /** Creates or updates a runbook. */
  create: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    resource: Runbook,
    options?: RunbooksCreateOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
}

function _getRunbooks(context: MigrateWavesManagementContext) {
  return {
    splitWorkstream: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      body: RunbookWorkstreamSplitRequest,
      options?: RunbooksSplitWorkstreamOptionalParams,
    ) => splitWorkstream(context, resourceGroupName, projectName, runbookName, body, options),
    mergeWorkstreams: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      body: RunbookWorkstreamsMergeRequest,
      options?: RunbooksMergeWorkstreamsOptionalParams,
    ) => mergeWorkstreams(context, resourceGroupName, projectName, runbookName, body, options),
    deleteStep: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      body: RunbookStepDeleteRequest,
      options?: RunbooksDeleteStepOptionalParams,
    ) => deleteStep(context, resourceGroupName, projectName, runbookName, body, options),
    updateStep: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      body: RunbookStepUpdateRequest,
      options?: RunbooksUpdateStepOptionalParams,
    ) => updateStep(context, resourceGroupName, projectName, runbookName, body, options),
    addStep: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      body: RunbookStepAddRequestUnion,
      options?: RunbooksAddStepOptionalParams,
    ) => addStep(context, resourceGroupName, projectName, runbookName, body, options),
    validateInput: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      options?: RunbooksValidateInputOptionalParams,
    ) => validateInput(context, resourceGroupName, projectName, runbookName, options),
    generateDownloadUrl: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      body: ArtifactDownloadUrlRequestUnion,
      options?: RunbooksGenerateDownloadUrlOptionalParams,
    ) => generateDownloadUrl(context, resourceGroupName, projectName, runbookName, body, options),
    generateUploadUrl: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      body: ArtifactUploadUrlRequest,
      options?: RunbooksGenerateUploadUrlOptionalParams,
    ) => generateUploadUrl(context, resourceGroupName, projectName, runbookName, body, options),
    regenerate: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      options?: RunbooksRegenerateOptionalParams,
    ) => regenerate(context, resourceGroupName, projectName, runbookName, options),
    execute: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      options?: RunbooksExecuteOptionalParams,
    ) => execute(context, resourceGroupName, projectName, runbookName, options),
    delete: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      options?: RunbooksDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, runbookName, options),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: RunbooksListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      options?: RunbooksGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, runbookName, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      resource: Runbook,
      options?: RunbooksCreateOptionalParams,
    ) => create(context, resourceGroupName, projectName, runbookName, resource, options),
  };
}

export function _getRunbooksOperations(context: MigrateWavesManagementContext): RunbooksOperations {
  return {
    ..._getRunbooks(context),
  };
}
