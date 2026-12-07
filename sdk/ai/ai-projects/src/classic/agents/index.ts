// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AIProjectContext } from "../../api/aiProjectContext.js";
import type { ResolvedTracingConfig } from "../../tracing/configuration.js";
import {
  deleteSessionFile,
  listSessionFiles,
  downloadSessionFile,
  uploadSessionFile,
  getMicrosoft365PublishDefaults,
  getMicrosoft365Package,
  publishToMicrosoft365,
  getSessionLogStream,
  listSessions,
  stopSession,
  deleteSession,
  getSession,
  createSession,
  disable,
  enable,
  downloadAgentCode,
  createVersionFromCode,
  updateAgentObject,
  patchAgentObject,
  listVersions,
  deleteVersion,
  getVersion,
  createAgentVersionFromManifest,
  createVersion,
  list,
  $delete,
  updateAgentFromManifest,
  createAgentFromManifest,
  update,
  create,
  get,
  promoteOptimizationCandidate,
  getOptimizationCandidate,
  listOptimizationCandidates,
  deleteOptimizationJob,
  cancelOptimizationJob,
  listOptimizationJobs,
  getOptimizationJob,
  estimateOptimizationJob,
  createOptimizationJob,
  createFromPrompt,
  downloadOptimizationJobFile,
  revokeAuthorization,
  grantAuthorization,
  getAuthorization,
  unpublishFromMicrosoft365,
} from "../../api/agents/operations.js";
import type {
  AgentsDeleteSessionFileOptionalParams,
  AgentsListSessionFilesOptionalParams,
  AgentsDownloadSessionFileOptionalParams,
  AgentsUploadSessionFileOptionalParams,
  GetMicrosoft365PublishDefaultsOptionalParams,
  GetMicrosoft365PackageOptionalParams,
  PublishToMicrosoft365OptionalParams,
  AgentsGetSessionLogStreamOptionalParams,
  AgentsListSessionsOptionalParams,
  AgentsStopSessionOptionalParams,
  AgentsDeleteSessionOptionalParams,
  AgentsGetSessionOptionalParams,
  AgentsCreateSessionOptionalParams,
  AgentsDisableOptionalParams,
  AgentsEnableOptionalParams,
  AgentsDownloadAgentCodeOptionalParams,
  AgentsCreateVersionFromCodeOptionalParams,
  AgentsUpdateAgentObjectOptionalParams,
  AgentsPatchAgentObjectOptionalParams,
  AgentsListVersionsOptionalParams,
  AgentsDeleteVersionOptionalParams,
  AgentsGetVersionOptionalParams,
  AgentsCreateAgentVersionFromManifestOptionalParams,
  AgentsCreateVersionOptionalParams,
  AgentsListOptionalParams,
  AgentsDeleteOptionalParams,
  AgentsUpdateAgentFromManifestOptionalParams,
  AgentsCreateAgentFromManifestOptionalParams,
  AgentsUpdateOptionalParams,
  AgentsCreateOptionalParams,
  AgentsGetOptionalParams,
  AgentsPromoteOptimizationCandidateOptionalParams,
  AgentsGetOptimizationCandidateOptionalParams,
  AgentsListOptimizationCandidatesOptionalParams,
  AgentsDeleteOptimizationJobOptionalParams,
  AgentsCancelOptimizationJobOptionalParams,
  AgentsListOptimizationJobsOptionalParams,
  AgentsGetOptimizationJobOptionalParams,
  AgentsEstimateOptimizationJobOptionalParams,
  AgentsCreateOptimizationJobOptionalParams,
  AgentsCreateFromPromptOptionalParams,
  AgentsDownloadOptimizationJobFileOptionalParams,
  AgentsRevokeAuthorizationOptionalParams,
  AgentsGrantAuthorizationOptionalParams,
  AgentsGetAuthorizationOptionalParams,
  UnpublishFromMicrosoft365OptionalParams,
} from "../../api/agents/options.js";
import type {
  Agent,
  AgentVersion,
  AgentDefinitionUnion,
  DeleteAgentResponse,
  DeleteAgentVersionResponse,
  CreateAgentVersionFromCodeContent,
  VersionIndicatorUnion,
  AgentSessionResource,
  SessionFileWriteResponse,
  SessionDirectoryEntry,
  AgentsDownloadSessionFileResponse,
  Microsoft365PublishDefaults,
  Microsoft365PublishScope,
  GetMicrosoft365PackageResponse,
  Microsoft365PublishResponse,
  AgentsDownloadAgentCodeResponse,
  AgentOptimizationJob,
  AgentOptimizationJobResult,
  AgentOptimizationEstimateInputs,
  AgentOptimizationEstimateResult,
  AgentOptimizationCandidate,
  GenerateAgentRequest,
  AgentsDownloadOptimizationJobFileResponse,
  ConnectionAuthorization,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "@azure/core-paging";
import type { JobPoller } from "../../static-helpers/pollingHelpers.js";
import { traceVoiceAgentOperation } from "../../tracing/voiceAgentTracing.js";

/** Interface representing a Agents operations. */
export interface AgentsOperations {
  /**
   * Revokes the calling user's authorization of a connection for the agent, so Foundry stops using the credential.
   * Succeeds when no authorization exists. The connection and the agent remain.
   */
  revokeAuthorization: (
    agentName: string,
    connection: string,
    options?: AgentsRevokeAuthorizationOptionalParams,
  ) => Promise<void>;
  /**
   * Starts authorization of a connection for the agent. Returns a sign-in `url` when the user must authorize. Each
   * call can return a new link; use the latest. Returns `400` (`connection_not_oauth2`) and `404`
   * (`connection_not_found`) under the same conditions as get.
   */
  grantAuthorization: (
    agentName: string,
    connection: string,
    options?: AgentsGrantAuthorizationOptionalParams,
  ) => Promise<ConnectionAuthorization>;
  /**
   * Returns the calling user's authorization of a connection for the agent. Read-only; never creates a link or a
   * grant. While `status` is `authorization_required`, the response carries `Retry-After`; poll no faster than that.
   * Returns `400` (`connection_not_oauth2`) when the connection's auth type isn't OAuth2, and `404`
   * (`connection_not_found`) when the connection doesn't exist or no version the agent endpoint routes to uses it.
   */
  getAuthorization: (
    agentName: string,
    connection: string,
    options?: AgentsGetAuthorizationOptionalParams,
  ) => Promise<ConnectionAuthorization>;
  /**
   * Deletes the specified file or directory from the session sandbox.
   * When `recursive` is false, deleting a non-empty directory returns 409 Conflict.
   */
  deleteSessionFile: (
    agentName: string,
    sessionId: string,
    path: string,
    options?: AgentsDeleteSessionFileOptionalParams,
  ) => Promise<void>;
  /**
   * Returns files and directories at the specified path in the session sandbox.
   * The response includes only the immediate children of the target directory and defaults to the session home directory when no path is supplied.
   */
  listSessionFiles: (
    agentName: string,
    sessionId: string,
    options?: AgentsListSessionFilesOptionalParams,
  ) => PagedAsyncIterableIterator<SessionDirectoryEntry>;
  /**
   * Downloads the file at the specified sandbox path as a binary stream.
   * The path is resolved relative to the session home directory.
   */
  downloadSessionFile: (
    agentName: string,
    sessionId: string,
    path: string,
    options?: AgentsDownloadSessionFileOptionalParams,
  ) => Promise<AgentsDownloadSessionFileResponse>;
  /**
   * Uploads binary file content to the specified path in the session sandbox.
   * The service stores the file relative to the session home directory and rejects payloads larger than 50 MB.
   */
  uploadSessionFile: (
    agentName: string,
    sessionId: string,
    path: string,
    content: Uint8Array,
    options?: AgentsUploadSessionFileOptionalParams,
  ) => Promise<SessionFileWriteResponse>;
  /**
   * Returns default and previously-published values used to pre-populate a Microsoft 365 publish
   * request for a Foundry agent.
   */
  getMicrosoft365PublishDefaults: (
    agentName: string,
    options?: GetMicrosoft365PublishDefaultsOptionalParams,
  ) => Promise<Microsoft365PublishDefaults>;
  /**
   * Generates the Microsoft Teams app package (zip) for a Foundry agent from the supplied publish
   * request, without publishing it. Returns the app package as `application/zip`.
   */
  getMicrosoft365Package: (
    agentName: string,
    publishScope: Microsoft365PublishScope,
    options?: GetMicrosoft365PackageOptionalParams,
  ) => Promise<GetMicrosoft365PackageResponse>;
  /**
   * Unpublishes a Foundry agent from Microsoft 365 / Microsoft Teams.
   *
   * Tenant-scoped agent unpublishing is not supported. Requests to unpublish a Tenant publication fail with
   * `400 Bad Request` and root error code `TenantScopedAgentUnpublishingNotSupported`.
   * The caller must be authorized to unpublish the agent in its Foundry project.
   * Authorization to the Foundry agent and authorization to remove the Microsoft 365 title are separate checks.
   * In legacy delegated-user cleanup flows, if the published title is owned by a delegated publisher, the caller must
   * also be authorized to remove that title. This is a conditional legacy ownership requirement, not a universal
   * requirement for all unpublish operations.
   */
  unpublishFromMicrosoft365: (
    agentName: string,
    options?: UnpublishFromMicrosoft365OptionalParams,
  ) => Promise<void>;
  /**
   * Publishes a Foundry agent to Microsoft 365 / Microsoft Teams and returns the published title and
   * Teams app ids.
   */
  publishToMicrosoft365: (
    agentName: string,
    publishScope: Microsoft365PublishScope,
    options?: PublishToMicrosoft365OptionalParams,
  ) => Promise<Microsoft365PublishResponse>;
  /** Promotes a candidate to the Foundry agent stored in the parent job's target configuration. Promotion is unavailable when the job omitted target_configuration. Prompt-agent promotion creates a new agent version. Hosted-agent promotion currently records promotion metadata without deploying a new hosted-agent version. */
  promoteOptimizationCandidate: (
    jobId: string,
    candidateId: string,
    options?: AgentsPromoteOptimizationCandidateOptionalParams,
  ) => Promise<AgentOptimizationCandidate>;
  /** Retrieves a single candidate. Mutation values are always included. */
  getOptimizationCandidate: (
    jobId: string,
    candidateId: string,
    options?: AgentsGetOptimizationCandidateOptionalParams,
  ) => Promise<AgentOptimizationCandidate>;
  /** Lists candidates for the given optimization job with cursor pagination, including the original baseline and generated candidates. Each `output.mutations` item identifies a changed attribute by `type`; mutation `value` fields are omitted unless the client passes `expand=mutations`. */
  listOptimizationCandidates: (
    jobId: string,
    options?: AgentsListOptimizationCandidatesOptionalParams,
  ) => PagedAsyncIterableIterator<AgentOptimizationCandidate>;
  /** Cancels active work, then deletes the job and its candidate artifacts. */
  deleteOptimizationJob: (
    jobId: string,
    options?: AgentsDeleteOptimizationJobOptionalParams,
  ) => Promise<void>;
  /** Requests cancellation of a running or queued job. Returns 409 Conflict if the job is already in a terminal state. */
  cancelOptimizationJob: (
    jobId: string,
    options?: AgentsCancelOptimizationJobOptionalParams,
  ) => Promise<AgentOptimizationJob>;
  /** Lists optimization jobs with cursor pagination and optional status or agent name filters. */
  listOptimizationJobs: (
    options?: AgentsListOptimizationJobsOptionalParams,
  ) => PagedAsyncIterableIterator<AgentOptimizationJob>;
  /** Downloads a declared file as a binary stream. The path must match a file descriptor returned by the service. When candidate_id is omitted, the request is scoped to the job. */
  downloadOptimizationJobFile: (
    jobId: string,
    path: string,
    options?: AgentsDownloadOptimizationJobFileOptionalParams,
  ) => Promise<AgentsDownloadOptimizationJobFileResponse>;
  /** Retrieves an optimization job by its identifier. */
  getOptimizationJob: (
    jobId: string,
    options?: AgentsGetOptimizationJobOptionalParams,
  ) => Promise<AgentOptimizationJob>;
  /** Estimates validation-set rows, per-stage model call volumes, and cost bands without submitting the job. */
  estimateOptimizationJob: (
    inputs: AgentOptimizationEstimateInputs,
    options?: AgentsEstimateOptimizationJobOptionalParams,
  ) => Promise<AgentOptimizationEstimateResult>;
  /** Creates an optimization job and returns the queued job. Honors `Operation-Id` for idempotent retry. Clients poll the URL in `Operation-Location` by using the get operation. */
  createOptimizationJob: (
    job: AgentOptimizationJob,
    options?: AgentsCreateOptimizationJobOptionalParams,
  ) => JobPoller<AgentOptimizationJobResult>;
  /**
   * Streams console logs (stdout / stderr) for a specific hosted agent session
   * as a Server-Sent Events (SSE) stream.
   *
   * Each SSE frame contains:
   * - `event`: always `"log"`
   * - `data`: a plain-text log line (currently JSON-formatted, but the schema
   * is not contractual and may include additional keys or change format
   * over time — clients should treat it as an opaque string)
   *
   * Example SSE frames:
   * ```
   * event: log
   * data: {"timestamp":"2026-03-10T09:33:17.121Z","stream":"stdout","message":"Starting FoundryCBAgent server on port 8088"}
   *
   * event: log
   * data: {"timestamp":"2026-03-10T09:33:17.130Z","stream":"stderr","message":"INFO: Application startup complete."}
   *
   * event: log
   * data: {"timestamp":"2026-03-10T09:34:52.714Z","stream":"status","message":"Successfully connected to container"}
   *
   * event: log
   * data: {"timestamp":"2026-03-10T09:35:52.714Z","stream":"status","message":"No logs since last 60 seconds"}
   * ```
   *
   * The stream remains open until the client disconnects or the server
   * terminates the connection. Clients should handle reconnection as needed.
   */
  getSessionLogStream: (
    agentName: string,
    agentVersion: string,
    sessionId: string,
    options?: AgentsGetSessionLogStreamOptionalParams,
  ) => Promise<AgentsDownloadSessionFileResponse>;
  /** Returns a paged collection of sessions associated with the specified agent endpoint. */
  listSessions: (
    agentName: string,
    options?: AgentsListSessionsOptionalParams,
  ) => PagedAsyncIterableIterator<AgentSessionResource>;
  /** Terminates the specified hosted agent session and returns 204 No Content when the request succeeds. */
  stopSession: (
    agentName: string,
    sessionId: string,
    options?: AgentsStopSessionOptionalParams,
  ) => Promise<void>;
  /**
   * Deletes a session synchronously.
   * Returns 204 No Content when the session is deleted or does not exist.
   */
  deleteSession: (
    agentName: string,
    sessionId: string,
    options?: AgentsDeleteSessionOptionalParams,
  ) => Promise<void>;
  /** Retrieves the details of a hosted agent session by agent name and session identifier. */
  getSession: (
    agentName: string,
    sessionId: string,
    options?: AgentsGetSessionOptionalParams,
  ) => Promise<AgentSessionResource>;
  /**
   * Creates a new session for an agent endpoint.
   * The endpoint resolves the backing agent version from `version_indicator` and
   * enforces session ownership using the provided isolation key for session-mutating operations.
   */
  createSession: (
    agentName: string,
    versionIndicator: VersionIndicatorUnion,
    options?: AgentsCreateSessionOptionalParams,
  ) => Promise<AgentSessionResource>;
  /**
   * Disables the specified agent, preventing it from accepting new sessions or processing requests.
   * Existing active sessions are allowed to drain gracefully but no new sessions can be created.
   * This operation is idempotent — disabling an already-disabled agent returns success with no side effects.
   */
  disable: (agentName: string, options?: AgentsDisableOptionalParams) => Promise<void>;
  /**
   * Enables the specified agent, allowing it to accept new sessions and process requests.
   * This operation is idempotent — enabling an already-enabled agent returns success with no side effects.
   */
  enable: (agentName: string, options?: AgentsEnableOptionalParams) => Promise<void>;
  /**
   * Downloads the code zip for a code-based hosted agent.
   * Returns the previously-uploaded zip (`application/zip`).
   *
   * If `agent_version` is supplied, returns that version's code zip; otherwise
   * returns the latest version's code zip.
   *
   * The SHA-256 digest of the returned bytes matches the `content_hash` on the
   * resolved version's `code_configuration`.
   */
  downloadAgentCode: (
    agentName: string,
    options?: AgentsDownloadAgentCodeOptionalParams,
  ) => Promise<AgentsDownloadAgentCodeResponse>;
  /**
   * Creates a new agent version from code. Uploads the code zip and creates a new version
   * for an existing agent. The SHA-256 hex digest of the zip is provided in the
   * `x-ms-code-zip-sha256` header for integrity and dedup.
   * The request body is multipart/form-data with a JSON metadata part and a binary code part (part order is irrelevant).
   * Maximum upload size is 250 MB.
   */
  createVersionFromCode: (
    agentName: string,
    codeZipSha256: string,
    content: CreateAgentVersionFromCodeContent,
    options?: AgentsCreateVersionFromCodeOptionalParams,
  ) => Promise<AgentVersion>;
  /** Applies a merge-patch update to the specified agent endpoint configuration. */
  updateAgent: (
    agentName: string,
    options?: AgentsUpdateAgentObjectOptionalParams,
  ) => Promise<Agent>;
  /**
   * Generates and creates an agent from kind-specific high-level inputs.
   * The generated definition remains fully editable through the standard agent versioning operations.
   */
  createFromPrompt: (
    body: GenerateAgentRequest,
    options?: AgentsCreateFromPromptOptionalParams,
  ) => Promise<Agent>;
  /** Modifies an existing agent. */
  patchAgentObject: (
    agentName: string,
    options?: AgentsPatchAgentObjectOptionalParams,
  ) => Promise<Agent>;
  /** Returns the list of versions of an agent. */
  listVersions: (
    agentName: string,
    options?: AgentsListVersionsOptionalParams,
  ) => PagedAsyncIterableIterator<AgentVersion>;
  /**
   * Deletes a specific version of an agent. For hosted agents, if the version has active
   * sessions, the request is rejected with HTTP 409 unless `force` is set to true. When
   * force is true, all sessions associated with this version are cascade-deleted.
   */
  deleteVersion: (
    agentName: string,
    agentVersion: string,
    options?: AgentsDeleteVersionOptionalParams,
  ) => Promise<DeleteAgentVersionResponse>;
  /** Retrieves a specific version of an agent. */
  getVersion: (
    agentName: string,
    agentVersion: string,
    options?: AgentsGetVersionOptionalParams,
  ) => Promise<AgentVersion>;
  /** Create a new agent version. */
  createVersion(
    agentName: string,
    definition: AgentDefinitionUnion,
    options?: AgentsCreateVersionOptionalParams,
  ): Promise<AgentVersion>;
  /** Create a new agent version from a manifest. */
  createVersion(
    agentName: string,
    manifestId: string,
    parameterValues: Record<string, unknown>,
    options?: AgentsCreateAgentVersionFromManifestOptionalParams,
  ): Promise<AgentVersion>;
  /** Returns the list of all agents. */
  list: (options?: AgentsListOptionalParams) => PagedAsyncIterableIterator<Agent>;
  /**
   * Deletes an agent. For hosted agents, if any version has active sessions, the request
   * is rejected with HTTP 409 unless `force` is set to true. When force is true, all
   * associated sessions are cascade-deleted along with the agent and its versions.
   */
  delete: (agentName: string, options?: AgentsDeleteOptionalParams) => Promise<DeleteAgentResponse>;
  /**
   * Updates the agent from a manifest by adding a new version if there are any changes to the agent definition.
   * If no changes, returns the existing agent version.
   */
  update(
    agentName: string,
    manifestId: string,
    parameterValues: Record<string, unknown>,
    options?: AgentsUpdateAgentFromManifestOptionalParams,
  ): Promise<Agent>;
  /**
   * Updates the agent by adding a new version if there are any changes to the agent definition.
   * If no changes, returns the existing agent version.
   */
  update(
    agentName: string,
    definition: AgentDefinitionUnion,
    options?: AgentsUpdateOptionalParams,
  ): Promise<Agent>;
  /** Creates the agent. */
  create(
    name: string,
    definition: AgentDefinitionUnion,
    options?: AgentsCreateOptionalParams,
  ): Promise<Agent>;
  /** Creates an agent from a manifest. */
  create(
    name: string,
    manifestId: string,
    parameterValues: Record<string, unknown>,
    options?: AgentsCreateAgentFromManifestOptionalParams,
  ): Promise<Agent>;
  /** Retrieves the agent. */
  get: (agentName: string, options?: AgentsGetOptionalParams) => Promise<Agent>;
}

function _getAgents(context: AIProjectContext, tracingConfig?: ResolvedTracingConfig) {
  return {
    revokeAuthorization: (
      agentName: string,
      connection: string,
      options?: AgentsRevokeAuthorizationOptionalParams,
    ) => revokeAuthorization(context, agentName, connection, options),
    grantAuthorization: (
      agentName: string,
      connection: string,
      options?: AgentsGrantAuthorizationOptionalParams,
    ) => grantAuthorization(context, agentName, connection, options),
    getAuthorization: (
      agentName: string,
      connection: string,
      options?: AgentsGetAuthorizationOptionalParams,
    ) => getAuthorization(context, agentName, connection, options),
    deleteSessionFile: (
      agentName: string,
      sessionId: string,
      path: string,
      options?: AgentsDeleteSessionFileOptionalParams,
    ) => deleteSessionFile(context, agentName, sessionId, path, options),
    listSessionFiles: (
      agentName: string,
      sessionId: string,
      options?: AgentsListSessionFilesOptionalParams,
    ) => listSessionFiles(context, agentName, sessionId, options),
    downloadSessionFile: (
      agentName: string,
      sessionId: string,
      path: string,
      options?: AgentsDownloadSessionFileOptionalParams,
    ) => downloadSessionFile(context, agentName, sessionId, path, options),
    uploadSessionFile: (
      agentName: string,
      sessionId: string,
      path: string,
      content: Uint8Array,
      options?: AgentsUploadSessionFileOptionalParams,
    ) => uploadSessionFile(context, agentName, sessionId, path, content, options),
    getMicrosoft365PublishDefaults: (
      agentName: string,
      options?: GetMicrosoft365PublishDefaultsOptionalParams,
    ) => getMicrosoft365PublishDefaults(context, agentName, options),
    getMicrosoft365Package: (
      agentName: string,
      publishScope: Microsoft365PublishScope,
      options?: GetMicrosoft365PackageOptionalParams,
    ) => getMicrosoft365Package(context, agentName, publishScope, options),
    unpublishFromMicrosoft365: (
      agentName: string,
      options?: UnpublishFromMicrosoft365OptionalParams,
    ) => unpublishFromMicrosoft365(context, agentName, options),
    publishToMicrosoft365: (
      agentName: string,
      publishScope: Microsoft365PublishScope,
      options?: PublishToMicrosoft365OptionalParams,
    ) => publishToMicrosoft365(context, agentName, publishScope, options),
    promoteOptimizationCandidate: (
      jobId: string,
      candidateId: string,
      options?: AgentsPromoteOptimizationCandidateOptionalParams,
    ) => promoteOptimizationCandidate(context, jobId, candidateId, options),
    getOptimizationCandidate: (
      jobId: string,
      candidateId: string,
      options?: AgentsGetOptimizationCandidateOptionalParams,
    ) => getOptimizationCandidate(context, jobId, candidateId, options),
    listOptimizationCandidates: (
      jobId: string,
      options?: AgentsListOptimizationCandidatesOptionalParams,
    ) => listOptimizationCandidates(context, jobId, options),
    deleteOptimizationJob: (jobId: string, options?: AgentsDeleteOptimizationJobOptionalParams) =>
      deleteOptimizationJob(context, jobId, options),
    cancelOptimizationJob: (jobId: string, options?: AgentsCancelOptimizationJobOptionalParams) =>
      cancelOptimizationJob(context, jobId, options),
    listOptimizationJobs: (options?: AgentsListOptimizationJobsOptionalParams) =>
      listOptimizationJobs(context, options),
    downloadOptimizationJobFile: (
      jobId: string,
      path: string,
      options?: AgentsDownloadOptimizationJobFileOptionalParams,
    ) => downloadOptimizationJobFile(context, jobId, path, options),
    getOptimizationJob: (jobId: string, options?: AgentsGetOptimizationJobOptionalParams) =>
      getOptimizationJob(context, jobId, options),
    estimateOptimizationJob: (
      inputs: AgentOptimizationEstimateInputs,
      options?: AgentsEstimateOptimizationJobOptionalParams,
    ) => estimateOptimizationJob(context, inputs, options),
    createOptimizationJob: (
      job: AgentOptimizationJob,
      options?: AgentsCreateOptimizationJobOptionalParams,
    ) => createOptimizationJob(context, job, options),
    getSessionLogStream: (
      agentName: string,
      agentVersion: string,
      sessionId: string,
      options?: AgentsGetSessionLogStreamOptionalParams,
    ) => getSessionLogStream(context, agentName, agentVersion, sessionId, options),
    listSessions: (agentName: string, options?: AgentsListSessionsOptionalParams) =>
      listSessions(context, agentName, options),
    stopSession: (
      agentName: string,
      sessionId: string,
      options?: AgentsStopSessionOptionalParams,
    ) => stopSession(context, agentName, sessionId, options),
    deleteSession: (
      agentName: string,
      sessionId: string,
      options?: AgentsDeleteSessionOptionalParams,
    ) => deleteSession(context, agentName, sessionId, options),
    getSession: (agentName: string, sessionId: string, options?: AgentsGetSessionOptionalParams) =>
      getSession(context, agentName, sessionId, options),
    createSession: (
      agentName: string,
      versionIndicator: VersionIndicatorUnion,
      options?: AgentsCreateSessionOptionalParams,
    ) => createSession(context, agentName, versionIndicator, options),
    disable: (agentName: string, options?: AgentsDisableOptionalParams) =>
      disable(context, agentName, options),
    enable: (agentName: string, options?: AgentsEnableOptionalParams) =>
      enable(context, agentName, options),
    downloadAgentCode: (agentName: string, options?: AgentsDownloadAgentCodeOptionalParams) =>
      downloadAgentCode(context, agentName, options),
    createVersionFromCode: (
      agentName: string,
      codeZipSha256: string,
      content: CreateAgentVersionFromCodeContent,
      options?: AgentsCreateVersionFromCodeOptionalParams,
    ) => createVersionFromCode(context, agentName, codeZipSha256, content, options),
    updateAgent: (agentName: string, options?: AgentsUpdateAgentObjectOptionalParams) =>
      updateAgentObject(context, agentName, options),
    createFromPrompt: (
      body: GenerateAgentRequest,
      options?: AgentsCreateFromPromptOptionalParams,
    ) =>
      traceVoiceAgentOperation(
        "create_agent",
        context.endpoint,
        tracingConfig,
        () => createFromPrompt(context, body, options),
        (agent) => ({ "gen_ai.agent.name": agent.name, "gen_ai.agent.id": agent.id }),
      ),
    patchAgentObject: (agentName: string, options?: AgentsPatchAgentObjectOptionalParams) =>
      patchAgentObject(context, agentName, options),
    listVersions: (agentName: string, options?: AgentsListVersionsOptionalParams) =>
      listVersions(context, agentName, options),
    deleteVersion: (
      agentName: string,
      agentVersion: string,
      options?: AgentsDeleteVersionOptionalParams,
    ) => deleteVersion(context, agentName, agentVersion, options),
    getVersion: (
      agentName: string,
      agentVersion: string,
      options?: AgentsGetVersionOptionalParams,
    ) => getVersion(context, agentName, agentVersion, options),
    createVersion(
      agentName: string,
      definitionOrManifestId: AgentDefinitionUnion | string,
      optionsOrParameterValues?: AgentsCreateVersionOptionalParams | Record<string, unknown>,
      options?: AgentsCreateAgentVersionFromManifestOptionalParams,
    ): Promise<AgentVersion> {
      // If second param is a string, it's the manifest case (4 params)
      if (typeof definitionOrManifestId === "string") {
        return createAgentVersionFromManifest(
          context,
          agentName,
          definitionOrManifestId,
          optionsOrParameterValues as Record<string, unknown>,
          options,
          tracingConfig,
        );
      }
      // Otherwise, it's the definition case (3 params)
      return createVersion(
        context,
        agentName,
        definitionOrManifestId,
        optionsOrParameterValues as AgentsCreateVersionOptionalParams | undefined,
        tracingConfig,
      );
    },
    list: (options?: AgentsListOptionalParams) => list(context, options),
    delete: (agentName: string, options?: AgentsDeleteOptionalParams) =>
      $delete(context, agentName, options),
    update(
      agentName: string,
      definitionOrManifestId: AgentDefinitionUnion | string,
      optionsOrParameterValues?: AgentsUpdateOptionalParams | Record<string, unknown>,
      options?: AgentsUpdateAgentFromManifestOptionalParams,
    ): Promise<Agent> {
      // If second param is a string, it's the manifest case (4 params)
      if (typeof definitionOrManifestId === "string") {
        return updateAgentFromManifest(
          context,
          agentName,
          definitionOrManifestId,
          optionsOrParameterValues as Record<string, unknown>,
          options,
          tracingConfig,
        );
      }
      // Otherwise, it's the definition case (3 params)
      return update(
        context,
        agentName,
        definitionOrManifestId,
        optionsOrParameterValues as AgentsUpdateOptionalParams | undefined,
        tracingConfig,
      );
    },
    create(
      name: string,
      definitionOrManifestId: AgentDefinitionUnion | string,
      optionsOrParameterValues?: AgentsCreateOptionalParams | Record<string, unknown>,
      options?: AgentsCreateAgentFromManifestOptionalParams,
    ): Promise<Agent> {
      // If second param is a string, it's the manifest case (4 params)
      if (typeof definitionOrManifestId === "string") {
        return createAgentFromManifest(
          context,
          name,
          definitionOrManifestId,
          optionsOrParameterValues as Record<string, unknown>,
          options,
          tracingConfig,
        );
      }
      // Otherwise, it's the definition case (3 params)
      return create(
        context,
        name,
        definitionOrManifestId,
        optionsOrParameterValues as AgentsCreateOptionalParams | undefined,
        tracingConfig,
      );
    },
    get: (agentName: string, options?: AgentsGetOptionalParams) => get(context, agentName, options),
  };
}

export function _getAgentsOperations(
  context: AIProjectContext,
  tracingConfig?: ResolvedTracingConfig,
): AgentsOperations {
  return {
    ..._getAgents(context, tracingConfig),
  };
}
