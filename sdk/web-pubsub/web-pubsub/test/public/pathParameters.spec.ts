// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureKeyCredential } from "@azure/core-auth";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import type { HttpClient, PipelineRequest } from "@azure/core-rest-pipeline";
import { describe, it, expect, vi } from "vitest";
import type { Mock } from "vitest";
import { WebPubSubServiceClient } from "../../src/index.js";
import {
  addUserToGroup,
  closeUserConnections,
  createWebPubSubService,
  grantPermission,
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
        () => addUserToGroup(context, "group", value),
        () => addUserToGroup(context, value, "user"),
        () => sendToUser(context, value, "text/plain", new Uint8Array()),
        () => closeUserConnections(context, value),
        () => grantPermission(context, value as "sendToGroup", "connection"),
        () => grantPermission(context, "sendToGroup", value),
      ];
      for (const operation of operations) {
        await expect(operation()).rejects.toThrow(TypeError);
      }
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

  it("rejects encoded dot segments before sending when URL encoding is skipped", async () => {
    const { client, sendRequest } = createClient();
    const context = createContext(sendRequest);
    const options = { requestOptions: { skipUrlEncoding: true } };
    for (const value of ["%2e", "%2e%2e", ".%2E"]) {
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
