// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type {
  PipelinePolicy,
  PipelineRequest,
  PipelineResponse,
  SendRequest,
} from "@azure/core-rest-pipeline";
import { getErrorMessage } from "@azure/core-util";
import {
  StorageSharedKeyCredential,
  buildStorageSharedKeyStringToSign,
} from "@azure/storage-common";
import {
  TokenCredentialSessionCache,
  getServiceEndpoint,
  parseContainerAndBlob,
} from "../session/TokenCredentialSessionCache.js";
import type { ActiveSession, SessionContext } from "../session/models.js";
import type { PipelineLike, StoragePipelineOptions } from "../Pipeline.js";
import { logger } from "../log.js";
import { HeaderConstants, HTTPURLConnection } from "../utils/constants.js";
import { getAccountNameFromUrl } from "../utils/utils.common.js";

/**
 * The programmatic identifier of the storageSessionAuthenticationPolicy.
 */
export const storageSessionAuthenticationPolicyName = "storageSessionAuthenticationPolicy";

/**
 * Options used to configure storageSessionAuthenticationPolicy.
 */
export interface StorageSessionAuthenticationPolicyOptions {
  /** Policy used whenever a request cannot be authenticated with a session. */
  bearerPolicy: PipelinePolicy;
  /** Pipeline of the owning client, reused for Create Session. */
  pipeline: PipelineLike;
}

/**
 * Returns the resource URL for eligible blob downloads, or undefined to use bearer.
 *
 * Only blob downloads are eligible for now. Widening that is a matter of removing rules here, with
 * two exceptions that are permanent: service-level requests can never use a container-scoped
 * session, and DFS requests are excluded because storage-blob and storage-file-datalake share one
 * pipeline.
 *
 * @internal
 */
export function getSessionContext(request: PipelineRequest): SessionContext | undefined {
  if (request.method !== "GET") {
    return undefined;
  }

  const url = new URL(request.url);
  // Data Lake shares this pipeline; only its blob endpoint understands sessions. Skipping the
  // first label keeps an account named "dfs" eligible, while still catching private endpoint
  // hosts such as `account.privatelink.dfs.core.windows.net`.
  if (url.hostname.split(".").slice(1).includes("dfs")) {
    return undefined;
  }

  // Sub-resources and container or service operations are not downloads. Query names ignore case.
  for (const key of url.searchParams.keys()) {
    const lowered = key.toLowerCase();
    if (lowered === "comp" || lowered === "restype") {
      return undefined;
    }
  }

  const { containerName, blobName } = parseContainerAndBlob(url);
  return containerName && blobName ? { url } : undefined;
}

/**
 * storageSessionAuthenticationPolicy authenticates eligible requests with a container-scoped
 * session token, falling back to `bearerPolicy` for everything else.
 *
 * This policy is only installed when sessions are enabled, so it carries no mode check of its
 * own; a disabled client registers the bearer policy directly instead.
 */
export function storageSessionAuthenticationPolicy(
  options: StorageSessionAuthenticationPolicyOptions,
): PipelinePolicy {
  const { bearerPolicy, pipeline } = options;
  const accountName = (pipeline.options as StoragePipelineOptions).sessionOptions?.accountName;

  // One cache per account. A single Pipeline can be shared across clients for different
  // accounts, and a session is only ever valid for the account that issued it. Deferred because
  // the pipeline is built before any URL is known.
  //
  // Deliberately uncapped: an entry only appears for an endpoint the caller drives traffic to, so
  // the size is bounded by the caller's own account set. Evicting would re-mint every container
  // session behind the evicted account, trading a caller-controlled footprint for load on the
  // service.
  const caches = new Map<string, TokenCredentialSessionCache>();
  const getSessionCache = (url: string): TokenCredentialSessionCache => {
    const endpoint = getServiceEndpoint(url);
    let cache = caches.get(endpoint);
    if (!cache) {
      // Reusing the caller's pipeline keeps their custom policies on Create Session, which is a
      // POST and so never session-eligible, which is what stops the reuse from recursing.
      cache = new TokenCredentialSessionCache(url, pipeline);
      caches.set(endpoint, cache);
    }
    return cache;
  };

  return {
    name: storageSessionAuthenticationPolicyName,
    async sendRequest(request: PipelineRequest, next: SendRequest): Promise<PipelineResponse> {
      const context = getSessionContext(request);
      if (!context) {
        return bearerPolicy.sendRequest(request, next);
      }

      const cache = getSessionCache(context.url.href);
      const session = await cache.getSession(context, request.abortSignal);
      if (session.kind === "bearerFallback") {
        return bearerPolicy.sendRequest(request, next);
      }

      signRequest(request, session, accountName);
      const response = await next(request);
      if (response.status !== HTTPURLConnection.HTTP_UNAUTHORIZED) {
        return response;
      }

      // The session used for this container request was rejected or expired early. Invalidate
      // only that session so the next request to this container mints a fresh one, then retry
      // this request once with bearer authentication.
      cache.invalidateSession(context, session);
      const rejectedBody = response.readableStreamBody;
      if (rejectedBody) {
        // An unread body keeps its connection busy, so drain the rejected response before
        // retrying. Nothing else reads it, and Node.js throws an "error" event that has no
        // listener as an uncaught exception.
        rejectedBody.on("error", (e: unknown) => {
          logger.warning(
            `Failed to drain the body of a rejected session request: ${getErrorMessage(e)}`,
          );
        });
        rejectedBody.resume();
      }
      request.headers.delete(HeaderConstants.AUTHORIZATION);
      request.headers.delete(HeaderConstants.X_MS_DATE);
      return bearerPolicy.sendRequest(request, next);
    },
  };
}

/**
 * Signs the request with the session key using the Shared Key protocol, then sets the
 * Authorization header with the Session scheme.
 */
function signRequest(
  request: PipelineRequest,
  session: ActiveSession,
  configuredAccountName?: string,
): void {
  const accountName = configuredAccountName || getAccountNameFromUrl(request.url);
  if (!accountName) {
    throw new Error(
      "The storage account name could not be determined from the request URL. " +
        "Set sessionOptions.accountName when using a custom endpoint URL.",
    );
  }

  const stringToSign = buildStorageSharedKeyStringToSign(request, accountName);
  const signature = new StorageSharedKeyCredential(
    accountName,
    session.sessionKey,
  ).computeHMACSHA256(stringToSign);

  request.headers.set(
    HeaderConstants.AUTHORIZATION,
    `Session ${session.sessionToken}:${signature}`,
  );
}
