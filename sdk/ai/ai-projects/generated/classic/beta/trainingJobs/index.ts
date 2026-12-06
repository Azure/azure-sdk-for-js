// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AIProjectContext } from "../../../api/aiProjectContext.js";
import {
  cancel,
  $delete,
  createOrUpdate,
  getArtifactContentInformation,
  listArtifacts,
  get,
  list,
} from "../../../api/beta/trainingJobs/operations.js";
import {
  BetaTrainingJobsCancelOptionalParams,
  BetaTrainingJobsDeleteOptionalParams,
  BetaTrainingJobsCreateOrUpdateOptionalParams,
  BetaTrainingJobsGetArtifactContentInformationOptionalParams,
  BetaTrainingJobsListArtifactsOptionalParams,
  BetaTrainingJobsGetOptionalParams,
  BetaTrainingJobsListOptionalParams,
} from "../../../api/beta/trainingJobs/options.js";
import {
  TrainingJob,
  TrainingJobArtifact,
  TrainingJobArtifactContentInformation,
} from "../../../models/models.js";
import { PagedAsyncIterableIterator } from "../../../static-helpers/pagingHelpers.js";

/** Interface representing a BetaTrainingJobs operations. */
export interface BetaTrainingJobsOperations {
  /** Request cancellation of a job. Returns 200 with no body after the cancellation request is processed, or if the job is already terminal. This acknowledgement does not guarantee that training has stopped or will end as `Canceled`. Use `get` to observe execution state; `Completed` or `Failed` may be observed if execution finishes before cancellation takes effect. A missing or deleted job returns 404, and a job that has not been submitted can return 409. Request failures use the normal API error response, not an asynchronous operation result. No operation monitor or polling URL is returned. */
  cancel: (
    foundryFeatures: "Jobs=V1Preview",
    name: string,
    options?: BetaTrainingJobsCancelOptionalParams,
  ) => Promise<void>;
  /** Soft-delete a job resource by name. Returns 204 with no body when the resource is marked deleted, including when it is already deleted or missing. Deleting an active submitted job can return 409; cancel the job and observe a terminal execution state before retrying deletion. The request does not return an operation monitor or wait for physical cleanup. A subsequent `get` returns 404; no delete polling is required. */
  delete: (
    foundryFeatures: "Jobs=V1Preview",
    name: string,
    options?: BetaTrainingJobsDeleteOptionalParams,
  ) => Promise<void>;
  /** Create, replay, or update a named job resource without waiting for training to finish. The first request pins the submitted configuration. Retry the same name with the same configuration to reuse the persisted job or resume an incomplete submission, rather than create another execution. Returns 201 for the create/resume path or 200 for an existing tracked job, including a no-op replay. A deleted name cannot be reused (409); use a new name for a new execution. Changing submitted command, environment, compute, code, experiment, bindings, resources, distribution, limits, services, or priority is rejected with 400. While submission is incomplete, retries must reproduce the original submitted configuration; metadata changes must wait until submission is tracked. Once tracked, running and terminal jobs permit changes only to display name, description, tags and user properties, without restarting execution. Omitted metadata stays unchanged; empty text clears display name/description. Supplied tags replace the entire map and an empty map clears it. User properties add new keys only: existing values cannot change and omitted keys are preserved. Concurrent metadata writes can return 409; read the latest job and retry the intended change. No public ETag precondition or conditional-write guarantee is provided, so a read-modify-write sequence is not protected against intervening writes. Use `get` to observe execution state. */
  createOrUpdate: (
    foundryFeatures: "Jobs=V1Preview",
    name: string,
    trainingJob: TrainingJob,
    options?: BetaTrainingJobsCreateOrUpdateOptionalParams,
  ) => Promise<TrainingJob>;
  /** Get content access information for one artifact identified by its exact path. Returns a download URI and the byte length when available; this operation does not list a directory or return a page of artifacts. Returns 400 if `path` is omitted, empty, or whitespace-only. Returns 404 if the job is missing or deleted, or no artifact exists at the exact case-sensitive path. Failures use the training jobs error response. */
  getArtifactContentInformation: (
    foundryFeatures: "Jobs=V1Preview",
    name: string,
    path: string,
    options?: BetaTrainingJobsGetArtifactContentInformationOptionalParams,
  ) => Promise<TrainingJobArtifactContentInformation>;
  /** List artifact descriptors for a job, including its log files, without returning download credentials. Logs are ordinary artifacts under the `azureml-logs/`, `user_logs/` and `system_logs/` directories. Follow `nextLink` unchanged to retrieve subsequent pages. Returns 400 if `maxpagesize` is outside 1 to 500, and 404 if the job is missing or deleted. A directory prefix with no matching artifacts returns 200 with an empty `value` array. Failures use the training jobs error response. */
  listArtifacts: (
    foundryFeatures: "Jobs=V1Preview",
    name: string,
    options?: BetaTrainingJobsListArtifactsOptionalParams,
  ) => PagedAsyncIterableIterator<TrainingJobArtifact>;
  /** Get a job resource by name, including execution state in `properties.status` and stored failure diagnostics in `properties.error` when available. HTTP 200 means the resource was read successfully, not that training succeeded: Failed and Canceled jobs also return 200. This is a resource read, not an operation-status monitor. To observe training or cancellation, repeat this request at a client-selected interval; the service does not specify an execution-polling interval and runtime-dependent stages may be skipped. Only Completed, Failed, and Canceled are terminal execution states; tolerate additional values without assuming completion. On Failed, inspect the structured diagnostic codes/message, then list log artifacts and request content information for the selected exact path before downloading it. Missing diagnostics or logs do not imply success. Cancellation can finish as Completed or Failed rather than Canceled. A missing or soft-deleted job returns 404. */
  get: (
    foundryFeatures: "Jobs=V1Preview",
    name: string,
    options?: BetaTrainingJobsGetOptionalParams,
  ) => Promise<TrainingJob>;
  /** List job resources using the FTJ-only gateway route. Follow nextLink unchanged for subsequent pages. Artifact page sizing is configured separately by listArtifacts; this operation does not advertise an artifact maxpagesize parameter or legacy Run History page-size behavior. */
  list: (
    foundryFeatures: "Jobs=V1Preview",
    options?: BetaTrainingJobsListOptionalParams,
  ) => PagedAsyncIterableIterator<TrainingJob>;
}

function _getBetaTrainingJobs(context: AIProjectContext) {
  return {
    cancel: (
      foundryFeatures: "Jobs=V1Preview",
      name: string,
      options?: BetaTrainingJobsCancelOptionalParams,
    ) => cancel(context, foundryFeatures, name, options),
    delete: (
      foundryFeatures: "Jobs=V1Preview",
      name: string,
      options?: BetaTrainingJobsDeleteOptionalParams,
    ) => $delete(context, foundryFeatures, name, options),
    createOrUpdate: (
      foundryFeatures: "Jobs=V1Preview",
      name: string,
      trainingJob: TrainingJob,
      options?: BetaTrainingJobsCreateOrUpdateOptionalParams,
    ) => createOrUpdate(context, foundryFeatures, name, trainingJob, options),
    getArtifactContentInformation: (
      foundryFeatures: "Jobs=V1Preview",
      name: string,
      path: string,
      options?: BetaTrainingJobsGetArtifactContentInformationOptionalParams,
    ) => getArtifactContentInformation(context, foundryFeatures, name, path, options),
    listArtifacts: (
      foundryFeatures: "Jobs=V1Preview",
      name: string,
      options?: BetaTrainingJobsListArtifactsOptionalParams,
    ) => listArtifacts(context, foundryFeatures, name, options),
    get: (
      foundryFeatures: "Jobs=V1Preview",
      name: string,
      options?: BetaTrainingJobsGetOptionalParams,
    ) => get(context, foundryFeatures, name, options),
    list: (foundryFeatures: "Jobs=V1Preview", options?: BetaTrainingJobsListOptionalParams) =>
      list(context, foundryFeatures, options),
  };
}

export function _getBetaTrainingJobsOperations(
  context: AIProjectContext,
): BetaTrainingJobsOperations {
  return {
    ..._getBetaTrainingJobs(context),
  };
}
