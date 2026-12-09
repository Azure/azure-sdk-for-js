// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type {
  KeepAliveOptions,
  ExtendedServiceClientOptions,
} from "@azure/storage-common/compatibility";
import {
  CompatResponse as HttpOperationResponse,
  RequestPolicy as IHttpClient,
  HttpHeadersLike as HttpHeaders,
  RequestPolicy,
  RequestPolicyFactory,
  RequestPolicyOptionsLike as RequestPolicyOptions,
  WebResourceLike as WebResource,
} from "@azure/storage-common/compatibility";
import type {
  ProxySettings as ProxyOptions,
  UserAgentPolicyOptions as UserAgentOptions,
  Pipeline as CorePipeline,
  HttpClient,
  RequestBodyType as HttpRequestBody,
} from "@azure/core-rest-pipeline";
import type { AdditionalPolicyConfig } from "@azure-rest/core-client";
import type { TokenCredential } from "@azure/core-auth";
import { isTokenCredential } from "@azure/core-auth";

import { StorageSharedKeyCredential } from "./credentials/StorageSharedKeyCredential.js";
import { AnonymousCredential, StorageRetryOptions } from "@azure/storage-common";
import { StorageOAuthScopes, SDK_VERSION } from "./utils/constants.js";
import {
  ServiceClientOptions,
  PipelineOptions,
  PipelineLike,
  isPipelineLike,
  Pipeline,
} from "@azure/storage-blob";
import type { SessionMode, SessionOptions } from "@azure/storage-blob";

// Export following interfaces and types for customers who want to implement their
// own RequestPolicy or HTTPClient
export {
  StorageOAuthScopes,
  type IHttpClient,
  type HttpHeaders,
  type HttpRequestBody,
  type HttpOperationResponse,
  type WebResource,
  type RequestPolicyFactory,
  type RequestPolicy,
  type RequestPolicyOptions,
  type ServiceClientOptions,
  type PipelineOptions,
  type PipelineLike,
  type SessionMode,
  type SessionOptions,
  Pipeline,
  isPipelineLike,
};

/**
 * Options interface for the {@link newPipeline} function.
 *
 * In Node.js, Data Lake clients send requests that have a body, such as appends, with the
 * `Expect: 100-continue` header for a minute after the service responds with status 429, 500 or
 * 503, unless `httpClient` is set, as `@azure/storage-blob` clients do by default. Data Lake
 * clients have no option to change this. To turn it off, set the environment variable
 * `AZURE_STORAGE_DISABLE_EXPECT_CONTINUE_HEADER` to `true` or `1`.
 */
export interface StoragePipelineOptions {
  /**
   * Options to configure a proxy for outgoing requests.
   */
  proxyOptions?: ProxyOptions;
  /**
   * Options for adding user agent details to outgoing requests.
   */
  userAgentOptions?: UserAgentOptions;
  /**
   * Configures the built-in retry policy behavior.
   */
  retryOptions?: StorageRetryOptions;
  /**
   * Keep alive configurations. Default keep-alive is enabled.
   */
  keepAliveOptions?: KeepAliveOptions;
  /**
   * Configures the HTTP client to send requests and receive responses.
   */
  httpClient?: IHttpClient;
  /**
   * The audience used to retrieve an AAD token.
   * By default, audience 'https://storage.azure.com/.default' will be used.
   */
  audience?: string;
  /**
   * ONLY AVAILABLE IN NODE.JS RUNTIME.
   *
   * Configures session token authentication. Sessions apply only to requests that reach the blob
   * endpoint, so within Data Lake this affects file reads and nothing else.
   */
  sessionOptions?: SessionOptions;
}

/**
 * Creates a new Pipeline object with Credential provided.
 *
 * @param credential -  Such as AnonymousCredential, StorageSharedKeyCredential or any credential from the `@azure/identity` package to authenticate requests to the service. You can also provide an object that implements the TokenCredential interface. If not specified, AnonymousCredential is used.
 * @param pipelineOptions - Optional. Options.
 * @returns A new Pipeline object.
 */
export function newPipeline(
  credential?: StorageSharedKeyCredential | AnonymousCredential | TokenCredential,
  pipelineOptions: StoragePipelineOptions = {},
): Pipeline {
  if (!credential) {
    credential = new AnonymousCredential();
  }
  const packageDetails = `azsdk-js-storagedatalake/${SDK_VERSION}`;
  const userAgentPrefix = pipelineOptions?.userAgentOptions?.userAgentPrefix
    ? `${pipelineOptions.userAgentOptions.userAgentPrefix} ${packageDetails}`
    : `${packageDetails}`;

  const pipeline = new Pipeline([], {
    ...pipelineOptions,
    userAgentOptions: { userAgentPrefix },
  } as PipelineOptions);
  (pipeline as any)._credential = credential;
  return pipeline;
}

/**
 * Gets the core client options from a pipeline whose core pipeline was already built by a
 * storage-blob client.
 *
 * @internal
 */
export function getCoreClientOptions(pipeline: PipelineLike): ExtendedServiceClientOptions {
  // storage-blob already added additionalPolicies to the shared core pipeline. The generated
  // client would add them again.
  const {
    httpClient: _v1Client,
    additionalPolicies: _additionalPolicies,
    ...restOptions
  } = pipeline.options as StoragePipelineOptions & {
    additionalPolicies?: AdditionalPolicyConfig[];
  };
  const httpClient: HttpClient = (pipeline as any)._coreHttpClient;
  if (!httpClient) {
    throw new Error("Pipeline not correctly initialized; missing V2 HttpClient");
  }

  const corePipeline: CorePipeline = (pipeline as any)._corePipeline;
  if (!corePipeline) {
    throw new Error("Pipeline not correctly initialized; missing V2 Pipeline");
  }

  return {
    ...restOptions,
    allowInsecureConnection: true,
    httpClient,
    pipeline: corePipeline,
  };
}

export function getCredentialFromPipeline(
  pipeline: PipelineLike,
): StorageSharedKeyCredential | AnonymousCredential | TokenCredential {
  // see if we squirreled one away on the type itself
  if ((pipeline as any)._credential) {
    return (pipeline as any)._credential;
  }
  // if it came from another package, loop over the factories and look for one like before
  let credential = new AnonymousCredential();
  for (const factory of pipeline.factories) {
    if (isTokenCredential((factory as any).credential)) {
      // Only works if the factory has been attached a "credential" property.
      // We do that in newPipeline() when using TokenCredential.
      credential = (factory as any).credential;
    } else if (isStorageSharedKeyCredential(factory)) {
      return factory;
    }
  }
  return credential;
}

function isStorageSharedKeyCredential(
  factory: RequestPolicyFactory,
): factory is StorageSharedKeyCredential {
  if (factory instanceof StorageSharedKeyCredential) {
    return true;
  }
  return factory.constructor.name === "StorageSharedKeyCredential";
}
