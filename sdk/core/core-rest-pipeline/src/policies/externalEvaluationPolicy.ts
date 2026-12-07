// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AzureLogger } from "@azure/logger";
import { disposeResponseBody } from "@typespec/ts-http-runtime/internal/util";
import type { AbortSignalLike } from "@azure/abort-controller";
import type { HttpMethods } from "@azure/core-util";
import type { PipelineRequest, PipelineResponse, SendRequest } from "../interfaces.js";
import type { PipelinePolicy } from "../pipeline.js";
import type { OperationTracingOptions } from "@azure/core-tracing";
import { logger as coreLogger } from "../log.js";
import { isRestError, RestError } from "../restError.js";

/**
 * The programmatic identifier of the externalEvaluationPolicy.
 */
export const externalEvaluationPolicyName = "externalEvaluationPolicy";

/**
 * Options for the opt-in ARM External Evaluation prototype.
 */
export interface ExternalEvaluationPolicyOptions {
  /**
   * Sends the `acquirePolicyToken` request. Implementations should use a client whose
   * pipeline mirrors the resource client's pipeline without this policy, so
   * authentication, retries, and custom policies apply without recursion.
   */
  acquirePolicyToken: PolicyTokenAcquirer;
  /**
   * A logger for diagnostics that do not include tokens or request bodies.
   */
  logger?: AzureLogger;
}

/**
 * Parameters for a single `acquirePolicyToken` call.
 */
export interface PolicyTokenAcquisitionRequest {
  /**
   * The ARM endpoint (origin) of the denied operation.
   */
  endpoint: string;
  /**
   * The subscription, resource-group, or management-group scope of the denied operation,
   * including its leading slash and preserving URL encoding.
   */
  scope: string;
  /**
   * The serialized `acquirePolicyToken` request body. Send these characters unchanged so
   * the operation content matches what ARM received.
   */
  body: string;
  /**
   * The abort signal of the denied operation.
   */
  abortSignal?: AbortSignalLike;
  /**
   * The tracing options of the denied operation.
   */
  tracingOptions?: OperationTracingOptions;
}

/**
 * The outcome of an `acquirePolicyToken` call.
 */
export interface PolicyTokenAcquisitionResponse {
  /**
   * The HTTP status code.
   */
  status: number;
  /**
   * The parsed response body.
   */
  body: unknown;
}

/**
 * Sends an `acquirePolicyToken` request.
 */
export type PolicyTokenAcquirer = (
  request: PolicyTokenAcquisitionRequest,
) => Promise<PolicyTokenAcquisitionResponse>;

interface OperationSnapshot {
  url: string;
  method: HttpMethods;
  body?: string | null;
  origin: string;
  scope: string;
}

type Attempt = [response: PipelineResponse, error: RestError | undefined];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch (error) {
    if (!(error instanceof SyntaxError)) {
      throw error;
    }
    return undefined;
  }
}

function captureOperation(request: PipelineRequest): OperationSnapshot | undefined {
  if (
    !["PUT", "PATCH", "POST", "DELETE"].includes(request.method) ||
    request.formData ||
    request.multipartBody
  ) {
    return undefined;
  }
  const body = request.body;
  if (body !== undefined && body !== null) {
    const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
    if (
      typeof body !== "string" ||
      (contentType && contentType !== "application/json" && !contentType.endsWith("+json")) ||
      parseJson(body) === undefined
    ) {
      return undefined;
    }
  }

  let url: URL;
  try {
    url = new URL(request.url);
  } catch (error) {
    if (!(error instanceof TypeError)) {
      throw error;
    }
    return undefined;
  }
  const scope =
    /^\/subscriptions\/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}(?:\/resourceGroups\/[^/]+)?(?=\/|$)/i.exec(
      url.pathname,
    ) ?? /^\/providers\/Microsoft\.Management\/managementGroups\/[^/]+(?=\/|$)/i.exec(url.pathname);
  if (url.protocol !== "https:" || url.username || url.password || url.hash || !scope) {
    return undefined;
  }
  return {
    url: request.url,
    method: request.method,
    body,
    origin: url.origin,
    scope: scope[0],
  };
}

function isActionable([response, error]: Attempt): boolean {
  if (response.status !== 403) {
    return false;
  }
  const payloads = [error?.details, parseJson(response.bodyAsText ?? "")];
  for (const payload of payloads) {
    if (!isRecord(payload)) {
      continue;
    }
    const detail = isRecord(payload.error) ? payload.error : payload;
    if (detail.code !== "RequestDisallowedByPolicy" || !Array.isArray(detail.additionalInfo)) {
      continue;
    }
    const violations = detail.additionalInfo.filter(
      (additional: unknown) =>
        isRecord(additional) &&
        (additional.type === "PolicyViolation" || isRecord(additional.info)),
    );
    return (
      violations.length > 0 &&
      violations.every((additional: Record<string, unknown>) => {
        if (!isRecord(additional.info)) {
          return false;
        }
        const evaluation = additional.info.evaluationDetails;
        if (!isRecord(evaluation)) {
          return false;
        }
        const missing = evaluation.missingPolicyTokenDetails;
        const entries = Array.isArray(missing) ? missing : [missing];
        return (
          entries.length > 0 &&
          entries.every(
            (entry: unknown) =>
              isRecord(entry) &&
              entry.shouldDeny === true &&
              (entry.isChangeReferenceRequired === undefined ||
                entry.isChangeReferenceRequired === false),
          )
        );
      })
    );
  }
  return false;
}

async function trySendRequest(request: PipelineRequest, next: SendRequest): Promise<Attempt> {
  try {
    return [await next(request), undefined];
  } catch (error) {
    if (isRestError(error) && error.response) {
      return [error.response, error];
    }
    throw error;
  }
}

function returnOrThrow([response, error]: Attempt): PipelineResponse {
  if (error) {
    throw error;
  }
  return response;
}

function getPolicyToken({ status, body }: PolicyTokenAcquisitionResponse): string | undefined {
  if (status < 200 || status >= 300) {
    return undefined;
  }
  if (!isRecord(body) || typeof body.token !== "string" || !body.token.trim()) {
    return undefined;
  }
  return body.token;
}

function throwAcquisitionFailure([response, error]: Attempt, cause: unknown): never {
  const original =
    error ??
    new RestError("ARM request denied by policy; External Evaluation token acquisition failed.", {
      code: "RequestDisallowedByPolicy",
      statusCode: response.status,
      request: response.request,
      response,
    });
  if (!error) {
    original.details = parseJson(response.bodyAsText ?? "");
  }
  Object.defineProperty(original, "cause", { value: cause, configurable: true });
  throw original;
}

/**
 * Acquires a policy token after an actionable ARM 403 and replays the operation once.
 *
 * This opt-in prototype supports subscription-, resource-group-, and management-group-scoped
 * JSON or bodyless operations,
 * but not changeReference, streaming, multipart, token caching, or acquisition loops.
 * Install without a phase, before bearerTokenAuthenticationPolicy, so serialization
 * precedes it and authentication and standard retries apply to the replay. The token is
 * acquired through `options.acquirePolicyToken`, not through this pipeline.
 *
 * @param options - Options for policy token acquisition and diagnostic logging.
 * @returns The External Evaluation pipeline policy.
 */
export function externalEvaluationPolicy(options: ExternalEvaluationPolicyOptions): PipelinePolicy {
  const logger = options.logger ?? coreLogger;
  return {
    name: externalEvaluationPolicyName,
    async sendRequest(request, next) {
      const snapshot = captureOperation(request);
      const original = await trySendRequest(request, next);
      if (!isActionable(original)) {
        return returnOrThrow(original);
      }
      if (!snapshot) {
        logger.warning("External Evaluation skipped: unsupported operation URL or body.");
        return returnOrThrow(original);
      }

      // Preserve serialized content bytes; the service's contentHash canonicalization
      // contract still needs confirmation before production enablement.
      const body =
        `{"operation":{"uri":${JSON.stringify(snapshot.url)},` +
        `"httpMethod":${JSON.stringify(snapshot.method)}` +
        (snapshot.body == null ? "" : `,"content":${snapshot.body}`) +
        "}}";

      let acquisition: PolicyTokenAcquisitionResponse;
      try {
        acquisition = await options.acquirePolicyToken({
          endpoint: snapshot.origin,
          scope: snapshot.scope,
          body,
          abortSignal: request.abortSignal,
          tracingOptions: request.tracingOptions,
        });
      } catch (error) {
        if (!isRestError(error)) {
          throw error;
        }
        logger.warning(
          "External Evaluation token acquisition failed; preserving the original 403.",
        );
        throwAcquisitionFailure(original, error);
      }
      const token = getPolicyToken(acquisition);
      if (!token) {
        logger.warning(
          "External Evaluation token acquisition did not authorize replay (HTTP %d).",
          acquisition.status,
        );
        const failure = new RestError(
          "External Evaluation token acquisition did not return a token.",
          {
            statusCode: acquisition.status,
          },
        );
        failure.details = acquisition.body;
        throwAcquisitionFailure(original, failure);
      }

      await disposeResponseBody(original[0]);
      request.url = snapshot.url;
      request.method = snapshot.method;
      request.body = snapshot.body;
      request.headers.set("x-ms-policy-external-evaluations", token);
      logger.info("External Evaluation replaying the original operation with a policy token.");
      return returnOrThrow(await trySendRequest(request, next));
    },
  };
}
