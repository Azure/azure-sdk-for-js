// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { HttpClient, PipelineRequest, PipelineResponse } from "@azure/core-rest-pipeline";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import type { Mock } from "vitest";
import { describe, expect, it, vi } from "vitest";
import type { AgentsOperations } from "../../src/index.js";
import { AIProjectClient } from "../../src/index.js";

function setup(
  status: number,
  body?: object,
): {
  agents: AgentsOperations;
  sendRequest: Mock<(request: PipelineRequest) => Promise<PipelineResponse>>;
} {
  const sendRequest = vi.fn(async (request: PipelineRequest) => ({
    request,
    status,
    headers: createHttpHeaders(body ? { "content-type": "application/json" } : {}),
    bodyAsText: body ? JSON.stringify(body) : undefined,
  }));
  const httpClient: HttpClient = { sendRequest };
  const client = new AIProjectClient(
    "https://example.com/api/projects/test-project",
    {
      getToken: async () => ({
        token: "unit-test-token",
        expiresOnTimestamp: Date.now() + 3_600_000,
      }),
    },
    { httpClient, retryOptions: { maxRetries: 0 } },
  );
  return { agents: client.agents, sendRequest };
}

describe("Agent publishing and authorization", () => {
  it("unpublishes with POST and without a preview opt-in or request body", async () => {
    const { agents, sendRequest } = setup(204);
    await expect(agents.unpublishFromMicrosoft365("test agent")).resolves.toBeUndefined();

    expect(sendRequest).toHaveBeenCalledTimes(1);
    const [request] = sendRequest.mock.calls[0];
    expect(request.method).toBe("POST");
    expect(new URL(request.url).pathname).toBe(
      "/api/projects/test-project/agents/test%20agent/microsoft365/unpublish",
    );
    expect(new URL(request.url).searchParams.get("api-version")).toBe("v1");
    expect(request.body).toBeUndefined();
    expect(request.headers.has("foundry-features")).toBe(false);
  });

  it("surfaces the service error for a tenant-scoped publication", async () => {
    const code = "TenantScopedAgentUnpublishingNotSupported";
    const { agents } = setup(400, { error: { code, message: "Tenant scope is not supported." } });
    await expect(agents.unpublishFromMicrosoft365("test-agent")).rejects.toMatchObject({
      statusCode: 400,
      details: { error: { code } },
    });
  });

  it.each([
    ["getAuthorization", "GET", ""],
    ["grantAuthorization", "POST", ":grant"],
    ["revokeAuthorization", "POST", ":revoke"],
  ] as const)("sends the preview opt-in for %s", async (operation, method, action) => {
    const expiresAt = new Date("2026-12-08T12:00:00Z");
    const body = {
      connection: "test connection",
      status: "authorization_required",
    };
    const grant = { url: "https://example.com/sign-in", expires_at: expiresAt.getTime() / 1000 };
    const { agents, sendRequest } =
      operation === "revokeAuthorization"
        ? setup(204)
        : setup(200, operation === "grantAuthorization" ? { ...body, ...grant } : body);
    const result = await agents[operation]("test-agent", body.connection);

    expect(sendRequest).toHaveBeenCalledTimes(1);
    const [request] = sendRequest.mock.calls[0];
    expect(request.method).toBe(method);
    expect(new URL(request.url).pathname).toBe(
      `/api/projects/test-project/agents/test-agent/endpoint/authorizations/test%20connection${action}`,
    );
    expect(request.headers.get("foundry-features")).toBe("ConnectionAuthorizations=V1Preview");
    expect(result).toEqual(
      operation === "revokeAuthorization"
        ? undefined
        : operation === "grantAuthorization"
          ? { ...body, url: grant.url, expires_at: expiresAt }
          : body,
    );
  });
});
