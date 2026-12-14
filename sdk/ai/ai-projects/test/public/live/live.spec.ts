// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  AIProjectClient,
  VoiceAgentAuthenticationError,
  VoiceAgentConnectionError,
  VoiceAgentLiveClient,
  VoiceAgentProtocolError,
} from "@azure/ai-projects";
import type {
  AIProjectClientOptionalParams,
  KnownApiVersions,
  LiveDecisionInputItemParamUnion,
  LiveServerEventLiveErrorEvent,
  LiveSessionUpdateParams,
  VoiceAgentConnectionState,
  VoiceAgentLiveClientEvent,
  VoiceAgentLiveConnection,
  VoiceAgentLiveDecisionMessage,
  VoiceAgentLiveEvent,
  VoiceAgentLiveSessionResource,
} from "@azure/ai-projects";
import { SDK_VERSION } from "$internal/constants.js";
import { isNodeLike } from "@azure/core-util";
import {
  deserializeVoiceAgentLiveEvent,
  serializeVoiceAgentLiveEvent,
} from "$internal/live/voiceAgentLiveClient.js";
import { afterEach, assert, describe, expect, expectTypeOf, it, vi } from "vitest";
import {
  accessToken,
  createSession,
  deferred,
  endpoint,
  MockWebSocketFactory,
  sessionClosed,
  sessionStarted,
  TestCredential,
} from "./utils/mockTransport.js";

const factories: MockWebSocketFactory[] = [];

function createFactory(): MockWebSocketFactory {
  const factory = new MockWebSocketFactory();
  factories.push(factory);
  return factory;
}

function createClient(
  factory: MockWebSocketFactory,
  credential = new TestCredential(),
  options: AIProjectClientOptionalParams = {},
): AIProjectClient {
  return new AIProjectClient(endpoint, credential, {
    ...options,
    liveOptions: { ...options.liveOptions, webSocketFactory: factory },
  });
}

async function connect(factory = createFactory()): Promise<VoiceAgentLiveConnection> {
  return createClient(factory).beta.voiceAgents.live.connect("live-agent");
}

afterEach(() => {
  for (const factory of factories.splice(0)) {
    for (const transport of factory.transports) {
      transport.disconnect(1000, "Offline test cleanup.", true);
    }
  }
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("VoiceAgentLiveClient connection", () => {
  it.each(["project", "standalone"])(
    "honors an abort from the startup event callback with the %s client",
    async (kind) => {
      const factory = createFactory();
      const abort = new AbortController();
      const states: VoiceAgentConnectionState[] = [];
      const callback = vi.fn((event: VoiceAgentLiveEvent) => {
        if (event.type === "session.started") abort.abort();
      });
      const client =
        kind === "standalone"
          ? new VoiceAgentLiveClient(endpoint, new TestCredential(), {
              webSocketFactory: factory,
            })
          : createClient(factory).beta.voiceAgents.live;
      await expect(
        client.connect("live-agent", {
          abortSignal: abort.signal,
          onEvent: callback,
          onConnectionStateChange: (state) => states.push(state),
        }),
      ).rejects.toMatchObject({ name: "VoiceAgentConnectionError", code: "operationCancelled" });
      expect(callback).toHaveBeenCalledWith(expect.objectContaining({ type: "session.started" }));
      expect(states).not.toContain("connected");
      expect(states.at(-1)).toBe("disconnected");
      expect(factory.transport.closeCalls).toHaveLength(1);
    },
  );

  it("honors an abort from the connected-state callback before returning", async () => {
    const factory = createFactory();
    const abort = new AbortController();
    const states: VoiceAgentConnectionState[] = [];
    await expect(
      createClient(factory).beta.voiceAgents.live.connect("live-agent", {
        abortSignal: abort.signal,
        onConnectionStateChange: (state) => {
          states.push(state);
          if (state === "connected") abort.abort();
        },
      }),
    ).rejects.toMatchObject({ code: "operationCancelled" });
    expect(states.at(-1)).toBe("disconnected");
    expect(factory.transport.closeCalls).toHaveLength(1);
  });

  it("cancels startup while a custom transport connect promise remains pending", async () => {
    const factory = createFactory();
    const handshake = deferred<void>();
    factory.transport.connectResult = handshake.promise;
    const abort = new AbortController();
    let failure: unknown;
    const settled = createClient(factory)
      .beta.voiceAgents.live.connect("live-agent", {
        abortSignal: abort.signal,
        onEvent: (event) => {
          if (event.type === "session.started") abort.abort();
        },
      })
      .then(
        () => undefined,
        (error: unknown) => {
          failure = error;
          return undefined;
        },
      );
    try {
      await vi.waitFor(() => expect(failure).toMatchObject({ code: "operationCancelled" }), {
        timeout: 200,
      });
      expect(factory.transport.closeCalls).toHaveLength(1);
    } finally {
      handshake.resolve();
      await settled;
    }
  });

  it.each(["project", "standalone"])(
    "delivers startup events to callbacks with the %s client and retains startup metadata",
    async (kind) => {
      const factory = createFactory();
      factory.transport.autoStart = false;
      const received: VoiceAgentLiveEvent[] = [];
      const client =
        kind === "standalone"
          ? new VoiceAgentLiveClient(endpoint, new TestCredential(), {
              webSocketFactory: factory,
            })
          : createClient(factory).beta.voiceAgents.live;
      const pending = client.connect("live-agent", {
        onEvent: (event) => received.push(event),
      });
      await factory.transport.connecting.promise;
      const started = sessionStarted();
      const audio = { type: "session.output_audio.delta", delta: "AQID" };
      factory.transport.receive(started);
      factory.transport.receive(audio);
      const connection = await pending;
      try {
        expect(received).toEqual([started, audio]);
        expect(connection.sessionStarted).toEqual(started);
        expect(connection.sessionStarted.conversation_id).toBe("live-conversation-1");
        const updated = createSession({ instructions: "Updated instructions." });
        factory.transport.receive({
          type: "session.updated",
          event_id: "updated-after-startup",
          session: updated,
        });
        expect(connection.session).toEqual(updated);
        expect(connection.sessionStarted).toEqual(started);
      } finally {
        await connection.close();
      }
    },
  );

  it("isolates startup callback exceptions and bounds callback-only event consumption", async () => {
    const factory = createFactory();
    const received = vi.fn((event: VoiceAgentLiveEvent) => {
      if (event.type === "session.started") throw new Error("Offline startup callback failure.");
    });
    const connection = await createClient(factory).beta.voiceAgents.live.connect("live-agent", {
      onEvent: received,
    });
    try {
      for (let index = 0; index < 10_050; index++) {
        factory.transport.receive({ type: "session.output_audio.delta", delta: "AQID" });
      }
      expect(received).toHaveBeenCalledTimes(10_051);
      expect(connection.state).toBe("connected");
      expect(factory.transport.closeCalls).toEqual([]);
    } finally {
      await connection.close();
    }
  });

  it("delivers subsequent events to both a startup callback and a later iterator", async () => {
    const factory = createFactory();
    const callback = vi.fn();
    const connection = await createClient(factory).beta.voiceAgents.live.connect("live-agent", {
      onEvent: callback,
    });
    const iterator = connection[Symbol.asyncIterator]();
    const pending = iterator.next();
    const event = { type: "session.output_audio.delta", delta: "AQID" };
    factory.transport.receive(event);
    expect((await pending).value).toEqual(event);
    expect(callback).toHaveBeenCalledWith(event);
    await connection.close();
    await iterator.return?.();
  });

  it.each([
    { store: false, transport: "webrtc" },
    { store: false, agentSessionId: "realtime-session-id" },
  ])("rejects Realtime-only options supplied by JavaScript callers", async (options) => {
    const factory = createFactory();
    const client = createClient(factory).beta.voiceAgents.live;
    await expect(client.connect("live-agent", options)).rejects.toThrow(
      /Realtime transport or agentSessionId/,
    );
    expect(factory.transport.connectOptions).toBeUndefined();
  });

  it.each(["project", "standalone"])(
    "waits for native session.started with the %s client without sending startup commands",
    async (kind) => {
      const factory = createFactory();
      factory.transport.autoStart = false;
      const credential = new TestCredential();
      const client =
        kind === "standalone"
          ? new VoiceAgentLiveClient(endpoint, credential, { webSocketFactory: factory })
          : createClient(factory, credential).beta.voiceAgents.live;
      const settled = vi.fn();
      const pending = client.connect("live-agent");
      void pending.then(settled, settled);
      await factory.transport.connecting.promise;

      expect(settled).not.toHaveBeenCalled();
      expect(factory.transport.sentMessages).toEqual([]);
      expect(factory.transport.connectOptions?.protocols).toEqual(isNodeLike ? [] : ["live"]);
      factory.transport.receive(sessionStarted());
      const connection = await pending;
      expect(connection.state).toBe("connected");
      expect(connection.session).toMatchObject(createSession());
      expect(credential.requestedScopes).toBe("https://ai.azure.com/.default");
      expect(factory.transport.sentMessages).toEqual([]);
      await connection.close();
    },
  );

  it("inherits the resolved project endpoint, API version, scopes, and user-agent prefix", async () => {
    const factory = createFactory();
    const credential = new TestCredential();
    const client = createClient(factory, credential, {
      endpoint: "https://override.example.test/api/projects/other-project",
      apiVersion: "v1" as KnownApiVersions,
      credentials: { scopes: ["https://project.example.test/.default"] },
      userAgentOptions: { userAgentPrefix: "project-prefix" },
    });
    expect(client.beta.voiceAgents.live).toBeInstanceOf(VoiceAgentLiveClient);
    expect(client.beta.voiceAgents.live).toBe(client.beta.voiceAgents.live);
    const connection = await client.beta.voiceAgents.live.connect("live-agent");
    const options = factory.transport.connectOptions;
    assert.ok(options);
    expect(new URL(options.url).host).toBe("override.example.test");
    expect(new URL(options.url).pathname).toContain("/api/projects/other-project/");
    expect(new URL(options.url).searchParams.get("api-version")).toBe("v1");
    expect(credential.requestedScopes).toEqual(["https://project.example.test/.default"]);
    expect(options.headers["user-agent"]).toContain("project-prefix");
    expect(options.headers["user-agent"]).toContain(`azsdk-js-ai-projects/${SDK_VERSION}`);
    expect(options.headers["authorization"]).toBe(`Bearer ${accessToken.token}`);
    expect(options.protocols).toEqual(isNodeLike ? [] : ["live"]);
    expect(options.url).not.toContain(accessToken.token);
    await connection.close();
  });

  it("lets Live-specific defaults override project options without borrowing Realtime defaults", async () => {
    const factory = createFactory();
    const credential = new TestCredential();
    const connection = await createClient(factory, credential, {
      credentials: { scopes: ["https://project.example.test/.default"] },
      userAgentOptions: { userAgentPrefix: "project-prefix" },
      realtimeOptions: {
        apiVersion: "realtime-only",
        userAgentPrefix: "realtime-prefix",
        credentialScopes: "https://realtime.example.test/.default",
      },
      liveOptions: {
        apiVersion: "live-version",
        credentialScopes: ["https://live.example.test/.default"],
        userAgentPrefix: "live-prefix",
        connectionTimeoutInMs: 1234,
      },
    }).beta.voiceAgents.live.connect("live-agent", { connectionTimeoutInMs: 4321 });
    const options = factory.transport.connectOptions;
    assert.ok(options);
    expect(new URL(options.url).searchParams.get("api-version")).toBe("live-version");
    expect(options.connectionTimeoutInMs).toBe(4321);
    expect(credential.requestedScopes).toEqual(["https://live.example.test/.default"]);
    expect(options.headers["user-agent"]).toContain("live-prefix");
    expect(options.headers["user-agent"]).not.toMatch(/project-prefix|realtime-prefix/);
    expect(options.headers["foundry-features"]).toBe("VoiceAgents=V1Preview");
    expect(options.headers["x-ms-client-request-id"]).toBeTruthy();
    expect(options.headers["x-ms-client-sdk"]).toBe(`azsdk-js-ai-projects/${SDK_VERSION}`);
    await connection.close();
  });

  it("uses the Live client's connection timeout when no per-connection override is supplied", async () => {
    const factory = createFactory();
    const connection = await createClient(factory, new TestCredential(), {
      liveOptions: { connectionTimeoutInMs: 1234 },
    }).beta.voiceAgents.live.connect("live-agent");
    expect(factory.transport.connectOptions?.connectionTimeoutInMs).toBe(1234);
    await connection.close();
  });

  it("escapes the agent path and sends one canonical structured_inputs query value", async () => {
    const factory = createFactory();
    const client = new VoiceAgentLiveClient(
      `${endpoint}///?keep=original&replace=old&replace=duplicate&remove=old`,
      new TestCredential(),
      { webSocketFactory: factory },
    );
    const structuredInputs = { customer: "Ada & Bob", nested: { values: [null, true, "日本語"] } };
    const connection = await client.connect("agent /?#%日本語", {
      store: false,
      agentVersionOverride: "version + /&=",
      structuredInputs,
      query: { replace: "space + /?&=#", remove: undefined, enabled: false, count: 0 },
    });
    const options = factory.transport.connectOptions;
    assert.ok(options);
    const url = new URL(options.url);
    expect(url.protocol).toBe("wss:");
    expect(url.pathname).toBe(
      `/api/projects/live-project/agents/${encodeURIComponent("agent /?#%日本語")}/endpoint/protocols/voice/live/sessions`,
    );
    expect(url.searchParams.get("keep")).toBe("original");
    expect(url.searchParams.getAll("replace")).toEqual(["space + /?&=#"]);
    expect(url.searchParams.has("remove")).toBe(false);
    expect(url.searchParams.get("enabled")).toBe("false");
    expect(url.searchParams.get("count")).toBe("0");
    expect(url.searchParams.get("store")).toBe("false");
    expect(url.searchParams.get("agent_version_override")).toBe("version + /&=");
    expect(url.searchParams.getAll("structured_inputs")).toEqual([
      JSON.stringify(structuredInputs),
    ]);
    for (const name of [
      "authorization",
      "api-key",
      "structured_input",
      "agent_session_id",
      "transport",
    ]) {
      expect(url.searchParams.has(name)).toBe(false);
    }
    expect(options.headers).not.toHaveProperty("x-ms-voice-structured-inputs");
    expect(url.username).toBe("");
    expect(url.password).toBe("");
    expect(options.url).not.toContain(accessToken.token);
    await connection.close();
  });

  it("snapshots nested structured inputs and query values before acquiring a token", async () => {
    const factory = createFactory();
    const credential = new TestCredential();
    const token = deferred<typeof accessToken>();
    vi.spyOn(credential, "getToken").mockReturnValueOnce(token.promise);
    const client = createClient(factory, credential).beta.voiceAgents.live;
    const structuredInputs = { customer: { name: "Ada" } };
    const query = { custom: "original" };
    const options = { structuredInputs, query };
    const pending = client.connect("live-agent", options);

    structuredInputs.customer.name = "changed";
    options.structuredInputs = { customer: { name: "replacement" } };
    query.custom = "changed";
    token.resolve(accessToken);
    const first = await pending;
    const url = new URL(factory.transport.connectOptions!.url);
    expect(url.searchParams.getAll("structured_inputs")).toEqual(['{"customer":{"name":"Ada"}}']);
    expect(url.searchParams.get("custom")).toBe("original");
    await first.close();

    const second = await client.connect("live-agent");
    const secondUrl = new URL(factory.transport.connectOptions!.url);
    expect(secondUrl.searchParams.has("structured_inputs")).toBe(false);
    expect(secondUrl.searchParams.has("custom")).toBe(false);
    expect(factory.transports).toHaveLength(2);
    await second.close();
  });

  it("accepts a null-prototype query record", async () => {
    const factory = createFactory();
    const query: Record<string, string> = Object.create(null);
    query.custom = "safe value";
    const connection = await createClient(factory).beta.voiceAgents.live.connect("live-agent", {
      query,
    });
    expect(new URL(factory.transport.connectOptions!.url).searchParams.get("custom")).toBe(
      "safe value",
    );
    await connection.close();
  });

  it.each([
    "api-version",
    "AUTHORIZATION",
    "api-key",
    "agent_session_id",
    "transport",
    "store",
    "x-agent-version-override",
    "X-MS-CLIENT-SDK",
    "foundry_features",
    "foundry-features",
    "client-request-id",
    "x-ms-client-request-id",
    "structured_input",
    "STRUCTURED_INPUTS",
    "x-ms-voice-structured-inputs",
    "H-custom",
  ])(
    "rejects reserved query parameter %s before authentication or transport creation",
    async (name) => {
      const factory = createFactory();
      const credential = new TestCredential();
      const getToken = vi.spyOn(credential, "getToken");
      const create = vi.spyOn(factory, "create");
      await expect(
        createClient(factory, credential).beta.voiceAgents.live.connect("live-agent", {
          query: { [name]: "untrusted" },
        }),
      ).rejects.toThrow(TypeError);
      expect(getToken).not.toHaveBeenCalled();
      expect(create).not.toHaveBeenCalled();
    },
  );

  it.each([NaN, Infinity, -Infinity])("rejects nonfinite query number %s", async (value) => {
    const factory = createFactory();
    const credential = new TestCredential();
    const getToken = vi.spyOn(credential, "getToken");
    await expect(
      createClient(factory, credential).beta.voiceAgents.live.connect("live-agent", {
        query: { custom: value },
      }),
    ).rejects.toThrow(TypeError);
    expect(getToken).not.toHaveBeenCalled();
  });

  it.each(["circular", "bigint"])(
    "rejects %s structured inputs before authentication",
    async (kind) => {
      const factory = createFactory();
      const credential = new TestCredential();
      const getToken = vi.spyOn(credential, "getToken");
      const structuredInputs: Record<string, unknown> = {};
      structuredInputs.value = kind === "circular" ? structuredInputs : 1n;
      await expect(
        createClient(factory, credential).beta.voiceAgents.live.connect("live-agent", {
          structuredInputs,
        }),
      ).rejects.toThrow(TypeError);
      expect(getToken).not.toHaveBeenCalled();
      expect(factory.transport.connectOptions).toBeUndefined();
    },
  );

  it.each([
    "http://example.test/project",
    "ws://example.test/project",
    "wss://example.test/project",
  ])("rejects the non-HTTPS endpoint %s before obtaining credentials", async (address) => {
    const factory = createFactory();
    const credential = new TestCredential();
    const getToken = vi.spyOn(credential, "getToken");
    const client = new VoiceAgentLiveClient(address, credential, { webSocketFactory: factory });
    await expect(client.connect("live-agent")).rejects.toThrow(TypeError);
    expect(getToken).not.toHaveBeenCalled();
  });

  it("accepts a scheme-less secure endpoint", async () => {
    const factory = createFactory();
    const connection = await new VoiceAgentLiveClient(
      "example.test/api/projects/live-project",
      new TestCredential(),
      { webSocketFactory: factory },
    ).connect("live-agent");
    expect(new URL(factory.transport.connectOptions!.url).protocol).toBe("wss:");
    await connection.close();
  });

  it.each(["", "  "])("rejects empty endpoint and agent names %j", async (value) => {
    expect(() => new VoiceAgentLiveClient(value, new TestCredential())).toThrow(TypeError);
    const factory = createFactory();
    await expect(createClient(factory).beta.voiceAgents.live.connect(value)).rejects.toThrow(
      TypeError,
    );
    expect(factory.transport.connectOptions).toBeUndefined();
  });

  it.each([0, -1, NaN, Infinity])("rejects invalid timeout value %s", async (value) => {
    for (const name of [
      "connectionTimeoutInMs",
      "sessionTimeoutInMs",
      "closeTimeoutInMs",
    ] as const) {
      expect(
        () => new VoiceAgentLiveClient(endpoint, new TestCredential(), { [name]: value }),
      ).toThrow(RangeError);
    }
    const factory = createFactory();
    for (const name of ["connectionTimeoutInMs", "sessionTimeoutInMs"] as const) {
      await expect(
        createClient(factory).beta.voiceAgents.live.connect("live-agent", { [name]: value }),
      ).rejects.toThrow(RangeError);
    }
    expect(factory.transport.connectOptions).toBeUndefined();
  });

  it.each(["rejected", "null", "empty"])(
    "reports %s token acquisition as authentication failure",
    async (kind) => {
      const factory = createFactory();
      const credential = new TestCredential();
      const getToken = vi.spyOn(credential, "getToken");
      const cause = new Error("Offline credential failure.");
      if (kind === "rejected") getToken.mockRejectedValueOnce(cause);
      else getToken.mockResolvedValueOnce(kind === "null" ? null : { ...accessToken, token: "" });
      const pending = createClient(factory, credential).beta.voiceAgents.live.connect("live-agent");
      await expect(pending).rejects.toBeInstanceOf(VoiceAgentAuthenticationError);
      await expect(pending).rejects.toMatchObject({
        code: "authenticationFailed",
        ...(kind === "rejected" ? { cause } : {}),
      });
      expect(factory.transport.connectOptions).toBeUndefined();
    },
  );

  it("honors a pre-aborted connection without opening the socket", async () => {
    const factory = createFactory();
    const abort = new AbortController();
    abort.abort();
    await expect(
      createClient(factory).beta.voiceAgents.live.connect("live-agent", {
        abortSignal: abort.signal,
      }),
    ).rejects.toMatchObject({ name: "VoiceAgentConnectionError", code: "operationCancelled" });
    expect(factory.transport.connectOptions).toBeUndefined();
  });

  it("propagates cancellation to token acquisition and does not authenticate a socket afterward", async () => {
    const factory = createFactory();
    const credential = new TestCredential();
    const token = deferred<typeof accessToken>();
    const getToken = vi.spyOn(credential, "getToken").mockReturnValueOnce(token.promise);
    const abort = new AbortController();
    const pending = createClient(factory, credential).beta.voiceAgents.live.connect("live-agent", {
      abortSignal: abort.signal,
    });
    const rejected = expect(pending).rejects.toMatchObject({
      name: "VoiceAgentConnectionError",
      code: "operationCancelled",
    });
    expect(getToken).toHaveBeenCalledWith("https://ai.azure.com/.default", {
      abortSignal: abort.signal,
    });
    abort.abort();
    token.resolve(accessToken);
    await rejected;
    expect(factory.transport.connectOptions).toBeUndefined();
  });

  it("cancels while waiting for session.started and removes its abort listener", async () => {
    const factory = createFactory();
    factory.transport.autoStart = false;
    const abort = new AbortController();
    const remove = vi.spyOn(abort.signal, "removeEventListener");
    const pending = createClient(factory).beta.voiceAgents.live.connect("live-agent", {
      abortSignal: abort.signal,
    });
    const rejected = expect(pending).rejects.toMatchObject({ code: "operationCancelled" });
    await factory.transport.connecting.promise;
    abort.abort();
    await rejected;
    expect(factory.transport.closeCalls.length).toBeGreaterThan(0);
    expect(remove).toHaveBeenCalledWith("abort", expect.any(Function));
  });

  it("times out awaiting session.started, not merely WebSocket open", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
    const factory = createFactory();
    factory.transport.autoStart = false;
    const pending = createClient(factory, new TestCredential(), {
      liveOptions: { sessionTimeoutInMs: 500 },
    }).beta.voiceAgents.live.connect("live-agent", { sessionTimeoutInMs: 50 });
    const rejected = expect(pending).rejects.toMatchObject({
      name: "VoiceAgentConnectionError",
      code: "connectionFailed",
      message: expect.stringContaining("session.started"),
    });
    await factory.transport.connecting.promise;
    await vi.advanceTimersByTimeAsync(50);
    await rejected;
    expect(factory.transport.closeCalls.length).toBeGreaterThan(0);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("wraps transport startup failures in the public connection error", async () => {
    const factory = createFactory();
    const cause = new Error("Offline handshake rejected.");
    factory.transport.connectError = cause;
    const pending = connect(factory);
    await expect(pending).rejects.toBeInstanceOf(VoiceAgentConnectionError);
    await expect(pending).rejects.toMatchObject({ cause, code: "connectionFailed" });
  });

  it("cleans up a timed-out startup even if the transport rejects later", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
    const factory = createFactory();
    const handshake = deferred<void>();
    factory.transport.autoStart = false;
    factory.transport.connectResult = handshake.promise;
    const pending = createClient(factory).beta.voiceAgents.live.connect("live-agent", {
      sessionTimeoutInMs: 10,
    });
    const rejected = expect(pending).rejects.toBeInstanceOf(VoiceAgentConnectionError);
    await factory.transport.connecting.promise;
    await vi.advanceTimersByTimeAsync(10);
    await rejected;
    handshake.reject(new Error("Late offline handshake failure."));
    await Promise.resolve();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("retains the structured service error when startup fails", async () => {
    const factory = createFactory();
    factory.transport.autoStart = false;
    const serviceError: LiveServerEventLiveErrorEvent = {
      type: "error",
      event_id: "startup-error-1",
      client_event_id: "command-1",
      error: {
        type: "invalid_request_error",
        code: "invalid_agent",
        message: "The saved agent cannot start.",
        param: "agent",
        client_event_id: "command-1",
      },
    };
    const pending = connect(factory);
    const rejected = expect(pending).rejects.toBeInstanceOf(VoiceAgentConnectionError);
    await factory.transport.connecting.promise;
    factory.transport.receive(serviceError);
    await rejected;
    await expect(pending).rejects.toMatchObject({
      message: serviceError.error.message,
      code: "connectionFailed",
      cause: serviceError,
    });
    expect(factory.transport.sentMessages).toEqual([]);
  });

  it.each([false, true])(
    "rejects a socket close before session.started (clean: %s)",
    async (clean) => {
      const factory = createFactory();
      factory.transport.autoStart = false;
      const pending = connect(factory);
      const rejected = expect(pending).rejects.toMatchObject({
        name: "VoiceAgentConnectionError",
        code: "connectionClosed",
      });
      await factory.transport.connecting.promise;
      factory.transport.disconnect(clean ? 1000 : 1006, "Closed before startup.", clean);
      await rejected;
    },
  );
});

describe("VoiceAgentLiveClient native commands", () => {
  const toolItems = [
    {
      type: "function_call",
      call_id: "decision-function",
      name: "lookup",
      namespace: "weather",
      arguments: '{"city":"Paris"}',
      status: "completed",
    },
    {
      type: "function_call_output",
      call_id: "decision-function",
      output: "Sunny.",
    },
    {
      type: "custom_tool_call",
      call_id: "decision-custom",
      name: "lookup_custom",
      namespace: "weather",
      input: "Paris",
      status: "completed",
    },
    {
      type: "custom_tool_call_output",
      call_id: "decision-custom",
      output: [
        { type: "input_text", text: "Sunny." },
        { type: "input_image", image_url: "https://example.test/weather.png", detail: "auto" },
      ],
    },
    {
      type: "function_call_output",
      call_id: "decision-function",
      output: [
        { type: "input_text", text: "Sunny." },
        { type: "input_image", image_url: "https://example.test/weather.png" },
      ],
    },
    {
      type: "custom_tool_call_output",
      call_id: "decision-custom",
      output: "Sunny.",
    },
  ] satisfies LiveDecisionInputItemParamUnion[];

  it.each(toolItems)(
    "preserves supported Decision $type commands and stored events",
    async (item) => {
      const factory = createFactory();
      const connection = await connect(factory);
      try {
        const command: VoiceAgentLiveClientEvent = {
          type: "decision.item.create",
          event_id: `create-${item.type}`,
          item,
        };
        await connection.send(command);
        expect(JSON.parse(factory.transport.sentMessages[0])).toEqual(command);
        const created: Extract<VoiceAgentLiveEvent, { type: "decision.item.created" }> = {
          type: "decision.item.created",
          event_id: `created-${item.type}`,
          client_event_id: command.event_id,
          item: { ...item, id: `stored-${item.type}` },
        };
        const listener = vi.fn();
        connection.on("decision.item.created", listener);
        factory.transport.receive(created);
        expect(listener).toHaveBeenCalledWith(created);
        expect(connection.state).toBe("connected");
        expect(deserializeVoiceAgentLiveEvent(JSON.stringify(created))).toEqual(created);
      } finally {
        await connection.close();
      }
    },
  );

  it("sends typed Decision and audio-fixture commands without Realtime conversions", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const events: VoiceAgentLiveClientEvent[] = [
      { type: "decision.create", event_id: "decision-request" },
      {
        type: "decision.item.create",
        event_id: "item-request",
        item: {
          type: "message",
          id: "input-test",
          role: "user",
          content: "Remember the number seven.",
        },
      },
      { type: "decision.item.delete", event_id: "delete-request", item_id: "input-test" },
      {
        type: "session.output_audio.fixture.play",
        event_id: "play-request",
        audio: "AQIDBA==",
      },
    ];
    for (const event of events) await connection.sendEvent(event);
    expect(factory.transport.sentMessages.map((message) => JSON.parse(message))).toEqual(events);
    await connection.close();
  });

  it("preserves transcript Decision trigger configuration", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const session: LiveSessionUpdateParams = {
      triggers: [
        {
          type: "decisions",
          event_type: "session.input_transcript.delta",
          decisions: {
            questions: [{ type: "predicate", name: "ready", instructions: "Is the user ready?" }],
          },
        },
      ],
    };
    await connection.configureSession(session, { eventId: "trigger-update" });
    expect(JSON.parse(factory.transport.sentMessages[0])).toEqual({
      type: "session.update",
      event_id: "trigger-update",
      session,
    });
    await connection.close();
  });

  it("preserves structured user content in Decision commands and received items", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const item: VoiceAgentLiveDecisionMessage = {
      type: "message",
      id: "structured-input",
      role: "user",
      content: [{ type: "input_text", text: "Remember the number seven." }],
    };
    const command: VoiceAgentLiveClientEvent = {
      type: "decision.item.create",
      event_id: "structured-request",
      item,
    };
    await connection.send(command);
    expect(JSON.parse(factory.transport.sentMessages[0])).toEqual(command);
    const iterator = connection[Symbol.asyncIterator]();
    await iterator.next();
    const received = iterator.next();
    const created = {
      type: "decision.item.created",
      event_id: "structured-created",
      client_event_id: command.event_id,
      item,
    };
    factory.transport.receive(created);
    expect((await received).value).toEqual(created);
    await connection.close();
  });

  it("serializes delegation settings and preserves arbitrary tool schemas", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const parameters = {
      type: "object",
      properties: { city: { type: "string", examples: ["Seattle"] } },
      required: ["city"],
      additionalProperties: false,
    };
    await connection.configureSession(
      {
        delegation: {
          type: "responses",
          responses: {
            instructions: "Use the lookup tool.",
            parallel_tool_calls: false,
            tools: [{ type: "function", name: "lookup", parameters, strict: true }],
          },
        },
      },
      { eventId: "update-1" },
    );
    expect(JSON.parse(factory.transport.sentMessages[0])).toEqual({
      type: "session.update",
      event_id: "update-1",
      session: {
        delegation: {
          type: "responses",
          responses: {
            instructions: "Use the lookup tool.",
            parallel_tool_calls: false,
            tools: [{ type: "function", name: "lookup", parameters, strict: true }],
          },
        },
      },
    });
    await connection.close();
  });

  it("sends a remote MCP declaration and decision as native Responses events", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const tool = {
      type: "mcp" as const,
      server_label: "docs",
      server_url: "https://docs.example.com/mcp",
      allowed_tools: { read_only: true },
      require_approval: "always" as const,
    };
    await connection.configureSession({
      delegation: { type: "responses", responses: { tools: [tool] } },
    });
    const item = {
      type: "mcp_approval_response",
      approval_request_id: "request-1",
      approve: false,
    };
    await connection.sendResponseItem(item);
    await connection.requestResponse();
    expect(factory.transport.sentMessages.map((data) => JSON.parse(data))).toEqual([
      {
        type: "session.update",
        session: { delegation: { type: "responses", responses: { tools: [tool] } } },
      },
      { type: "response.item.create", item },
      { type: "response.create" },
    ]);
    await connection.close();
  });

  it("base64 encodes raw audio views and ArrayBuffers without Realtime buffer commands", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const backing = new Uint8Array([99, 1, 2, 3, 99]);
    await connection.sendAudio(backing.subarray(1, 4), { eventId: "audio-view" });
    await connection.sendAudio(new Uint8Array([4, 5, 6]).buffer, { eventId: "audio-buffer" });
    await connection.muteInputAudio({ eventId: "mute-1" });
    await connection.unmuteInputAudio({ eventId: "unmute-1" });
    expect(factory.transport.sentMessages.map((data) => JSON.parse(data))).toEqual([
      { type: "session.input_audio.append", event_id: "audio-view", audio: "AQID" },
      { type: "session.input_audio.append", event_id: "audio-buffer", audio: "BAUG" },
      { type: "session.input_audio.mute", event_id: "mute-1" },
      { type: "session.input_audio.unmute", event_id: "unmute-1" },
    ]);
    await connection.close();
  });

  it("retains null delegation IDs and correlates client-owned append commands", async () => {
    const factory = createFactory();
    factory.transport.session = createSession({ delegation: { type: "client" } });
    const connection = await connect(factory);
    await connection.appendInstructions("Be concise.", { eventId: "instructions-1" });
    await connection.appendThinking("A lookup is pending.", {
      delegationId: "delegation-1",
      eventId: "thinking-1",
    });
    await connection.appendCommentary("The answer is ready.", {
      delegationId: null,
      eventId: "commentary-1",
    });
    expect(factory.transport.sentMessages.map((data) => JSON.parse(data))).toEqual([
      {
        type: "session.instructions.append",
        event_id: "instructions-1",
        delegation_id: null,
        content: "Be concise.",
      },
      {
        type: "session.thinking.append",
        event_id: "thinking-1",
        delegation_id: "delegation-1",
        content: "A lookup is pending.",
      },
      {
        type: "session.commentary.append",
        event_id: "commentary-1",
        delegation_id: null,
        content: "The answer is ready.",
      },
    ]);
    await connection.close();
  });

  it("preserves nested Responses items and continues a tool result by default", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const item = {
      type: "message",
      role: "user",
      content: [
        { type: "input_text", text: "Lookup Seattle", extra: { values: [null, false, 0] } },
      ],
    };
    await connection.sendResponseItem(item, { eventId: "item-1" });
    await connection.sendToolOutput("call-1", '{"temperature":18}', { eventId: "tool-1" });
    await connection.sendToolOutput("call-2", "deferred", { createResponse: false });
    await connection.requestResponse({ eventId: "response-2" });
    expect(factory.transport.sentMessages.map((data) => JSON.parse(data))).toEqual([
      { type: "response.item.create", event_id: "item-1", item },
      {
        type: "response.item.create",
        event_id: "tool-1",
        item: { type: "function_call_output", call_id: "call-1", output: '{"temperature":18}' },
      },
      { type: "response.create" },
      {
        type: "response.item.create",
        item: { type: "function_call_output", call_id: "call-2", output: "deferred" },
      },
      { type: "response.create", event_id: "response-2" },
    ]);
    await connection.close();
  });

  it.each(["item", "tool", "response"])(
    "rejects the Responses command helper $0 in client delegation mode",
    async (method) => {
      const factory = createFactory();
      factory.transport.session = createSession({ delegation: { type: "client" } });
      const connection = await connect(factory);
      const operation =
        method === "item"
          ? connection.sendResponseItem({ type: "message", role: "user", content: [] })
          : method === "tool"
            ? connection.sendToolOutput("call-1", "not a backend delegation")
            : connection.requestResponse();
      await expect(operation).rejects.toBeInstanceOf(VoiceAgentProtocolError);
      expect(factory.transport.sentMessages).toEqual([]);
      await connection.close();
    },
  );

  it("sends function results and typed input in Foundry-managed agent delegation mode", async () => {
    const factory = createFactory();
    factory.transport.session = createSession({
      delegation: {
        type: "foundry_managed_agent",
        agent_name: "managed-owner",
        agent_version: "7",
      },
    });
    const connection = await connect(factory);
    // Foundry continues the managed agent's pending function calls with these results.
    await connection.sendToolOutput("call-1", '{"utc":"2026-11-09T04:05:06Z"}', {
      eventId: "tool-1",
    });
    // A user message followed by response.create starts a typed run of the managed agent.
    const message = {
      type: "message",
      role: "user",
      content: [{ type: "input_text", text: "Explain the past tense." }],
    };
    await connection.sendResponseItem(message, { eventId: "item-1" });
    await connection.requestResponse({ eventId: "response-1" });
    expect(factory.transport.sentMessages.map((data) => JSON.parse(data))).toEqual([
      {
        type: "response.item.create",
        event_id: "tool-1",
        item: {
          type: "function_call_output",
          call_id: "call-1",
          output: '{"utc":"2026-11-09T04:05:06Z"}',
        },
      },
      { type: "response.create" },
      { type: "response.item.create", event_id: "item-1", item: message },
      { type: "response.create", event_id: "response-1" },
    ]);
    await connection.close();
  });

  it("send and sendEvent use the same native serializer", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    await connection.send({
      type: "session.thinking.append",
      event_id: "direct-1",
      delegation_id: null,
      content: "Native command.",
    });
    await connection.sendEvent({ type: "session.input_audio.mute", event_id: "direct-2" });
    expect(factory.transport.sentMessages.map((data) => JSON.parse(data))).toEqual([
      {
        type: "session.thinking.append",
        event_id: "direct-1",
        delegation_id: null,
        content: "Native command.",
      },
      { type: "session.input_audio.mute", event_id: "direct-2" },
    ]);
    await connection.close();
  });

  it.each(["session.start", "response.cancel", "input_audio_buffer.commit", "future.command"])(
    "rejects the unsupported %s command without sending or disconnecting",
    async (type) => {
      const factory = createFactory();
      const connection = await connect(factory);
      await expect(
        // @ts-expect-error Exercise runtime validation for JavaScript callers.
        connection.send({ type }),
      ).rejects.toBeInstanceOf(VoiceAgentProtocolError);
      expect(factory.transport.sentMessages).toEqual([]);
      expect(connection.state).toBe("connected");
      await connection.close();
    },
  );

  it("does not send an already-cancelled append", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const abort = new AbortController();
    abort.abort();
    await expect(
      connection.appendCommentary("Do not send.", { abortSignal: abort.signal }),
    ).rejects.toMatchObject({ name: "VoiceAgentConnectionError", code: "operationCancelled" });
    expect(factory.transport.sentMessages).toEqual([]);
    await connection.close();
  });

  it("preserves send failures and distinguishes a mid-send abort", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const cause = new Error("Offline write failed.");
    factory.transport.sendError = cause;
    await expect(connection.muteInputAudio()).rejects.toMatchObject({
      name: "VoiceAgentConnectionError",
      code: "sendFailed",
      cause,
    });
    factory.transport.sendError = undefined;
    const writing = deferred<void>();
    factory.transport.sendResult = writing.promise;
    const abort = new AbortController();
    const pending = connection.appendThinking("Pending write.", { abortSignal: abort.signal });
    const rejected = expect(pending).rejects.toMatchObject({ code: "operationCancelled" });
    abort.abort();
    writing.reject(new Error("Offline write interrupted."));
    await rejected;
    expect(connection.state).toBe("connected");
    factory.transport.sendResult = undefined;
    await connection.close();
  });
});

describe("VoiceAgentLiveClient native protocol", () => {
  it.each([
    { type: "function_call", id: "item", call_id: "call", name: "lookup", arguments: 42 },
    { type: "function_call", id: "", call_id: "call", name: "lookup", arguments: "{}" },
    { type: "custom_tool_call", id: "item", call_id: "call", name: "lookup", input: {} },
    {
      type: "custom_tool_call",
      id: "item",
      call_id: "call",
      name: "lookup",
      input: "",
      status: "invalid",
    },
    { type: "function_call_output", id: "item", call_id: "call", output: {} },
    {
      type: "function_call_output",
      id: "item",
      call_id: "call",
      output: [{ type: "input_text", text: 42 }],
    },
    {
      type: "custom_tool_call_output",
      id: "item",
      call_id: "call",
      output: [{ type: "input_image", image_url: 42 }],
    },
    {
      type: "custom_tool_call_output",
      id: "item",
      call_id: "call",
      output: [
        { type: "input_image", image_url: "https://example.test/image.png", detail: "invalid" },
      ],
    },
  ])("rejects malformed Decision tool item $type", (item) => {
    expect(() =>
      deserializeVoiceAgentLiveEvent(
        JSON.stringify({ type: "decision.item.created", event_id: "created", item }),
      ),
    ).toThrow(VoiceAgentProtocolError);
  });

  const decisionEvent = {
    type: "decision.event",
    event_id: "decision-event",
    delegation_id: null,
    trigger_id: null,
    source_event_type: null,
    source_event_id: null,
    event: {
      type: "decision.completed",
      decision: {
        model: "decision-model",
        answers: [],
        usage: {
          input_tokens: 1,
          input_tokens_details: { cached_tokens: 0, cache_write_tokens: 0 },
          output_tokens: 1,
          output_tokens_details: { reasoning_tokens: 0 },
          total_tokens: 2,
        },
      },
    },
  };

  it.each([
    {
      type: "session.output_audio.fixture.playing",
      event_id: "fixture-playing",
      client_event_id: "play-request",
    },
    {
      type: "session.output_audio.fixture.played",
      event_id: "fixture-played",
      client_event_id: "play-request",
    },
    decisionEvent,
    {
      type: "decision.item.created",
      event_id: "item-created",
      client_event_id: "item-request",
      item: { id: "input-test", type: "message", role: "user", content: "Seven." },
    },
    {
      type: "decision.item.deleted",
      event_id: "item-deleted",
      client_event_id: "delete-request",
      item_id: "input-test",
    },
    {
      type: "transport.dtmf.sent",
      event_id: "dtmf-sent",
      client_event_id: "dtmf-request",
      event: "7",
    },
  ])("recognizes the generated $type event and preserves its fields", (event) => {
    expect(deserializeVoiceAgentLiveEvent(JSON.stringify(event))).toEqual(event);
  });

  it.each([
    { type: "decision.item.created", event_id: "e", item: { role: "user", content: "text" } },
    { type: "decision.item.deleted", event_id: "e", item_id: 42 },
    { ...decisionEvent, event: [] },
    { ...decisionEvent, delegation_id: 42 },
    { ...decisionEvent, trigger_id: undefined },
  ])("rejects malformed generated $type payloads", (event) => {
    expect(() => deserializeVoiceAgentLiveEvent(JSON.stringify(event))).toThrow(
      VoiceAgentProtocolError,
    );
  });

  it("rejects malformed UTF-8 binary JSON rather than replacing corrupted bytes", () => {
    const before = new TextEncoder().encode('{"type":"future.live.event","message":"');
    const after = new TextEncoder().encode('"}');
    const bytes = new Uint8Array([...before, 0xc3, 0x28, ...after]);
    expect(() => deserializeVoiceAgentLiveEvent(bytes.buffer)).toThrow(/invalid Live JSON/);
  });

  it.each([
    "not-json",
    "null",
    "[]",
    "{}",
    '{"type":""}',
    '{"type":42}',
    '{"type":"info","code":"test","message":"missing event id"}',
    '{"type":"session.started","event_id":"e","session":{}}',
    '{"type":"session.output_audio.delta","delta":[1,2,3]}',
    '{"type":"session.input_audio.append","audio":null}',
    '{"type":"response.event","event_id":"e","event":[]}',
    '{"type":"error","event_id":"e","error":{"type":"invalid_request_error"}}',
    '{"type":"session.delegation.created","event_id":"e","offset_ms":0,"delegation":{}}',
    '{"type":"session.input_transcript.delta","event_id":"e","delta":"text","start_ms":0}',
  ])("rejects malformed native data %s", (raw) => {
    expect(() => deserializeVoiceAgentLiveEvent(raw)).toThrow(VoiceAgentProtocolError);
  });

  it.each(["future.live.event", "unknown", "toString", "__proto__"])(
    "preserves unknown discriminator %s and arbitrary nested fields",
    (type) => {
      const rawEvent = { type, nested: { values: [null, false, 0, { text: "未来" }] } };
      expect(deserializeVoiceAgentLiveEvent(JSON.stringify(rawEvent))).toEqual({
        type: "unknown",
        eventType: type,
        rawEvent,
      });
    },
  );

  it("decodes binary JSON but leaves Live output audio as base64 text", () => {
    const rawEvent = {
      type: "session.output_audio.delta",
      delta: "AQID",
      start_ms: 0,
      end_ms: 20,
    };
    const data = new TextEncoder().encode(JSON.stringify(rawEvent)).buffer;
    const event = deserializeVoiceAgentLiveEvent(data);
    expect(event).toEqual(rawEvent);
    assert.ok(event.type === "session.output_audio.delta");
    expect(event.delta).toBe("AQID");
    expect(typeof event.delta).toBe("string");
    expect(
      deserializeVoiceAgentLiveEvent('{"type":"session.input_audio.append","audio":"BAUG"}'),
    ).toEqual({ type: "session.input_audio.append", audio: "BAUG" });
  });

  it("preserves the complete delegated Responses payload without interpreting it as Realtime", () => {
    const event = {
      type: "response.event",
      event_id: "delegated-1",
      delegation_id: "delegation-1",
      event: {
        type: "response.output_item.done",
        response_id: "response-1",
        item: {
          type: "function_call",
          name: "lookup",
          call_id: "call-1",
          arguments: '{"city":"Seattle"}',
          custom: { values: [false, null, 0] },
        },
      },
    };
    expect(deserializeVoiceAgentLiveEvent(JSON.stringify(event))).toMatchObject(event);
  });

  it.each([
    { type: "session.input_audio.append", audio: new Uint8Array([1]) },
    { type: "session.commentary.append", content: "text" },
    { type: "session.thinking.append", content: false, delegation_id: null },
    { type: "session.instructions.append", content: "text", delegation_id: 1 },
    { type: "session.update", session: [] },
    { type: "response.item.create", item: null },
    { type: "session.output_audio.fixture.play", audio: new Uint8Array([1, 2]) },
    { type: "decision.create" },
    { type: "decision.create", event_id: "" },
    {
      type: "decision.item.create",
      item: { type: "message", role: "assistant", content: "text" },
    },
    { type: "decision.item.create", item: { type: "message", role: "user", content: 42 } },
    {
      type: "decision.item.create",
      item: { type: "message", role: "user", content: [42] },
    },
    { type: "decision.item.delete", item_id: "" },
  ])("rejects malformed outbound $type", (event) => {
    expect(() =>
      serializeVoiceAgentLiveEvent(event as unknown as VoiceAgentLiveClientEvent),
    ).toThrow(VoiceAgentProtocolError);
  });

  it("wraps a circular arbitrary response item as a protocol error", () => {
    const item: Record<string, unknown> = { type: "message" };
    item.circular = item;
    expect(() => serializeVoiceAgentLiveEvent({ type: "response.item.create", item })).toThrow(
      VoiceAgentProtocolError,
    );
  });
});

describe("VoiceAgentLiveClient event consumers", () => {
  it("retains the effective managed owner across startup, update, and finalization", async () => {
    expectTypeOf<
      VoiceAgentLiveConnection["session"]
    >().toEqualTypeOf<VoiceAgentLiveSessionResource>();
    const factory = createFactory();
    const owner = {
      type: "foundry_managed_agent" as const,
      agent_name: "managed-owner",
      agent_version: "7",
    };
    factory.transport.session = createSession({ delegation: owner });
    const connection = await connect(factory);
    expect(connection.session.delegation).toEqual(owner);
    const snapshot = createSession({ instructions: "Updated managed session.", delegation: owner });

    factory.transport.receive({
      type: "session.updated",
      event_id: "updated-owner",
      session: snapshot,
    });
    factory.transport.receive({
      type: "session.delegation.created",
      event_id: "managed-trigger",
      offset_ms: 125,
      delegation: { id: "managed-work", type: "delegation", target: "foundry_managed_agent" },
    });
    expect(connection.session).toEqual(snapshot);
    const iterator = connection[Symbol.asyncIterator]();
    expect((await iterator.next()).value).toMatchObject({
      type: "session.started",
      session: { delegation: owner },
    });
    expect((await iterator.next()).value).toMatchObject({
      type: "session.updated",
      session: snapshot,
    });
    expect((await iterator.next()).value).toMatchObject({
      type: "session.delegation.created",
      delegation: { target: "foundry_managed_agent" },
    });
    factory.transport.session = snapshot;
    await connection.close();

    expect((await iterator.next()).value).toMatchObject({
      type: "session.closed",
      session: { delegation: owner },
    });
    expect((await iterator.next()).done).toBe(true);
    await expect(connection.closed).resolves.toMatchObject({
      sessionClosed: { session: { delegation: owner } },
    });
  });

  it("delivers the startup event, binary audio, future events, and updated snapshots in order", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const iterator = connection[Symbol.asyncIterator]();
    expect((await iterator.next()).value).toMatchObject(sessionStarted());
    const next = iterator.next();
    const audio = { type: "session.output_audio.delta", delta: "AQID" };
    factory.transport.receiveRaw(new TextEncoder().encode(JSON.stringify(audio)).buffer);
    const rawEvent = { type: "future.live.event", payload: { nested: [null, 1] } };
    factory.transport.receive(rawEvent);
    const session = createSession({ instructions: "Updated backend instructions." });
    factory.transport.receive({ type: "session.updated", event_id: "updated-1", session });
    expect((await next).value).toMatchObject(audio);
    expect((await iterator.next()).value).toEqual({
      type: "unknown",
      eventType: rawEvent.type,
      rawEvent,
    });
    expect((await iterator.next()).value).toMatchObject({ type: "session.updated", session });
    expect(connection.session).toMatchObject(session);
    await connection.close();
    expect((await iterator.next()).value).toMatchObject(sessionClosed(factory.transport.session));
    expect((await iterator.next()).done).toBe(true);
  });

  it("removes a once listener using its original callback", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const handler = vi.fn();
    connection.once("session.output_audio.delta", handler);
    connection.off("session.output_audio.delta", handler);
    factory.transport.receive({ type: "session.output_audio.delta", delta: "AQIDAA==" });
    expect(handler).not.toHaveBeenCalled();
    await connection.close();
  });

  it("supports typed on/off/once listeners, reentrancy, and listener exceptions", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const audio = vi.fn();
    const removed = vi.fn();
    const afterThrow = vi.fn();
    const once = vi.fn(() =>
      factory.transport.receive({ type: "session.output_audio.delta", delta: "BAUG" }),
    );
    expect(connection.on("session.output_audio.delta", audio)).toBe(connection);
    connection.on("session.output_audio.delta", removed).off("session.output_audio.delta", removed);
    connection.once("session.output_audio.delta", once);
    connection.on("session.output_audio.delta", () => {
      throw new Error("Offline listener failure.");
    });
    connection.on("session.output_audio.delta", afterThrow);
    expect(() =>
      factory.transport.receive({ type: "session.output_audio.delta", delta: "AQID" }),
    ).not.toThrow();
    expect(audio.mock.calls.map(([event]) => event.delta)).toEqual(["AQID", "BAUG"]);
    expect(removed).not.toHaveBeenCalled();
    expect(once).toHaveBeenCalledOnce();
    expect(afterThrow).toHaveBeenCalledTimes(2);
    expect(connection.state).toBe("connected");
    await connection.close();
  });

  it("delivers the same native event to both the iterator and listeners", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const listener = vi.fn();
    connection.on("session.output_audio.delta", listener);
    const iterator = connection[Symbol.asyncIterator]();
    await iterator.next();
    const pending = iterator.next();
    factory.transport.receive({ type: "session.output_audio.delta", delta: "AQID" });
    const event = (await pending).value;
    expect(listener).toHaveBeenCalledWith(event);
    await connection.close();
  });

  it("permits only one event iterator", async () => {
    const connection = await connect();
    const iterator = connection[Symbol.asyncIterator]();
    await iterator.next();
    await expect(connection[Symbol.asyncIterator]().next()).rejects.toMatchObject({
      name: "VoiceAgentConnectionError",
      code: "invalidState",
    });
    await connection.close();
  });

  it("gracefully closes the native session when iteration exits early", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    for await (const event of connection) {
      expect(event.type).toBe("session.started");
      break;
    }
    expect(factory.transport.sentMessages.map((data) => JSON.parse(data))).toEqual([
      { type: "session.close" },
    ]);
    await expect(connection.closed).resolves.toMatchObject({ sessionClosed: sessionClosed() });
    expect(connection.state).toBe("disconnected");
  });

  it("emits post-startup service errors without disconnecting", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const listener = vi.fn();
    connection.on("error", listener);
    const event: LiveServerEventLiveErrorEvent = {
      type: "error",
      event_id: "command-error-1",
      client_event_id: "command-1",
      error: {
        type: "invalid_request_error",
        code: "unknown_parameter",
        message: "The command parameter is invalid.",
        param: "session.invalid",
        client_event_id: "command-1",
      },
    };
    factory.transport.receive(event);
    expect(listener).toHaveBeenCalledWith(expect.objectContaining(event));
    expect(connection.state).toBe("connected");
    await connection.appendInstructions("Still connected.");
    await connection.close();
  });

  it("reports cumulative usage events without summing or changing them", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const listener = vi.fn();
    connection.on("session.usage.updated", listener);
    for (const seconds of [1.5, 2]) {
      factory.transport.receive({
        type: "session.usage.updated",
        event_id: `usage-${seconds}`,
        usage: { seconds },
        context_window: { usage_ratio: 0.25 },
      });
    }
    expect(listener.mock.calls.map(([event]) => event.usage.seconds)).toEqual([1.5, 2]);
    await connection.close();
  });

  it("does not overflow an unused iterator queue for listener-only consumers", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const listener = vi.fn();
    connection.on("session.output_audio.delta", listener);
    for (let index = 0; index < 10_050; index++) {
      factory.transport.receive({ type: "session.output_audio.delta", delta: "AQID" });
    }
    expect(listener).toHaveBeenCalledTimes(10_050);
    expect(connection.state).toBe("connected");
    expect(factory.transport.closeCalls).toEqual([]);
    await connection.close();
  });

  it("bounds a stalled iterator queue and preserves buffered events before its terminal error", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const iterator = connection[Symbol.asyncIterator]();
    await iterator.next();
    for (let index = 0; index < 10_001; index++) {
      factory.transport.receive({ type: "session.output_audio.delta", delta: "AQID" });
    }
    const closed = await connection.closed;
    expect(closed.error).toBeInstanceOf(VoiceAgentConnectionError);
    expect(closed.error?.cause).toMatchObject({ message: expect.stringContaining("capacity") });
    expect(connection.state).toBe("disconnected");
    for (let index = 0; index < 10_000; index++) {
      expect((await iterator.next()).value).toMatchObject({
        type: "session.output_audio.delta",
        delta: "AQID",
      });
    }
    await expect(iterator.next()).rejects.toBe(closed.error);
  });
});

describe("VoiceAgentLiveClient finalization", () => {
  it.each([1002, 1003, 1005, 1006, 1007, 1008, 1009, 1010, 1011, 1012, 1013, 1014, 1015])(
    "rejects error close code %i despite a clean handshake and service finalization",
    async (code) => {
      const factory = createFactory();
      factory.transport.autoFinalize = false;
      factory.transport.autoClose = false;
      const connection = await connect(factory);
      const pending = connection.close();
      const rejected = expect(pending).rejects.toMatchObject({
        name: "VoiceAgentConnectionError",
        code: "connectionClosed",
        closeCode: code,
      });
      const terminal = { ...sessionClosed(), reason: "connection_lost" as const };
      factory.transport.receive(terminal);
      factory.transport.disconnect(code, "Server failure.", true);
      await rejected;
      const result = await connection.closed;
      expect(result).toMatchObject({
        code,
        wasClean: false,
        sessionClosed: terminal,
        error: expect.objectContaining({ closeCode: code }),
      });
      await expect(connection.dispose()).rejects.toBe(result.error);
    },
  );

  it("waits for both session.closed and socket closure and rejects sends while closing", async () => {
    const factory = createFactory();
    factory.transport.autoFinalize = false;
    factory.transport.autoClose = false;
    const states: [VoiceAgentConnectionState, VoiceAgentConnectionState][] = [];
    const connection = await createClient(factory).beta.voiceAgents.live.connect("live-agent", {
      onConnectionStateChange: (state, previous) => states.push([state, previous]),
    });
    const pending = connection.close(1000, "Finished offline.");
    const settled = vi.fn();
    void pending.then(settled, settled);
    expect(connection.state).toBe("closing");
    await expect(connection.muteInputAudio()).rejects.toMatchObject({ code: "invalidState" });
    expect(factory.transport.sentMessages.map((data) => JSON.parse(data))).toEqual([
      { type: "session.close" },
    ]);
    const terminal = sessionClosed(createSession({ instructions: "Final snapshot." }));
    factory.transport.receive(terminal);
    await Promise.resolve();
    expect(settled).not.toHaveBeenCalled();
    factory.transport.disconnect(1000, "Finished offline.", true);
    await pending;
    await expect(connection.closed).resolves.toMatchObject({
      code: 1000,
      reason: "Finished offline.",
      wasClean: true,
      sessionClosed: terminal,
    });
    expect(connection.session).toMatchObject(terminal.session);
    expect(states).toEqual([
      ["connecting", "disconnected"],
      ["connected", "connecting"],
      ["closing", "connected"],
      ["disconnected", "closing"],
    ]);
  });

  it("makes close/dispose idempotent and sends session.close only once", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const closing = connection.close();
    expect(connection.close()).toBe(closing);
    expect(connection.dispose()).toBe(closing);
    await closing;
    await connection.close();
    await connection.dispose();
    expect(factory.transport.sentMessages.map((data) => JSON.parse(data))).toEqual([
      { type: "session.close" },
    ]);
    await expect(connection.sendEvent({ type: "session.input_audio.mute" })).rejects.toMatchObject({
      name: "VoiceAgentConnectionError",
      code: "invalidState",
    });
  });

  describe("VoiceAgentLiveClient review regressions", () => {
    it.each(["close", "dispose"])(
      "joins %s from a reentrant shutdown state callback",
      async (method) => {
        vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
        const factory = createFactory();
        let nested: Promise<void> | undefined;
        const connection: VoiceAgentLiveConnection = await createClient(
          factory,
          new TestCredential(),
          {
            liveOptions: { closeTimeoutInMs: 10 },
          },
        ).beta.voiceAgents.live.connect("live-agent", {
          onConnectionStateChange: (state) => {
            if (state === "closing") {
              nested = method === "dispose" ? connection.dispose() : connection.close();
            }
          },
        });

        const closing = connection.close();
        const settled = Promise.allSettled([closing, nested]);
        await vi.advanceTimersByTimeAsync(20);

        expect(nested).toBe(closing);
        expect(await settled).toEqual([
          { status: "fulfilled", value: undefined },
          { status: "fulfilled", value: undefined },
        ]);
        expect(factory.transport.sentMessages.map((message) => JSON.parse(message))).toEqual([
          { type: "session.close" },
        ]);
        expect(connection.state).toBe("disconnected");
        expect(vi.getTimerCount()).toBe(0);
      },
    );

    it("joins server-initiated reentrant shutdown without sending session.close", async () => {
      const factory = createFactory();
      let nested: Promise<void> | undefined;
      const connection: VoiceAgentLiveConnection = await createClient(
        factory,
      ).beta.voiceAgents.live.connect("live-agent", {
        onConnectionStateChange: (state) => {
          if (state === "closing") nested = connection.dispose();
        },
      });
      const terminal = sessionClosed();

      factory.transport.receive(terminal);
      await nested;

      expect(factory.transport.sentMessages).toEqual([]);
      await expect(connection.closed).resolves.toMatchObject({
        sessionClosed: terminal,
        wasClean: true,
      });
      expect(connection.state).toBe("disconnected");
    });

    it("rejects startup after finalization without waiting for a socket-close notification", async () => {
      const factory = createFactory();
      const handshake = deferred<void>();
      factory.transport.connectResult = handshake.promise;
      factory.transport.autoClose = false;
      const states: VoiceAgentConnectionState[] = [];
      const pending = createClient(factory).beta.voiceAgents.live.connect("live-agent", {
        onConnectionStateChange: (state) => states.push(state),
      });
      await factory.transport.connecting.promise;
      factory.transport.receive(sessionClosed());
      handshake.resolve();

      await expect(pending).rejects.toMatchObject({ code: "connectionClosed" });
      expect(states).not.toContain("connected");
      expect(states.at(-1)).toBe("disconnected");
      factory.transport.disconnect(1000, "Delayed socket-close notification.", true);
      expect(states.at(-1)).toBe("disconnected");
    });

    it("preserves the requested socket close code and reason on the first transport close", async () => {
      const factory = createFactory();
      const close = vi.spyOn(factory.transport, "close").mockImplementation((code, reason) => {
        factory.transport.closeCalls.push({ code, reason });
        factory.transport.disconnect(code, reason, true);
        return Promise.resolve();
      });
      const connection = await connect(factory);

      await connection.close(4001, "Application finished");

      expect(close).toHaveBeenCalledExactlyOnceWith(4001, "Application finished");
      await expect(connection.closed).resolves.toMatchObject({
        code: 4001,
        reason: "Application finished",
        wasClean: true,
        sessionClosed: sessionClosed(),
      });
    });

    it("dispatches the terminal event before a synchronous transport close notification", async () => {
      const factory = createFactory();
      vi.spyOn(factory.transport, "close").mockImplementation((code, reason) => {
        factory.transport.closeCalls.push({ code, reason });
        factory.transport.disconnect(code, reason, true);
        return Promise.resolve();
      });
      const connection = await connect(factory);
      const iterator = connection[Symbol.asyncIterator]();
      await iterator.next();
      const next = iterator.next();
      let closedDuringDispatch = false;
      connection.on("session.closed", () => {
        closedDuringDispatch = factory.transport.closeCalls.length > 0;
      });
      const terminal = sessionClosed();

      factory.transport.receive(terminal);

      expect(closedDuringDispatch).toBe(false);
      expect((await next).value).toMatchObject(terminal);
      await expect(connection.closed).resolves.toMatchObject({ sessionClosed: terminal });
      expect((await iterator.next()).done).toBe(true);
    });

    it("uses a protocol-error code for the first and only malformed-data cleanup", async () => {
      const factory = createFactory();
      const connection = await connect(factory);

      factory.transport.receiveRaw("not-json");

      await expect(connection.closed).resolves.toMatchObject({
        code: 1002,
        error: expect.any(VoiceAgentProtocolError),
      });
      expect(factory.transport.closeCalls).toEqual([{ code: 1002, reason: "Invalid Live event." }]);
    });

    it("maps the non-transmittable 1006 sentinel without losing the cleanup reason", async () => {
      const factory = createFactory();
      const connection = await connect(factory);
      assert.ok(factory.transport.handlers);

      factory.transport.handlers.onError(new Error("Offline transport failure."));

      await expect(connection.closed).resolves.toMatchObject({ code: 1006, wasClean: false });
      expect(factory.transport.closeCalls).toEqual([
        { code: 1000, reason: "Live transport failed." },
      ]);
    });

    it.each(["close", "dispose", "iterator"])(
      "bounds %s when transport cleanup never settles",
      async (method) => {
        vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
        const factory = createFactory();
        const cleanup = deferred<void>();
        vi.spyOn(factory.transport, "close").mockImplementation(() => cleanup.promise);
        const connection = await createClient(factory, new TestCredential(), {
          liveOptions: { closeTimeoutInMs: 10 },
        }).beta.voiceAgents.live.connect("live-agent");
        let operation: Promise<unknown>;
        if (method === "iterator") {
          const iterator = connection[Symbol.asyncIterator]();
          await iterator.next();
          assert.ok(iterator.return);
          operation = iterator.return();
        } else {
          operation = method === "dispose" ? connection.dispose() : connection.close();
        }
        const settled = vi.fn();
        const outcome = operation.then(
          () => ({ error: undefined }),
          (error: unknown) => ({ error }),
        );
        void outcome.then(settled);
        try {
          await vi.advanceTimersByTimeAsync(10);

          expect(connection.state).toBe("disconnected");
          await expect(connection.closed).resolves.toMatchObject({
            error: expect.objectContaining({ code: "connectionClosed" }),
            wasClean: false,
          });
          expect(settled).toHaveBeenCalledOnce();
          expect((await outcome).error).toBeInstanceOf(VoiceAgentConnectionError);
        } finally {
          cleanup.resolve();
          await outcome;
        }
      },
    );

    it("fires a once listener only once when an earlier listener dispatches a nested event", async () => {
      const factory = createFactory();
      const connection = await connect(factory);
      let reentered = false;
      connection.on("session.output_audio.delta", () => {
        if (!reentered) {
          reentered = true;
          factory.transport.receive({
            type: "session.output_audio.delta",
            event_id: "nested-audio",
            delta: "AwQ=",
          });
        }
      });
      const handler = vi.fn();
      connection.once("session.output_audio.delta", handler);

      factory.transport.receive({
        type: "session.output_audio.delta",
        event_id: "outer-audio",
        delta: "AQI=",
      });

      expect(handler).toHaveBeenCalledOnce();
      expect(handler).toHaveBeenCalledWith(expect.objectContaining({ delta: "AwQ=" }));
      await connection.close();
    });
  });

  it("retains a server-initiated finalization event and drains it before iteration finishes", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const iterator = connection[Symbol.asyncIterator]();
    await iterator.next();
    const next = iterator.next();
    const terminal = { ...sessionClosed(), reason: "expired" as const };
    factory.transport.receive(terminal);
    expect((await next).value).toMatchObject(terminal);
    await expect(connection.closed).resolves.toMatchObject({
      sessionClosed: terminal,
      error: undefined,
    });
    expect((await iterator.next()).done).toBe(true);
    expect(factory.transport.sentMessages).toEqual([]);
    await connection.close();
  });

  it("rejects graceful close when the socket closes normally without finalization", async () => {
    const factory = createFactory();
    factory.transport.autoFinalize = false;
    const connection = await connect(factory);
    const pending = connection.close();
    const rejected = expect(pending).rejects.toThrow("without session.closed");
    factory.transport.disconnect(1000, "Peer closed without finalization.", true);
    await rejected;
    await expect(connection.closed).resolves.toMatchObject({ sessionClosed: undefined });
  });

  it.each(["close", "dispose"])(
    "rejects %s after a clean socket already closed without session.closed",
    async (method) => {
      const factory = createFactory();
      const connection = await connect(factory);
      factory.transport.disconnect(1000, "Peer closed before finalization.", true);
      expect(connection.state).toBe("disconnected");
      await expect(
        method === "dispose" ? connection.dispose() : connection.close(),
      ).rejects.toThrow("without session.closed");
      const result = await connection.closed;
      expect(result.wasClean).toBe(true);
      expect(result.sessionClosed).toBeUndefined();
      expect(result.error).toBeInstanceOf(VoiceAgentConnectionError);
      await expect(method === "dispose" ? connection.dispose() : connection.close()).rejects.toBe(
        result.error,
      );
      expect(factory.transport.sentMessages).toEqual([]);
    },
  );

  it.each([false, true])(
    "times out an incomplete close (received session.closed: %s)",
    async (finalized) => {
      vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
      const factory = createFactory();
      factory.transport.autoFinalize = finalized;
      factory.transport.autoClose = !finalized;
      const connection = await createClient(factory, new TestCredential(), {
        liveOptions: { closeTimeoutInMs: 50 },
      }).beta.voiceAgents.live.connect("live-agent");
      const pending = connection.close();
      const outcome = pending.then(
        () => ({ error: undefined }),
        (error: unknown) => ({ error }),
      );
      await vi.advanceTimersByTimeAsync(50);
      expect((await outcome).error).toBeInstanceOf(VoiceAgentConnectionError);
      await expect(connection.closed).resolves.toMatchObject({
        wasClean: false,
        error: expect.objectContaining({ code: "connectionClosed" }),
        sessionClosed: finalized ? expect.objectContaining(sessionClosed()) : undefined,
      });
      expect(connection.state).toBe("disconnected");
      expect(factory.transport.closeCalls.length).toBeGreaterThan(0);
      expect(vi.getTimerCount()).toBe(0);
    },
  );

  it("fails a pending iterator on malformed service data and closes the transport", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const iterator = connection[Symbol.asyncIterator]();
    await iterator.next();
    const next = iterator.next();
    const rejected = expect(next).rejects.toBeInstanceOf(VoiceAgentProtocolError);
    factory.transport.receiveRaw("not-json");
    await rejected;
    await expect(connection.closed).resolves.toMatchObject({
      code: 1002,
      wasClean: false,
      error: expect.any(VoiceAgentProtocolError),
    });
    expect(factory.transport.closeCalls).toContainEqual({
      code: 1002,
      reason: "Invalid Live event.",
    });
    await expect(connection.close()).rejects.toBe((await connection.closed).error);
  });

  it("preserves unexpected close details and fails outstanding event reads", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const iterator = connection[Symbol.asyncIterator]();
    await iterator.next();
    const pending = iterator.next();
    const rejected = expect(pending).rejects.toMatchObject({
      name: "VoiceAgentConnectionError",
      code: "connectionClosed",
      closeCode: 1011,
    });
    factory.transport.disconnect(1011, "Upstream unavailable.");
    await rejected;
    await expect(connection.closed).resolves.toMatchObject({
      code: 1011,
      reason: "Upstream unavailable.",
      wasClean: false,
      sessionClosed: undefined,
    });
  });

  it("preserves transport errors and handles failures during finalization without unhandled rejections", async () => {
    const factory = createFactory();
    const connection = await connect(factory);
    const cause = new Error("Offline socket failure.");
    factory.transport.handlers?.onError(cause);
    await expect(connection.closed).resolves.toMatchObject({
      code: 1006,
      error: expect.objectContaining({ name: "VoiceAgentConnectionError", cause }),
    });
    await expect(connection.dispose()).rejects.toMatchObject({ cause });

    const closingFactory = createFactory();
    const closing = await connect(closingFactory);
    const closeCause = new Error("Offline close failure.");
    closingFactory.transport.closeError = closeCause;
    await expect(closing.close()).rejects.toBeInstanceOf(VoiceAgentConnectionError);
    await expect(closing.closed).resolves.toMatchObject({
      error: expect.objectContaining({ cause: closeCause }),
    });
  });
});
