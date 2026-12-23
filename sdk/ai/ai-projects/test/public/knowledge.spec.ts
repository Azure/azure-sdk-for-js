// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { PipelineRequest, PipelineResponse } from "@azure/core-rest-pipeline";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import type { Mock } from "vitest";
import { describe, expect, it, vi } from "vitest";
import type { KnowledgeBase } from "../../src/index.js";
import { AIProjectClient } from "../../src/index.js";

const endpoint = "https://example.com/api/projects/test-project";

function setup(respond: () => { status: number; body: object }): {
  client: AIProjectClient;
  sendRequest: Mock<(request: PipelineRequest) => Promise<PipelineResponse>>;
} {
  const sendRequest = vi.fn(async (request: PipelineRequest) => {
    const { status, body } = respond();
    return {
      request,
      status,
      headers: createHttpHeaders({ "content-type": "application/json" }),
      bodyAsText: JSON.stringify(body),
    };
  });
  const client = new AIProjectClient(
    endpoint,
    {
      getToken: async () => ({ token: "unit-test-token", expiresOnTimestamp: Date.now() + 60_000 }),
    },
    { httpClient: { sendRequest }, retryOptions: { maxRetries: 0 } },
  );
  return { client, sendRequest };
}

describe("Managed Knowledge", () => {
  it("replaces a knowledge base with its preview opt-in and ETag precondition", async () => {
    const definition: KnowledgeBase = {
      name: "test base",
      knowledge_sources: [{ name: "docs" }],
    };
    const { client, sendRequest } = setup(() => ({
      status: 200,
      body: { ...definition, etag: '"2"' },
    }));

    await expect(
      client.beta.knowledgeBases.createOrUpdate("test base", definition, { ifMatch: '"1"' }),
    ).resolves.toEqual({ ...definition, etag: '"2"' });
    expect(sendRequest).toHaveBeenCalledTimes(1);
    const [request] = sendRequest.mock.calls[0];
    expect(request.url).toBe(`${endpoint}/knowledge_bases/test%20base?api-version=v1`);
    expect(request.method).toBe("PUT");
    expect(request.headers.get("foundry-features")).toBe("Knowledge=V2Preview");
    expect(request.headers.get("if-match")).toBe('"1"');
    expect(request.body).toBe(JSON.stringify(definition));
  });

  it("follows an opaque source continuation and forwards the preview and caller headers", async () => {
    const continuation = `${endpoint}/knowledge_sources?cursor=abc%2Fdef`;
    let responseCount = 0;
    const { client, sendRequest } = setup(() => ({
      status: 200,
      body:
        responseCount++ > 0
          ? { data: [{ name: "second", kind: "web" }] }
          : { data: [{ name: "first", kind: "file" }], next_link: continuation },
    }));

    const names: string[] = [];
    for await (const source of client.beta.knowledgeSources.list({
      limit: 1,
      requestOptions: { headers: { "x-test-context": "keep" } },
    })) {
      names.push(source.name);
    }

    expect(names).toEqual(["first", "second"]);
    expect(sendRequest).toHaveBeenCalledTimes(2);
    expect(sendRequest.mock.calls[1][0].url).toBe(continuation);
    for (const [request] of sendRequest.mock.calls) {
      expect(request.headers.get("foundry-features")).toBe("Knowledge=V2Preview");
      expect(request.headers.get("x-test-context")).toBe("keep");
    }
  });

  it("uploads raw bytes with Content-Disposition and returns file metadata", async () => {
    const body = { file_id: "file-1", file_name: "test.txt" };
    const { client, sendRequest } = setup(() => ({ status: 200, body }));
    const bytes = new Uint8Array([0, 127, 255]);
    const disposition = 'attachment; filename="test.txt"';

    await expect(
      client.beta.knowledgeSources.uploadFile("docs", disposition, bytes),
    ).resolves.toMatchObject(body);
    expect(sendRequest).toHaveBeenCalledTimes(1);
    const [request] = sendRequest.mock.calls[0];
    expect(request.method).toBe("POST");
    expect(new URL(request.url).pathname).toBe(
      "/api/projects/test-project/knowledge_sources/docs/files",
    );
    expect(request.headers.get("content-disposition")).toBe(disposition);
    expect(request.headers.get("content-type")).toBe("application/octet-stream");
    expect(request.headers.get("foundry-features")).toBe("Knowledge=V2Preview");
    expect(request.body).toEqual(bytes);
  });
});
