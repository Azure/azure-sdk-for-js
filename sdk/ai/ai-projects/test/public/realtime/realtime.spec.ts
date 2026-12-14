// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AbortSignalLike } from "@azure/abort-controller";
import type { AccessToken, GetTokenOptions, TokenCredential } from "@azure/core-auth";
import { isNodeLike } from "@azure/core-util";
import {
  AIProjectClient,
  KnownVoiceAgentConnectionState,
  VoiceAgentConnectionError,
  VoiceAgentProtocolError,
  VoiceAgentRealtimeClient,
} from "@azure/ai-projects";
import type {
  KnownApiVersions,
  RealtimeServerEventResponseAudioDelta,
  RealtimeServerEventResponseTextDelta,
  VoiceAgentConnection,
  VoiceAgentConnectionState,
  VoiceAgentRealtimeEvent,
  VoiceAgentServerEvent,
  VoiceAgentUnknownEvent,
} from "@azure/ai-projects";
import type {
  VoiceAgentWebSocketConnectOptions,
  VoiceAgentWebSocketFactory,
  VoiceAgentWebSocketHandlers,
  VoiceAgentWebSocketTransport,
} from "$internal/realtime/webSocketTransport.js";
import {
  deserializeVoiceAgentServerEvent,
  serializeVoiceAgentClientEvent,
} from "$internal/realtime/protocol.js";
import { SDK_VERSION } from "$internal/constants.js";
import { buildWebSocketUrl } from "$internal/realtime/voiceAgentRealtimeClient.js";
import { assert, describe, expect, expectTypeOf, it, vi } from "vitest";

class TestCredential implements TokenCredential {
  public requestedScopes?: string | string[];

  public async getToken(
    scopes: string | string[],
    _options?: GetTokenOptions,
  ): Promise<AccessToken> {
    this.requestedScopes = scopes;
    return { token: "test-token", expiresOnTimestamp: Date.now() + 60_000 };
  }
}

class MockWebSocketTransport implements VoiceAgentWebSocketTransport {
  public handlers?: VoiceAgentWebSocketHandlers;
  public connectOptions?: VoiceAgentWebSocketConnectOptions;
  public readonly sentMessages: string[] = [];

  public setHandlers(handlers: VoiceAgentWebSocketHandlers): void {
    this.handlers = handlers;
  }

  public async connect(options: VoiceAgentWebSocketConnectOptions): Promise<void> {
    this.connectOptions = options;
    if (options.abortSignal?.aborted) {
      throw new Error("cancelled");
    }
  }

  public async send(data: string, abortSignal?: AbortSignalLike): Promise<void> {
    if (abortSignal?.aborted) {
      throw new Error("cancelled");
    }
    this.sentMessages.push(data);
  }

  public async close(code: number, reason: string): Promise<void> {
    this.handlers?.onClose(code, reason, code === 1000);
  }

  public receive(event: unknown): void {
    this.handlers?.onMessage(JSON.stringify(event));
  }

  public receiveRaw(data: string): void {
    this.handlers?.onMessage(data);
  }

  public disconnect(code: number, reason: string): void {
    this.handlers?.onClose(code, reason, false);
  }
}

class MockWebSocketFactory implements VoiceAgentWebSocketFactory {
  public readonly transport = new MockWebSocketTransport();

  public create(): VoiceAgentWebSocketTransport {
    return this.transport;
  }
}

function createClient(
  factory: MockWebSocketFactory,
  credential = new TestCredential(),
): AIProjectClient {
  return new AIProjectClient(
    "https://example.services.ai.azure.com/api/projects/example-project",
    credential,
    { realtimeOptions: { webSocketFactory: factory } },
  );
}

function expectStructuredInputs(
  options: VoiceAgentWebSocketConnectOptions,
  serialized: string,
): void {
  const url = new URL(options.url);
  if (isNodeLike) {
    expect(url.searchParams.has("structured_inputs")).toBe(false);
    expect(options.headers["x-ms-voice-structured-inputs"]).toBe(serialized);
  } else {
    expect(url.searchParams.getAll("structured_inputs")).toEqual([serialized]);
    expect(options.headers).not.toHaveProperty("x-ms-voice-structured-inputs");
  }
}

describe("VoiceAgentRealtimeClient query options", () => {
  it("exposes the GA realtime client and retains the deprecated beta alias", () => {
    const client = createClient(new MockWebSocketFactory());
    expect(client.voiceAgents.realtime).toBeInstanceOf(VoiceAgentRealtimeClient);
    expect(client.beta.voiceAgents.realtime).toBe(client.voiceAgents.realtime);
  });

  it.each(["project", "standalone"])(
    "omits preview opt-in for GA connections with the %s client",
    async (kind) => {
      const factory = new MockWebSocketFactory();
      const credential = new TestCredential();
      const client =
        kind === "standalone"
          ? new VoiceAgentRealtimeClient("https://example.test/api/projects/project", credential, {
              webSocketFactory: factory,
            })
          : createClient(factory, credential).voiceAgents.realtime;
      const connection = await client.connect("ga-agent");
      try {
        const options = factory.transport.connectOptions;
        assert.ok(options);
        expect(options.headers).not.toHaveProperty("foundry-features");
        expect(new URL(options.url).searchParams.has("foundry_features")).toBe(false);
      } finally {
        await connection.close();
      }
    },
  );

  it.each(["project", "standalone"])(
    "forwards an explicit preview opt-in with the %s client",
    async (kind) => {
      const factory = new MockWebSocketFactory();
      const credential = new TestCredential();
      const client =
        kind === "standalone"
          ? new VoiceAgentRealtimeClient("https://example.test/api/projects/project", credential, {
              webSocketFactory: factory,
            })
          : createClient(factory, credential).voiceAgents.realtime;
      const connection = await client.connect("preview-agent", {
        foundryFeatures: "VoiceAgents=V1Preview",
      });
      try {
        const options = factory.transport.connectOptions;
        assert.ok(options);
        expect(options.headers["foundry-features"]).toBe("VoiceAgents=V1Preview");
      } finally {
        await connection.close();
      }
    },
  );

  it.each(["project", "standalone"])(
    "merges and encodes connection query parameters for the %s client",
    async (kind) => {
      const factory = new MockWebSocketFactory();
      const credential = new TestCredential();
      const endpoint =
        "https://example.services.ai.azure.com/api/projects/example-project/" +
        "?keep=original&repeat=first&repeat=second&replace=old&replace=duplicate" +
        "&remove=old&remove=duplicate&api-version=old&path=folder/";
      const realtime =
        kind === "standalone"
          ? new VoiceAgentRealtimeClient(endpoint, credential, { webSocketFactory: factory })
          : new AIProjectClient(endpoint, credential, {
              realtimeOptions: { webSocketFactory: factory },
            }).voiceAgents.realtime;
      const query = Object.freeze({
        replace: "space + /?&=#",
        remove: undefined,
        missing: undefined,
        empty: "",
        enabled: false,
        count: 0,
        ratio: 1.5,
        unicode: "\u4F60\u597D",
        "custom key": "value",
      });

      const connection = await realtime.connect("support-agent", {
        query,
        agentSessionId: "session-1",
        store: false,
        transport: "webrtc",
      });
      try {
        const connectOptions = factory.transport.connectOptions;
        assert.ok(connectOptions);
        const url = new URL(connectOptions.url);
        expect(url.protocol).toBe("wss:");
        expect(url.pathname).toBe(
          "/api/projects/example-project/agents/support-agent/endpoint/protocols/voice",
        );
        expect(url.searchParams.get("keep")).toBe("original");
        expect(url.searchParams.getAll("repeat")).toEqual(["first", "second"]);
        expect(url.searchParams.getAll("replace")).toEqual([query.replace]);
        expect(url.searchParams.has("remove")).toBe(false);
        expect(url.searchParams.has("missing")).toBe(false);
        expect(url.searchParams.get("empty")).toBe("");
        expect(url.searchParams.get("enabled")).toBe("false");
        expect(url.searchParams.get("count")).toBe("0");
        expect(url.searchParams.get("ratio")).toBe("1.5");
        expect(url.searchParams.get("unicode")).toBe(query.unicode);
        expect(url.searchParams.get("custom key")).toBe("value");
        expect(url.searchParams.get("path")).toBe("folder/");
        expect(url.searchParams.get("api-version")).toBe("v1");
        expect(url.searchParams.get("agent_session_id")).toBe("session-1");
        expect(url.searchParams.get("store")).toBe("false");
        expect(url.searchParams.get("transport")).toBe("webrtc");
        expect(url.hash).toBe("");
        expect(query.remove).toBeUndefined();
      } finally {
        await connection.close();
      }
    },
  );

  it.each(["", "/", "//", "///", "///?path=folder/"])(
    "normalizes endpoint path suffix %j without changing query values",
    async (suffix) => {
      const factory = new MockWebSocketFactory();
      const realtime = new VoiceAgentRealtimeClient(
        `https://example.services.ai.azure.com/api/projects/example-project${suffix}`,
        new TestCredential(),
        { webSocketFactory: factory },
      );
      const connection = await realtime.connect("support-agent");
      try {
        const connectOptions = factory.transport.connectOptions;
        assert.ok(connectOptions);
        const url = new URL(connectOptions.url);
        expect(url.pathname).toBe(
          "/api/projects/example-project/agents/support-agent/endpoint/protocols/voice",
        );
        expect(url.searchParams.get("path")).toBe(suffix.includes("?") ? "folder/" : null);
      } finally {
        await connection.close();
      }
    },
  );

  it("accepts a null-prototype query record", async () => {
    const factory = new MockWebSocketFactory();
    const query: Record<string, string> = Object.create(null);
    query.custom = "value";
    const connection = await createClient(factory).voiceAgents.realtime.connect("support-agent", {
      query,
    });
    try {
      const connectOptions = factory.transport.connectOptions;
      assert.ok(connectOptions);
      expect(new URL(connectOptions.url).searchParams.get("custom")).toBe("value");
    } finally {
      await connection.close();
    }
  });

  it("snapshots query values at connect entry without retaining them for later connections", async () => {
    const factory = new MockWebSocketFactory();
    const realtime = createClient(factory).voiceAgents.realtime;
    const query = { custom: "first" };
    const pendingConnection = realtime.connect("support-agent", { query });
    query.custom = "changed";
    const first = await pendingConnection;
    try {
      const connectOptions = factory.transport.connectOptions;
      assert.ok(connectOptions);
      expect(new URL(connectOptions.url).searchParams.get("custom")).toBe("first");
    } finally {
      await first.close();
    }

    const second = await realtime.connect("support-agent");
    try {
      const connectOptions = factory.transport.connectOptions;
      assert.ok(connectOptions);
      expect(new URL(connectOptions.url).searchParams.has("custom")).toBe(false);
      expect(query).toEqual({ custom: "changed" });
    } finally {
      await second.close();
    }
  });

  it.each([
    "api-version",
    "agent_session_id",
    "store",
    "transport",
    "x-agent-version-override",
    "agent_version_override",
    "AGENT_VERSION_OVERRIDE",
    "x-ms-client-sdk",
    "authorization",
    "api-key",
    "foundry_features",
    "foundry-features",
    "client-request-id",
    "x-ms-client-request-id",
    "structured_input",
    "x-ms-voice-structured-inputs",
    "h-custom-header",
    "AUTHORIZATION",
    "API-VERSION",
    "STRUCTURED_INPUT",
    "STRUCTURED_INPUTS",
    "H-Custom-Header",
  ])("rejects reserved query parameter %s before authentication", async (name) => {
    const factory = new MockWebSocketFactory();
    const credential = new TestCredential();
    const getToken = vi.spyOn(credential, "getToken");
    const create = vi.spyOn(factory, "create");
    const realtime = createClient(factory, credential).voiceAgents.realtime;

    await expect(
      realtime.connect("support-agent", { query: { [name]: "private-value" } }),
    ).rejects.toThrow(
      new TypeError(`Query parameter "${name}" is reserved; use the SDK's typed options.`),
    );
    await expect(
      realtime.connect("support-agent", { query: { [name]: undefined } }),
    ).rejects.toThrow(TypeError);
    expect(getToken).not.toHaveBeenCalled();
    expect(create).not.toHaveBeenCalled();
  });

  it.each([
    { name: "object", value: {} },
    { name: "array", value: ["private-value"] },
    { name: "null", value: null },
    { name: "NaN", value: NaN },
    { name: "Infinity", value: Infinity },
    { name: "negative Infinity", value: -Infinity },
    { name: "bigint", value: 1n },
    { name: "symbol", value: Symbol("private-value") },
    { name: "function", value: () => "private-value" },
  ])("rejects $name query values before authentication", async ({ value }) => {
    const factory = new MockWebSocketFactory();
    const credential = new TestCredential();
    const getToken = vi.spyOn(credential, "getToken");
    const create = vi.spyOn(factory, "create");
    const realtime = createClient(factory, credential).voiceAgents.realtime;

    await expect(
      realtime.connect("support-agent", {
        // @ts-expect-error Verify runtime validation for JavaScript callers.
        query: { custom: value },
      }),
    ).rejects.toThrow(
      new TypeError(
        'Query parameter "custom" must be a string, boolean, finite number, or undefined.',
      ),
    );
    expect(getToken).not.toHaveBeenCalled();
    expect(create).not.toHaveBeenCalled();
  });

  it.each([
    { name: "null", query: null },
    { name: "array", query: [] },
    { name: "string", query: "private-value" },
    { name: "number", query: 42 },
    { name: "boolean", query: true },
    { name: "URLSearchParams", query: new URLSearchParams({ custom: "value" }) },
    { name: "Map", query: new Map([["custom", "value"]]) },
    { name: "Set", query: new Set(["value"]) },
    { name: "Date", query: new Date(0) },
    {
      name: "class instance",
      query: new (class {
        public custom = "value";
      })(),
    },
  ])("rejects an invalid $name query bag", async ({ query }) => {
    const factory = new MockWebSocketFactory();
    const credential = new TestCredential();
    const getToken = vi.spyOn(credential, "getToken");
    const create = vi.spyOn(factory, "create");
    const realtime = createClient(factory, credential).voiceAgents.realtime;

    await expect(
      // @ts-expect-error Verify runtime validation for JavaScript callers.
      realtime.connect("support-agent", { query }),
    ).rejects.toThrow(new TypeError("query must be a record of query parameters."));
    expect(getToken).not.toHaveBeenCalled();
    expect(create).not.toHaveBeenCalled();
  });
});

describe("VoiceAgentRealtimeClient structured inputs", () => {
  it("snapshots nested values before authentication without retaining them for later connections", async () => {
    const factory = new MockWebSocketFactory();
    const credential = new TestCredential();
    let resolveToken!: (token: AccessToken) => void;
    const token = new Promise<AccessToken>((resolve) => {
      resolveToken = resolve;
    });
    vi.spyOn(credential, "getToken").mockReturnValueOnce(token);
    const realtime = createClient(factory, credential).voiceAgents.realtime;
    const structuredInputs = { customer: { name: "Ada" } };
    const options = { structuredInputs };
    const pendingConnection = realtime.connect("support-agent", options);

    structuredInputs.customer.name = "changed";
    options.structuredInputs = { customer: { name: "replacement" } };
    resolveToken({ token: "test-token", expiresOnTimestamp: Date.now() + 60_000 });

    const first = await pendingConnection;
    try {
      const connectOptions = factory.transport.connectOptions;
      assert.ok(connectOptions);
      expectStructuredInputs(connectOptions, '{"customer":{"name":"Ada"}}');
    } finally {
      await first.close();
    }

    const second = await realtime.connect("support-agent");
    try {
      const connectOptions = factory.transport.connectOptions;
      assert.ok(connectOptions);
      expect(connectOptions.headers).not.toHaveProperty("x-ms-voice-structured-inputs");
      expect(new URL(connectOptions.url).searchParams.has("structured_inputs")).toBe(false);
    } finally {
      await second.close();
    }
  });

  it("preserves the platform's input carrier and removes stale structured-input queries", async () => {
    const factory = new MockWebSocketFactory();
    const client = new VoiceAgentRealtimeClient(
      "https://example.test/api/projects/project?structured_input=legacy&structured_inputs=old",
      new TestCredential(),
      { webSocketFactory: factory },
    );
    const connection = await client.connect("support-agent", {
      structuredInputs: { customer: "Ada & Bob" },
    });
    try {
      const options = factory.transport.connectOptions;
      assert.ok(options);
      const url = new URL(options.url);
      expect(url.searchParams.has("structured_input")).toBe(false);
      expectStructuredInputs(options, '{"customer":"Ada & Bob"}');
      expect(options.headers).not.toHaveProperty("foundry-features");
    } finally {
      await connection.close();
    }
  });

  it("requires explicit query input for URL transport in Node.js", async () => {
    const factory = new MockWebSocketFactory();
    const connection = await createClient(factory).voiceAgents.realtime.connect("support-agent", {
      query: { structured_inputs: '{"customer":"Ada & Bob"}' },
    });
    try {
      const options = factory.transport.connectOptions;
      assert.ok(options);
      expect(new URL(options.url).searchParams.getAll("structured_inputs")).toEqual([
        '{"customer":"Ada & Bob"}',
      ]);
      expect(options.headers).not.toHaveProperty("x-ms-voice-structured-inputs");
      expect(options.headers).not.toHaveProperty("foundry-features");
    } finally {
      await connection.close();
    }
  });

  it("snapshots explicit query input before asynchronous authentication", async () => {
    const factory = new MockWebSocketFactory();
    const credential = new TestCredential();
    let resolveToken!: (token: AccessToken) => void;
    vi.spyOn(credential, "getToken").mockReturnValueOnce(
      new Promise<AccessToken>((resolve) => {
        resolveToken = resolve;
      }),
    );
    const query = { structured_inputs: '{"customer":"Ada"}' };
    const pending = createClient(factory, credential).voiceAgents.realtime.connect(
      "support-agent",
      { query },
    );
    query.structured_inputs = '{"customer":"changed"}';
    resolveToken({ token: "test-token", expiresOnTimestamp: Date.now() + 60_000 });
    const connection = await pending;
    try {
      const options = factory.transport.connectOptions;
      assert.ok(options);
      expect(new URL(options.url).searchParams.get("structured_inputs")).toBe('{"customer":"Ada"}');
      expect(options.headers).not.toHaveProperty("x-ms-voice-structured-inputs");
    } finally {
      await connection.close();
    }
  });

  it("removes an explicit undefined structured-input query", async () => {
    const factory = new MockWebSocketFactory();
    const realtime = new VoiceAgentRealtimeClient(
      "https://example.test/api/projects/project?structured_inputs=old",
      new TestCredential(),
      { webSocketFactory: factory },
    );
    const connection = await realtime.connect("support-agent", {
      query: { structured_inputs: undefined },
    });
    try {
      const options = factory.transport.connectOptions;
      assert.ok(options);
      expect(new URL(options.url).searchParams.has("structured_inputs")).toBe(false);
      expect(options.headers).not.toHaveProperty("x-ms-voice-structured-inputs");
    } finally {
      await connection.close();
    }
  });

  it.each([false, 0, "null", "[]", "true", '"value"', '{"token":"private-value"'])(
    "rejects invalid explicit query input %s without exposing its contents",
    async (value) => {
      const factory = new MockWebSocketFactory();
      const credential = new TestCredential();
      const getToken = vi.spyOn(credential, "getToken");
      const create = vi.spyOn(factory, "create");
      const pending = createClient(factory, credential).voiceAgents.realtime.connect(
        "support-agent",
        { query: { structured_inputs: value } },
      );
      await expect(pending).rejects.toThrow(
        new TypeError("query.structured_inputs must be a JSON-object string."),
      );
      await expect(pending).rejects.not.toThrow("private-value");
      expect(getToken).not.toHaveBeenCalled();
      expect(create).not.toHaveBeenCalled();
    },
  );

  it("rejects ambiguous typed and query inputs before authentication", async () => {
    const factory = new MockWebSocketFactory();
    const credential = new TestCredential();
    const getToken = vi.spyOn(credential, "getToken");
    const create = vi.spyOn(factory, "create");
    await expect(
      createClient(factory, credential).voiceAgents.realtime.connect("support-agent", {
        structuredInputs: { customer: "Ada" },
        query: { structured_inputs: '{"customer":"other"}' },
      }),
    ).rejects.toThrow("Use either structuredInputs or query.structured_inputs, not both.");
    expect(getToken).not.toHaveBeenCalled();
    expect(create).not.toHaveBeenCalled();
  });

  it("redacts parser causes for malformed explicit query inputs", async () => {
    const pending = createClient(new MockWebSocketFactory()).voiceAgents.realtime.connect(
      "support-agent",
      { query: { structured_inputs: '{"token":"private-value"' } },
    );
    await expect(pending).rejects.toMatchObject({
      cause: {
        message: "Invalid JSON in query.structured_inputs.",
        stack: "SyntaxError: Invalid JSON in query.structured_inputs.",
      },
    });
  });

  it("keeps structured-input query keys reserved in the shared URL builder", () => {
    expect(() =>
      buildWebSocketUrl("https://example.test/api/projects/project", "agent", "v1", {
        query: { structured_inputs: "{}" },
      }),
    ).toThrow('Query parameter "structured_inputs" is reserved');
  });

  it.each(["circular", "bigint"])(
    "rejects %s structured inputs before authentication or transport creation",
    async (kind) => {
      const factory = new MockWebSocketFactory();
      const credential = new TestCredential();
      const getToken = vi.spyOn(credential, "getToken");
      const create = vi.spyOn(factory, "create");
      const realtime = createClient(factory, credential).voiceAgents.realtime;
      const structuredInputs: Record<string, unknown> = {};
      structuredInputs.value = kind === "circular" ? structuredInputs : 1n;

      await expect(realtime.connect("support-agent", { structuredInputs })).rejects.toThrow(
        TypeError,
      );
      expect(getToken).not.toHaveBeenCalled();
      expect(create).not.toHaveBeenCalled();
    },
  );
});

describe("VoiceAgents handoff and system-tool protocol coverage", () => {
  const handoff = {
    event_id: "handoff-event",
    handoff_id: "handoff-1",
    edge_id: "edge-1",
    from_node_id: "$entrypoint",
    to_node_id: "accounts",
    from_model: "gpt-realtime",
    to_model: "gpt-realtime",
    tool_call_id: "handoff-call",
    node_generation: 1,
  };
  const events = [
    { ...handoff, type: "session.handoff.started" },
    {
      ...handoff,
      type: "session.handoff.completed",
      prepare_duration_ms: 20,
      duration_ms: 50,
    },
    { ...handoff, type: "session.handoff.aborted", reason: "user_interruption" },
    {
      type: "response.system_tool_arguments.delta",
      event_id: "system-delta",
      response_id: "response-1",
      item_id: "system-item",
      output_index: 0,
      call_id: "system-call",
      delta: '{"value":',
    },
    {
      type: "response.system_tool_arguments.done",
      event_id: "system-done",
      response_id: "response-1",
      item_id: "system-item",
      output_index: 0,
      call_id: "system-call",
      name: "send_dtmf",
      arguments: '{"value":"code"}',
    },
    {
      type: "input_collection.status",
      call_id: "system-call",
      collection_id: "collection-1",
      channel: "dtmf",
      status: "completed",
      value: "0012",
    },
  ] as const satisfies readonly VoiceAgentServerEvent[];

  it.each(events)("decodes $type as a known event", (event) => {
    const decoded = deserializeVoiceAgentServerEvent(JSON.stringify(event));
    expect(decoded.type).toBe(event.type);
    expect(decoded).toMatchObject(event);
  });

  it.each(["output_audio_buffer.started", "output_audio_buffer.stopped"] as const)(
    "decodes %s with its response id",
    (type) => {
      const event = { type, event_id: "audio-buffer-event", response_id: "response-1" };
      expect(deserializeVoiceAgentServerEvent(JSON.stringify(event))).toStrictEqual(event);
      expect(() =>
        deserializeVoiceAgentServerEvent(JSON.stringify({ type, event_id: event.event_id })),
      ).toThrow('required "response_id"');
    },
  );

  it.each(events.filter((event) => event.type.startsWith("session.handoff.")))(
    "delivers $type through a Realtime connection",
    async (event) => {
      const factory = new MockWebSocketFactory();
      const connection = await createClient(factory).voiceAgents.realtime.connect("agent");
      try {
        const next = connection[Symbol.asyncIterator]().next();
        factory.transport.receive(event);
        await expect(next).resolves.toMatchObject({ done: false, value: event });
      } finally {
        await connection.close();
      }
    },
  );

  it.each(events)("requires correlation fields on $type", (event) => {
    const missing = event.type.startsWith("session.handoff.") ? "handoff_id" : "call_id";
    const malformed = Object.fromEntries(Object.entries(event).filter(([key]) => key !== missing));
    expect(() => deserializeVoiceAgentServerEvent(JSON.stringify(malformed))).toThrow(
      VoiceAgentProtocolError,
    );
  });

  it.each(["constructor", "toString", "hasOwnProperty", "__proto__"])(
    "rejects inherited client-dispatch key %s",
    (type) => {
      const event = JSON.parse(JSON.stringify({ type }));
      expect(() => serializeVoiceAgentClientEvent(event)).toThrow(VoiceAgentProtocolError);
    },
  );
});

describe("AIProjectClient realtime", () => {
  for (const type of ["session.created", "session.updated"] as const) {
    it.each([0, 1_794_296_021])(
      `decodes ${type} expiration %s as Date without dropping session fields`,
      (seconds) => {
        const event = deserializeVoiceAgentServerEvent(
          JSON.stringify({
            type,
            event_id: "session-expiration-event",
            session: {
              type: "realtime",
              object: "realtime.session",
              id: "session-1",
              model: "voice-model",
              expires_at: seconds,
              future_field: { preserved: true },
            },
          }),
        );
        expect(event.type).toBe(type);
        if (event.type === "session.created" || event.type === "session.updated") {
          expect(event.session.expires_at).toBeInstanceOf(Date);
          expect(event.session.expires_at?.getTime()).toBe(seconds * 1000);
          expect(event.session).toHaveProperty("future_field", { preserved: true });
        }
      },
    );

    it(`rejects an invalid ${type} expiration timestamp`, () => {
      expect(() =>
        deserializeVoiceAgentServerEvent(
          `{"type":"${type}","event_id":"event-1","session":{"expires_at":1e309}}`,
        ),
      ).toThrow('invalid session "expires_at" timestamp');
    });
  }

  it("uses generated session serializers for discriminated settings", () => {
    const message = serializeVoiceAgentClientEvent({
      type: "session.update",
      session: {
        type: "realtime",
        output_modalities: ["text", "audio"],
        audio: {
          input: {
            turn_detection: {
              type: "azure_semantic_vad_multilingual",
              prefix_padding_ms: 200,
              silence_duration_ms: 500,
              speech_duration_ms: 100,
              end_of_utterance_detection: {
                model: "semantic_detection_v1_multilingual",
                timeout_ms: 800,
              },
            },
          },
        },
      },
    });

    const parsed = JSON.parse(message);
    assert.equal(parsed.session.audio.input.turn_detection.prefix_padding_ms, 200);
    assert.equal(parsed.session.audio.input.turn_detection.silence_duration_ms, 500);
    assert.equal(parsed.session.audio.input.turn_detection.speech_duration_ms, 100);
    assert.equal(
      parsed.session.audio.input.turn_detection.end_of_utterance_detection.timeout_ms,
      800,
    );
  });

  it("deserializes audio and rejects malformed server events", () => {
    const event = deserializeVoiceAgentServerEvent(
      JSON.stringify({
        event_id: "event-1",
        type: "response.output_audio.delta",
        response_id: "response-1",
        item_id: "item-1",
        output_index: 0,
        content_index: 0,
        delta: "AQID",
      }),
    );

    assert.equal(event.type, "response.output_audio.delta");
    if (event.type === "response.output_audio.delta") {
      assert.deepEqual(event.delta, new Uint8Array([1, 2, 3]));
    }

    const responseDone = deserializeVoiceAgentServerEvent(
      JSON.stringify({
        event_id: "event-2",
        type: "response.done",
        response: {
          id: "response-1",
          object: "realtime.response",
          status: "completed",
          conversation_id: "conversation-1",
          output_modalities: ["audio"],
          audio: {
            output: {
              voice: "en-US-AvaNeural",
              voice_type: "azure-standard",
              voice_locale: "en-US",
              format: { type: "audio/pcm", rate: 24000 },
            },
          },
          output: [],
        },
      }),
    );
    assert.equal(responseDone.type, "response.done");
    if (responseDone.type === "response.done") {
      assert.equal(responseDone.response.conversation_id, "conversation-1");
      assert.deepEqual(responseDone.response.output_modalities, ["audio"]);
      assert.equal(responseDone.response.audio?.output?.voice_type, "azure-standard");
      assert.deepEqual(responseDone.response.audio?.output?.format, {
        type: "audio/pcm",
        rate: 24000,
      });
    }

    expect(() => deserializeVoiceAgentServerEvent("not-json")).toThrow(VoiceAgentProtocolError);
  });

  it("serializes and deserializes the WebRTC call-signaling events", () => {
    const offer = serializeVoiceAgentClientEvent({
      type: "rtc.call.sdp.create",
      sdp_offer: "v=0 offer",
      session: {
        type: "realtime",
        audio: {
          input: {
            turn_detection: {
              type: "azure_semantic_vad_multilingual",
              prefix_padding_ms: 200,
              silence_duration_ms: 500,
              speech_duration_ms: 100,
              end_of_utterance_detection: {
                model: "semantic_detection_v1_multilingual",
                timeout_ms: 800,
              },
            },
          },
        },
      },
    });
    const parsedOffer = JSON.parse(offer);
    assert.equal(parsedOffer.type, "rtc.call.sdp.create");
    assert.equal(parsedOffer.sdp_offer, "v=0 offer");
    // The `session` field shares the same discriminated-union settings as `session.update`, and
    // protocol.ts special-cases `rtc.call.sdp.create` to run it through the same normalization.
    assert.equal(parsedOffer.session.audio.input.turn_detection.prefix_padding_ms, 200);
    assert.equal(
      parsedOffer.session.audio.input.turn_detection.end_of_utterance_detection.timeout_ms,
      800,
    );

    const sdpCreated = deserializeVoiceAgentServerEvent(
      JSON.stringify({
        type: "rtc.call.sdp.created",
        event_id: "rtc-event-1",
        rtc_call_id: "call-1",
        sdp_answer: "v=0 answer",
      }),
    );
    assert.equal(sdpCreated.type, "rtc.call.sdp.created");
    if (sdpCreated.type === "rtc.call.sdp.created") {
      assert.equal(sdpCreated.rtc_call_id, "call-1");
      assert.equal(sdpCreated.sdp_answer, "v=0 answer");
    }
    expect(() =>
      deserializeVoiceAgentServerEvent(
        JSON.stringify({ type: "rtc.call.sdp.created", event_id: "rtc-event-1" }),
      ),
    ).toThrow('required "rtc_call_id"');

    // SDP errors can omit event_id, just like input-collection outcomes.
    const rtcError = deserializeVoiceAgentServerEvent(
      JSON.stringify({
        type: "rtc.call.error",
        operation: "rtc.call.sdp.create",
        rtc_call_id: "call-1",
        error: { type: "invalid_request_error", code: "invalid_sdp", message: "Malformed offer." },
      }),
    );
    assert.equal(rtcError.type, "rtc.call.error");
    if (rtcError.type === "rtc.call.error") {
      assert.equal(rtcError.event_id, undefined);
      assert.equal(rtcError.operation, "rtc.call.sdp.create");
      assert.equal(rtcError.rtc_call_id, "call-1");
      assert.deepEqual(rtcError.error, {
        type: "invalid_request_error",
        code: "invalid_sdp",
        message: "Malformed offer.",
      });
    }
    // The generated deserializer dereferences the nested `error` object unconditionally (the same
    // pattern used by the plain `error` event's deserializer), so an entirely absent `error` key
    // throws before the friendlier `VoiceAgentProtocolError` required-field check ever runs.
    expect(() =>
      deserializeVoiceAgentServerEvent(JSON.stringify({ type: "rtc.call.error" })),
    ).toThrow();
  });

  it.each(["future.event", "unknown", "constructor", "toString", "__proto__"])(
    "preserves the complete unknown %s event without known-schema validation",
    (type) => {
      const rawEvent = {
        type,
        delta: "AQID",
        nested: { enabled: true, values: [null, 42, "text", { type: "session.created" }] },
        session: { audio: null, future_setting: ["unmodified"] },
        eventType: "a payload field",
        rawEvent: { type: "another payload field" },
      };
      const json = JSON.stringify(rawEvent);
      for (const data of [json, new TextEncoder().encode(json).buffer]) {
        const event = deserializeVoiceAgentServerEvent(data);
        expect(event).toEqual({ type: "unknown", eventType: type, rawEvent });
        if (event.type === "unknown") {
          expectTypeOf(event).toEqualTypeOf<VoiceAgentUnknownEvent>();
          expect(event.rawEvent).not.toHaveProperty("event_id");
          expect(event.rawEvent["delta"]).toBe("AQID");
        }
      }

      expect(deserializeVoiceAgentServerEvent(JSON.stringify({ type, event_id: null }))).toEqual({
        type: "unknown",
        eventType: type,
        rawEvent: { type, event_id: null },
      });
    },
  );

  it.each([
    ["not-json", "invalid JSON"],
    ["null", "without a type discriminator"],
    ["[]", "without a type discriminator"],
    ['"future.event"', "without a type discriminator"],
    ["{}", "without a type discriminator"],
    ['{"type":null}', "invalid event type discriminator"],
    ['{"type":42}', "invalid event type discriminator"],
    ['{"type":{}}', "invalid event type discriminator"],
    ['{"type":"response.output_text.delta"}', 'required "event_id"'],
    ['{"type":"response.output_text.delta","event_id":"text-1"}', 'required "delta"'],
  ])("retains protocol failures for %s", async (data, message) => {
    expect(() => deserializeVoiceAgentServerEvent(data)).toThrow(VoiceAgentProtocolError);
    expect(() => deserializeVoiceAgentServerEvent(data)).toThrow(message);

    const factory = new MockWebSocketFactory();
    const connection = await createClient(factory).voiceAgents.realtime.connect("agent");
    const next = connection[Symbol.asyncIterator]().next();
    factory.transport.receiveRaw(data);
    await expect(next).rejects.toThrow(VoiceAgentProtocolError);
    await expect(connection.closed).resolves.toMatchObject({ code: 1002, wasClean: false });
    expect(connection.state).toBe("disconnected");
  });

  it("does not reinterpret a malformed known event as an unknown event", async () => {
    const factory = new MockWebSocketFactory();
    const connection = await createClient(factory).voiceAgents.realtime.connect("agent");
    const next = connection[Symbol.asyncIterator]().next();
    factory.transport.receive({ type: "session.created", event_id: "session-1" });
    await expect(next).rejects.toBeInstanceOf(VoiceAgentProtocolError);
    await expect(connection.closed).resolves.toMatchObject({ code: 1002, wasClean: false });
  });

  it.each(["session.created", "session.updated"])(
    "still normalizes known %s session settings",
    (type) => {
      const event = deserializeVoiceAgentServerEvent(
        JSON.stringify({
          type,
          event_id: "session-1",
          session: {
            type: "realtime",
            audio: {
              input: {
                turn_detection: {
                  type: "azure_semantic_vad",
                  prefix_padding_ms: 200,
                  end_of_utterance_detection: {
                    model: "semantic_detection_v1",
                    timeout_ms: 800,
                    extra: "not in known schema",
                  },
                },
              },
            },
          },
        }),
      );
      assert.ok(event.type === "session.created" || event.type === "session.updated");
      expect(event.session.audio?.input?.turn_detection).toMatchObject({
        type: "azure_semantic_vad",
        prefix_padding_ms: 200,
        end_of_utterance_detection: { model: "semantic_detection_v1", timeout_ms: 800 },
      });
      expect(event.session.audio?.input?.turn_detection).not.toHaveProperty(
        "end_of_utterance_detection.extra",
      );
    },
  );

  it.each(["session.created", "session.updated"])(
    "normalizes handoff node descriptions in %s",
    (type) => {
      const handoff = {
        pipeline_family: "realtime",
        active_node_id: "$entrypoint",
        node_generation: 0,
        transfer_count: 0,
        attempt_count: 0,
        available_edge_ids: ["accounts-edge"],
        transfer_tool: null,
        nodes: [
          { id: "$entrypoint", description: "Welcome callers.", implicit: true },
          { id: "accounts", description: "Handle account questions.", implicit: false },
        ],
        edges: [
          {
            id: "accounts-edge",
            source: "$entrypoint",
            target: "accounts",
            cancel_on_interruption: false,
            delay_ms: 0,
            target_response: "none",
          },
        ],
      };
      const event = deserializeVoiceAgentServerEvent(
        JSON.stringify({
          type,
          event_id: "session-handoff",
          session: {
            type: "realtime",
            object: "realtime.session",
            id: "session-1",
            model: "gpt-realtime",
            handoff,
          },
        }),
      );
      assert.ok(event.type === "session.created" || event.type === "session.updated");
      expect(event.session.handoff).toEqual({
        ...handoff,
        nodes: [
          { id: "$entrypoint", display_description: "Welcome callers.", implicit: true },
          { id: "accounts", display_description: "Handle account questions.", implicit: false },
        ],
      });
    },
  );

  it("preserves known-event narrowing in the public realtime event union", () => {
    expectTypeOf<VoiceAgentConnection>().toExtend<AsyncIterable<VoiceAgentRealtimeEvent>>();
    const checkEvent = (event: VoiceAgentRealtimeEvent): void => {
      switch (event.type) {
        case "unknown":
          expectTypeOf(event).toEqualTypeOf<VoiceAgentUnknownEvent>();
          expectTypeOf(event.eventType).toEqualTypeOf<string>();
          break;
        case "response.output_text.delta":
          expectTypeOf(event).toEqualTypeOf<RealtimeServerEventResponseTextDelta>();
          expectTypeOf(event.delta).toEqualTypeOf<string>();
          break;
        case "response.output_audio.delta":
          expectTypeOf(event).toEqualTypeOf<RealtimeServerEventResponseAudioDelta>();
          expectTypeOf(event.delta).toEqualTypeOf<Uint8Array>();
          break;
      }
      if (event.type !== "unknown") {
        expectTypeOf(event).toEqualTypeOf<VoiceAgentServerEvent>();
      }
    };
    checkEvent(deserializeVoiceAgentServerEvent('{"type":"future.event"}'));
  });

  it.each([true, false])(
    "keeps event order and the connection open (unknown first: %s)",
    async (unknownFirst) => {
      const factory = new MockWebSocketFactory();
      const states: VoiceAgentConnectionState[] = [];
      const connection = await createClient(factory).voiceAgents.realtime.connect("agent", {
        onConnectionStateChange: (state) => states.push(state),
      });
      const closed = vi.fn();
      void connection.closed.then(closed);
      const close = vi.spyOn(factory.transport, "close");
      const iterator = connection[Symbol.asyncIterator]();
      const text = {
        type: "response.output_text.delta",
        event_id: "text-1",
        response_id: "response-1",
        item_id: "item-1",
        output_index: 0,
        content_index: 0,
        delta: "Hello",
      };
      const rawEvent = { type: "future.event", data: [null, { value: 1 }] };
      const audio = {
        ...text,
        type: "response.output_audio.delta",
        event_id: "audio-1",
        delta: "AQID",
      };
      const incoming = unknownFirst ? [rawEvent, text, audio] : [text, rawEvent, audio];
      const expected = {
        unknown: { type: "unknown", eventType: "future.event", rawEvent },
        audio: { ...audio, delta: new Uint8Array([1, 2, 3]) },
      };
      const next = iterator.next();
      for (const event of incoming) {
        factory.transport.receive(event);
      }
      const received = [await next, await iterator.next(), await iterator.next()];
      expect(received.map((result) => result.value)).toEqual(
        unknownFirst
          ? [expected.unknown, text, expected.audio]
          : [text, expected.unknown, expected.audio],
      );
      expect(connection.state).toBe("connected");
      expect(states).toEqual(["connecting", "connected"]);
      expect(closed).not.toHaveBeenCalled();
      expect(close).not.toHaveBeenCalled();

      await connection.sendText("Continue", { createResponse: false });
      expect(JSON.parse(factory.transport.sentMessages[0]).item.content[0].text).toBe("Continue");
      expect(closed).not.toHaveBeenCalled();

      await connection.close();
      expect(closed).toHaveBeenCalledOnce();
      await expect(connection.closed).resolves.toMatchObject({ code: 1000, wasClean: true });
      expect((await iterator.next()).done).toBe(true);
    },
  );

  it("keeps service errors and unsupported outbound events distinct from the fallback", async () => {
    const factory = new MockWebSocketFactory();
    const connection = await createClient(factory).voiceAgents.realtime.connect("agent");
    const iterator = connection[Symbol.asyncIterator]();
    const serviceError = {
      type: "error",
      event_id: "error-1",
      error: { type: "invalid_request_error", code: "invalid_value", message: "Invalid input." },
    };
    factory.transport.receive(serviceError);
    expect((await iterator.next()).value).toMatchObject(serviceError);
    expect(connection.state).toBe("connected");

    await expect(
      // @ts-expect-error Verify the runtime guard for callers without TypeScript.
      connection.sendEvent({ type: "future.event" }),
    ).rejects.toThrow("Unsupported client event type: future.event");
    expect(factory.transport.sentMessages).toHaveLength(0);
    expect(connection.state).toBe("connected");
    await connection.close();
  });

  it("inherits project connection options for the GA realtime client", async () => {
    const factory = new MockWebSocketFactory();
    const credential = new TestCredential();
    const client = new AIProjectClient("https://unused.example", credential, {
      endpoint: "https://example.services.ai.azure.com/api/projects/shared-project",
      apiVersion: "v1" as KnownApiVersions,
      credentials: { scopes: ["https://example.test/.default"] },
      userAgentOptions: { userAgentPrefix: "custom-prefix" },
      realtimeOptions: { webSocketFactory: factory },
    });

    assert.ok(client.agents);
    assert.ok(client.voiceAgents.conversations);
    assert.notProperty(client.beta.voiceAgents, "conversations");

    const connection = await client.voiceAgents.realtime.connect("support-agent");
    const connectOptions = factory.transport.connectOptions;
    assert.ok(connectOptions);
    const url = new URL(connectOptions.url);
    assert.equal(
      url.pathname,
      "/api/projects/shared-project/agents/support-agent/endpoint/protocols/voice",
    );
    assert.equal(url.searchParams.get("api-version"), "v1");
    assert.deepEqual(credential.requestedScopes, ["https://example.test/.default"]);
    assert.equal(url.searchParams.get("x-ms-client-sdk"), `azsdk-js-ai-projects/${SDK_VERSION}`);
    assert.equal(connectOptions.headers["x-ms-client-sdk"], `azsdk-js-ai-projects/${SDK_VERSION}`);
    assert.equal(
      connectOptions.headers["user-agent"],
      `custom-prefix azsdk-js-ai-projects/${SDK_VERSION}`,
    );

    await connection.close();
  });

  it("builds the authenticated upgrade request and reports states", async () => {
    const factory = new MockWebSocketFactory();
    const states: VoiceAgentConnectionState[] = [];
    const connection = await createClient(factory).voiceAgents.realtime.connect("support-agent", {
      agentSessionId: "session-1",
      store: false,
      agentVersionOverride: "2",
      structuredInputs: { customer: "Ada" },
      onConnectionStateChange: (state) => states.push(state),
    });

    const connectOptions = factory.transport.connectOptions;
    assert.ok(connectOptions);
    const url = new URL(connectOptions.url);
    assert.equal(url.searchParams.get("agent_session_id"), "session-1");
    assert.equal(url.searchParams.get("store"), "false");
    assert.equal(url.searchParams.get("agent_version_override"), "2");
    assert.equal(url.searchParams.has("x-agent-version-override"), false);
    assert.deepEqual(connectOptions.protocols, ["realtime"]);
    assert.equal(connectOptions.headers.authorization, "Bearer test-token");
    assert.equal(connectOptions.headers["foundry-features"], undefined);
    expectStructuredInputs(connectOptions, '{"customer":"Ada"}');
    assert.equal(url.searchParams.get("x-ms-client-sdk"), `azsdk-js-ai-projects/${SDK_VERSION}`);
    assert.equal(connectOptions.headers["x-ms-client-sdk"], `azsdk-js-ai-projects/${SDK_VERSION}`);
    assert.equal(connectOptions.headers["user-agent"], `azsdk-js-ai-projects/${SDK_VERSION}`);
    assert.deepEqual(states, [
      KnownVoiceAgentConnectionState.Connecting,
      KnownVoiceAgentConnectionState.Connected,
    ]);

    await connection.close();
    assert.equal((await connection.closed).code, 1000);
    assert.equal(connection.state, KnownVoiceAgentConnectionState.Disconnected);
  });

  it.each([
    [undefined, null],
    ["websocket", "websocket"],
    ["webrtc", "webrtc"],
  ] as const)(
    "sets the connect-time transport query parameter (transport: %s)",
    async (transport, expectedQueryValue) => {
      const factory = new MockWebSocketFactory();
      const connection = await createClient(factory).voiceAgents.realtime.connect(
        "support-agent",
        transport === undefined ? {} : { transport },
      );

      const connectOptions = factory.transport.connectOptions;
      assert.ok(connectOptions);
      const url = new URL(connectOptions.url);
      assert.equal(url.searchParams.get("transport"), expectedQueryValue);

      await connection.close();
    },
  );

  it("sends text, audio, session settings, and tool outputs", async () => {
    const factory = new MockWebSocketFactory();
    const connection = await createClient(factory).voiceAgents.realtime.connect("support-agent");

    await connection.configureSession({
      type: "realtime",
      output_modalities: ["text", "audio"],
    });
    await connection.sendText("Hello");
    await connection.sendAudio(new Uint8Array([1, 2, 3]));
    await connection.commitAudio();
    await connection.sendToolOutput("call-1", '{"temperature":72}');

    const messages = factory.transport.sentMessages.map((message) => JSON.parse(message));
    assert.deepEqual(
      messages.map((message) => message.type),
      [
        "session.update",
        "conversation.item.create",
        "response.create",
        "input_audio_buffer.append",
        "input_audio_buffer.commit",
        "conversation.item.create",
        "response.create",
      ],
    );
    assert.equal(messages[1].item.content[0].text, "Hello");
    assert.equal(messages[3].audio, "AQID");
    assert.equal(messages[5].item.call_id, "call-1");

    await connection.close();
  });

  it("streams events and surfaces protocol and transport failures", async () => {
    const streamFactory = new MockWebSocketFactory();
    const connection =
      await createClient(streamFactory).voiceAgents.realtime.connect("support-agent");
    const iterator = connection[Symbol.asyncIterator]();

    streamFactory.transport.receive({
      event_id: "text-1",
      type: "response.output_text.delta",
      response_id: "response-1",
      item_id: "item-1",
      output_index: 0,
      content_index: 0,
      delta: "Hello",
    });
    assert.equal((await iterator.next()).value?.type, "response.output_text.delta");
    await connection.close();
    assert.equal((await iterator.next()).done, true);

    const protocolFactory = new MockWebSocketFactory();
    const protocolConnection =
      await createClient(protocolFactory).voiceAgents.realtime.connect("support-agent");
    const protocolRead = protocolConnection[Symbol.asyncIterator]().next();
    protocolFactory.transport.receiveRaw("not-json");
    await expect(protocolRead).rejects.toBeInstanceOf(VoiceAgentProtocolError);
    assert.equal((await protocolConnection.closed).code, 1002);

    const closeFactory = new MockWebSocketFactory();
    const closeConnection =
      await createClient(closeFactory).voiceAgents.realtime.connect("support-agent");
    const closeRead = closeConnection[Symbol.asyncIterator]().next();
    closeFactory.transport.disconnect(1011, "service failure");
    await expect(closeRead).rejects.toBeInstanceOf(VoiceAgentConnectionError);
    assert.equal((await closeConnection.closed).wasClean, false);
  });

  it.each([
    { closeCode: 1000, rejects: false },
    { closeCode: 1011, rejects: false },
    { closeCode: 1000, rejects: true },
    { closeCode: 1011, rejects: true },
  ])(
    "rejects connect when the transport closes with $closeCode during startup (transport rejects: $rejects)",
    async ({ closeCode, rejects }) => {
      const factory = new MockWebSocketFactory();
      vi.spyOn(factory.transport, "connect").mockImplementationOnce(async () => {
        factory.transport.handlers?.onClose(closeCode, "closed during startup", true);
        if (rejects) throw new Error("transport rejected after closing");
      });
      const onConnectionStateChange = vi.fn();

      await expect(
        createClient(factory).voiceAgents.realtime.connect("support-agent", {
          onConnectionStateChange,
        }),
      ).rejects.toMatchObject({ code: "connectionClosed", closeCode });
      expect(onConnectionStateChange.mock.calls).toEqual([
        ["connecting", "disconnected"],
        ["disconnected", "connecting"],
      ]);
    },
  );

  it("keeps a rejected handshake without a close notification classified as connectionFailed", async () => {
    const factory = new MockWebSocketFactory();
    const cause = new Error("handshake failed");
    vi.spyOn(factory.transport, "connect").mockImplementationOnce(async () => {
      factory.transport.handlers?.onError(cause);
      throw cause;
    });

    await expect(
      createClient(factory).voiceAgents.realtime.connect("support-agent"),
    ).rejects.toMatchObject({ code: "connectionFailed", cause, closeCode: undefined });
  });

  it("reports explicit cancellation when the transport closes and rejects during startup", async () => {
    const controller = new AbortController();
    const factory = new MockWebSocketFactory();
    vi.spyOn(factory.transport, "connect").mockImplementationOnce(async () => {
      controller.abort();
      factory.transport.handlers?.onClose(1011, "closed during startup", false);
      throw new Error("transport rejected after cancellation");
    });

    await expect(
      createClient(factory).voiceAgents.realtime.connect("support-agent", {
        abortSignal: controller.signal,
      }),
    ).rejects.toMatchObject({ code: "operationCancelled", closeCode: undefined });
  });

  it("closes a custom transport only once when it reports closure synchronously", async () => {
    const factory = new MockWebSocketFactory();
    const closeTransport = vi.spyOn(factory.transport, "close");
    const connection = await createClient(factory).voiceAgents.realtime.connect("support-agent");

    await Promise.all([connection.close(), connection.dispose()]);

    expect(closeTransport).toHaveBeenCalledOnce();
    await expect(connection.closed).resolves.toMatchObject({ code: 1000, wasClean: true });
  });

  it("honors a pre-cancelled connection attempt", async () => {
    const controller = new AbortController();
    controller.abort();

    await expect(
      createClient(new MockWebSocketFactory()).voiceAgents.realtime.connect("support-agent", {
        abortSignal: controller.signal,
      }),
    ).rejects.toMatchObject({ code: "operationCancelled" });
  });
});
