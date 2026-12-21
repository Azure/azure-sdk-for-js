// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureKeyCredential } from "@azure/core-auth";
import { createHttpHeaders, RestError } from "@azure/core-rest-pipeline";
import type { HttpClient, PipelineRequest } from "@azure/core-rest-pipeline";
import { describe, it, expect, vi } from "vitest";
import type { Mock } from "vitest";
import { WebPubSubServiceClient } from "../../src/index.js";
import { parseJwt } from "../testUtils.js";
import {
  addUserToGroup,
  closeUserConnections,
  createWebPubSubService,
  grantPermission,
  listConnectionsInGroup,
  sendToUser,
  type WebPubSubServiceContext,
} from "../../src/api/index.js";

describe("path parameters", () => {
  function createClient(hub = "hub"): {
    client: WebPubSubServiceClient;
    sendRequest: Mock<HttpClient["sendRequest"]>;
  } {
    const sendRequest = vi.fn(async (request: PipelineRequest) => ({
      request,
      status: request.url.includes(":send") ? 202 : 200,
      headers: createHttpHeaders(),
      bodyAsText: "",
    }));
    const client = new WebPubSubServiceClient(
      "https://example.test",
      new AzureKeyCredential("local-test-key"),
      hub,
      { httpClient: { sendRequest } },
    );
    return { client, sendRequest };
  }

  function createContext(sendRequest: HttpClient["sendRequest"]): WebPubSubServiceContext {
    return createWebPubSubService(
      "https://example.test",
      {
        getToken: async () => ({ token: "test-token", expiresOnTimestamp: Date.now() + 60_000 }),
      },
      "hub",
      { httpClient: { sendRequest } },
    );
  }

  for (const value of [".", ".."]) {
    it(`rejects ${value} through the direct API`, async () => {
      const { sendRequest } = createClient();
      const context = createContext(sendRequest);
      const operations = [
        ["userId", () => addUserToGroup(context, "group", value)],
        ["group", () => addUserToGroup(context, value, "user")],
        ["userId", () => sendToUser(context, value, "text/plain", new Uint8Array())],
        ["userId", () => closeUserConnections(context, value)],
        ["permission", () => grantPermission(context, value as "sendToGroup", "connection")],
        ["connectionId", () => grantPermission(context, "sendToGroup", value)],
      ] as const;
      for (const [name, operation] of operations) {
        await expect(operation()).rejects.toThrow(new TypeError(`${name} cannot be '.' or '..'.`));
      }
      expect(() => listConnectionsInGroup(context, value)).toThrow(/group cannot be/);
      expect(sendRequest).not.toHaveBeenCalled();
    });

    it(`rejects ${value} as a hub or group`, () => {
      expect(() => createClient(value)).toThrow(TypeError);
      expect(
        () =>
          new WebPubSubServiceClient(
            "Endpoint=https://example.test;AccessKey=local-test-key;",
            value,
          ),
      ).toThrow(TypeError);
      expect(() =>
        createWebPubSubService("https://example.test", { getToken: async () => null }, value),
      ).toThrow(TypeError);
      const { client, sendRequest } = createClient();
      expect(() => client.group(value)).toThrow(TypeError);
      expect(sendRequest).not.toHaveBeenCalled();
    });

    it(`rejects ${value} before sending a request`, async () => {
      const { client, sendRequest } = createClient();
      const group = client.group("group");
      const operations = [
        () => client.sendToUser(value, "message"),
        () => client.sendToConnection(value, "message"),
        () => client.closeUserConnections(value),
        () => client.closeConnection(value),
        () => client.userExists(value),
        () => client.connectionExists(value),
        () => client.groupExists(value),
        () => client.removeUserFromAllGroups(value),
        () => client.removeConnectionFromAllGroups(value),
        () => client.grantPermission(value, "sendToGroup"),
        () => client.revokePermission(value, "sendToGroup"),
        () => client.hasPermission(value, "sendToGroup"),
        () => group.addUser(value),
        () => group.removeUser(value),
        () => group.addConnection(value),
        () => group.removeConnection(value),
      ];
      for (const operation of operations) {
        await expect(operation()).rejects.toThrow(TypeError);
      }
      expect(sendRequest).not.toHaveBeenCalled();
    });
  }

  it("requests the first page only when iteration starts", async () => {
    const sendRequest = vi.fn(async (request: PipelineRequest) => ({
      request,
      status: 200,
      headers: createHttpHeaders({ "content-type": "application/json" }),
      bodyAsText: JSON.stringify({ value: [{ connectionId: "connection" }] }),
    }));
    const members = listConnectionsInGroup(createContext(sendRequest), "team.blue");
    expect(sendRequest).not.toHaveBeenCalled();
    expect((await members.next()).value).toMatchObject({ connectionId: "connection" });
    expect(sendRequest).toHaveBeenCalledTimes(1);
  });

  it("passes legacy binary bodies through to the HTTP client", async () => {
    const { client, sendRequest } = createClient();
    const buffer = new Uint8Array([0, 1, 2, 3]).buffer;
    const view = new DataView(buffer, 1, 2);
    const blob = new Blob(["hello"]);
    const streamFactory = (): ReadableStream<Uint8Array> => new ReadableStream();
    const group = client.group("group");

    await client.sendToAll(blob);
    await client.sendToUser("user", streamFactory);
    await client.sendToConnection("connection", view);
    await group.sendToAll(buffer);

    expect(sendRequest.mock.calls.map(([request]) => request.body)).toEqual([
      blob,
      streamFactory,
      new Uint8Array([1, 2]),
      new Uint8Array([0, 1, 2, 3]),
    ]);
    expect(sendRequest.mock.calls.map(([request]) => request.headers.get("content-type"))).toEqual(
      Array(4).fill("application/octet-stream"),
    );
  });

  it("sends excluded group connections under the original wire query name", async () => {
    const { client, sendRequest } = createClient();
    await client.group("group").sendToAll("message", {
      excludedConnections: ["connection-1", "connection-2"],
    });

    const { searchParams } = new URL(sendRequest.mock.calls[0][0].url);
    expect(searchParams.getAll("excluded")).toEqual(["connection-1", "connection-2"]);
    expect(searchParams.has("excludedConnections")).toBe(false);
  });

  it("preserves legacy headers and response callback data across pages", async () => {
    const nextLink =
      "https://example.test/api/hubs/hub/groups/group/connections?continuationToken=next";
    const first = { value: [{ connectionId: "first" }], nextLink };
    const second = { value: [{ connectionId: "second" }] };
    const sendRequest = vi.fn(async (request: PipelineRequest) => ({
      request,
      status: 200,
      headers: createHttpHeaders({ "content-type": "application/json" }),
      bodyAsText: JSON.stringify({
        ...(request.url.includes("continuationToken") ? second : first),
        extra: "ignored",
      }),
    }));
    const client = new WebPubSubServiceClient(
      "https://example.test",
      new AzureKeyCredential("local-test-key"),
      "hub",
      { httpClient: { sendRequest } },
    );
    const onResponse = vi.fn();
    const members = await client.group("group").listConnections({
      maxPageSize: 1,
      serializerOptions: { xml: {}, ignoreUnknownProperties: true },
      requestOptions: { customHeaders: { "x-test-header": "legacy" } },
      onResponse(response, flatResponse, error) {
        onResponse(response.parsedBody, flatResponse, error);
      },
    });

    expect(() => members.byPage({ maxPageSize: 1 })).toThrow("maxPageSize is not supported");
    const pages = members.byPage();
    expect(Array.from((await pages.next()).value)).toEqual(first.value);
    expect(Array.from((await pages.next()).value)).toEqual(second.value);
    expect((await pages.next()).done).toBe(true);
    expect(new URL(sendRequest.mock.calls[0][0].url).searchParams.get("maxpagesize")).toBe("1");
    expect(sendRequest.mock.calls.map(([request]) => request.headers.get("x-test-header"))).toEqual(
      ["legacy", "legacy"],
    );
    expect(onResponse.mock.calls).toEqual([
      [first, first, undefined],
      [second, second, undefined],
    ]);
  });

  it("honors the legacy shouldDeserialize predicate for HEAD callback data", async () => {
    const { client } = createClient();
    const onResponse = vi.fn();
    const shouldDeserialize = vi.fn(() => false);
    await expect(
      client.connectionExists("connection", {
        requestOptions: { shouldDeserialize },
        onResponse(response, flatResponse) {
          onResponse(response.parsedBody, flatResponse);
        },
      }),
    ).resolves.toBe(true);
    expect(shouldDeserialize).toHaveBeenCalledOnce();
    expect(onResponse).toHaveBeenCalledWith(undefined, {});
  });

  it("applies the legacy shouldDeserialize predicate to each page", async () => {
    const { client, sendRequest } = createClient();
    const nextLink =
      "https://example.test/api/hubs/hub/groups/group/connections?continuationToken=next";
    const first = { value: [{ connectionId: "first" }], nextLink };
    const second = { code: "BadRequest", message: "invalid continuation" };
    sendRequest.mockImplementation(async (request) => {
      const isContinuation = request.url.includes("continuationToken");
      return {
        request,
        status: isContinuation ? 400 : 200,
        headers: createHttpHeaders({ "content-type": "application/json" }),
        bodyAsText: JSON.stringify(isContinuation ? second : first),
      };
    });

    const onResponse = vi.fn();
    const connections = await client.group("group").listConnections({
      requestOptions: { shouldDeserialize: (response) => response.status === 200 },
      onResponse(response, flatResponse, error) {
        onResponse(response.status, flatResponse, error);
      },
    });
    const items = [];
    for await (const item of connections) {
      items.push(item);
    }

    expect(items).toEqual(first.value);
    expect(onResponse.mock.calls).toEqual([
      [200, first, undefined],
      [400, second, undefined],
    ]);

    const validating = await client.group("group").listConnections();
    await expect(validating.next()).resolves.toMatchObject({ value: first.value[0] });
    await expect(validating.next()).rejects.toMatchObject({ statusCode: 400 });
  });

  it("preserves the facade result when legacy deserialization is disabled", async () => {
    const rawResponse = { token: "raw-token", extra: "preserved" };
    const sendRequest = vi.fn(async (request: PipelineRequest) => ({
      request,
      status: 200,
      headers: createHttpHeaders({ "content-type": "application/json" }),
      bodyAsText: JSON.stringify(rawResponse),
    }));
    const client = new WebPubSubServiceClient(
      "https://example.test",
      { getToken: async () => ({ token: "test-token", expiresOnTimestamp: Date.now() + 60_000 }) },
      "hub",
      { httpClient: { sendRequest } },
    );

    await expect(
      client.getClientAccessToken({
        requestOptions: { shouldDeserialize: false },
      }),
    ).resolves.toEqual({
      token: rawResponse.token,
      baseUrl: "wss://example.test/client/hubs/hub",
      url: "wss://example.test/client/hubs/hub?access_token=raw-token",
    });
  });

  it("skips generated status validation when legacy deserialization is disabled", async () => {
    const rawResponse = { code: "BadRequest", message: "invalid message" };
    const sendRequest = vi.fn(async (request: PipelineRequest) => ({
      request,
      status: 400,
      headers: createHttpHeaders({ "content-type": "application/json" }),
      bodyAsText: JSON.stringify(rawResponse),
    }));
    const client = new WebPubSubServiceClient(
      "https://example.test",
      new AzureKeyCredential("local-test-key"),
      "hub",
      { httpClient: { sendRequest } },
    );
    const onResponse = vi.fn();

    await expect(
      client.sendToAll(
        { message: "invalid" },
        {
          requestOptions: { shouldDeserialize: false },
          onResponse(response, flatResponse, error) {
            onResponse(response.parsedBody, flatResponse, error);
          },
        },
      ),
    ).resolves.toBeUndefined();
    expect(onResponse).toHaveBeenCalledWith(rawResponse, rawResponse, undefined);
  });

  it("does not convert unexpected HEAD failures into existence results", async () => {
    const rawResponse = { code: "Forbidden", message: "access denied" };
    const sendRequest = vi.fn(async (request: PipelineRequest) => ({
      request,
      status: 403,
      headers: createHttpHeaders({
        "content-type": "application/json",
        "x-ms-error-code": rawResponse.code,
      }),
      bodyAsText: JSON.stringify(rawResponse),
    }));
    const client = new WebPubSubServiceClient(
      "https://example.test",
      new AzureKeyCredential("local-test-key"),
      "hub",
      { httpClient: { sendRequest } },
    );
    const onResponse = vi.fn();

    await expect(
      client.connectionExists("connection", {
        onResponse(response, flatResponse, error) {
          onResponse(response, flatResponse, error);
        },
      }),
    ).rejects.toBeInstanceOf(RestError);
    expect(onResponse).toHaveBeenCalledOnce();
    const [response, flatResponse, error] = onResponse.mock.calls[0];
    expect(response.parsedBody).toEqual(rawResponse);
    expect(flatResponse).toEqual({ ...rawResponse, errorCode: rawResponse.code });
    expect(error).toBeInstanceOf(RestError);
  });

  it("preserves facade status errors when legacy deserialization is disabled", async () => {
    const { client, sendRequest } = createClient();
    let addConnectionStatus = 404;
    sendRequest.mockImplementation(async (request) => ({
      request,
      status: request.method === "HEAD" ? 403 : addConnectionStatus,
      headers: createHttpHeaders(),
    }));
    const options = { requestOptions: { shouldDeserialize: false } };

    await expect(client.connectionExists("connection", options)).rejects.toMatchObject({
      statusCode: 403,
    });
    await expect(client.group("group").addConnection("connection", options)).rejects.toMatchObject({
      statusCode: 404,
      message: "Connection id 'connection' doesn't exist",
    });

    addConnectionStatus = 400;
    await expect(
      client.group("group").addConnection("connection", options),
    ).resolves.toBeUndefined();
  });

  it("preserves legacy response details in JSON error callbacks", async () => {
    const rawResponse = { code: "BadRequest", message: "invalid message" };
    const bodyAsText = JSON.stringify(rawResponse);
    const sendRequest = vi.fn(async (request: PipelineRequest) => ({
      request,
      status: 400,
      headers: createHttpHeaders({
        "content-type": "application/json",
        "x-ms-error-code": rawResponse.code,
      }),
      bodyAsText,
    }));
    const client = new WebPubSubServiceClient(
      "https://example.test",
      new AzureKeyCredential("local-test-key"),
      "hub",
      { httpClient: { sendRequest } },
    );
    const onResponse = vi.fn();

    const request = client.sendToAll(
      { message: "invalid" },
      {
        onResponse(response, flatResponse, error) {
          onResponse(response, flatResponse, error);
        },
      },
    );
    await expect(request).rejects.toMatchObject({
      code: rawResponse.code,
      message: rawResponse.message,
    });
    expect(onResponse).toHaveBeenCalledOnce();
    const [response, flatResponse, error] = onResponse.mock.calls[0];
    expect(response.bodyAsText).toBe(bodyAsText);
    expect(response.parsedBody).toEqual(rawResponse);
    expect(flatResponse).toEqual({ ...rawResponse, errorCode: rawResponse.code });
    expect(error).toBeInstanceOf(RestError);
    await expect(request).rejects.toBe(error);
    expect(error.details).toEqual(flatResponse);
    expect(error.response).toMatchObject({ bodyAsText, parsedBody: rawResponse });
  });

  for (const [clientProtocol, prefix] of [
    ["default", "/client/hubs/"],
    ["mqtt", "/clients/mqtt/hubs/"],
    ["socketio", "/clients/socketio/hubs/"],
  ] as const) {
    it(`uses one hub segment for the ${clientProtocol} client URL and token audience`, async () => {
      for (const [hub, segment] of [
        ["chat.v2", "chat.v2"],
        ["%2e%2e", "%252e%252e"],
        ["team/blue", "team%2Fblue"],
      ]) {
        const { client } = createClient(hub);
        const { url, baseUrl, token } = await client.getClientAccessToken({ clientProtocol });
        const path = prefix + segment;
        expect(baseUrl).toBe(`wss://example.test${path}`);
        expect(new URL(url).pathname).toBe(path);
        expect(parseJwt(token).aud).toBe(`https://example.test${path}`);
      }
    });
  }

  it("uses the same hub segment for the token request and the returned client URL", async () => {
    const sendRequest = vi.fn(async (request: PipelineRequest) => ({
      request,
      status: 200,
      headers: createHttpHeaders({ "content-type": "application/json" }),
      bodyAsText: JSON.stringify({ token: "test-token" }),
    }));
    const client = new WebPubSubServiceClient(
      "https://example.test",
      { getToken: async () => ({ token: "test-token", expiresOnTimestamp: Date.now() + 60_000 }) },
      "team/blue",
      { httpClient: { sendRequest } },
    );
    const { url } = await client.getClientAccessToken();
    expect(new URL(sendRequest.mock.calls[0][0].url).pathname).toBe(
      "/api/hubs/team%2Fblue/:generateToken",
    );
    expect(new URL(url).pathname).toBe("/client/hubs/team%2Fblue");
  });

  it("rejects encoded dot segments before sending when URL encoding is skipped", async () => {
    const { client, sendRequest } = createClient();
    const context = createContext(sendRequest);
    const options = { requestOptions: { skipUrlEncoding: true, timeout: 1000 } };
    for (const value of ["%2e", "%2e%2e", ".%2E"]) {
      expect(() => listConnectionsInGroup(context, value, options)).toThrow(/group cannot be/);
      await expect(
        sendToUser(context, value, "text/plain", new Uint8Array(), options),
      ).rejects.toThrow(TypeError);
      await expect(client.closeUserConnections(value, options)).rejects.toThrow(TypeError);
    }
    expect(sendRequest).not.toHaveBeenCalled();
  });

  it("preserves ordinary encoded IDs and query values when URL encoding is skipped", async () => {
    const { client, sendRequest } = createClient();
    const options = {
      requestOptions: { skipUrlEncoding: true, timeout: 1000 },
      targetName: "group/../name",
    };
    await client.grantPermission("alice%2Esmith", "sendToGroup", options);
    const url = new URL(sendRequest.mock.calls[0][0].url);
    expect(url.pathname).toBe("/api/hubs/hub/permissions/sendToGroup/connections/alice.smith");
    expect(url.searchParams.get("targetName")).toBe("group/../name");
  });

  it("preserves dot segments in query parameters", async () => {
    const { client, sendRequest } = createClient();
    await client.grantPermission("connection", "sendToGroup", { targetName: ".." });
    expect(new URL(sendRequest.mock.calls[0][0].url).searchParams.get("targetName")).toBe("..");
  });

  for (const value of ["alice.smith", "a..b", "...", "%2e%2e"]) {
    it(`preserves the ordinary ID ${value}`, async () => {
      const { client, sendRequest } = createClient();
      await client.sendToUser(value, "message");
      expect(new URL(sendRequest.mock.calls[0][0].url).pathname).toBe(
        `/api/hubs/hub/users/${encodeURIComponent(value)}/:send`,
      );
      await client.group(value).addUser(value);
      expect(new URL(sendRequest.mock.calls[1][0].url).pathname).toBe(
        `/api/hubs/hub/users/${encodeURIComponent(value)}/groups/${encodeURIComponent(value)}`,
      );
    });
  }
});
