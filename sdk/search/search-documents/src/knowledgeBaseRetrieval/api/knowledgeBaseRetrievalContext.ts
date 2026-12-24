// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { logger } from "../../logger.js";
import pkgJson from "@azure/search-documents/package.json" with { type: "json" };
import type { KnownVersions } from "../../models/models.js";
import type { Client, ClientOptions } from "@azure-rest/core-client";
import { getClient } from "@azure-rest/core-client";
import type { KeyCredential, TokenCredential } from "@azure/core-auth";

/** The client context for KnowledgeBaseRetrieval. */
export interface KnowledgeBaseRetrievalContext extends Client {
  /** The name of the knowledge base. */
  knowledgeBaseName: string;
  /** The API version to use for this operation. */
  /** Known values of {@link KnownVersions} that the service accepts. */
  apiVersion?: string;
}

export { KnownSearchAudience } from "../../search/api/searchContext.js";

/** Optional parameters for the client. */
export interface KnowledgeBaseRetrievalClientOptionalParams extends ClientOptions {
  /** The API version to use for this operation. */
  /** Known values of {@link KnownVersions} that the service accepts. */
  apiVersion?: string;
  /** The Microsoft Entra audience to use for authentication. {@link KnownSearchAudience} can be used interchangeably with audience. */
  audience?: string;
}

function resolveAudienceScope(audience: string): string {
  if (audience.endsWith("/.default")) {
    return audience;
  }
  let end = audience.length;
  while (end > 0 && audience.charCodeAt(end - 1) === 47) {
    end--;
  }
  return `${audience.slice(0, end)}/.default`;
}

/** Creates a KnowledgeBaseRetrieval client context. */
export function createKnowledgeBaseRetrieval(
  endpointParam: string,
  credential: KeyCredential | TokenCredential,
  knowledgeBaseName: string,
  options: KnowledgeBaseRetrievalClientOptionalParams = {},
): KnowledgeBaseRetrievalContext {
  const endpointUrl = options.endpoint ?? `${endpointParam}`;
  const prefixFromOptions = options?.userAgentOptions?.userAgentPrefix;
  const userAgentInfo = `azsdk-js-search-documents/${pkgJson.version}`;
  const userAgentPrefix = prefixFromOptions
    ? `${prefixFromOptions} ${userAgentInfo}`
    : `${userAgentInfo}`;
  const {
    apiVersion: _,
    audience: _audience,
    ...updatedOptions
  } = {
    ...options,
    userAgentOptions: { userAgentPrefix },
    loggingOptions: {
      ...options.loggingOptions,
      logger: options.loggingOptions?.logger ?? logger.info,
    },
    credentials: {
      scopes:
        options.credentials?.scopes ??
        (options.audience
          ? [resolveAudienceScope(options.audience)]
          : ["https://search.azure.com/.default"]),
      apiKeyHeaderName: options.credentials?.apiKeyHeaderName ?? "api-key",
    },
  };
  const clientContext = getClient(endpointUrl, credential, updatedOptions);
  const apiVersion = options.apiVersion;
  return { ...clientContext, apiVersion, knowledgeBaseName } as KnowledgeBaseRetrievalContext;
}
