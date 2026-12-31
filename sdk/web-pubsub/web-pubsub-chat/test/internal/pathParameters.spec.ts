// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureKeyCredential } from "@azure/core-auth";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import type { HttpClient, PipelineRequest } from "@azure/core-rest-pipeline";
import jwt from "jsonwebtoken";
import { describe, it, expect, vi } from "vitest";
import type { Mock } from "vitest";
import { WebPubSubChatServiceClient } from "../../src/index.js";
import { expandUrlTemplate } from "../../src/static-helpers/urlTemplate.js";
import {
  createOrReplaceRole,
  createOrReplaceRoom,
  createOrReplaceRoomMember,
  createOrReplaceTopic,
  createOrReplaceUser,
  createWebPubSubChatService,
  deleteMessage,
  deleteRole,
  deleteRoom,
  deleteRoomMember,
  deleteTopic,
  deleteUser,
  getConversation,
  getRole,
  getRoom,
  getTopic,
  getUser,
  listMessages,
  listRoles,
  listRoomMembers,
  listRooms,
  listRoomsForUser,
  listTopics,
  listUsers,
  updateMessage,
  updateTopic,
  type WebPubSubChatServiceContext,
} from "../../src/api/index.js";

describe("path parameters", () => {
  const endpoint = "https://example.webpubsub.azure.com";
  const key = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890abcdefg=";
  const connectionString = `Endpoint=${endpoint};AccessKey=${key}`;

  const mockResponseBody = {
    id: "item",
    name: "role",
    permissions: [],
    title: "Title",
    defaultConversation: "c.room.default",
    roomId: "room",
    parentRoom: "room",
    userId: "user",
    kind: "Human",
    nickname: "User",
    roleName: "user.normal",
    createdAt: "2026-10-09T00:00:00Z",
    createdBy: "user",
    state: "Normal",
    conversationId: "c.room.topic",
    content: { text: "Message" },
    etag: '"one"',
    value: [],
  };

  function createClient(hub = "hub"): {
    client: WebPubSubChatServiceClient;
    sendRequest: Mock<HttpClient["sendRequest"]>;
  } {
    const sendRequest = vi.fn(async (request: PipelineRequest) => ({
      request,
      status: request.method === "DELETE" ? 204 : 200,
      headers: createHttpHeaders({ "content-type": "application/json" }),
      bodyAsText: request.method === "DELETE" ? undefined : JSON.stringify(mockResponseBody),
    }));
    const client = new WebPubSubChatServiceClient(endpoint, new AzureKeyCredential(key), hub, {
      httpClient: { sendRequest },
      retryOptions: { maxRetries: 0 },
    });
    return { client, sendRequest };
  }

  function createContext(
    sendRequest: HttpClient["sendRequest"],
    hub = "hub",
  ): WebPubSubChatServiceContext {
    return createWebPubSubChatService(
      endpoint,
      {
        getToken: async () => ({ token: "test-token", expiresOnTimestamp: Date.now() + 60_000 }),
      },
      hub,
      { httpClient: { sendRequest }, retryOptions: { maxRetries: 0 } },
    );
  }

  for (const value of ["", ".", ".."]) {
    const label = JSON.stringify(value);

    it(`rejects ${label} as a hub`, () => {
      const expectedError = new TypeError("hub cannot be empty, '.' or '..'.");
      expect(() => createClient(value)).toThrow(expectedError);
      expect(() => new WebPubSubChatServiceClient(connectionString, value)).toThrow(expectedError);
      expect(
        () =>
          new WebPubSubChatServiceClient(
            endpoint,
            { getToken: async () => ({ token: "t", expiresOnTimestamp: Date.now() + 60_000 }) },
            value,
          ),
      ).toThrow(expectedError);
      expect(() =>
        createWebPubSubChatService(endpoint, { getToken: async () => null }, value),
      ).toThrow(expectedError);
    });

    it(`rejects ${label} through the direct API before sending`, async () => {
      const { sendRequest } = createClient();
      const context = createContext(sendRequest);
      const userBody = { kind: "Human" as const, nickname: "User", roleName: "user.normal" };
      const operations = [
        ["userId", () => getUser(context, value)],
        ["userId", () => createOrReplaceUser(context, value, userBody)],
        ["userId", () => deleteUser(context, value)],
        ["roomId", () => getRoom(context, value)],
        ["roomId", () => createOrReplaceRoom(context, value, { title: "Room" })],
        ["roomId", () => deleteRoom(context, value)],
        [
          "roomId",
          () => createOrReplaceRoomMember(context, value, "user", { roleName: "room.member" }),
        ],
        [
          "userId",
          () => createOrReplaceRoomMember(context, "room", value, { roleName: "room.member" }),
        ],
        ["roomId", () => deleteRoomMember(context, value, "user")],
        ["userId", () => deleteRoomMember(context, "room", value)],
        ["roomId", () => getTopic(context, value, "topic")],
        ["topicId", () => getTopic(context, "room", value)],
        ["roomId", () => createOrReplaceTopic(context, value, "topic", { title: "Topic" })],
        ["topicId", () => createOrReplaceTopic(context, "room", value, { title: "Topic" })],
        ["roomId", () => updateTopic(context, value, "topic", { title: "Topic" })],
        ["topicId", () => updateTopic(context, "room", value, { title: "Topic" })],
        ["roomId", () => deleteTopic(context, value, "topic")],
        ["topicId", () => deleteTopic(context, "room", value)],
        ["roleName", () => getRole(context, value)],
        ["roleName", () => createOrReplaceRole(context, value, { permissions: [] })],
        ["roleName", () => deleteRole(context, value)],
        ["conversationId", () => getConversation(context, value)],
        [
          "conversationId",
          () => updateMessage(context, value, "message-1", { content: { text: "Updated" } }),
        ],
        [
          "messageId",
          () => updateMessage(context, "c.room.default", value, { content: { text: "Updated" } }),
        ],
        ["conversationId", () => deleteMessage(context, value, "message-1")],
        ["messageId", () => deleteMessage(context, "c.room.default", value)],
      ] as const;

      for (const [name, operation] of operations) {
        await expect(operation()).rejects.toThrow(
          new TypeError(`${name} cannot be empty, '.' or '..'.`),
        );
      }

      expect(() => listRoomsForUser(context, value)).toThrow(
        new TypeError("userId cannot be empty, '.' or '..'."),
      );
      expect(() => listRoomMembers(context, value)).toThrow(
        new TypeError("roomId cannot be empty, '.' or '..'."),
      );
      expect(() => listTopics(context, value)).toThrow(
        new TypeError("roomId cannot be empty, '.' or '..'."),
      );
      expect(() => listMessages(context, value)).toThrow(
        new TypeError("conversationId cannot be empty, '.' or '..'."),
      );

      const mutatedHubContext = { ...context, hub: value };
      expect(() => listUsers(mutatedHubContext)).toThrow(
        new TypeError("hub cannot be empty, '.' or '..'."),
      );
      expect(() => listRooms(mutatedHubContext)).toThrow(
        new TypeError("hub cannot be empty, '.' or '..'."),
      );
      expect(() => listRoles(mutatedHubContext)).toThrow(
        new TypeError("hub cannot be empty, '.' or '..'."),
      );

      expect(sendRequest).not.toHaveBeenCalled();
    });

    it(`rejects ${label} on WebPubSubChatServiceClient methods before sending`, async () => {
      const { client, sendRequest } = createClient();
      const userBody = { kind: "Human" as const, nickname: "User", roleName: "user.normal" };
      const asyncOperations = [
        () => client.getUser(value),
        () => client.createOrReplaceUser(value, userBody),
        () => client.deleteUser(value),
        () => client.getRoom(value),
        () => client.createOrReplaceRoom(value, { title: "Room" }),
        () => client.deleteRoom(value),
        () => client.createOrReplaceRoomMember(value, "user", { roleName: "room.member" }),
        () => client.createOrReplaceRoomMember("room", value, { roleName: "room.member" }),
        () => client.deleteRoomMember(value, "user"),
        () => client.deleteRoomMember("room", value),
        () => client.getTopic(value, "topic"),
        () => client.getTopic("room", value),
        () => client.createOrReplaceTopic(value, "topic", { title: "Topic" }),
        () => client.createOrReplaceTopic("room", value, { title: "Topic" }),
        () => client.updateTopic(value, "topic", { title: "Topic" }),
        () => client.updateTopic("room", value, { title: "Topic" }),
        () => client.deleteTopic(value, "topic"),
        () => client.deleteTopic("room", value),
        () => client.getRole(value),
        () => client.createOrReplaceRole(value, { permissions: [] }),
        () => client.deleteRole(value),
        () => client.getConversation(value),
        () => client.updateMessage(value, "message-1", { content: { text: "Updated" } }),
        () => client.updateMessage("c.room.default", value, { content: { text: "Updated" } }),
        () => client.deleteMessage(value, "message-1"),
        () => client.deleteMessage("c.room.default", value),
      ];

      for (const operation of asyncOperations) {
        await expect(operation()).rejects.toThrow(TypeError);
      }

      expect(() => client.listRoomsForUser(value)).toThrow(TypeError);
      expect(() => client.listRoomMembers(value)).toThrow(TypeError);
      expect(() => client.listTopics(value)).toThrow(TypeError);
      expect(() => client.listMessages(value)).toThrow(TypeError);

      (client as unknown as { hub: string }).hub = value;
      await expect(client.getClientAccessToken()).rejects.toThrow(
        new TypeError("hub cannot be empty, '.' or '..'."),
      );

      expect(sendRequest).not.toHaveBeenCalled();
    });
  }

  it("requests the first page only when iteration starts", async () => {
    const { client, sendRequest } = createClient();
    const iterators = [
      client.listRooms(),
      client.listUsers(),
      client.listRoles(),
      client.listRoomsForUser("user.name"),
      client.listRoomMembers("room.1"),
      client.listTopics("room.1"),
      client.listMessages("c.room.default"),
    ];

    expect(sendRequest).not.toHaveBeenCalled();

    for (const [index, iterator] of iterators.entries()) {
      await iterator.next();
      expect(sendRequest).toHaveBeenCalledTimes(index + 1);
    }

    const pageIterator = client.listMessages("c.room.default").byPage();
    expect(sendRequest).toHaveBeenCalledTimes(iterators.length);

    await pageIterator.next();
    expect(sendRequest).toHaveBeenCalledTimes(iterators.length + 1);
  });

  it("rejects encoded dot segments and multi-segment collapses when URL encoding is skipped", async () => {
    const { client, sendRequest } = createClient();
    const context = createContext(sendRequest);
    const options = { requestOptions: { skipUrlEncoding: true } };

    for (const value of [
      "%2e",
      "%2e%2e",
      ".%2E",
      "a/../b",
      "a/./b",
      "/room",
      "room/",
      "a//b",
      "?x=1",
      "#frag",
    ]) {
      expect(() => listRoomMembers(context, value, options)).toThrow(TypeError);
      expect(() => client.listMessages(value, options)).toThrow(TypeError);
      await expect(getRoom(context, value, options)).rejects.toThrow(TypeError);
      await expect(client.getUser(value, options)).rejects.toThrow(TypeError);
    }

    expect(sendRequest).not.toHaveBeenCalled();
  });

  it("rejects raw '?' and '#' in path parameters when URL encoding is skipped", async () => {
    const { client, sendRequest } = createClient();
    const context = createContext(sendRequest);
    const options = { requestOptions: { skipUrlEncoding: true } };

    for (const value of ["room?x=1", "room?api-version=2026-11-01&ignored=", "room#frag"]) {
      await expect(deleteTopic(context, value, "topic", options)).rejects.toThrow(
        new TypeError("roomId cannot contain '?' or '#'."),
      );
      await expect(client.deleteTopic(value, "topic", options)).rejects.toThrow(
        new TypeError("roomId cannot contain '?' or '#'."),
      );
      await expect(client.deleteTopic("room", value, options)).rejects.toThrow(
        new TypeError("topicId cannot contain '?' or '#'."),
      );
      expect(() => client.listTopics(value, options)).toThrow(
        new TypeError("roomId cannot contain '?' or '#'."),
      );
    }

    expect(sendRequest).not.toHaveBeenCalled();
  });

  it("percent-encodes '?' and '#' in path parameters by default and allows pre-encoded delimiters", async () => {
    const { client, sendRequest } = createClient();

    await client.deleteTopic("room?x=1", "topic#frag");
    const defaultUrl = new URL(sendRequest.mock.calls[0][0].url);
    expect(defaultUrl.pathname).toBe("/api/hubs/hub/chat/rooms/room%3Fx%3D1/topics/topic%23frag");
    expect(defaultUrl.searchParams.get("api-version")).toBe("2026-11-01");
    expect(defaultUrl.hash).toBe("");

    await client.deleteTopic("room?x=1", "topic#frag", {
      requestOptions: { skipUrlEncoding: false },
    });
    expect(new URL(sendRequest.mock.calls[1][0].url).pathname).toBe(
      "/api/hubs/hub/chat/rooms/room%3Fx%3D1/topics/topic%23frag",
    );

    await client.deleteTopic("room%3Fx%3D1", "topic%23frag", {
      requestOptions: { skipUrlEncoding: true },
    });
    expect(new URL(sendRequest.mock.calls[2][0].url).pathname).toBe(
      "/api/hubs/hub/chat/rooms/room%3Fx%3D1/topics/topic%23frag",
    );

    expect(
      expandUrlTemplate(
        "/api/hubs/{hub}/items{?q}{#frag}",
        { hub: "hub", q: "a?b", frag: "sec#1" },
        { allowReserved: true },
      ),
    ).toBe("/api/hubs/hub/items?q=a?b#sec#1");
  });

  it("preserves ordinary encoded IDs when URL encoding is skipped", async () => {
    const { client, sendRequest } = createClient();
    await client.getUser("alice%2E1", { requestOptions: { skipUrlEncoding: true } });
    expect(new URL(sendRequest.mock.calls[0][0].url).pathname).toBe(
      "/api/hubs/hub/chat/users/alice.1",
    );
  });

  for (const value of ["user.name", "v1..2", "room.1", "...", "%2e%2e", " "]) {
    it(`preserves valid identifier ${JSON.stringify(value)}`, async () => {
      const { client, sendRequest } = createClient(value);
      const encoded = encodeURIComponent(value);

      await client.getRoom(value);
      expect(new URL(sendRequest.mock.calls[0][0].url).pathname).toBe(
        `/api/hubs/${encoded}/chat/rooms/${encoded}`,
      );

      await client.getTopic(value, value);
      expect(new URL(sendRequest.mock.calls[1][0].url).pathname).toBe(
        `/api/hubs/${encoded}/chat/rooms/${encoded}/topics/${encoded}`,
      );

      await client.getUser(value);
      expect(new URL(sendRequest.mock.calls[2][0].url).pathname).toBe(
        `/api/hubs/${encoded}/chat/users/${encoded}`,
      );

      await client.getRole(value);
      expect(new URL(sendRequest.mock.calls[3][0].url).pathname).toBe(
        `/api/hubs/${encoded}/chat/roles/${encoded}`,
      );

      await client.deleteMessage(value, value);
      expect(new URL(sendRequest.mock.calls[4][0].url).pathname).toBe(
        `/api/hubs/${encoded}/chat/conversations/${encoded}/messages/${encoded}`,
      );
    });
  }

  it("preserves dot values in query parameters and token subjects", async () => {
    const { client, sendRequest } = createClient();
    await client
      .listMessages("c.room.default", {
        latestMessageId: "..",
        earliestMessageId: ".",
      })
      .next();

    const listUrl = new URL(sendRequest.mock.calls[0][0].url);
    expect(listUrl.pathname).toBe("/api/hubs/hub/chat/conversations/c.room.default/messages");
    expect(listUrl.searchParams.get("latestMessageId")).toBe("..");
    expect(listUrl.searchParams.get("earliestMessageId")).toBe(".");

    const keyToken = await client.getClientAccessToken({ userId: ".." });
    const decoded = jwt.decode(keyToken.token) as jwt.JwtPayload;
    expect(decoded.sub).toBe("..");

    const tokenClient = new WebPubSubChatServiceClient(
      endpoint,
      { getToken: async () => ({ token: "cred-token", expiresOnTimestamp: Date.now() + 60_000 }) },
      "hub",
      {
        httpClient: {
          sendRequest: async (request) => {
            sendRequest(request);
            return {
              request,
              status: 200,
              headers: createHttpHeaders({ "content-type": "application/json" }),
              bodyAsText: JSON.stringify({ token: "service-token" }),
            };
          },
        },
      },
    );
    await tokenClient.getClientAccessToken({ userId: ".." });
    const tokenUrl = new URL(sendRequest.mock.calls[1][0].url);
    expect(tokenUrl.pathname).toBe("/api/hubs/hub/:generateToken");
    expect(tokenUrl.searchParams.get("userId")).toBe("..");
  });

  it("encodes hub as a single path segment for client access URLs and token audiences", async () => {
    for (const [hub, segment] of [
      ["chat.v2", "chat.v2"],
      ["%2e%2e", "%252e%252e"],
      ["team/1", "team%2F1"],
      ["hub?a=1#b", "hub%3Fa%3D1%23b"],
    ] as const) {
      const { client } = createClient(hub);
      const { url, baseUrl, token } = await client.getClientAccessToken();
      const expectedPath = `/client/hubs/${segment}`;

      expect(baseUrl).toBe(`wss://example.webpubsub.azure.com${expectedPath}`);
      expect(new URL(url).pathname).toBe(expectedPath);
      expect(new URL(url).searchParams.get("access_token")).toBe(token);
      expect((jwt.decode(token) as jwt.JwtPayload).aud).toBe(`${endpoint}${expectedPath}`);
    }
  });

  it("uses the same encoded hub segment for the token request and returned client URL", async () => {
    const sendRequest = vi.fn(async (request: PipelineRequest) => ({
      request,
      status: 200,
      headers: createHttpHeaders({ "content-type": "application/json" }),
      bodyAsText: JSON.stringify({ token: "service-token" }),
    }));
    const client = new WebPubSubChatServiceClient(
      endpoint,
      { getToken: async () => ({ token: "cred-token", expiresOnTimestamp: Date.now() + 60_000 }) },
      "team/1",
      { httpClient: { sendRequest } },
    );

    const { url, baseUrl } = await client.getClientAccessToken();
    expect(new URL(sendRequest.mock.calls[0][0].url).pathname).toBe(
      "/api/hubs/team%2F1/:generateToken",
    );
    expect(baseUrl).toBe("wss://example.webpubsub.azure.com/client/hubs/team%2F1");
    expect(new URL(url).pathname).toBe("/client/hubs/team%2F1");
  });
});
