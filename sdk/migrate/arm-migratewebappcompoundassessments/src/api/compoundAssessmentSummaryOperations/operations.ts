// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext as Client } from "../index.js";
import type {
  WebAppCompoundAssessmentSummary,
  _WebAppCompoundAssessmentSummaryListResult,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  webAppCompoundAssessmentSummaryDeserializer,
  _webAppCompoundAssessmentSummaryListResultDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  CompoundAssessmentSummaryOperationsListByParentOptionalParams,
  CompoundAssessmentSummaryOperationsGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listByParentSend(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  compoundAssessmentName: string,
  options: CompoundAssessmentSummaryOperationsListByParentOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppCompoundAssessments/{compoundAssessmentName}/summaries{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      compoundAssessmentName: compoundAssessmentName,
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
): Promise<_WebAppCompoundAssessmentSummaryListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _webAppCompoundAssessmentSummaryListResultDeserializer(result.body);
}

/** List WebAppCompoundAssessmentSummary resources by CompoundAssessment */
export function listByParent(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  compoundAssessmentName: string,
  options: CompoundAssessmentSummaryOperationsListByParentOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<WebAppCompoundAssessmentSummary> {
  return buildPagedAsyncIterator(
    context,
    () =>
      _listByParentSend(context, resourceGroupName, projectName, compoundAssessmentName, options),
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
  compoundAssessmentName: string,
  summaryName: string,
  options: CompoundAssessmentSummaryOperationsGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppCompoundAssessments/{compoundAssessmentName}/summaries/{summaryName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      projectName: projectName,
      compoundAssessmentName: compoundAssessmentName,
      summaryName: summaryName,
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

export async function _getDeserialize(
  result: PathUncheckedResponse,
): Promise<WebAppCompoundAssessmentSummary> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return webAppCompoundAssessmentSummaryDeserializer(result.body);
}

/** Get a WebAppCompoundAssessmentSummary */
export async function get(
  context: Client,
  resourceGroupName: string,
  projectName: string,
  compoundAssessmentName: string,
  summaryName: string,
  options: CompoundAssessmentSummaryOperationsGetOptionalParams = { requestOptions: {} },
): Promise<WebAppCompoundAssessmentSummary> {
  const result = await _getSend(
    context,
    resourceGroupName,
    projectName,
    compoundAssessmentName,
    summaryName,
    options,
  );
  return _getDeserialize(result);
}
