// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureKeyCredential } from "@azure/core-auth";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import type { HttpClient, PipelineRequest } from "@azure/core-rest-pipeline";
import { describe, it, expect, vi } from "vitest";
import type { Mock } from "vitest";
import { WebPubSubServiceClient } from "../../src/index.js";
import { parseJwt } from "../testUtils.js";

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

  for (const value of [".", ".."]) {
    it(`rejects ${value} as a hub or group`, () => {
      expect(() => createClient(value)).toThrow(TypeError);
      expect(
        () =>
          new WebPubSubServiceClient(
            "Endpoint=https://example.test;AccessKey=local-test-key;",
            value,
          ),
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
        () => client.grantPermission("connection", value as "sendToGroup"),
        () => client.revokePermission("connection", value as "sendToGroup"),
        () => client.hasPermission("connection", value as "sendToGroup"),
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
