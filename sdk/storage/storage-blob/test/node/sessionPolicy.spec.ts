// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, it, assert, expect, vi } from "vitest";
import * as http from "node:http";
import type { AddressInfo } from "node:net";
import { Readable } from "node:stream";
import { finished } from "node:stream/promises";
import type { WebResourceLike } from "@azure/storage-common/compatibility";
import type {
  HttpMethods,
  PipelinePolicy,
  PipelineRequest,
  PipelineResponse,
  SendRequest,
} from "@azure/core-rest-pipeline";
import {
  createDefaultHttpClient,
  createHttpHeaders,
  createPipelineRequest,
} from "@azure/core-rest-pipeline";
import { newPipeline } from "../../src/Pipeline.js";
import { storageSessionAuthenticationPolicy } from "../../src/policies/StorageSessionAuthenticationPolicy.js";
import { SESSION_REFRESH_BUFFER_MS } from "../../src/session/models.js";
import type { FakeResponse } from "./sessionTestUtils.js";
import { ACCOUNT, fakeHttpClient, fakeTokenCredential, sessionIssuer } from "./sessionTestUtils.js";

const BLOB_URL = `${ACCOUNT}/mycontainer/blob.txt`;

interface SentRequest {
  url: string;
  authorization?: string;
  xMsDate?: string;
}

interface Harness {
  send(
    url?: string,
    options?: { method?: HttpMethods; headers?: Record<string, string> },
  ): Promise<PipelineResponse>;
  /** What the transport saw, captured before any later mutation of the same request object. */
  sent: SentRequest[];
  /** What the bearer policy saw on entry, i.e. after the session policy gave up on a request. */
  bearerSeen: SentRequest[];
  createSessionRequests: WebResourceLike[];
}

function createHarness(
  options: {
    createSessionResponse?: (request: WebResourceLike) => FakeResponse;
    statuses?: number[];
    /** Streamed bodies of the transport's responses, in order; responses past the end have none. */
    bodies?: Readable[];
    accountName?: string;
  } = {},
): Harness {
  const statuses = [...(options.statuses ?? [])];
  const bodies = [...(options.bodies ?? [])];
  const sent: SentRequest[] = [];
  const bearerSeen: SentRequest[] = [];

  const snapshot = (request: PipelineRequest): SentRequest => ({
    url: request.url,
    authorization: request.headers.get("authorization"),
    xMsDate: request.headers.get("x-ms-date"),
  });

  const next: SendRequest = async (request) => {
    sent.push(snapshot(request));
    return {
      status: statuses.shift() ?? 200,
      headers: createHttpHeaders(),
      request,
      readableStreamBody: bodies.shift(),
    } as PipelineResponse;
  };

  const bearerPolicy: PipelinePolicy = {
    name: "fakeBearerPolicy",
    async sendRequest(request, innerNext) {
      bearerSeen.push(snapshot(request));
      request.headers.set("authorization", "Bearer fake-token");
      return innerNext(request);
    },
  };

  const { httpClient, requests: createSessionRequests } = fakeHttpClient(
    options.createSessionResponse ?? sessionIssuer(),
  );

  const policy = storageSessionAuthenticationPolicy({
    bearerPolicy,
    pipeline: newPipeline(fakeTokenCredential, {
      httpClient,
      retryOptions: { maxTries: 1 },
      sessionOptions: { mode: "enabled", accountName: options.accountName },
    }),
  });

  return {
    send: (url = BLOB_URL, { method = "GET", headers = {} } = {}) =>
      policy.sendRequest(
        createPipelineRequest({ url, method, headers: createHttpHeaders(headers) }),
        next,
      ),
    sent,
    bearerSeen,
    createSessionRequests,
  };
}

function parseSessionAuth(header: string | undefined): { token: string; signature: string } {
  assert.isDefined(header, "expected an Authorization header");
  const match = /^Session (?<token>[^:]+):(?<signature>.+)$/.exec(header!);
  assert.isNotNull(match, `expected a Session Authorization header but got: ${header}`);
  return { token: match!.groups!.token, signature: match!.groups!.signature };
}

/** Lets the background refresh finish its round trip; only Date is faked, so timers are real. */
async function settle(): Promise<void> {
  for (let i = 0; i < 20; i++) {
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
}

describe("storageSessionAuthenticationPolicy", () => {
  it("signs an eligible request with the session token and key", async () => {
    const harness = createHarness();

    const response = await harness.send();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(harness.createSessionRequests.length, 1);
    assert.lengthOf(harness.bearerSeen, 0, "bearer must not be used for a session request");

    const { token, signature } = parseSessionAuth(harness.sent[0].authorization);
    assert.strictEqual(token, "session-token-1");
    assert.isNotEmpty(signature);
    assert.isDefined(harness.sent[0].xMsDate, "x-ms-date is part of the string to sign");
  });

  it("uses bearer for an ineligible request and never mints a session", async () => {
    const harness = createHarness();

    await harness.send(BLOB_URL, { method: "PUT" });

    assert.strictEqual(harness.createSessionRequests.length, 0);
    assert.lengthOf(harness.bearerSeen, 1);
    assert.strictEqual(harness.sent[0].authorization, "Bearer fake-token");
  });

  it("uses bearer when the account has sessions disabled", async () => {
    const harness = createHarness({
      createSessionResponse: () => ({
        status: 400,
        headers: { "x-ms-error-code": "FeatureNotEnabled" },
      }),
    });

    await harness.send();

    assert.lengthOf(harness.bearerSeen, 1);
    assert.strictEqual(harness.sent[0].authorization, "Bearer fake-token");
  });

  it("propagates a missing container error from Create Session without sending the download", async () => {
    const harness = createHarness({
      createSessionResponse: () => ({
        status: 404,
        headers: { "x-ms-error-code": "ContainerNotFound" },
      }),
    });

    await expect(harness.send()).rejects.toMatchObject({
      statusCode: 404,
      code: "ContainerNotFound",
    });
    assert.isEmpty(harness.sent);
  });

  it("returns non-401 responses without falling back", async () => {
    for (const status of [200, 206, 304, 404, 412, 500]) {
      const harness = createHarness({ statuses: [status] });

      const response = await harness.send();

      assert.strictEqual(response.status, status);
      assert.lengthOf(harness.bearerSeen, 0, `status ${status} must not fall back`);
      assert.lengthOf(harness.sent, 1, `status ${status} must not be retried`);
    }
  });

  it("falls back to bearer exactly once on 401, stripping the session headers and draining the rejected body first", async () => {
    const rejectedBody = Readable.from([
      Buffer.from("<Error><Code>InvalidAuthenticationInfo</Code></Error>"),
    ]);
    const returnedBody = Readable.from([Buffer.from("blob content")]);
    const harness = createHarness({ statuses: [401, 200], bodies: [rejectedBody, returnedBody] });

    const response = await harness.send();

    assert.strictEqual(response.status, 200);
    assert.lengthOf(harness.sent, 2);
    assert.lengthOf(harness.bearerSeen, 1);
    assert.isUndefined(
      harness.bearerSeen[0].authorization,
      "the session Authorization header must be removed before bearer runs",
    );
    assert.isUndefined(harness.bearerSeen[0].xMsDate, "x-ms-date must be removed too");
    assert.strictEqual(harness.sent[1].authorization, "Bearer fake-token");
    // An unread body keeps its connection busy, so the dropped 401 must be drained.
    assert.isTrue(rejectedBody.readableFlowing, "the rejected response body must be drained");
    await finished(rejectedBody);
    assert.strictEqual(response.readableStreamBody, returnedBody);
    assert.isNull(returnedBody.readableFlowing, "the returned body is left for the caller");
  });

  it("still falls back to bearer when the rejected body fails while it drains", async () => {
    const drainError = new Error("The connection was reset while the body was read.");
    const rejectedBody = new Readable({
      read() {
        this.destroy(drainError);
      },
    });
    const harness = createHarness({ statuses: [401, 200], bodies: [rejectedBody] });

    const response = await harness.send();
    // The drain starts, and fails, on a later tick.
    await settle();

    assert.strictEqual(response.status, 200);
    assert.lengthOf(harness.bearerSeen, 1);
    assert.strictEqual(rejectedBody.errored, drainError);
  });

  it("reuses the connection of a rejected session download for the bearer retry", async () => {
    let connections = 0;
    const server = http.createServer((req, res) => {
      req.resume();
      const rejected = req.headers.authorization?.startsWith("Session ") ?? false;
      const body = rejected
        ? "<Error><Code>InvalidAuthenticationInfo</Code></Error>"
        : "blob content";
      res.writeHead(rejected ? 401 : 200, { "content-length": Buffer.byteLength(body) });
      res.end(body);
    });
    // A connection held by an unread body is only freed when the server closes it.
    server.keepAliveTimeout = 60_000;
    server.on("connection", () => connections++);
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const localServer = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    // With one socket, the bearer retry can only start once the rejected response frees it.
    const agent = new http.Agent({ keepAlive: true, maxSockets: 1 });
    const transport = createDefaultHttpClient();
    const bearerPolicy: PipelinePolicy = {
      name: "fakeBearerPolicy",
      sendRequest: (request, next) => {
        request.headers.set("authorization", "Bearer token");
        return next(request);
      },
    };
    const policy = storageSessionAuthenticationPolicy({
      bearerPolicy,
      pipeline: newPipeline(fakeTokenCredential, {
        httpClient: fakeHttpClient(sessionIssuer()).httpClient,
        retryOptions: { maxTries: 1 },
        sessionOptions: { mode: "enabled" },
      }),
    });
    // Requests are signed for the account URL; only the transport sends them to the local server.
    const toLocalServer = async (request: PipelineRequest): Promise<PipelineResponse> => {
      const accountUrl = request.url;
      request.url = accountUrl.replace(ACCOUNT, localServer);
      request.allowInsecureConnection = true;
      request.agent = agent;
      try {
        return await transport.sendRequest(request);
      } finally {
        request.url = accountUrl;
      }
    };
    const request = createPipelineRequest({
      url: `${ACCOUNT}/mycontainer/blob.txt`,
      method: "GET",
      streamResponseStatusCodes: new Set([Number.POSITIVE_INFINITY]),
    });

    const sending = policy.sendRequest(request, toLocalServer);
    sending.catch(() => undefined);
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const response = await Promise.race([
        sending,
        new Promise<never>((_resolve, reject) => {
          timer = setTimeout(
            () => reject(new Error("The bearer retry never got the connection back.")),
            2000,
          );
        }),
      ]);
      assert.strictEqual(response.status, 200);
      const chunks: Buffer[] = [];
      for await (const chunk of response.readableStreamBody!) {
        chunks.push(chunk as Buffer);
      }
      assert.strictEqual(Buffer.concat(chunks).toString(), "blob content");
      assert.strictEqual(connections, 1, "the bearer retry must reuse the connection");
    } finally {
      clearTimeout(timer);
      agent.destroy();
      server.closeAllConnections();
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it("does not retry again when the bearer fallback also gets a 401", async () => {
    const harness = createHarness({ statuses: [401, 401] });

    const response = await harness.send();

    assert.strictEqual(response.status, 401);
    assert.lengthOf(harness.sent, 2, "no infinite retry loop");
    assert.lengthOf(harness.bearerSeen, 1);
  });

  it("refreshes the token after an invalidation and the next request succeeds", async () => {
    // First request is rejected, so its session is dropped; the next one must mint a new token.
    const harness = createHarness({ statuses: [401, 200, 200] });

    const first = await harness.send();
    const second = await harness.send();

    assert.strictEqual(first.status, 200, "the 401 is recovered via bearer");
    assert.strictEqual(second.status, 200);

    const before = parseSessionAuth(harness.sent[0].authorization);
    const after = parseSessionAuth(harness.sent[2].authorization);

    assert.strictEqual(before.token, "session-token-1");
    assert.strictEqual(after.token, "session-token-2");
    assert.notStrictEqual(after.token, before.token, "the invalidated token must not be reused");
    assert.strictEqual(harness.createSessionRequests.length, 2);
  });

  it("reuses one session across requests when nothing invalidates it", async () => {
    const harness = createHarness({ statuses: [200, 200, 200] });

    await harness.send(`${ACCOUNT}/mycontainer/one.txt`);
    await harness.send(`${ACCOUNT}/mycontainer/two.txt`);
    await harness.send(`${ACCOUNT}/mycontainer/three.txt`);

    assert.strictEqual(harness.createSessionRequests.length, 1);
    const tokens = harness.sent.map((request) => parseSessionAuth(request.authorization).token);
    assert.deepStrictEqual(tokens, ["session-token-1", "session-token-1", "session-token-1"]);
  });

  it("produces a stable signature for identical requests", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    try {
      vi.setSystemTime(Date.UTC(2026, 0, 1));
      const harness = createHarness({ statuses: [200, 200] });

      await harness.send();
      await harness.send();

      const first = parseSessionAuth(harness.sent[0].authorization);
      const second = parseSessionAuth(harness.sent[1].authorization);
      assert.strictEqual(second.signature, first.signature);
    } finally {
      vi.useRealTimers();
    }
  });

  it("rotates to a new session inside the refresh window without failing a request", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    try {
      vi.setSystemTime(Date.UTC(2026, 0, 1));
      const harness = createHarness({ statuses: [200, 200, 200] });

      await harness.send();
      assert.strictEqual(parseSessionAuth(harness.sent[0].authorization).token, "session-token-1");

      // Inside the refresh buffer the still-valid token is used, so no caller ever blocks.
      vi.setSystemTime(Date.now() + 5 * 60 * 1000 - SESSION_REFRESH_BUFFER_MS + 1);
      const duringRefresh = await harness.send();
      assert.strictEqual(duringRefresh.status, 200);
      assert.strictEqual(parseSessionAuth(harness.sent[1].authorization).token, "session-token-1");

      await settle();

      const afterRefresh = await harness.send();
      assert.strictEqual(afterRefresh.status, 200);
      assert.strictEqual(parseSessionAuth(harness.sent[2].authorization).token, "session-token-2");
      assert.strictEqual(harness.createSessionRequests.length, 2);
    } finally {
      vi.useRealTimers();
    }
  });

  it("signs with the configured account name when one is supplied", async () => {
    const derived = createHarness({ statuses: [200] });
    await derived.send();

    const configured = createHarness({ statuses: [200], accountName: "otheraccount" });
    await configured.send();

    const a = parseSessionAuth(derived.sent[0].authorization);
    const b = parseSessionAuth(configured.sent[0].authorization);
    assert.strictEqual(a.token, b.token);
    assert.notStrictEqual(
      b.signature,
      a.signature,
      "the account name is part of the string to sign",
    );
  });

  it("reports an actionable error when the account name cannot be determined", async () => {
    const harness = createHarness();

    await expect(harness.send("https://customdomain.example/mycontainer/blob.txt")).rejects.toThrow(
      /account name/i,
    );
  });
});
