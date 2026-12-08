// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AIProjectContext as Client } from "../../index.js";
import type {
  _PagedJob,
  TrainingJob,
  _ArtifactList,
  TrainingJobArtifact,
  TrainingJobArtifactContentInformation,
} from "../../../models/models.js";
import {
  _pagedJobDeserializer,
  trainingJobSerializer,
  trainingJobDeserializer,
  trainingJobsErrorResponseDeserializer,
  _artifactListDeserializer,
  trainingJobArtifactContentInformationDeserializer,
} from "../../../models/models.js";
import type { PagedAsyncIterableIterator } from "@azure/core-paging";
import { buildPagedAsyncIterator } from "../../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../../static-helpers/urlTemplate.js";
import type {
  BetaTrainingJobsCancelOptionalParams,
  BetaTrainingJobsDeleteOptionalParams,
  BetaTrainingJobsCreateOrUpdateOptionalParams,
  BetaTrainingJobsGetArtifactContentInformationOptionalParams,
  BetaTrainingJobsListArtifactsOptionalParams,
  BetaTrainingJobsGetOptionalParams,
  BetaTrainingJobsListOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _cancelSend(
  context: Client,
  name: string,
  options: BetaTrainingJobsCancelOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const foundryFeatures = "Jobs=V1Preview";

  const path = expandUrlTemplate(
    "/training_jobs/{name}:cancel{?api-version}",
    {
      name: name,
      "api-version": context.apiVersion ?? "v1",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    headers: { "foundry-features": foundryFeatures, ...options.requestOptions?.headers },
  });
}

export async function _cancelDeserialize(result: PathUncheckedResponse): Promise<void> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = trainingJobsErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return;
}

/** Request cancellation of a job. Returns 200 with no body after the cancellation request is processed, or if the job is already terminal. This acknowledgement does not guarantee that training has stopped or will end as `Canceled`. Use `get` to observe execution state; `Completed` or `Failed` may be observed if execution finishes before cancellation takes effect. A missing or deleted job returns 404, and a job that has not been submitted can return 409. Request failures use the normal API error response, not an asynchronous operation result. No operation monitor or polling URL is returned. */
export async function cancel(
  context: Client,
  name: string,
  options: BetaTrainingJobsCancelOptionalParams = { requestOptions: {} },
): Promise<void> {
  const result = await _cancelSend(context, name, options);
  return _cancelDeserialize(result);
}

export function _$deleteSend(
  context: Client,
  name: string,
  options: BetaTrainingJobsDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const foundryFeatures = "Jobs=V1Preview";

  const path = expandUrlTemplate(
    "/training_jobs/{name}{?api-version}",
    {
      name: name,
      "api-version": context.apiVersion ?? "v1",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).delete({
    ...operationOptionsToRequestParameters(options),
    headers: { "foundry-features": foundryFeatures, ...options.requestOptions?.headers },
  });
}

export async function _$deleteDeserialize(result: PathUncheckedResponse): Promise<void> {
  const expectedStatuses = ["204"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = trainingJobsErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return;
}

/** Soft-delete a job resource by name. Returns 204 with no body when the resource is marked deleted, including when it is already deleted or missing. Deleting an active submitted job can return 409; cancel the job and observe a terminal execution state before retrying deletion. The request does not return an operation monitor or wait for physical cleanup. A subsequent `get` returns 404; no delete polling is required. */
export async function $delete(
  context: Client,
  name: string,
  options: BetaTrainingJobsDeleteOptionalParams = { requestOptions: {} },
): Promise<void> {
  const result = await _$deleteSend(context, name, options);
  return _$deleteDeserialize(result);
}

export function _createOrUpdateSend(
  context: Client,
  name: string,
  trainingJob: TrainingJob,
  options: BetaTrainingJobsCreateOrUpdateOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const foundryFeatures = "Jobs=V1Preview";

  const path = expandUrlTemplate(
    "/training_jobs/{name}{?api-version}",
    {
      name: name,
      "api-version": context.apiVersion ?? "v1",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).put({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: {
      "foundry-features": foundryFeatures,
      accept: "application/json",
      ...options.requestOptions?.headers,
    },
    body: trainingJobSerializer(trainingJob),
  });
}

export async function _createOrUpdateDeserialize(
  result: PathUncheckedResponse,
): Promise<TrainingJob> {
  const expectedStatuses = ["201", "200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = trainingJobsErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return trainingJobDeserializer(result.body);
}

/** Create, replay, or update a named job resource without waiting for training to finish. The first request pins the submitted configuration. Retry the same name with the same configuration to reuse the persisted job or resume an incomplete submission, rather than create another execution. Returns 201 for the create/resume path or 200 for an existing tracked job, including a no-op replay. A deleted name cannot be reused (409); use a new name for a new execution. Changing submitted command, environment, compute, code, experiment, bindings, resources, distribution, limits, services, or priority is rejected with 400. While submission is incomplete, retries must reproduce the original submitted configuration; metadata changes must wait until submission is tracked. Once tracked, running and terminal jobs permit changes only to display name, description, tags and user properties, without restarting execution. Omitted metadata stays unchanged; empty text clears display name/description. Supplied tags replace the entire map and an empty map clears it. User properties add new keys only: existing values cannot change and omitted keys are preserved. Concurrent metadata writes can return 409; read the latest job and retry the intended change. No public ETag precondition or conditional-write guarantee is provided, so a read-modify-write sequence is not protected against intervening writes. Use `get` to observe execution state. */
export async function createOrUpdate(
  context: Client,
  name: string,
  trainingJob: TrainingJob,
  options: BetaTrainingJobsCreateOrUpdateOptionalParams = { requestOptions: {} },
): Promise<TrainingJob> {
  const result = await _createOrUpdateSend(context, name, trainingJob, options);
  return _createOrUpdateDeserialize(result);
}

export function _getArtifactContentInformationSend(
  context: Client,
  name: string,
  path: string,
  options: BetaTrainingJobsGetArtifactContentInformationOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const foundryFeatures = "Jobs=V1Preview";

  const path_1 = expandUrlTemplate(
    "/training_jobs/{name}/artifacts:get_content_info{?api-version,path}",
    {
      name: name,
      path: path,
      "api-version": context.apiVersion ?? "v1",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path_1).get({
    ...operationOptionsToRequestParameters(options),
    headers: {
      "foundry-features": foundryFeatures,
      accept: "application/json",
      ...options.requestOptions?.headers,
    },
  });
}

export async function _getArtifactContentInformationDeserialize(
  result: PathUncheckedResponse,
): Promise<TrainingJobArtifactContentInformation> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = trainingJobsErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return trainingJobArtifactContentInformationDeserializer(result.body);
}

/** Get content access information for one artifact identified by its exact path. Returns a download URI and the byte length when available; this operation does not list a directory or return a page of artifacts. Returns 400 if `path` is omitted, empty, or whitespace-only. Returns 404 if the job is missing or deleted, or no artifact exists at the exact case-sensitive path. Failures use the training jobs error response. */
export async function getArtifactContentInformation(
  context: Client,
  name: string,
  path: string,
  options: BetaTrainingJobsGetArtifactContentInformationOptionalParams = { requestOptions: {} },
): Promise<TrainingJobArtifactContentInformation> {
  const result = await _getArtifactContentInformationSend(context, name, path, options);
  return _getArtifactContentInformationDeserialize(result);
}

export function _listArtifactsSend(
  context: Client,
  name: string,
  options: BetaTrainingJobsListArtifactsOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const foundryFeatures = "Jobs=V1Preview";

  const path = expandUrlTemplate(
    "/training_jobs/{name}/artifacts{?$skipToken,api-version,maxpagesize,path}",
    {
      name: name,
      path: options?.path,
      $skipToken: options?.skipToken,
      maxpagesize: options?.maxPageSize,
      "api-version": context.apiVersion ?? "v1",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: {
      "foundry-features": foundryFeatures,
      accept: "application/json",
      ...options.requestOptions?.headers,
    },
  });
}

export async function _listArtifactsDeserialize(
  result: PathUncheckedResponse,
): Promise<_ArtifactList> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = trainingJobsErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _artifactListDeserializer(result.body);
}

/** List artifact descriptors for a job, including its log files, without returning download credentials. Logs are ordinary artifacts under the `azureml-logs/`, `user_logs/` and `system_logs/` directories. Follow `nextLink` unchanged to retrieve subsequent pages. Returns 400 if `maxpagesize` is outside 1 to 500, and 404 if the job is missing or deleted. A directory prefix with no matching artifacts returns 200 with an empty `value` array. Failures use the training jobs error response. */
export function listArtifacts(
  context: Client,
  name: string,
  options: BetaTrainingJobsListArtifactsOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<TrainingJobArtifact> {
  return buildPagedAsyncIterator(
    context,
    () => _listArtifactsSend(context, name, options),
    _listArtifactsDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "v1",
      nextPageRequestOptions: {
        ...operationOptionsToRequestParameters(options),
        headers: {
          "foundry-features": "Jobs=V1Preview",
          accept: "application/json",
          ...options.requestOptions?.headers,
        },
      },
    },
  );
}

export function _getSend(
  context: Client,
  name: string,
  options: BetaTrainingJobsGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const foundryFeatures = "Jobs=V1Preview";

  const path = expandUrlTemplate(
    "/training_jobs/{name}{?api-version}",
    {
      name: name,
      "api-version": context.apiVersion ?? "v1",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: {
      "foundry-features": foundryFeatures,
      accept: "application/json",
      ...options.requestOptions?.headers,
    },
  });
}

export async function _getDeserialize(result: PathUncheckedResponse): Promise<TrainingJob> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = trainingJobsErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return trainingJobDeserializer(result.body);
}

/** Get a job resource by name, including execution state in `properties.status` and stored failure diagnostics in `properties.error` when available. HTTP 200 means the resource was read successfully, not that training succeeded: Failed and Canceled jobs also return 200. This is a resource read, not an operation-status monitor. To observe training or cancellation, repeat this request at a client-selected interval; the service does not specify an execution-polling interval and runtime-dependent stages may be skipped. Only Completed, Failed, and Canceled are terminal execution states; tolerate additional values without assuming completion. On Failed, inspect the structured diagnostic codes/message, then list log artifacts and request content information for the selected exact path before downloading it. Missing diagnostics or logs do not imply success. Cancellation can finish as Completed or Failed rather than Canceled. A missing or soft-deleted job returns 404. */
export async function get(
  context: Client,
  name: string,
  options: BetaTrainingJobsGetOptionalParams = { requestOptions: {} },
): Promise<TrainingJob> {
  const result = await _getSend(context, name, options);
  return _getDeserialize(result);
}

export function _listSend(
  context: Client,
  options: BetaTrainingJobsListOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const foundryFeatures = "Jobs=V1Preview";

  const path = expandUrlTemplate(
    "/training_jobs{?api-version,jobType,listViewType,properties,tag}",
    {
      jobType: options?.jobType,
      tag: options?.tag,
      listViewType: options?.listViewType,
      properties: options?.properties,
      "api-version": context.apiVersion ?? "v1",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: {
      "foundry-features": foundryFeatures,
      accept: "application/json",
      ...options.requestOptions?.headers,
    },
  });
}

export async function _listDeserialize(result: PathUncheckedResponse): Promise<_PagedJob> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = trainingJobsErrorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _pagedJobDeserializer(result.body);
}

/** List job resources using the FTJ-only gateway route. Follow nextLink unchanged for subsequent pages. Artifact page sizing is configured separately by listArtifacts; this operation does not advertise an artifact maxpagesize parameter or legacy Run History page-size behavior. */
export function list(
  context: Client,
  options: BetaTrainingJobsListOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<TrainingJob> {
  return buildPagedAsyncIterator(
    context,
    () => _listSend(context, options),
    _listDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "v1",
      nextPageRequestOptions: {
        ...operationOptionsToRequestParameters(options),
        headers: {
          "foundry-features": "Jobs=V1Preview",
          accept: "application/json",
          ...options.requestOptions?.headers,
        },
      },
    },
  );
}
