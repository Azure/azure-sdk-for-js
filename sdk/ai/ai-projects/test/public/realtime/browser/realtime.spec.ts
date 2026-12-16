// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AccessToken, GetTokenOptions, TokenCredential } from "@azure/core-auth";
import { AIProjectClient, VoiceAgentProtocolError } from "@azure/ai-projects";
import { SDK_VERSION } from "$internal/constants.js";
import { addHeadersToUrl } from "$internal/webSocketTransport.js";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

class BrowserTestCredential implements TokenCredential {
  public async getToken(
    _scopes: string | string[],
    _options?: GetTokenOptions,
  ): Promise<AccessToken> {
    return { token: "browser-test-token", expiresOnTimestamp: Date.now() + 60_000 };
  }
}

class MockBrowserWebSocket extends EventTarget {
  public static readonly CONNECTING = 0;
  public static readonly OPEN = 1;
  public static readonly CLOSING = 2;
  public static readonly CLOSED = 3;
  public static readonly instances: MockBrowserWebSocket[] = [];
  public static closeOnOpen?: { code: number; message?: Blob };
  public static suppressCloseEvent = false;

  public readonly url: string;
  public readonly protocols: string | string[] | undefined;
  public readonly sentMessages: string[] = [];
  public binaryType: BinaryType = "blob";
  public readyState = MockBrowserWebSocket.CONNECTING;

  public constructor(url: string | URL, protocols?: string | string[]) {
    super();
    this.url = String(url);
    this.protocols = protocols;
    MockBrowserWebSocket.instances.push(this);
    queueMicrotask(() => {
      if (this.readyState === MockBrowserWebSocket.CONNECTING) {
        this.readyState = MockBrowserWebSocket.OPEN;
        this.dispatchEvent(new Event("open"));
        const closeOnOpen = MockBrowserWebSocket.closeOnOpen;
        if (closeOnOpen) {
          if (closeOnOpen.message) this.receive(closeOnOpen.message);
          this.readyState = MockBrowserWebSocket.CLOSED;
          this.dispatchEvent(new CloseEvent("close", { code: closeOnOpen.code, wasClean: true }));
        }
      }
    });
  }

  public send(data: string | ArrayBufferLike | Blob | ArrayBufferView): void {
    this.sentMessages.push(String(data));
  }

  public close(code = 1000, reason = ""): void {
    if (this.readyState === MockBrowserWebSocket.CLOSED) {
      return;
    }
    this.readyState = MockBrowserWebSocket.CLOSING;
    if (MockBrowserWebSocket.suppressCloseEvent) {
      return;
    }
    queueMicrotask(() => {
      this.readyState = MockBrowserWebSocket.CLOSED;
      this.dispatchEvent(new CloseEvent("close", { code, reason, wasClean: code === 1000 }));
    });
  }

  public receive(data: string | ArrayBuffer | Blob): void {
    this.dispatchEvent(new MessageEvent("message", { data }));
  }
}

describe("AIProjectClient browser realtime", () => {
  beforeEach(() => {
    MockBrowserWebSocket.instances.length = 0;
    MockBrowserWebSocket.closeOnOpen = undefined;
    MockBrowserWebSocket.suppressCloseEvent = false;
    vi.stubGlobal("WebSocket", MockBrowserWebSocket);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("sends bearer auth as a WebSocket subprotocol and supported connection query parameters", async () => {
    const connection = await createClient().voiceAgents.realtime.connect("browser-agent", {
      agentSessionId: "session-1",
      store: false,
      structuredInputs: { customer: "Ada" },
    });
    const socket = getSocket();
    const url = new URL(socket.url);

    expect(url.protocol).toBe("wss:");
    expect(url.pathname).toBe(
      "/api/projects/browser-project/agents/browser-agent/endpoint/protocols/voice",
    );
    expect(url.searchParams.get("api-version")).toBe("v1");
    expect(url.searchParams.get("agent_session_id")).toBe("session-1");
    expect(url.searchParams.get("store")).toBe("false");
    expect(url.searchParams.has("authorization")).toBe(false);
    expect(url.searchParams.getAll("x-ms-client-sdk")).toEqual([
      `azsdk-js-ai-projects/${SDK_VERSION}`,
    ]);
    expect(url.searchParams.has("foundry_features")).toBe(false);
    expect(url.searchParams.get("client-request-id")).toBeTruthy();
    expect(url.searchParams.getAll("structured_inputs")).toEqual([
      JSON.stringify({ customer: "Ada" }),
    ]);
    expect(url.searchParams.has("h-x-ms-voice-structured-inputs")).toBe(false);
    expect(url.searchParams.has("structured_input")).toBe(false);
    expect(url.searchParams.has("user-agent")).toBe(false);
    expect(url.searchParams.has("h-user-agent")).toBe(false);
    expect(url.searchParams.has("h-x-ms-client-sdk")).toBe(false);
    expect(socket.protocols).toEqual(["realtime", "authorization.bearer.browser-test-token"]);

    await connection.close();
  });

  it("maps only supported headers, case-insensitively, without generic header forwarding", () => {
    const structuredInputs = JSON.stringify({ customer: "Ada & Bob" });
    const url = new URL(
      addHeadersToUrl("wss://example.test/voice?api-version=v1&x-ms-client-sdk=sdk-version", {
        Authorization: "Bearer browser-test-token",
        "Foundry-Features": "VoiceAgents=V1Preview",
        "X-MS-Client-Request-ID": "request-1",
        "X-MS-Voice-Structured-Inputs": structuredInputs,
        "User-Agent": "custom-prefix sdk-version",
        "X-MS-Client-SDK": "sdk-version",
        "X-Custom-Header": "custom-value",
        Accept: "application/json",
      }),
    );

    expect(Object.fromEntries(url.searchParams)).toEqual({
      "api-version": "v1",
      "x-ms-client-sdk": "sdk-version",
      foundry_features: "VoiceAgents=V1Preview",
      "client-request-id": "request-1",
      structured_inputs: structuredInputs,
    });
  });

  it("preserves custom connection query parameters alongside browser authentication", async () => {
    const connection = await createClient().voiceAgents.realtime.connect("browser-agent", {
      query: { custom: "value + /?&=#", enabled: false, count: 0, omitted: undefined },
      structuredInputs: { customer: "Ada" },
      store: false,
    });
    try {
      const socket = getSocket();
      const url = new URL(socket.url);
      expect(url.searchParams.getAll("custom")).toEqual(["value + /?&=#"]);
      expect(url.searchParams.get("enabled")).toBe("false");
      expect(url.searchParams.get("count")).toBe("0");
      expect(url.searchParams.has("omitted")).toBe(false);
      expect(url.searchParams.get("store")).toBe("false");
      expect(url.searchParams.getAll("structured_inputs")).toEqual(['{"customer":"Ada"}']);
      expect(url.searchParams.has("structured_input")).toBe(false);
      expect(url.searchParams.has("foundry_features")).toBe(false);
      expect(url.searchParams.has("authorization")).toBe(false);
      expect(socket.protocols).toEqual(["realtime", "authorization.bearer.browser-test-token"]);
    } finally {
      await connection.close();
    }
  });

  it("maps explicit Realtime preview opt-in to one browser query parameter", async () => {
    const connection = await createClient().voiceAgents.realtime.connect("preview-agent", {
      foundryFeatures: "VoiceAgents=V1Preview",
    });
    try {
      const url = new URL(getSocket().url);
      expect(url.searchParams.getAll("foundry_features")).toEqual(["VoiceAgents=V1Preview"]);
      expect(url.searchParams.has("authorization")).toBe(false);
    } finally {
      await connection.close();
    }
  });

  it("snapshots structured inputs before loading the browser transport and acquiring a token", async () => {
    const structuredInputs = { customer: { name: "Ada" } };
    const options = { structuredInputs };
    const pendingConnection = createClient().voiceAgents.realtime.connect("browser-agent", options);
    structuredInputs.customer.name = "changed";
    options.structuredInputs = { customer: { name: "replacement" } };

    const connection = await pendingConnection;
    try {
      const url = new URL(getSocket().url);
      expect(url.searchParams.getAll("structured_inputs")).toEqual(['{"customer":{"name":"Ada"}}']);
      expect(url.searchParams.has("structured_input")).toBe(false);
    } finally {
      await connection.close();
    }
  });

  it.each(["structured_input", "STRUCTURED_INPUT", "structured_inputs", "STRUCTURED_INPUTS"])(
    "rejects reserved browser query parameter %s before creating a WebSocket",
    async (name) => {
      await expect(
        createClient().voiceAgents.realtime.connect("browser-agent", {
          structuredInputs: { customer: "Ada" },
          query: { [name]: '{"customer":"Mallory"}' },
        }),
      ).rejects.toThrow(TypeError);
      expect(MockBrowserWebSocket.instances).toHaveLength(0);
    },
  );

  it("replaces existing preview parameters using standard URL encoding", () => {
    const urlWithHeaders = addHeadersToUrl(
      "wss://example.test/voice?foundry_features=old&foundry_features=duplicate",
      { "foundry-features": "VoiceAgents=V1Preview" },
    );

    expect(urlWithHeaders).toBe(
      "wss://example.test/voice?foundry_features=VoiceAgents%3DV1Preview",
    );
    expect(new URL(urlWithHeaders).searchParams.getAll("foundry_features")).toEqual([
      "VoiceAgents=V1Preview",
    ]);
  });

  it("keeps only the SDK query parameter when a custom userAgentPrefix is configured", async () => {
    const connection =
      await createClient("custom-prefix").voiceAgents.realtime.connect("browser-agent");
    const url = new URL(getSocket().url);

    expect(url.searchParams.getAll("x-ms-client-sdk")).toEqual([
      `azsdk-js-ai-projects/${SDK_VERSION}`,
    ]);
    expect(url.searchParams.has("user-agent")).toBe(false);
    expect(url.searchParams.has("h-user-agent")).toBe(false);
    expect(url.searchParams.has("h-x-ms-client-sdk")).toBe(false);

    await connection.close();
  });

  it("sends client events and deserializes Blob server events", async () => {
    const connection = await createClient().voiceAgents.realtime.connect("browser-agent");
    const socket = getSocket();
    const iterator = connection[Symbol.asyncIterator]();

    await connection.sendText("Hello from a browser");
    expect(socket.sentMessages.map((message) => JSON.parse(message).type)).toEqual([
      "conversation.item.create",
      "response.create",
    ]);

    socket.receive(
      new Blob([
        JSON.stringify({
          event_id: "text-1",
          type: "response.output_text.delta",
          response_id: "response-1",
          item_id: "item-1",
          output_index: 0,
          content_index: 0,
          delta: "Hello",
        }),
      ]),
    );

    const event = await iterator.next();
    expect(event.value?.type).toBe("response.output_text.delta");
    if (event.value?.type === "response.output_text.delta") {
      expect(event.value.delta).toBe("Hello");
    }

    await connection.close();
    expect((await iterator.next()).done).toBe(true);
  });

  it("fails the iterator on malformed server data", async () => {
    const connection = await createClient().voiceAgents.realtime.connect("browser-agent");
    const nextEvent = connection[Symbol.asyncIterator]().next();

    getSocket().receive("not-json");

    await expect(nextEvent).rejects.toBeInstanceOf(VoiceAgentProtocolError);
    await expect(connection.closed).resolves.toMatchObject({ code: 1002, wasClean: false });
  });

  it.each([true, false])(
    "preserves unknown Blob events and continues receiving and sending (unknown first: %s)",
    async (unknownFirst) => {
      const connection = await createClient().voiceAgents.realtime.connect("browser-agent");
      const socket = getSocket();
      const iterator = connection[Symbol.asyncIterator]();
      const closed = vi.fn();
      void connection.closed.then(closed);
      const close = vi.spyOn(socket, "close");
      const text = {
        event_id: "text-1",
        type: "response.output_text.delta",
        response_id: "response-1",
        item_id: "item-1",
        output_index: 0,
        content_index: 0,
        delta: "Hello",
      };
      const rawEvent = { type: "unknown", payload: { values: [null, true, 42] } };
      const audio = {
        ...text,
        event_id: "audio-1",
        type: "response.output_audio.delta",
        delta: "AQID",
      };
      const incoming = unknownFirst ? [rawEvent, text, audio] : [text, rawEvent, audio];
      for (const event of incoming) {
        socket.receive(new Blob([JSON.stringify(event)]));
      }
      const unknownEvent = { type: "unknown", eventType: "unknown", rawEvent };
      const audioEvent = { ...audio, delta: new Uint8Array([1, 2, 3]) };
      const received = [await iterator.next(), await iterator.next(), await iterator.next()];
      expect(received.map((result) => result.value)).toEqual(
        unknownFirst ? [unknownEvent, text, audioEvent] : [text, unknownEvent, audioEvent],
      );
      expect(connection.state).toBe("connected");
      expect(socket.readyState).toBe(MockBrowserWebSocket.OPEN);
      expect(close).not.toHaveBeenCalled();
      expect(closed).not.toHaveBeenCalled();

      await connection.sendText("Continue", { createResponse: false });
      expect(JSON.parse(socket.sentMessages[0]).item.content[0].text).toBe("Continue");
      expect(closed).not.toHaveBeenCalled();
      await connection.close();
      await expect(connection.closed).resolves.toMatchObject({ code: 1000, wasClean: true });
      expect(closed).toHaveBeenCalledOnce();
      expect((await iterator.next()).done).toBe(true);
    },
  );

  it("rejects connect if the browser socket closes before startup completes", async () => {
    MockBrowserWebSocket.closeOnOpen = { code: 1000 };

    await expect(
      createClient().voiceAgents.realtime.connect("browser-agent"),
    ).rejects.toMatchObject({ code: "connectionClosed", closeCode: 1000 });
  });

  it("rejects connect on browser close without waiting for a queued startup message", async () => {
    const message = new Blob(['{"type":"future.event"}']);
    const data = await message.arrayBuffer();
    let releaseMessage!: (value: ArrayBuffer) => void;
    const pendingMessage = new Promise<ArrayBuffer>((resolve) => {
      releaseMessage = resolve;
    });
    const decode = vi.spyOn(message, "arrayBuffer").mockReturnValue(pendingMessage);
    MockBrowserWebSocket.closeOnOpen = { code: 1011, message };

    try {
      await expect(
        createClient().voiceAgents.realtime.connect("browser-agent"),
      ).rejects.toMatchObject({ code: "connectionClosed", closeCode: 1011 });
      expect(decode).toHaveBeenCalledOnce();
    } finally {
      releaseMessage(data);
    }
  }, 5_000);

  it("finishes closing when the browser socket does not emit close", async () => {
    vi.useFakeTimers();
    const connection = await createClient().voiceAgents.realtime.connect("browser-agent");
    MockBrowserWebSocket.suppressCloseEvent = true;

    const closePromise = connection.close();
    await vi.advanceTimersByTimeAsync(5_000);

    await expect(closePromise).resolves.toBeUndefined();
    expect(connection.state).toBe("disconnected");
  });

  it("fails the iterator when the service closes with an error code after a clean handshake", async () => {
    const connection = await createClient().voiceAgents.realtime.connect("browser-agent");
    const nextEvent = connection[Symbol.asyncIterator]().next();
    const socket = getSocket();

    // Browsers report wasClean: true for any completed close handshake, including error codes.
    socket.readyState = MockBrowserWebSocket.CLOSED;
    socket.dispatchEvent(
      new CloseEvent("close", { code: 1011, reason: "service failure", wasClean: true }),
    );

    await expect(nextEvent).rejects.toMatchObject({ code: "connectionClosed" });
    await expect(connection.closed).resolves.toMatchObject({ code: 1011, wasClean: false });
  });

  it("reports wasClean: true for a normal client-initiated close", async () => {
    const connection = await createClient().voiceAgents.realtime.connect("browser-agent");
    const iterator = connection[Symbol.asyncIterator]();
    const nextEvent = iterator.next();
    const socket = getSocket();
    // Receive a Blob message right before closing so the transport's internal message chain has
    // a real pending continuation (an async Blob->ArrayBuffer conversion), widening the gap
    // between the native "close" event firing and onClose actually being invoked.
    socket.receive(
      new Blob([
        JSON.stringify({
          event_id: "text-1",
          type: "response.output_text.delta",
          response_id: "response-1",
          item_id: "item-1",
          output_index: 0,
          content_index: 0,
          delta: "Hello",
        }),
      ]),
    );

    await connection.close();

    await expect(nextEvent).resolves.toMatchObject({
      done: false,
      value: { type: "response.output_text.delta", delta: "Hello" },
    });
    await expect(iterator.next()).resolves.toMatchObject({ done: true });
    await expect(connection.closed).resolves.toMatchObject({
      code: 1000,
      wasClean: true,
    });
  });
});

function createClient(userAgentPrefix?: string): AIProjectClient {
  return new AIProjectClient(
    "https://example.services.ai.azure.com/api/projects/browser-project",
    new BrowserTestCredential(),
    userAgentPrefix ? { userAgentOptions: { userAgentPrefix } } : undefined,
  );
}

function getSocket(): MockBrowserWebSocket {
  expect(MockBrowserWebSocket.instances).toHaveLength(1);
  return MockBrowserWebSocket.instances[0];
}
