// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  generateUploadUrl,
  generateDownloadUrl,
  execute,
  regenerate,
  validateInput,
  mergeWorkstreams,
  splitWorkstream,
  deleteStep,
  updateStep,
  addStep,
  $delete,
  listByParent,
  get,
  createOrUpdate,
} from "../../api/runbooks/operations.js";
import type {
  RunbooksGenerateUploadUrlOptionalParams,
  RunbooksGenerateDownloadUrlOptionalParams,
  RunbooksExecuteOptionalParams,
  RunbooksRegenerateOptionalParams,
  RunbooksValidateInputOptionalParams,
  RunbooksMergeWorkstreamsOptionalParams,
  RunbooksSplitWorkstreamOptionalParams,
  RunbooksDeleteStepOptionalParams,
  RunbooksUpdateStepOptionalParams,
  RunbooksAddStepOptionalParams,
  RunbooksDeleteOptionalParams,
  RunbooksListByParentOptionalParams,
  RunbooksGetOptionalParams,
  RunbooksCreateOrUpdateOptionalParams,
} from "../../api/runbooks/options.js";
import type {
  Runbook,
  AddRunbookStepRequest,
  UpdateRunbookStepRequest,
  DeleteRunbookStepRequest,
  SplitRunbookWorkstreamRequest,
  MergeRunbookWorkstreamsRequest,
  RunbookExecution,
  GenerateDownloadUrlRequest,
  GenerateDownloadUrlResponse,
  GenerateUploadUrlRequest,
  GenerateUploadUrlResponse,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a Runbooks operations. */
export interface RunbooksOperations {
  /** Get a URL to upload runbook content. */
  generateUploadUrl: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    body: GenerateUploadUrlRequest,
    options?: RunbooksGenerateUploadUrlOptionalParams,
  ) => Promise<GenerateUploadUrlResponse>;
  /** Get a URL to download runbook content. */
  generateDownloadUrl: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    body: GenerateDownloadUrlRequest,
    options?: RunbooksGenerateDownloadUrlOptionalParams,
  ) => Promise<GenerateDownloadUrlResponse>;
  /** Start an execution of a runbook. */
  execute: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    options?: RunbooksExecuteOptionalParams,
  ) => PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
  /** Regenerate a runbook from its current scope and configuration. */
  regenerate: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    options?: RunbooksRegenerateOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
  /** Validate the input of a runbook. */
  validateInput: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    options?: RunbooksValidateInputOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
  /** Merge workstreams of a runbook into a single workstream. */
  mergeWorkstreams: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    body: MergeRunbookWorkstreamsRequest,
    options?: RunbooksMergeWorkstreamsOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
  /** Split steps of a workstream into a new workstream. */
  splitWorkstream: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    body: SplitRunbookWorkstreamRequest,
    options?: RunbooksSplitWorkstreamOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
  /** Delete a step from a runbook. */
  deleteStep: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    body: DeleteRunbookStepRequest,
    options?: RunbooksDeleteStepOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
  /** Update a step of a runbook. */
  updateStep: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    body: UpdateRunbookStepRequest,
    options?: RunbooksUpdateStepOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
  /** Add a step to a runbook. */
  addStep: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    body: AddRunbookStepRequest,
    options?: RunbooksAddStepOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
  /** Delete a Runbook */
  delete: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    options?: RunbooksDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** List Runbook resources by MigrateProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: RunbooksListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<Runbook>;
  /** Get a Runbook */
  get: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    options?: RunbooksGetOptionalParams,
  ) => Promise<Runbook>;
  /** Create a Runbook */
  createOrUpdate: (
    resourceGroupName: string,
    projectName: string,
    runbookName: string,
    resource: Runbook,
    options?: RunbooksCreateOrUpdateOptionalParams,
  ) => PollerLike<OperationState<Runbook>, Runbook>;
}

function _getRunbooks(context: MigrateContext) {
  return {
    generateUploadUrl: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      body: GenerateUploadUrlRequest,
      options?: RunbooksGenerateUploadUrlOptionalParams,
    ) => generateUploadUrl(context, resourceGroupName, projectName, runbookName, body, options),
    generateDownloadUrl: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      body: GenerateDownloadUrlRequest,
      options?: RunbooksGenerateDownloadUrlOptionalParams,
    ) => generateDownloadUrl(context, resourceGroupName, projectName, runbookName, body, options),
    execute: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      options?: RunbooksExecuteOptionalParams,
    ) => execute(context, resourceGroupName, projectName, runbookName, options),
    regenerate: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      options?: RunbooksRegenerateOptionalParams,
    ) => regenerate(context, resourceGroupName, projectName, runbookName, options),
    validateInput: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      options?: RunbooksValidateInputOptionalParams,
    ) => validateInput(context, resourceGroupName, projectName, runbookName, options),
    mergeWorkstreams: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      body: MergeRunbookWorkstreamsRequest,
      options?: RunbooksMergeWorkstreamsOptionalParams,
    ) => mergeWorkstreams(context, resourceGroupName, projectName, runbookName, body, options),
    splitWorkstream: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      body: SplitRunbookWorkstreamRequest,
      options?: RunbooksSplitWorkstreamOptionalParams,
    ) => splitWorkstream(context, resourceGroupName, projectName, runbookName, body, options),
    deleteStep: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      body: DeleteRunbookStepRequest,
      options?: RunbooksDeleteStepOptionalParams,
    ) => deleteStep(context, resourceGroupName, projectName, runbookName, body, options),
    updateStep: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      body: UpdateRunbookStepRequest,
      options?: RunbooksUpdateStepOptionalParams,
    ) => updateStep(context, resourceGroupName, projectName, runbookName, body, options),
    addStep: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      body: AddRunbookStepRequest,
      options?: RunbooksAddStepOptionalParams,
    ) => addStep(context, resourceGroupName, projectName, runbookName, body, options),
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
    createOrUpdate: (
      resourceGroupName: string,
      projectName: string,
      runbookName: string,
      resource: Runbook,
      options?: RunbooksCreateOrUpdateOptionalParams,
    ) => createOrUpdate(context, resourceGroupName, projectName, runbookName, resource, options),
  };
}

export function _getRunbooksOperations(context: MigrateContext): RunbooksOperations {
  return {
    ..._getRunbooks(context),
  };
}
