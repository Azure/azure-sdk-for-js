// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type {
  KeepAliveOptions,
  ExtendedServiceClientOptions,
  HttpPipelineLogLevel,
} from "@azure/storage-common/compatibility";
import {
  CompatResponse as HttpOperationResponse,
  RequestPolicy as IHttpClient,
  HttpHeadersLike as HttpHeaders,
  RequestPolicy,
  RequestPolicyFactory,
  RequestPolicyOptionsLike as RequestPolicyOptions,
  WebResourceLike as WebResource,
  convertHttpClient,
  createRequestPolicyFactoryPolicy,
} from "@azure/storage-common/compatibility";
import type {
  ProxySettings as ProxyOptions,
  UserAgentPolicyOptions as UserAgentOptions,
  Pipeline as CorePipeline,
  PipelinePolicy,
  HttpClient,
  RequestBodyType as HttpRequestBody,
} from "@azure/core-rest-pipeline";
import {
  bearerTokenAuthenticationPolicy,
  createPipelineFromOptions,
  decompressResponsePolicyName,
} from "@azure/core-rest-pipeline";
import { authorizeRequestOnTenantChallenge } from "@azure/core-client";
import type { AdditionalPolicyConfig } from "@azure-rest/core-client";
import type { TokenCredential } from "@azure/core-auth";
import { isTokenCredential } from "@azure/core-auth";
import { storageSessionAuthenticationPolicy } from "./policies/StorageSessionAuthenticationPolicy.js";
import { storageExpectContinuePolicy } from "./policies/StorageExpectContinuePolicy.js";
import { logger } from "./log.js";
import type { StorageRetryOptions } from "@azure/storage-common";
import {
  StorageRetryPolicyFactory,
  AnonymousCredential,
  StorageSharedKeyCredential,
  getCachedDefaultHttpClient,
  storageRequestFailureDetailsParserPolicy,
  storageServiceErrorPolicy,
  storageBrowserPolicy,
  storageRetryPolicy,
  storageSharedKeyCredentialPolicy,
  StorageBrowserPolicyFactory,
  storageCorrectContentLengthPolicy,
  storageRedirectRangeHeaderPolicy,
} from "@azure/storage-common";
import { storageDataLocalityPolicy } from "./policies/StorageDataLocalityPolicy.js";

import {
  StorageOAuthScopes,
  StorageBlobLoggingAllowedHeaderNames,
  StorageBlobLoggingAllowedQueryParameters,
  SDK_VERSION,
} from "./utils/constants.js";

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
};

/**
 * A subset of `@azure/core-http` ServiceClientOptions
 */
export interface ServiceClientOptions {
  /**
   * Optional. Configures the HTTP client to send requests and receive responses.
   */
  httpClient?: IHttpClient;
  /**
   * Optional. Overrides the default policy factories.
   */
  requestPolicyFactories?:
    | RequestPolicyFactory[]
    | ((defaultRequestPolicyFactories: RequestPolicyFactory[]) => void | RequestPolicyFactory[]);
}

/**
 * Option interface for Pipeline constructor.
 */
export interface PipelineOptions {
  /**
   * Optional. Configures the HTTP client to send requests and receive responses.
   */
  httpClient?: IHttpClient;
}

/**
 * An interface for the {@link Pipeline} class containing HTTP request policies.
 * You can create a default Pipeline by calling {@link newPipeline}.
 * Or you can create a Pipeline with your own policies by the constructor of Pipeline.
 *
 * Refer to {@link newPipeline} and provided policies before implementing your
 * customized Pipeline.
 */
export interface PipelineLike {
  /**
   * A list of chained request policy factories.
   */
  readonly factories: RequestPolicyFactory[];
  /**
   * Configures pipeline logger and HTTP client.
   */
  readonly options: PipelineOptions;
  /**
   * Transfer Pipeline object to ServiceClientOptions object which is required by
   * ServiceClient constructor.
   *
   * @returns The ServiceClientOptions object from this Pipeline.
   */
  toServiceClientOptions(): ServiceClientOptions;
}

/**
 * A helper to decide if a given argument satisfies the Pipeline contract
 * @param pipeline - An argument that may be a Pipeline
 * @returns true when the argument satisfies the Pipeline contract
 */
export function isPipelineLike(pipeline: unknown): pipeline is PipelineLike {
  if (!pipeline || typeof pipeline !== "object") {
    return false;
  }

  const castPipeline = pipeline as PipelineLike;

  return (
    Array.isArray(castPipeline.factories) &&
    typeof castPipeline.options === "object" &&
    typeof castPipeline.toServiceClientOptions === "function"
  );
}

/**
 * A Pipeline class containing HTTP request policies.
 * You can create a default Pipeline by calling {@link newPipeline}.
 * Or you can create a Pipeline with your own policies by the constructor of Pipeline.
 *
 * Refer to {@link newPipeline} and provided policies before implementing your
 * customized Pipeline.
 */
export class Pipeline implements PipelineLike {
  /**
   * A list of chained request policy factories.
   */
  public readonly factories: RequestPolicyFactory[];
  /**
   * Configures pipeline logger and HTTP client.
   */
  public readonly options: PipelineOptions;

  /**
   * Creates an instance of Pipeline. Customize HTTPClient by implementing IHttpClient interface.
   *
   * @param factories -
   * @param options -
   */
  constructor(factories: RequestPolicyFactory[], options: PipelineOptions = {}) {
    this.factories = factories;
    this.options = options;
  }

  /**
   * Transfer Pipeline object to ServiceClientOptions object which is required by
   * ServiceClient constructor.
   *
   * @returns The ServiceClientOptions object from this Pipeline.
   */
  public toServiceClientOptions(): ServiceClientOptions {
    return {
      httpClient: this.options.httpClient,
      requestPolicyFactories: this.factories,
    };
  }
}

/**
 * ONLY AVAILABLE IN NODE.JS RUNTIME.
 *
 * Determines when blob requests are authenticated with a session token instead of a bearer token.
 */
export type SessionMode = "auto" | "disabled" | "enabled";

/**
 * ONLY AVAILABLE IN NODE.JS RUNTIME.
 *
 * Options for configuring session token authentication for blob operations.
 *
 * Session authentication currently applies only to blob download requests made with a
 * `TokenCredential`. These options are exported from the browser and React Native entry points
 * for type compatibility, but they have no effect there: signing a session requires Shared Key,
 * which is unavailable outside Node.js, so those builds always use a bearer token.
 */
export interface SessionOptions {
  /**
   * The session authentication mode. Defaults to `auto`, whose behavior is determined by the
   * client library and may change in future releases.
   */
  mode?: SessionMode;
  /**
   * The account name used to sign requests within a session. Optional; by default the account
   * name is derived from the request URL. Set this explicitly when using a custom endpoint URL
   * from which the account name cannot be derived.
   */
  accountName?: string;
}

/**
 * Resolves `auto` to the behavior this release ships. Sessions are off by default for now, and
 * this is the single place to flip that.
 */
export function resolveSessionMode(mode: SessionMode | undefined): Exclude<SessionMode, "auto"> {
  return mode === undefined || mode === "auto" ? "disabled" : mode;
}

/**
 * ONLY AVAILABLE IN NODE.JS RUNTIME.
 *
 * Determines when requests with a body are sent with the `Expect: 100-continue` header. Only
 * requests whose body is non-empty and at least {@link ExpectContinueOptions.minBodySizeInBytes}
 * bytes long, or of unknown length, qualify.
 *
 * - `auto`: for {@link ExpectContinueOptions.autoIntervalInMs} after the latest response with
 *   status 429, 500 or 503 to any request on the same pipeline. Clients created from one another,
 *   for example with `getContainerClient()`, share a pipeline.
 * - `always`: on every qualifying request.
 * - `never`: never.
 */
export type ExpectContinueMode = "auto" | "always" | "never";

/**
 * ONLY AVAILABLE IN NODE.JS RUNTIME.
 *
 * Options for sending the `Expect: 100-continue` header on requests with a body, such as uploads.
 * The header lets the service reject a request, for example while it is throttling, before the
 * body is sent.
 *
 * The default HTTP client in Node.js holds the body back until the service responds with
 * `100 Continue`, and sends it anyway if that hasn't arrived after one second, so each request
 * sent with the header can take up to one extra round trip, or one second, longer. When the
 * service rejects a request before its body is sent, that connection isn't reused, so the next
 * request, such as the retry, opens a new one. An HTTP client set with `httpClient` may send the
 * body without waiting.
 *
 * Setting the environment variable `AZURE_STORAGE_DISABLE_EXPECT_CONTINUE_HEADER` to `true`
 * (case-insensitive) or `1` stops the header from being sent, whatever these options say. The
 * variable is read once per pipeline, when the first client on that pipeline is created.
 *
 * These options are exported from the browser and React Native entry points for type
 * compatibility, but they have no effect there: the header is only sent in Node.js.
 */
export interface ExpectContinueOptions {
  /**
   * When to send the header. Defaults to `auto`, or to `never` when `httpClient` is set, because
   * some HTTP clients, such as ones built on `fetch`, reject the `Expect` header.
   */
  mode?: ExpectContinueMode;
  /**
   * The smallest body size, in bytes, that is sent with the header. Requests whose body is empty
   * or smaller than this are sent without it. A body of unknown length counts as large. Defaults
   * to 0. Must be a finite number of 0 or more: in Node.js, creating a client with any other value
   * throws a `RangeError`.
   */
  minBodySizeInBytes?: number;
  /**
   * In `auto` mode, how long, in milliseconds, the header is sent after a response with status
   * 429, 500 or 503. Defaults to 60000 (one minute). Must be a finite number of 0 or more: in
   * Node.js, creating a client with any other value throws a `RangeError`.
   */
  autoIntervalInMs?: number;
}

/**
 * Options interface for the {@link newPipeline} function.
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
  audience?: string | string[];
  /**
   * ONLY AVAILABLE IN NODE.JS RUNTIME.
   *
   * Configures session token authentication for blob operations.
   */
  sessionOptions?: SessionOptions;
  /**
   * ONLY AVAILABLE IN NODE.JS RUNTIME.
   *
   * Configures when requests with a body are sent with the `Expect: 100-continue` header. By
   * default the header is only sent for a minute after the service responds with status 429, 500
   * or 503, and never when `httpClient` is set.
   */
  expectContinueOptions?: ExpectContinueOptions;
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
  const pipeline = new Pipeline([], pipelineOptions);
  (pipeline as any)._credential = credential;
  return pipeline;
}

function processDownlevelPipeline(
  pipeline: PipelineLike,
): { wrappedPolicies: PipelinePolicy; afterRetry: boolean } | undefined {
  const knownFactoryFunctions = [
    isAnonymousCredential,
    isStorageSharedKeyCredential,
    isCoreHttpBearerTokenFactory,
    isStorageBrowserPolicyFactory,
    isStorageRetryPolicyFactory,
    isStorageTelemetryPolicyFactory,
    isCoreHttpPolicyFactory,
  ];
  if (pipeline.factories.length) {
    const novelFactories = pipeline.factories.filter((factory) => {
      return !knownFactoryFunctions.some((knownFactory) => knownFactory(factory));
    });
    if (novelFactories.length) {
      const hasInjector = novelFactories.some((factory) => isInjectorPolicyFactory(factory));
      // if there are any left over, wrap in a requestPolicyFactoryPolicy
      return {
        wrappedPolicies: createRequestPolicyFactoryPolicy(novelFactories),
        afterRetry: hasInjector,
      };
    }
  }
  return undefined;
}

export function getCoreClientOptions(pipeline: PipelineLike): ExtendedServiceClientOptions {
  const {
    httpClient: v1Client,
    additionalPolicies,
    ...restOptions
  } = pipeline.options as StoragePipelineOptions & {
    additionalPolicies?: AdditionalPolicyConfig[];
  };

  let httpClient: HttpClient = (pipeline as any)._coreHttpClient;
  if (!httpClient) {
    httpClient = v1Client ? convertHttpClient(v1Client) : getCachedDefaultHttpClient();
    (pipeline as any)._coreHttpClient = httpClient;
  }

  let corePipeline: CorePipeline = (pipeline as any)._corePipeline;
  if (!corePipeline) {
    const packageDetails = `azsdk-js-storageblob/${SDK_VERSION}`;
    const userAgentPrefix =
      restOptions.userAgentOptions && restOptions.userAgentOptions.userAgentPrefix
        ? `${restOptions.userAgentOptions.userAgentPrefix} ${packageDetails}`
        : `${packageDetails}`;
    corePipeline = createPipelineFromOptions({
      ...restOptions,
      loggingOptions: {
        additionalAllowedHeaderNames: StorageBlobLoggingAllowedHeaderNames,
        additionalAllowedQueryParameters: StorageBlobLoggingAllowedQueryParameters,
        logger: logger.info,
      },
      userAgentOptions: {
        userAgentPrefix,
      },
    });
    corePipeline.removePolicy({ phase: "Retry" });
    corePipeline.removePolicy({ name: decompressResponsePolicyName });
    corePipeline.addPolicy(storageCorrectContentLengthPolicy());
    corePipeline.addPolicy(storageRedirectRangeHeaderPolicy());
    corePipeline.addPolicy(storageRetryPolicy(restOptions.retryOptions), { phase: "Retry" });
    corePipeline.addPolicy(
      storageExpectContinuePolicy(
        restOptions.expectContinueOptions,
        // Fetch-based HTTP clients reject the Expect header, so it's opt-in with a custom client.
        v1Client ? "never" : "auto",
      ),
      { afterPhase: "Retry" },
    );
    corePipeline.addPolicy(storageRequestFailureDetailsParserPolicy());
    corePipeline.addPolicy(storageServiceErrorPolicy(), { afterPhase: "Deserialize" });
    corePipeline.addPolicy(storageBrowserPolicy());
    const downlevelResults = processDownlevelPipeline(pipeline);
    if (downlevelResults) {
      corePipeline.addPolicy(
        downlevelResults.wrappedPolicies,
        downlevelResults.afterRetry ? { afterPhase: "Retry" } : undefined,
      );
    }
    const credential = getCredentialFromPipeline(pipeline);
    if (isTokenCredential(credential)) {
      const bearerPolicy = bearerTokenAuthenticationPolicy({
        credential,
        scopes: restOptions.audience ?? StorageOAuthScopes,
        challengeCallbacks: { authorizeRequestOnChallenge: authorizeRequestOnTenantChallenge },
      });

      corePipeline.addPolicy(
        resolveSessionMode(restOptions.sessionOptions?.mode) === "enabled"
          ? storageSessionAuthenticationPolicy({ bearerPolicy, pipeline })
          : bearerPolicy,
        { phase: "Sign" },
      );
    } else if (credential instanceof StorageSharedKeyCredential) {
      corePipeline.addPolicy(
        storageSharedKeyCredentialPolicy({
          accountName: credential.accountName,
          accountKey: (credential as any).accountKey,
        }),
        { phase: "Sign" },
      );
    }
    // After signing: the host swap must not be visible to any policy that signs or builds the
    // request for the account's own authority.
    corePipeline.addPolicy(storageDataLocalityPolicy(), { afterPhase: "Sign" });
    // Added once here: the generated client would otherwise add them again for every client
    // sharing this pipeline.
    for (const { policy, position } of additionalPolicies ?? []) {
      corePipeline.addPolicy(policy, {
        afterPhase: position === "perRetry" ? "Sign" : undefined,
      });
    }
    (pipeline as any)._corePipeline = corePipeline;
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

function isAnonymousCredential(factory: RequestPolicyFactory): factory is AnonymousCredential {
  if (factory instanceof AnonymousCredential) {
    return true;
  }
  return factory.constructor.name === "AnonymousCredential";
}

function isCoreHttpBearerTokenFactory(factory: RequestPolicyFactory): boolean {
  return isTokenCredential((factory as any).credential);
}

function isStorageBrowserPolicyFactory(
  factory: RequestPolicyFactory,
): factory is StorageBrowserPolicyFactory {
  if (factory instanceof StorageBrowserPolicyFactory) {
    return true;
  }
  return factory.constructor.name === "StorageBrowserPolicyFactory";
}

function isStorageRetryPolicyFactory(
  factory: RequestPolicyFactory,
): factory is StorageRetryPolicyFactory {
  if (factory instanceof StorageRetryPolicyFactory) {
    return true;
  }
  return factory.constructor.name === "StorageRetryPolicyFactory";
}

function isStorageTelemetryPolicyFactory(factory: RequestPolicyFactory): boolean {
  return factory.constructor.name === "TelemetryPolicyFactory";
}

function isInjectorPolicyFactory(factory: RequestPolicyFactory): boolean {
  return factory.constructor.name === "InjectorPolicyFactory";
}

function isCoreHttpPolicyFactory(factory: RequestPolicyFactory): boolean {
  const knownPolicies = [
    "GenerateClientRequestIdPolicy",
    "TracingPolicy",
    "LogPolicy",
    "ProxyPolicy",
    "DisableResponseDecompressionPolicy",
    "KeepAlivePolicy",
    "DeserializationPolicy",
  ];

  const mockHttpClient: IHttpClient = {
    sendRequest: async (request: WebResource) => {
      return {
        request,
        headers: request.headers.clone(),
        status: 500,
      };
    },
  };
  const mockRequestPolicyOptions: RequestPolicyOptions = {
    log(_logLevel: HttpPipelineLogLevel, _message: string): void {
      /* do nothing */
    },
    shouldLog(_logLevel: HttpPipelineLogLevel): boolean {
      return false;
    },
  };
  const policyInstance = factory.create(mockHttpClient, mockRequestPolicyOptions);
  const policyName = policyInstance.constructor.name;
  // bundlers sometimes add a custom suffix to the class name to make it unique
  return knownPolicies.some((knownPolicyName) => {
    return policyName.startsWith(knownPolicyName);
  });
}
