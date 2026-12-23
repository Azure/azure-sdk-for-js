// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext as Client } from "../index.js";
import type {
  WebAppAssessmentV3,
  _WebAppAssessmentV3ListResult,
  DownloadUrl,
} from "../../models/models.js";
import {
  webAppAssessmentV3Serializer,
  webAppAssessmentV3Deserializer,
  errorResponseDeserializer,
  _webAppAssessmentV3ListResultDeserializer,
  _downloadUrlRequestSerializer,
  downloadUrlDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  WebAppAssessmentV3OperationsDownloadUrlOptionalParams,
  WebAppAssessmentV3OperationsDeleteOptionalParams,
  WebAppAssessmentV3OperationsCreateOptionalParams,
  WebAppAssessmentV3OperationsListByParentOptionalParams,
  WebAppAssessmentV3OperationsGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _downloadUrlSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  assessmentName: string,
  body: Record<string, any>,
  options: WebAppAssessmentV3OperationsDownloadUrlOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppAssessments/{assessmentName}/downloadUrl{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      assessmentName: assessmentName,
      "api%2Dversion": context.apiVersion ?? "2024-03-03-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: _downloadUrlRequestSerializer(body),
  });
}

export async function _downloadUrlDeserialize(result: PathUncheckedResponse): Promise<DownloadUrl> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return downloadUrlDeserializer(result.body);
}

/** A long-running resource action. */
export function downloadUrl(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  assessmentName: string,
  body: Record<string, any>,
  options: WebAppAssessmentV3OperationsDownloadUrlOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<DownloadUrl>, DownloadUrl> {
  return getLongRunningPoller(context, _downloadUrlDeserialize, ["200", "202", "201"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _downloadUrlSend(context, resourceGroupName, projectName, assessmentName, body, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2024-03-03-preview",
  }) as PollerLike<OperationState<DownloadUrl>, DownloadUrl>;
}

export function _$deleteSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  assessmentName: string,
  options: WebAppAssessmentV3OperationsDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppAssessments/{assessmentName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      assessmentName: assessmentName,
      "api%2Dversion": context.apiVersion ?? "2024-03-03-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).delete({ ...operationOptionsToRequestParameters(options) });
}

export async function _$deleteDeserialize(result: PathUncheckedResponse): Promise<void> {
  const expectedStatuses = ["200", "204"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return;
}

/** Delete a WebAppAssessmentV3 */
export async function $delete(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  assessmentName: string,
  options: WebAppAssessmentV3OperationsDeleteOptionalParams = { requestOptions: {} },
): Promise<void> {
  const result = await _$deleteSend(
    context,
    resourceGroupName,
    projectName,
    assessmentName,
    options,
  );
  return _$deleteDeserialize(result);
}

export function _createSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  assessmentName: string,
  resource: WebAppAssessmentV3,
  options: WebAppAssessmentV3OperationsCreateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppAssessments/{assessmentName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      assessmentName: assessmentName,
      "api%2Dversion": context.apiVersion ?? "2024-03-03-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).put({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: webAppAssessmentV3Serializer(resource),
  });
}

export async function _createDeserialize(
  result: PathUncheckedResponse,
): Promise<WebAppAssessmentV3> {
  const expectedStatuses = ["200", "201", "202"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return webAppAssessmentV3Deserializer(result.body);
}

/** Create a WebAppAssessmentV3 */
export function create(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  assessmentName: string,
  resource: WebAppAssessmentV3,
  options: WebAppAssessmentV3OperationsCreateOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<WebAppAssessmentV3>, WebAppAssessmentV3> {
  return getLongRunningPoller(context, _createDeserialize, ["200", "201", "202"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _createSend(context, resourceGroupName, projectName, assessmentName, resource, options),
    resourceLocationConfig: "azure-async-operation",
    apiVersion: context.apiVersion ?? "2024-03-03-preview",
  }) as PollerLike<OperationState<WebAppAssessmentV3>, WebAppAssessmentV3>;
}

export function _listByParentSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  options: WebAppAssessmentV3OperationsListByParentOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppAssessments{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      "api%2Dversion": context.apiVersion ?? "2024-03-03-preview",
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
): Promise<_WebAppAssessmentV3ListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _webAppAssessmentV3ListResultDeserializer(result.body);
}

/** List WebAppAssessmentV3 resources by AssessmentProject */
export function listByParent(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  options: WebAppAssessmentV3OperationsListByParentOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<WebAppAssessmentV3> {
  return buildPagedAsyncIterator(
    context,
    () => _listByParentSend(context, resourceGroupName, projectName, options),
    _listByParentDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2024-03-03-preview",
    },
  );
}

export function _getSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  assessmentName: string,
  options: WebAppAssessmentV3OperationsGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppAssessments/{assessmentName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      assessmentName: assessmentName,
      "api%2Dversion": context.apiVersion ?? "2024-03-03-preview",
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

export async function _getDeserialize(result: PathUncheckedResponse): Promise<WebAppAssessmentV3> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return webAppAssessmentV3Deserializer(result.body);
}

/** Get a WebAppAssessmentV3 */
export async function get(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  assessmentName: string,
  options: WebAppAssessmentV3OperationsGetOptionalParams = { requestOptions: {} },
): Promise<WebAppAssessmentV3> {
  const result = await _getSend(context, resourceGroupName, projectName, assessmentName, options);
  return _getDeserialize(result);
}
