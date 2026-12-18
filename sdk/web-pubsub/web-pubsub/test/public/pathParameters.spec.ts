// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureKeyCredential } from "@azure/core-auth";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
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
    const options = { requestOptions: { skipUrlEncoding: true } };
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
    await client.grantPermission("alice%2Esmith", "sendToGroup", {
      requestOptions: { skipUrlEncoding: true },
      targetName: "group/../name",
    });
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
