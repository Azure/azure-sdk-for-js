// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { logger } from "../../logger.js";
import pkgJson from "@azure/search-documents/package.json" with { type: "json" };
import type { KnownVersions } from "../../models/models.js";
import type { Client, ClientOptions } from "@azure-rest/core-client";
import { getClient } from "@azure-rest/core-client";
import type { KeyCredential, TokenCredential } from "@azure/core-auth";

/** The client context for Search. */
export interface SearchContext extends Client {
  /** The name of the index. */
  indexName: string;
  /** The API version to use for this operation. */
  /** Known values of {@link KnownVersions} that the service accepts. */
  apiVersion?: string;
}

/** Known Microsoft Entra audiences for {@link SearchClient}. */
export enum KnownSearchAudience {
  /** The endpoint URL of the search service. */
  AzurePublicCloud = "https://search.azure.com",
  /** The endpoint URL of the search service in Azure Government. */
  AzureGovernment = "https://search.azure.us",
  /** The endpoint URL of the search service in Azure China. */
  AzureChina = "https://search.azure.cn",
}

/** Optional parameters for the client. */
export interface SearchClientOptionalParams extends ClientOptions {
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

/** Creates a Search client context. */
export function createSearch(
  endpointParam: string,
  credential: KeyCredential | TokenCredential,
  indexName: string,
  options: SearchClientOptionalParams = {},
): SearchContext {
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
  return { ...clientContext, apiVersion, indexName } as SearchContext;
}
