// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateWavesManagementContext as Client } from "../index.js";
import type {
  Runbook,
  _RunbookListResult,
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
import {
  errorResponseDeserializer,
  runbookSerializer,
  runbookDeserializer,
  _runbookListResultDeserializer,
  runbookExecutionDeserializer,
  artifactUploadUrlRequestSerializer,
  artifactUploadUrlResponseDeserializer,
  artifactDownloadUrlRequestUnionSerializer,
  artifactDownloadUrlResponseDeserializer,
  runbookStepAddRequestUnionSerializer,
  runbookStepUpdateRequestSerializer,
  runbookStepDeleteRequestSerializer,
  runbookWorkstreamsMergeRequestSerializer,
  runbookWorkstreamSplitRequestSerializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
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
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _splitWorkstreamSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  body: RunbookWorkstreamSplitRequest,
  options: RunbooksSplitWorkstreamOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/splitWorkstream{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: runbookWorkstreamSplitRequestSerializer(body),
  });
}

export async function _splitWorkstreamDeserialize(result: PathUncheckedResponse): Promise<Runbook> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return runbookDeserializer(result.body);
}

/** Splits selected steps into a new runbook workstream. */
export function splitWorkstream(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  body: RunbookWorkstreamSplitRequest,
  options: RunbooksSplitWorkstreamOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<Runbook>, Runbook> {
  return getLongRunningPoller(context, _splitWorkstreamDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _splitWorkstreamSend(context, resourceGroupName, projectName, runbookName, body, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-08-01-preview",
  }) as PollerLike<OperationState<Runbook>, Runbook>;
}

export function _mergeWorkstreamsSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  body: RunbookWorkstreamsMergeRequest,
  options: RunbooksMergeWorkstreamsOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/mergeWorkstreams{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: runbookWorkstreamsMergeRequestSerializer(body),
  });
}

export async function _mergeWorkstreamsDeserialize(
  result: PathUncheckedResponse,
): Promise<Runbook> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return runbookDeserializer(result.body);
}

/** Merges multiple runbook workstreams into one workstream. */
export function mergeWorkstreams(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  body: RunbookWorkstreamsMergeRequest,
  options: RunbooksMergeWorkstreamsOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<Runbook>, Runbook> {
  return getLongRunningPoller(context, _mergeWorkstreamsDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _mergeWorkstreamsSend(context, resourceGroupName, projectName, runbookName, body, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-08-01-preview",
  }) as PollerLike<OperationState<Runbook>, Runbook>;
}

export function _deleteStepSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  body: RunbookStepDeleteRequest,
  options: RunbooksDeleteStepOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/deleteStep{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: runbookStepDeleteRequestSerializer(body),
  });
}

export async function _deleteStepDeserialize(result: PathUncheckedResponse): Promise<Runbook> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return runbookDeserializer(result.body);
}

/** Deletes a step from the runbook. */
export function deleteStep(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  body: RunbookStepDeleteRequest,
  options: RunbooksDeleteStepOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<Runbook>, Runbook> {
  return getLongRunningPoller(context, _deleteStepDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _deleteStepSend(context, resourceGroupName, projectName, runbookName, body, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-08-01-preview",
  }) as PollerLike<OperationState<Runbook>, Runbook>;
}

export function _updateStepSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  body: RunbookStepUpdateRequest,
  options: RunbooksUpdateStepOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/updateStep{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: runbookStepUpdateRequestSerializer(body),
  });
}

export async function _updateStepDeserialize(result: PathUncheckedResponse): Promise<Runbook> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return runbookDeserializer(result.body);
}

/** Updates a step in the runbook. */
export function updateStep(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  body: RunbookStepUpdateRequest,
  options: RunbooksUpdateStepOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<Runbook>, Runbook> {
  return getLongRunningPoller(context, _updateStepDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _updateStepSend(context, resourceGroupName, projectName, runbookName, body, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-08-01-preview",
  }) as PollerLike<OperationState<Runbook>, Runbook>;
}

export function _addStepSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  body: RunbookStepAddRequestUnion,
  options: RunbooksAddStepOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/addStep{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: runbookStepAddRequestUnionSerializer(body),
  });
}

export async function _addStepDeserialize(result: PathUncheckedResponse): Promise<Runbook> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return runbookDeserializer(result.body);
}

/** Adds a step to the runbook. */
export function addStep(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  body: RunbookStepAddRequestUnion,
  options: RunbooksAddStepOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<Runbook>, Runbook> {
  return getLongRunningPoller(context, _addStepDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _addStepSend(context, resourceGroupName, projectName, runbookName, body, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-08-01-preview",
  }) as PollerLike<OperationState<Runbook>, Runbook>;
}

export function _validateInputSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  options: RunbooksValidateInputOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/validateInput{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _validateInputDeserialize(result: PathUncheckedResponse): Promise<Runbook> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return runbookDeserializer(result.body);
}

/** Validates the runbook input and returns the validated runbook. */
export function validateInput(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  options: RunbooksValidateInputOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<Runbook>, Runbook> {
  return getLongRunningPoller(context, _validateInputDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _validateInputSend(context, resourceGroupName, projectName, runbookName, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-08-01-preview",
  }) as PollerLike<OperationState<Runbook>, Runbook>;
}

export function _generateDownloadUrlSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  body: ArtifactDownloadUrlRequestUnion,
  options: RunbooksGenerateDownloadUrlOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/generateDownloadUrl{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: artifactDownloadUrlRequestUnionSerializer(body),
  });
}

export async function _generateDownloadUrlDeserialize(
  result: PathUncheckedResponse,
): Promise<ArtifactDownloadUrlResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return artifactDownloadUrlResponseDeserializer(result.body);
}

/** Generates a download URL for runbook artifact content. */
export async function generateDownloadUrl(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  body: ArtifactDownloadUrlRequestUnion,
  options: RunbooksGenerateDownloadUrlOptionalParams = { requestOptions: {} },
): Promise<ArtifactDownloadUrlResponse> {
  const result = await _generateDownloadUrlSend(
    context,
    resourceGroupName,
    projectName,
    runbookName,
    body,
    options,
  );
  return _generateDownloadUrlDeserialize(result);
}

export function _generateUploadUrlSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  body: ArtifactUploadUrlRequest,
  options: RunbooksGenerateUploadUrlOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/generateUploadUrl{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: artifactUploadUrlRequestSerializer(body),
  });
}

export async function _generateUploadUrlDeserialize(
  result: PathUncheckedResponse,
): Promise<ArtifactUploadUrlResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return artifactUploadUrlResponseDeserializer(result.body);
}

/** Generates an upload URL for runbook artifact content. */
export async function generateUploadUrl(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  body: ArtifactUploadUrlRequest,
  options: RunbooksGenerateUploadUrlOptionalParams = { requestOptions: {} },
): Promise<ArtifactUploadUrlResponse> {
  const result = await _generateUploadUrlSend(
    context,
    resourceGroupName,
    projectName,
    runbookName,
    body,
    options,
  );
  return _generateUploadUrlDeserialize(result);
}

export function _regenerateSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  options: RunbooksRegenerateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/regenerate{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _regenerateDeserialize(result: PathUncheckedResponse): Promise<Runbook> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return runbookDeserializer(result.body);
}

/** Regenerates the runbook from its current scope and configuration. */
export function regenerate(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  options: RunbooksRegenerateOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<Runbook>, Runbook> {
  return getLongRunningPoller(context, _regenerateDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _regenerateSend(context, resourceGroupName, projectName, runbookName, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-08-01-preview",
  }) as PollerLike<OperationState<Runbook>, Runbook>;
}

export function _executeSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  options: RunbooksExecuteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/execute{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _executeDeserialize(
  result: PathUncheckedResponse,
): Promise<RunbookExecution> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return runbookExecutionDeserializer(result.body);
}

/** Starts an execution of the runbook. */
export function execute(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  options: RunbooksExecuteOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<RunbookExecution>, RunbookExecution> {
  return getLongRunningPoller(context, _executeDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _executeSend(context, resourceGroupName, projectName, runbookName, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-08-01-preview",
  }) as PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
}

export function _$deleteSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  options: RunbooksDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).delete({ ...operationOptionsToRequestParameters(options) });
}

export async function _$deleteDeserialize(result: PathUncheckedResponse): Promise<void> {
  const expectedStatuses = ["202", "204", "200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return;
}

/** Deletes a runbook. */
export function $delete(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  options: RunbooksDeleteOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<void>, void> {
  return getLongRunningPoller(context, _$deleteDeserialize, ["202", "204", "200"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _$deleteSend(context, resourceGroupName, projectName, runbookName, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-08-01-preview",
  }) as PollerLike<OperationState<void>, void>;
}

export function _listByParentSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  options: RunbooksListByParentOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _listByParentDeserialize(
  result: PathUncheckedResponse,
): Promise<_RunbookListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _runbookListResultDeserializer(result.body);
}

/** Lists runbooks in a migrate project. */
export function listByParent(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  options: RunbooksListByParentOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<Runbook> {
  return buildPagedAsyncIterator(
    context,
    () => _listByParentSend(context, resourceGroupName, projectName, options),
    _listByParentDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-08-01-preview",
    },
  );
}

export function _getSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  options: RunbooksGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _getDeserialize(result: PathUncheckedResponse): Promise<Runbook> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return runbookDeserializer(result.body);
}

/** Gets a runbook. */
export async function get(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  options: RunbooksGetOptionalParams = { requestOptions: {} },
): Promise<Runbook> {
  const result = await _getSend(context, resourceGroupName, projectName, runbookName, options);
  return _getDeserialize(result);
}

export function _createSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  resource: Runbook,
  options: RunbooksCreateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).put({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: runbookSerializer(resource),
  });
}

export async function _createDeserialize(result: PathUncheckedResponse): Promise<Runbook> {
  const expectedStatuses = ["200", "201", "202"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return runbookDeserializer(result.body);
}

/** Creates or updates a runbook. */
export function create(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  resource: Runbook,
  options: RunbooksCreateOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<Runbook>, Runbook> {
  return getLongRunningPoller(context, _createDeserialize, ["200", "201", "202"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _createSend(context, resourceGroupName, projectName, runbookName, resource, options),
    resourceLocationConfig: "azure-async-operation",
    apiVersion: context.apiVersion ?? "2026-08-01-preview",
  }) as PollerLike<OperationState<Runbook>, Runbook>;
}
