// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, it } from "vitest";
import {
  AddPipelineOptions,
  HttpClient,
  PipelinePhase,
  PipelinePolicy,
  PipelineRequest,
  PipelineResponse,
  SendRequest,
  Pipeline,
  externalEvaluationPolicy,
  externalEvaluationPolicyName,
  bearerTokenAuthenticationPolicyName,
  createHttpHeaders,
  createPipelineRequest,
} from "../src/index.js";

describe("snippets", () => {
  it("ReadmeSampleExternalEvaluation", () => {
    function enableExternalEvaluation(
      client: { pipeline: Pipeline },
      httpClient: HttpClient,
    ): void {
      const policy = externalEvaluationPolicy({
        async acquirePolicyToken({ endpoint, scope, body, abortSignal }) {
          // Reuse the client's policies, minus External Evaluation to prevent recursion.
          const policyPipeline = client.pipeline.clone();
          policyPipeline.removePolicy({ name: externalEvaluationPolicyName });
          const request = createPipelineRequest({
            url: `${endpoint}${scope}/providers/Microsoft.Authorization/acquirePolicyToken?api-version=2026-07-01`,
            method: "POST",
            headers: createHttpHeaders({ "Content-Type": "application/json" }),
            body,
            abortSignal,
          });
          const response = await policyPipeline.sendRequest(httpClient, request);
          return { status: response.status, body: JSON.parse(response.bodyAsText ?? "null") };
        },
      });
      client.pipeline.addPolicy(policy, {
        beforePolicies: [bearerTokenAuthenticationPolicyName],
      });
    }
  });

  it("ReadmeSampleSendRequest", () => {
    type SendRequest = (request: PipelineRequest) => Promise<PipelineResponse>;
  });

  it("ReadmeSampleHttpRequest", () => {
    interface HttpClient {
      /**
       * The method that makes the request and returns a response.
       */
      sendRequest: SendRequest;
    }
  });

  it("ReadmeSamplePipelinePolicy", () => {
    interface PipelinePolicy {
      /**
       * The policy name. Must be a unique string in the pipeline.
       */
      name: string;
      /**
       * The main method to implement that manipulates a request/response.
       * @param request - The request being performed.
       * @param next - The next policy in the pipeline. Must be called to continue the pipeline.
       */
      sendRequest(request: PipelineRequest, next: SendRequest): Promise<PipelineResponse>;
    }
  });

  it("ReadmeSampleCustomPolicy", () => {
    // @ts-ignore
    const customPolicy = {
      name: "My wonderful policy",
      async sendRequest(request: PipelineRequest, next: SendRequest): Promise<PipelineResponse> {
        // Change the outgoing request by adding a new header
        request.headers.set("X-Cool-Header", 42);
        const result = await next(request);
        if (result.status === 403) {
          // Do something special if this policy sees Forbidden
        }
        return result;
      },
    };
  });

  it("ReadmeSamplePipeline", () => {
    interface Pipeline {
      addPolicy(policy: PipelinePolicy, options?: AddPipelineOptions): void;
      removePolicy(options: { name?: string; phase?: PipelinePhase }): PipelinePolicy[];
      sendRequest(httpClient: HttpClient, request: PipelineRequest): Promise<PipelineResponse>;
      getOrderedPolicies(): PipelinePolicy[];
      clone(): Pipeline;
    }
  });

  it("ReadmeSampleAddPipelineOptions", () => {
    interface AddPipelineOptions {
      beforePolicies?: string[];
      afterPolicies?: string[];
      afterPhase?: PipelinePhase;
      phase?: PipelinePhase;
    }
  });
});
