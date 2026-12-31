// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateWavesManagementContext as Client } from "../index.js";
import type {
  RunbookExecution,
  ArtifactUploadUrlRequest,
  ArtifactUploadUrlResponse,
  ArtifactDownloadUrlRequestUnion,
  ArtifactDownloadUrlResponse,
  _RunbookExecutionListResult,
  RunbookExecutionPatch,
  RunbookExecutionActionRequest,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  runbookExecutionDeserializer,
  artifactUploadUrlRequestSerializer,
  artifactUploadUrlResponseDeserializer,
  artifactDownloadUrlRequestUnionSerializer,
  artifactDownloadUrlResponseDeserializer,
  _runbookExecutionListResultDeserializer,
  runbookExecutionPatchSerializer,
  runbookExecutionActionRequestSerializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  RunbookExecutionsProvideApprovalOptionalParams,
  RunbookExecutionsUpdateStepStatusOptionalParams,
  RunbookExecutionsPerformActionOptionalParams,
  RunbookExecutionsGenerateUploadUrlOptionalParams,
  RunbookExecutionsGenerateDownloadUrlOptionalParams,
  RunbookExecutionsUpdateOptionalParams,
  RunbookExecutionsListByParentOptionalParams,
  RunbookExecutionsGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _provideApprovalSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  runbookExecutionName: string,
  body: RunbookExecutionActionRequest,
  options: RunbookExecutionsProvideApprovalOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}/provideApproval{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      runbookExecutionName: runbookExecutionName,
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
    body: runbookExecutionActionRequestSerializer(body),
  });
}

export async function _provideApprovalDeserialize(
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

/** Provides an approval decision for a step in the runbook execution. */
export function provideApproval(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  runbookExecutionName: string,
  body: RunbookExecutionActionRequest,
  options: RunbookExecutionsProvideApprovalOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<RunbookExecution>, RunbookExecution> {
  return getLongRunningPoller(context, _provideApprovalDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _provideApprovalSend(
        context,
        resourceGroupName,
        projectName,
        runbookName,
        runbookExecutionName,
        body,
        options,
      ),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-08-01-preview",
  }) as PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
}

export function _updateStepStatusSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  runbookExecutionName: string,
  body: RunbookExecutionActionRequest,
  options: RunbookExecutionsUpdateStepStatusOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}/updateStepStatus{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      runbookExecutionName: runbookExecutionName,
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
    body: runbookExecutionActionRequestSerializer(body),
  });
}

export async function _updateStepStatusDeserialize(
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

/** Updates the status of a step in the runbook execution. */
export function updateStepStatus(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  runbookExecutionName: string,
  body: RunbookExecutionActionRequest,
  options: RunbookExecutionsUpdateStepStatusOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<RunbookExecution>, RunbookExecution> {
  return getLongRunningPoller(context, _updateStepStatusDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _updateStepStatusSend(
        context,
        resourceGroupName,
        projectName,
        runbookName,
        runbookExecutionName,
        body,
        options,
      ),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-08-01-preview",
  }) as PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
}

export function _performActionSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  runbookExecutionName: string,
  body: RunbookExecutionActionRequest,
  options: RunbookExecutionsPerformActionOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}/performAction{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      runbookExecutionName: runbookExecutionName,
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
    body: runbookExecutionActionRequestSerializer(body),
  });
}

export async function _performActionDeserialize(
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

/** Performs an action on the runbook execution. */
export function performAction(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  runbookExecutionName: string,
  body: RunbookExecutionActionRequest,
  options: RunbookExecutionsPerformActionOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<RunbookExecution>, RunbookExecution> {
  return getLongRunningPoller(context, _performActionDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _performActionSend(
        context,
        resourceGroupName,
        projectName,
        runbookName,
        runbookExecutionName,
        body,
        options,
      ),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-08-01-preview",
  }) as PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
}

export function _generateUploadUrlSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  runbookExecutionName: string,
  body: ArtifactUploadUrlRequest,
  options: RunbookExecutionsGenerateUploadUrlOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}/generateUploadUrl{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      runbookExecutionName: runbookExecutionName,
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

/** Generates an upload URL for runbook execution artifact content. */
export async function generateUploadUrl(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  runbookExecutionName: string,
  body: ArtifactUploadUrlRequest,
  options: RunbookExecutionsGenerateUploadUrlOptionalParams = { requestOptions: {} },
): Promise<ArtifactUploadUrlResponse> {
  const result = await _generateUploadUrlSend(
    context,
    resourceGroupName,
    projectName,
    runbookName,
    runbookExecutionName,
    body,
    options,
  );
  return _generateUploadUrlDeserialize(result);
}

export function _generateDownloadUrlSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  runbookExecutionName: string,
  body: ArtifactDownloadUrlRequestUnion,
  options: RunbookExecutionsGenerateDownloadUrlOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}/generateDownloadUrl{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      runbookExecutionName: runbookExecutionName,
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

/** Generates a download URL for runbook execution artifact content. */
export async function generateDownloadUrl(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  runbookExecutionName: string,
  body: ArtifactDownloadUrlRequestUnion,
  options: RunbookExecutionsGenerateDownloadUrlOptionalParams = { requestOptions: {} },
): Promise<ArtifactDownloadUrlResponse> {
  const result = await _generateDownloadUrlSend(
    context,
    resourceGroupName,
    projectName,
    runbookName,
    runbookExecutionName,
    body,
    options,
  );
  return _generateDownloadUrlDeserialize(result);
}

export function _updateSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  runbookExecutionName: string,
  properties: RunbookExecutionPatch,
  options: RunbookExecutionsUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      runbookExecutionName: runbookExecutionName,
      "api%2Dversion": context.apiVersion ?? "2026-08-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).patch({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: runbookExecutionPatchSerializer(properties),
  });
}

export async function _updateDeserialize(result: PathUncheckedResponse): Promise<RunbookExecution> {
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

/** Updates a runbook execution. */
export function update(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  runbookExecutionName: string,
  properties: RunbookExecutionPatch,
  options: RunbookExecutionsUpdateOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<RunbookExecution>, RunbookExecution> {
  return getLongRunningPoller(context, _updateDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _updateSend(
        context,
        resourceGroupName,
        projectName,
        runbookName,
        runbookExecutionName,
        properties,
        options,
      ),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-08-01-preview",
  }) as PollerLike<OperationState<RunbookExecution>, RunbookExecution>;
}

export function _listByParentSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  options: RunbookExecutionsListByParentOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions{?api%2Dversion}",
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

export async function _listByParentDeserialize(
  result: PathUncheckedResponse,
): Promise<_RunbookExecutionListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _runbookExecutionListResultDeserializer(result.body);
}

/** Lists executions of a runbook. */
export function listByParent(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  options: RunbookExecutionsListByParentOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<RunbookExecution> {
  return buildPagedAsyncIterator(
    context,
    () => _listByParentSend(context, resourceGroupName, projectName, runbookName, options),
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
  runbookExecutionName: string,
  options: RunbookExecutionsGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      runbookName: runbookName,
      runbookExecutionName: runbookExecutionName,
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

export async function _getDeserialize(result: PathUncheckedResponse): Promise<RunbookExecution> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return runbookExecutionDeserializer(result.body);
}

/** Gets a runbook execution. */
export async function get(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  runbookName: string,
  runbookExecutionName: string,
  options: RunbookExecutionsGetOptionalParams = { requestOptions: {} },
): Promise<RunbookExecution> {
  const result = await _getSend(
    context,
    resourceGroupName,
    projectName,
    runbookName,
    runbookExecutionName,
    options,
  );
  return _getDeserialize(result);
}
