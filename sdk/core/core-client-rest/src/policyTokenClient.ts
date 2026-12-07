// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type {
  HttpClient,
  Pipeline,
  PolicyTokenAcquirer,
  PolicyTokenAcquisitionResponse,
} from "@azure/core-rest-pipeline";
import { externalEvaluationPolicyName } from "@azure/core-rest-pipeline";
import { stringToUint8Array } from "@typespec/ts-http-runtime/internal/util";
import { getClient } from "./getClient.js";

/**
 * Default Microsoft.Authorization API version for `acquirePolicyToken`.
 */
export const defaultPolicyTokenApiVersion = "2026-07-01";

/**
 * Options for {@link createPolicyTokenAcquirer}.
 */
export interface PolicyTokenAcquirerOptions {
  /**
   * The pipeline of the resource client. Its policies, minus External Evaluation, are used
   * for acquisition.
   */
  pipeline: Pipeline;
  /**
   * The HTTP client of the resource client.
   */
  httpClient?: HttpClient;
  /**
   * Microsoft.Authorization API version. Defaults to {@link defaultPolicyTokenApiVersion}.
   */
  apiVersion?: string;
}

/**
 * Creates an acquirer that calls the Microsoft.Authorization `acquirePolicyToken` API through a
 * minimal Policy client. The client reuses the resource client's pipeline (authentication,
 * retries, transport, and custom policies) but without External Evaluation, so acquisition
 * cannot recurse. The pipeline is cloned per acquisition so policies added after client
 * construction also apply.
 */
export function createPolicyTokenAcquirer(
  options: PolicyTokenAcquirerOptions,
): PolicyTokenAcquirer {
  return async ({ endpoint, scope, body, abortSignal, tracingOptions }) => {
    const pipeline = options.pipeline.clone();
    pipeline.removePolicy({ name: externalEvaluationPolicyName });
    const policyClient = getClient(endpoint, {
      pipeline,
      httpClient: options.httpClient,
    });
    const response = await policyClient
      .path(`${scope}/providers/Microsoft.Authorization/acquirePolicyToken`)
      .post({
        queryParameters: { "api-version": options.apiVersion ?? defaultPolicyTokenApiVersion },
        contentType: "application/json",
        // Bytes bypass JSON re-serialization, preserving the operation content exactly.
        body: stringToUint8Array(body, "utf-8"),
        abortSignal,
        tracingOptions,
      });
    return {
      status: Number(response.status),
      body: response.body,
    } satisfies PolicyTokenAcquisitionResponse;
  };
}
