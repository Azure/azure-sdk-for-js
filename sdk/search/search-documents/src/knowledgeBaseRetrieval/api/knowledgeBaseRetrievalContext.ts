// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { logger } from "../../logger.js";
import pkgJson from "@azure/search-documents/package.json" with { type: "json" };
import { KnownVersions } from "../../models/models.js";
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

/** Supported service configuration names for {@link KnowledgeBaseRetrievalClient}. */
export type KnowledgeBaseRetrievalClientServiceConfiguration = "public" | "government" | "china";

export { KnownSearchAudience } from "../../search/api/searchContext.js";

const serviceConfigurations: Record<
  KnowledgeBaseRetrievalClientServiceConfiguration,
  { scopes: string[]; apiKeyHeaderName: string }
> = {
  public: { scopes: ["https://search.azure.com/.default"], apiKeyHeaderName: "api-key" },
  government: { scopes: ["https://search.azure.us/.default"], apiKeyHeaderName: "api-key" },
  china: { scopes: ["https://search.azure.cn/.default"], apiKeyHeaderName: "api-key" },
};

/** Optional parameters for the client. */
export interface KnowledgeBaseRetrievalClientOptionalParams extends ClientOptions {
  /** The API version to use for this operation. */
  /** Known values of {@link KnownVersions} that the service accepts. */
  apiVersion?: string;
  /** Service configuration name to use for default endpoint and authentication settings. Defaults to "public". */
  serviceConfiguration?: KnowledgeBaseRetrievalClientServiceConfiguration;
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
  const selectedConfigurationName = options.serviceConfiguration ?? "public";
  const selectedConfiguration = Object.prototype.hasOwnProperty.call(
    serviceConfigurations,
    selectedConfigurationName,
  )
    ? serviceConfigurations[selectedConfigurationName]
    : undefined;
  if (!selectedConfiguration) {
    throw new Error(`Unsupported serviceConfiguration "${String(selectedConfigurationName)}".`);
  }
  const endpointUrl = options.endpoint ?? `${endpointParam}`;
  const prefixFromOptions = options?.userAgentOptions?.userAgentPrefix;
  const userAgentInfo = `azsdk-js-search-documents/${pkgJson.version}`;
  const userAgentPrefix = prefixFromOptions
    ? `${prefixFromOptions} ${userAgentInfo}`
    : `${userAgentInfo}`;
  const {
    apiVersion: _,
    serviceConfiguration: _serviceConfiguration,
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
          : selectedConfiguration.scopes),
      apiKeyHeaderName:
        options.credentials?.apiKeyHeaderName ?? selectedConfiguration.apiKeyHeaderName,
    },
  };
  const clientContext = getClient(endpointUrl, credential, updatedOptions);
  const apiVersion = options.apiVersion;
  return { ...clientContext, apiVersion, knowledgeBaseName } as KnowledgeBaseRetrievalContext;
}
