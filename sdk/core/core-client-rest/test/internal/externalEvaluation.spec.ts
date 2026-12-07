// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, it, expect, vi } from "vitest";
import type { TokenCredential } from "@azure/core-auth";
import type { HttpClient, PipelineRequest, PipelineResponse } from "@azure/core-rest-pipeline";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import { uint8ArrayToString } from "@typespec/ts-http-runtime/internal/util";
import { getClient } from "../../src/getClient.js";

const endpoint = "https://management.azure.com";
const subscriptionId = "ae640e6b-ba3e-4256-9d62-2993eecfa6f2";
const resourcePath = `/subscriptions/${subscriptionId}/resourceGroups/rg`;
const acquireUrl =
  `${endpoint}${resourcePath}` +
  "/providers/Microsoft.Authorization/acquirePolicyToken?api-version=2026-07-01";
const policyToken = "PoP opaque-policy-token";
const challenge = {
  error: {
    code: "RequestDisallowedByPolicy",
    additionalInfo: [
      { info: { evaluationDetails: { missingPolicyTokenDetails: { shouldDeny: true } } } },
    ],
  },
};

function response(request: PipelineRequest, status: number, body: unknown): PipelineResponse {
  return {
    request,
    status,
    headers: createHttpHeaders({ "content-type": "application/json" }),
    bodyAsText: JSON.stringify(body),
  };
}

function bodyText(request: PipelineRequest): string {
  return request.body instanceof Uint8Array
    ? uint8ArrayToString(request.body, "utf-8")
    : String(request.body);
}

function createArmClient(httpClient: HttpClient): ReturnType<typeof getClient> {
  const credential: TokenCredential = {
    getToken: async () => ({ token: "access-token", expiresOnTimestamp: Date.now() + 3_600_000 }),
  };
  const client = getClient(endpoint, credential, {
    httpClient,
    credentials: { scopes: [`${endpoint}/.default`] },
    retryOptions: { maxRetries: 0 },
    internal: { arm: {} },
  });
  // A custom policy added after construction must also apply to acquisition.
  client.pipeline.addPolicy({
    name: "customPolicy",
    sendRequest: (request, next) => {
      request.headers.set("x-custom", "applied");
      return next(request);
    },
  });
  return client;
}

describe("ARM External Evaluation policy client", () => {
  it.each([401, 503])(
    "retains authentication challenges and transient retries (HTTP %s)",
    async (status) => {
      const methods: string[] = [];
      const getToken = vi.fn<TokenCredential["getToken"]>().mockResolvedValue({
        token: "access-token",
        expiresOnTimestamp: Date.now() + 3_600_000,
      });
      const httpClient: HttpClient = {
        sendRequest: vi.fn(async (request: PipelineRequest) => {
          methods.push(request.method);
          expect(request.headers.get("authorization")).toBe("Bearer access-token");
          if (methods.length === 1) {
            return response(request, 403, challenge);
          }
          if (methods.length === 2) {
            const failure = response(request, status, {});
            failure.headers.set(
              "www-authenticate",
              'Bearer error="insufficient_claims", claims="eyJ0ZXN0IjoidmFsdWUifQ=="',
            );
            return failure;
          }
          return response(request, 200, { token: policyToken });
        }),
      };
      const client = getClient(
        endpoint,
        { getToken },
        {
          httpClient,
          retryOptions: { maxRetries: 1, retryDelayInMs: 1, maxRetryDelayInMs: 1 },
          internal: { arm: {} },
        },
      );
      expect((await client.path(resourcePath).put({ body: {} })).status).toBe("200");
      expect(methods).toEqual(["PUT", "POST", "POST", "PUT"]);
      if (status === 401) {
        expect(getToken).toHaveBeenCalledWith(
          expect.anything(),
          expect.objectContaining({ claims: '{"test":"value"}' }),
        );
      }
    },
  );

  it.each([
    [
      `/subscriptions/${subscriptionId}/providers/Microsoft.Example/widgets/w`,
      `/subscriptions/${subscriptionId}`,
    ],
    [
      `/subscriptions/${subscriptionId}/resourceGroups/rg%20one/providers/Microsoft.Example/widgets/w`,
      `/subscriptions/${subscriptionId}/resourceGroups/rg%20one`,
    ],
    [
      "/providers/Microsoft.Management/managementGroups/group",
      "/providers/Microsoft.Management/managementGroups/group",
    ],
    [
      "/providers/Microsoft.Management/managementGroups/group/providers/Microsoft.Authorization/policyAssignments/a",
      "/providers/Microsoft.Management/managementGroups/group",
    ],
    [
      "/providers/Microsoft.Management/managementGroups/group/providers/Microsoft.Example/doAction",
      "/providers/Microsoft.Management/managementGroups/group",
    ],
    [
      `/SUBSCRIPTIONS/${subscriptionId}/RESOURCEGROUPS/rg/providers/Microsoft.Example/widgets/w`,
      `/SUBSCRIPTIONS/${subscriptionId}/RESOURCEGROUPS/rg`,
    ],
  ])("selects acquisition scope for %s", async (path, scope) => {
    const urls: string[] = [];
    const httpClient: HttpClient = {
      sendRequest: vi.fn(async (request: PipelineRequest) => {
        urls.push(request.url);
        return response(
          request,
          urls.length === 1 ? 403 : 200,
          urls.length === 1 ? challenge : { token: policyToken },
        );
      }),
    };
    const result = await createArmClient(httpClient).path(path).put({ body: {} });
    expect(result.status).toBe("200");
    expect(urls).toEqual([
      `${endpoint}${path}`,
      `${endpoint}${scope}/providers/Microsoft.Authorization/acquirePolicyToken?api-version=2026-07-01`,
      `${endpoint}${path}`,
    ]);
  });

  it("acquires the token through a Policy client on the client's pipeline and replays", async () => {
    const sent: { method: string; url: string; body: string; headers: Record<string, string> }[] =
      [];
    const httpClient: HttpClient = {
      sendRequest: vi.fn(async (request: PipelineRequest) => {
        sent.push({
          method: request.method,
          url: request.url,
          body: bodyText(request),
          headers: request.headers.toJSON(),
        });
        switch (sent.length) {
          case 1:
            return response(request, 403, challenge);
          case 2:
            return response(request, 200, { result: "Succeeded", token: policyToken });
          default:
            return response(request, 200, { name: "rg" });
        }
      }),
    };

    const result = await createArmClient(httpClient)
      .path(resourcePath)
      .put({ body: { location: "westus" } });

    expect(result.status).toBe("200");
    expect(sent.map(({ method, url }) => [method, url])).toEqual([
      ["PUT", `${endpoint}${resourcePath}`],
      ["POST", acquireUrl],
      ["PUT", `${endpoint}${resourcePath}`],
    ]);
    expect(sent[1].body).toBe(
      `{"operation":{"uri":${JSON.stringify(`${endpoint}${resourcePath}`)},"httpMethod":"PUT",` +
        `"content":${sent[0].body}}}`,
    );
    for (const { headers } of sent) {
      expect(headers.authorization).toBe("Bearer access-token");
      expect(headers["x-custom"]).toBe("applied");
    }
    expect(sent[1].headers["content-type"]).toBe("application/json");
    expect(sent[1].headers["x-ms-policy-external-evaluations"]).toBeUndefined();
    expect(sent[2].headers["x-ms-policy-external-evaluations"]).toBe(policyToken);
    expect(sent[2].body).toBe(sent[0].body);
  });

  it("does not recurse when the acquisition itself is denied by policy", async () => {
    const httpClient: HttpClient = {
      sendRequest: vi.fn(async (request: PipelineRequest) => response(request, 403, challenge)),
    };

    await expect(
      createArmClient(httpClient)
        .path(resourcePath)
        .put({ body: { location: "westus" } }),
    ).rejects.toMatchObject({
      statusCode: 403,
      cause: { statusCode: 403, details: challenge },
    });
    expect(vi.mocked(httpClient.sendRequest).mock.calls.map(([r]) => r.method)).toEqual([
      "PUT",
      "POST",
    ]);
  });
});
