// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AbortSignalLike } from "@azure/abort-controller";
import type { TokenCredential } from "@azure/core-auth";
import type { OperationOptions } from "@azure-rest/core-client";
import { isNodeLike, uint8ArrayToString } from "@azure/core-util";
import { SDK_VERSION } from "../constants.js";
import type {
  RealtimeConversationItemUnion,
  VoiceAgentClientEvent,
  VoiceAgentResponseCreateParams,
  VoiceAgentSessionUpdateConfig,
  VoiceAgentTransport,
} from "../models/models.js";
import { logger } from "../logger.js";
import { AsyncQueue } from "./asyncQueue.js";
import {
  VoiceAgentAuthenticationError,
  VoiceAgentConnectionError,
  VoiceAgentProtocolError,
} from "./errors.js";
import { deserializeVoiceAgentServerEvent, serializeVoiceAgentClientEvent } from "./protocol.js";
import type { VoiceAgentRealtimeEvent } from "./events.js";
import { isCleanCloseCode, pendingBrowserWebSocketCloses } from "./webSocketTransport.js";
import type {
  VoiceAgentWebSocketFactory,
  VoiceAgentWebSocketTransport,
} from "./webSocketTransport.js";
import type { ResolvedTracingConfig } from "../tracing/configuration.js";
import { VoiceAgentRealtimeTracing } from "../tracing/voiceAgentTracing.js";

// Project-owned configuration stays private; the standalone constructor/options are unchanged.
const projectTracingConfigs = new WeakMap<VoiceAgentRealtimeClient, ResolvedTracingConfig>();

const defaultCredentialScope = "https://ai.azure.com/.default";
const reservedQueryParameters = new Set([
  "api-version",
  "agent_session_id",
  "store",
  "transport",
  "x-agent-version-override",
  "agent_version_override",
  "x-ms-client-sdk",
  "authorization",
  "api-key",
  "foundry_features",
  "foundry-features",
  "client-request-id",
  "x-ms-client-request-id",
  "structured_input",
  "structured_inputs",
  "x-ms-voice-structured-inputs",
]);

/** Known states of a Voice Agents connection. */
export const KnownVoiceAgentConnectionState = {
  Disconnected: "disconnected",
  Connecting: "connecting",
  Connected: "connected",
  Closing: "closing",
} as const;

/** State of a Voice Agents connection. */
export type VoiceAgentConnectionState =
  (typeof KnownVoiceAgentConnectionState)[keyof typeof KnownVoiceAgentConnectionState];

/** Called when a voice-agent connection changes state. */
export type VoiceAgentConnectionStateChangedHandler = (
  state: VoiceAgentConnectionState,
  previousState: VoiceAgentConnectionState,
) => void;

/** Options for the Voice Agents realtime client. */
export interface VoiceAgentRealtimeClientOptions {
  /** Microsoft Entra scopes used to acquire a WebSocket access token. */
  credentialScopes?: string | string[];
  /** Default connection timeout in milliseconds. */
  connectionTimeoutInMs?: number;
  /** API version used to connect. Defaults to "v1". */
  apiVersion?: string;
  /** Prefix added to the SDK user-agent value in Node.js. */
  userAgentPrefix?: string;
  /**
   * Custom WebSocket transport, for example to connect through an authenticated relay.
   * By default, uses `ws` in Node.js and native `WebSocket` in browsers and React Native.
   */
  webSocketFactory?: VoiceAgentWebSocketFactory;
}

/** Options for connecting the realtime client to a voice agent. */
export interface VoiceAgentRealtimeClientConnectOptions extends OperationOptions {
  /** Identifier used to correlate the voice session. */
  agentSessionId?: string;
  /** Overrides whether the conversation created by this session is persisted. */
  store?: boolean;
  /** Selects a specific immutable agent version. */
  agentVersionOverride?: string;
  /** Opts into Handoff, SIP transfer destinations, or post-call preview features. Omit for GA agents. */
  foundryFeatures?: "VoiceAgents=V1Preview";
  /**
   * Connection transport. Defaults to "websocket".
   * Use "webrtc" only if your app handles the SDP offer/answer exchange through
   * the rtc.call.sdp.create and rtc.call.sdp.created events.
   */
  transport?: VoiceAgentTransport;
  /**
   * Prompt-variable values captured when connect() is called. Realtime connections use
   * a header in Node.js and the URL query in browsers. GPT Live uses the URL query.
   * For explicit Realtime URL transport, use query.structured_inputs instead.
   * Do not put sensitive data in URL-carried inputs.
   */
  structuredInputs?: Record<string, unknown>;
  /**
   * Custom URL query parameters. Values are URL-encoded; undefined removes a parameter.
   * Realtime connections accept an explicit structured_inputs JSON-object string instead of
   * structuredInputs. Other SDK/authentication, structured-input, and h-* keys are reserved.
   * Never include sensitive values; URLs may be logged.
   */
  query?: Readonly<Record<string, string | number | boolean | undefined>>;
  /** Overrides the client connection timeout in milliseconds. */
  connectionTimeoutInMs?: number;
  /** Cancels the connection attempt. */
  abortSignal?: AbortSignalLike;
  /** Receives connection-state transitions. */
  onConnectionStateChange?: VoiceAgentConnectionStateChangedHandler;
}

/** Result supplied when a voice-agent connection closes. */
export interface VoiceAgentCloseResult {
  /** WebSocket close code. */
  code: number;
  /** WebSocket close reason. */
  reason: string;
  /** Whether the peer completed a normal WebSocket close handshake. */
  wasClean: boolean;
  /** Transport or protocol error associated with the close, if any. */
  error?: Error;
}

/** Options shared by realtime send operations. */
export interface VoiceAgentSendOptions extends OperationOptions {}

/** Options for methods that send a Voice Agents event. */
export interface VoiceAgentEventOptions extends VoiceAgentSendOptions {
  /** Client-generated event identifier. */
  eventId?: string;
}

/** Options for adding a conversation item and requesting a response. */
export interface VoiceAgentSendItemOptions extends VoiceAgentEventOptions {
  /** Whether to request a response after adding the item. Defaults to true. */
  createResponse?: boolean;
}

/** Options for sending text input. */
export interface VoiceAgentSendTextOptions extends VoiceAgentSendItemOptions {
  /** Item after which the new text item is inserted. */
  previousItemId?: string;
}

/** Options for returning a function result. */
export interface VoiceAgentSendToolOutputOptions extends VoiceAgentSendItemOptions {}

/** Options for updating a Realtime session. */
export interface VoiceAgentSessionUpdateOptions extends VoiceAgentEventOptions {}

/** Options for creating a response. */
export interface VoiceAgentResponseOptions extends VoiceAgentEventOptions {
  /** Response-specific configuration. */
  response?: VoiceAgentResponseCreateParams;
}

/** Options for cancelling a response. */
export interface VoiceAgentCancelResponseOptions extends VoiceAgentEventOptions {
  /** Specific response to cancel. The active default-conversation response is used when omitted. */
  responseId?: string;
}

/**
 * A Realtime voice session.
 *
 * Read server events with one `for await` loop. A second iterator throws.
 * Leaving the loop closes the connection. Unrecognized event types arrive as
 * {@link VoiceAgentUnknownEvent}; malformed events fail with a protocol error.
 */
export interface VoiceAgentConnection extends AsyncIterable<VoiceAgentRealtimeEvent> {
  /** Current connection state. */
  readonly state: VoiceAgentConnectionState;
  /** Resolves once the connection is closed. */
  readonly closed: Promise<VoiceAgentCloseResult>;
  /** Sends a Realtime client event. */
  sendEvent(event: VoiceAgentClientEvent, options?: VoiceAgentSendOptions): Promise<void>;
  /** Updates supported Realtime session settings. */
  configureSession(
    session: VoiceAgentSessionUpdateConfig,
    options?: VoiceAgentSessionUpdateOptions,
  ): Promise<void>;
  /** Adds a user text item and, by default, requests a response. */
  sendText(text: string, options?: VoiceAgentSendTextOptions): Promise<void>;
  /** Sends raw audio bytes to the input buffer. The SDK handles base64 encoding. */
  sendAudio(audio: Uint8Array | ArrayBuffer, options?: VoiceAgentEventOptions): Promise<void>;
  /** Commits buffered input audio. */
  commitAudio(options?: VoiceAgentEventOptions): Promise<void>;
  /** Clears buffered input audio. */
  clearInputAudio(options?: VoiceAgentEventOptions): Promise<void>;
  /** Clears pending output audio at the service. */
  clearOutputAudio(options?: VoiceAgentEventOptions): Promise<void>;
  /** Returns a client-executed function result to the agent. */
  sendToolOutput(
    callId: string,
    output: string,
    options?: VoiceAgentSendToolOutputOptions,
  ): Promise<void>;
  /** Requests a new response. */
  requestResponse(options?: VoiceAgentResponseOptions): Promise<void>;
  /** Cancels an in-progress response. */
  cancelResponse(options?: VoiceAgentCancelResponseOptions): Promise<void>;
  /** Gracefully closes the WebSocket connection. */
  close(code?: number, reason?: string): Promise<void>;
  /** Releases the connection. Equivalent to close(). */
  dispose(): Promise<void>;
}

/** Connects to Foundry voice agents that use the Realtime protocol. */
export class VoiceAgentRealtimeClient {
  private readonly endpoint: string;
  private readonly credential: TokenCredential;
  private readonly options: Required<
    Pick<VoiceAgentRealtimeClientOptions, "connectionTimeoutInMs" | "apiVersion">
  > &
    VoiceAgentRealtimeClientOptions;

  /**
   * Creates a Realtime client.
   * @param endpoint - Foundry project endpoint.
   * @param credential - Credential for Microsoft Entra authentication.
   * @param options - Default connection settings.
   */
  public constructor(
    endpoint: string,
    credential: TokenCredential,
    options: VoiceAgentRealtimeClientOptions = {},
  ) {
    // Endpoint validation (https-only) is deferred to connect() so that merely constructing an
    // AIProjectClient (which eagerly creates this client) doesn't reject callers who intentionally
    // use an insecure local endpoint for the REST surface and never touch realtime connections.
    if (!endpoint.trim()) {
      throw new TypeError("endpoint must not be empty.");
    }
    this.endpoint = endpoint;
    this.credential = credential;
    this.options = {
      ...options,
      connectionTimeoutInMs: options.connectionTimeoutInMs ?? 30_000,
      apiVersion: options.apiVersion ?? "v1",
    };
  }

  /**
   * Connects to an existing Realtime voice agent.
   * @param agentName - Name of the voice agent.
   * @param options - Settings for this connection.
   * @returns The connection used to send input and read server events.
   */
  public async connect(
    agentName: string,
    options: VoiceAgentRealtimeClientConnectOptions = {},
  ): Promise<VoiceAgentConnection> {
    if (!agentName.trim()) {
      throw new TypeError("agentName must not be empty.");
    }
    const url = new URL(
      buildWebSocketUrl(
        normalizeEndpoint(this.endpoint),
        agentName,
        this.options.apiVersion,
        options,
        "",
        true,
      ),
    );
    const structuredInputs = options.structuredInputs;
    if (
      structuredInputs !== undefined &&
      Object.prototype.hasOwnProperty.call(options.query ?? {}, "structured_inputs")
    ) {
      throw new TypeError("Use either structuredInputs or query.structured_inputs, not both.");
    }
    const serializedStructuredInputs = structuredInputs
      ? JSON.stringify(structuredInputs)
      : undefined;
    if (serializedStructuredInputs !== undefined) {
      url.searchParams.delete("structured_input");
      url.searchParams.delete("structured_inputs");
      if (!isNodeLike) url.searchParams.set("structured_inputs", serializedStructuredInputs);
    }
    const tracingConfig = projectTracingConfigs.get(this);
    const tracing = tracingConfig?.enabled
      ? new VoiceAgentRealtimeTracing(this.endpoint, tracingConfig, options.transport)
      : undefined;
    try {
      const factory =
        this.options.webSocketFactory ??
        (await import("#platform/webSocketTransport")).createDefaultVoiceAgentWebSocketFactory();
      const connection = new VoiceAgentConnectionImpl(
        url.toString(),
        agentName,
        this.credential,
        this.options,
        options,
        factory,
        tracing,
        isNodeLike ? serializedStructuredInputs : undefined,
      );
      await connection.open();
      return connection;
    } catch (error) {
      tracing?.close(undefined, false, error);
      throw error;
    }
  }
}

/** Creates the project's realtime client using its already-resolved tracing settings. @internal */
export function createVoiceAgentRealtimeClient(
  endpoint: string,
  credential: TokenCredential,
  options: VoiceAgentRealtimeClientOptions | undefined,
  tracingConfig: ResolvedTracingConfig | undefined,
): VoiceAgentRealtimeClient {
  const client = new VoiceAgentRealtimeClient(endpoint, credential, options);
  if (tracingConfig) projectTracingConfigs.set(client, tracingConfig);
  return client;
}

class VoiceAgentConnectionImpl implements VoiceAgentConnection {
  private readonly events: AsyncQueue<VoiceAgentRealtimeEvent>;
  private readonly transport: VoiceAgentWebSocketTransport;
  private readonly closePromise: Promise<VoiceAgentCloseResult>;
  private resolveClose!: (result: VoiceAgentCloseResult) => void;
  private currentState: VoiceAgentConnectionState = KnownVoiceAgentConnectionState.Disconnected;
  private iteratorStarted = false;
  private finished = false;
  private transportCloseReceived = false;
  private transportClosing?: Promise<void>;

  public constructor(
    private readonly url: string,
    private readonly agentName: string,
    private readonly credential: TokenCredential,
    private readonly clientOptions: VoiceAgentRealtimeClientOptions & {
      connectionTimeoutInMs: number;
      apiVersion: string;
    },
    private readonly connectOptions: VoiceAgentRealtimeClientConnectOptions,
    factory: VoiceAgentWebSocketFactory,
    private readonly tracing?: VoiceAgentRealtimeTracing,
    private readonly structuredInputsHeader?: string,
  ) {
    this.events = new AsyncQueue<VoiceAgentRealtimeEvent>(10_000, {
      onOverflow: (error) => this.handleEventQueueOverflow(error),
    });
    this.transport = factory.create();
    this.closePromise = new Promise<VoiceAgentCloseResult>((resolve) => {
      this.resolveClose = resolve;
    });
    this.transport.setHandlers({
      onMessage: (data) => this.handleMessage(data),
      onClose: (code, reason, wasClean) => this.handleClose(code, reason, wasClean),
      onError: (error) => this.handleTransportError(error),
    });
  }

  public get state(): VoiceAgentConnectionState {
    return this.currentState;
  }

  public get closed(): Promise<VoiceAgentCloseResult> {
    return this.closePromise;
  }

  public async open(): Promise<void> {
    this.setState(KnownVoiceAgentConnectionState.Connecting);
    let token: string;
    try {
      const accessToken = await this.credential.getToken(
        this.clientOptions.credentialScopes ?? defaultCredentialScope,
        { abortSignal: this.connectOptions.abortSignal },
      );
      if (!accessToken) {
        throw new VoiceAgentAuthenticationError("The credential returned no access token.");
      }
      token = accessToken.token;
    } catch (error) {
      if (this.connectOptions.abortSignal?.aborted) {
        const cancelledError = new VoiceAgentConnectionError(
          "Voice-agent connection was cancelled.",
          "operationCancelled",
          { cause: error },
        );
        this.finish(1006, cancelledError.message, false, cancelledError);
        throw cancelledError;
      }
      const authenticationError =
        error instanceof VoiceAgentAuthenticationError
          ? error
          : new VoiceAgentAuthenticationError("Failed to acquire a Voice Agents access token.", {
              cause: error,
            });
      this.finish(1006, authenticationError.message, false, authenticationError);
      throw authenticationError;
    }

    try {
      const headers = buildHeaders(token, this.clientOptions, this.connectOptions);
      if (this.structuredInputsHeader !== undefined) {
        headers["x-ms-voice-structured-inputs"] = this.structuredInputsHeader;
      }
      await this.transport.connect({
        url: this.url,
        protocols: ["realtime"],
        headers,
        connectionTimeoutInMs:
          this.connectOptions.connectionTimeoutInMs ?? this.clientOptions.connectionTimeoutInMs,
        abortSignal: this.connectOptions.abortSignal,
      });
    } catch (error) {
      const cancelled = this.connectOptions.abortSignal?.aborted === true;
      if (!cancelled && this.transportCloseReceived) {
        throw await this.getStartupCloseError();
      }
      const connectionError = new VoiceAgentConnectionError(
        cancelled
          ? "Voice-agent connection was cancelled."
          : "Failed to connect to the voice agent.",
        cancelled ? "operationCancelled" : "connectionFailed",
        { cause: error },
      );
      this.finish(1006, connectionError.message, false, connectionError);
      throw connectionError;
    }

    // The browser transport drains earlier messages before notifying its close handler.
    const pendingClose = pendingBrowserWebSocketCloses.get(this.transport);
    if (pendingClose) {
      this.handleClose(pendingClose.code, pendingClose.reason, pendingClose.wasClean);
    }
    if (this.finished) {
      throw await this.getStartupCloseError();
    }
    this.tracing?.opened();
    this.setState(KnownVoiceAgentConnectionState.Connected);
    logger.info("Connected to voice agent", { agentName: this.agentName });
  }

  public async sendEvent(
    event: VoiceAgentClientEvent,
    options: VoiceAgentSendOptions = {},
  ): Promise<void> {
    if (this.state !== KnownVoiceAgentConnectionState.Connected) {
      throw new VoiceAgentConnectionError(
        `Cannot send while the connection is ${this.state}.`,
        "invalidState",
      );
    }
    if (options.abortSignal?.aborted) {
      throw new VoiceAgentConnectionError("Send operation was cancelled.", "operationCancelled");
    }

    let reservation: ReturnType<VoiceAgentRealtimeTracing["reserveSend"]> = undefined;
    try {
      const serialized = serializeVoiceAgentClientEvent(event);
      reservation = this.tracing?.reserveSend(event);
      await this.transport.send(serialized, options.abortSignal);
      this.tracing?.sent(event, reservation);
    } catch (error) {
      this.tracing?.sendFailed(error, reservation);
      if (error instanceof VoiceAgentProtocolError) {
        throw error;
      }
      throw new VoiceAgentConnectionError("Failed to send a voice-agent event.", "sendFailed", {
        cause: error,
      });
    }
  }

  public configureSession(
    session: VoiceAgentSessionUpdateConfig,
    options: VoiceAgentSessionUpdateOptions = {},
  ): Promise<void> {
    return this.sendEvent({ type: "session.update", event_id: options.eventId, session }, options);
  }

  public async sendText(text: string, options: VoiceAgentSendTextOptions = {}): Promise<void> {
    await this.sendEvent(
      {
        type: "conversation.item.create",
        event_id: options.eventId,
        previous_item_id: options.previousItemId,
        // `RealtimeConversationItemUnion` no longer enumerates a "message" item in the generated
        // models, but the wire protocol still accepts this shape; see the TypeSpec regeneration
        // report for details.
        item: {
          type: "message",
          role: "user",
          content: [{ type: "input_text", text }],
        } as unknown as RealtimeConversationItemUnion,
      },
      options,
    );
    if (options.createResponse !== false) {
      await this.requestResponse({ abortSignal: options.abortSignal });
    }
  }

  public sendAudio(
    audio: Uint8Array | ArrayBuffer,
    options: VoiceAgentEventOptions = {},
  ): Promise<void> {
    const bytes = audio instanceof Uint8Array ? audio : new Uint8Array(audio);
    return this.sendEvent(
      {
        type: "input_audio_buffer.append",
        event_id: options.eventId,
        audio: uint8ArrayToString(bytes, "base64"),
      },
      options,
    );
  }

  public commitAudio(options: VoiceAgentEventOptions = {}): Promise<void> {
    return this.sendEvent(
      { type: "input_audio_buffer.commit", event_id: options.eventId },
      options,
    );
  }

  public clearInputAudio(options: VoiceAgentEventOptions = {}): Promise<void> {
    return this.sendEvent({ type: "input_audio_buffer.clear", event_id: options.eventId }, options);
  }

  public clearOutputAudio(options: VoiceAgentEventOptions = {}): Promise<void> {
    return this.sendEvent(
      { type: "output_audio_buffer.clear", event_id: options.eventId },
      options,
    );
  }

  public async sendToolOutput(
    callId: string,
    output: string,
    options: VoiceAgentSendToolOutputOptions = {},
  ): Promise<void> {
    await this.sendEvent(
      {
        type: "conversation.item.create",
        event_id: options.eventId,
        item: { type: "function_call_output", call_id: callId, output },
      },
      options,
    );
    if (options.createResponse !== false) {
      await this.requestResponse({ abortSignal: options.abortSignal });
    }
  }

  public requestResponse(options: VoiceAgentResponseOptions = {}): Promise<void> {
    return this.sendEvent(
      { type: "response.create", event_id: options.eventId, response: options.response },
      options,
    );
  }

  public cancelResponse(options: VoiceAgentCancelResponseOptions = {}): Promise<void> {
    return this.sendEvent(
      { type: "response.cancel", event_id: options.eventId, response_id: options.responseId },
      options,
    );
  }

  public async close(
    code = 1000,
    reason = "Client closed the voice-agent connection.",
  ): Promise<void> {
    if (
      this.state === KnownVoiceAgentConnectionState.Disconnected ||
      this.state === KnownVoiceAgentConnectionState.Closing
    ) {
      await this.closed;
      return;
    }
    this.setState(KnownVoiceAgentConnectionState.Closing);
    try {
      await this.closeTransport(code, reason);
    } finally {
      this.finish(code, reason, false);
    }
  }

  public dispose(): Promise<void> {
    return this.close();
  }

  public async *[Symbol.asyncIterator](): AsyncIterator<VoiceAgentRealtimeEvent> {
    if (this.iteratorStarted) {
      throw new VoiceAgentConnectionError(
        "A voice-agent connection supports one active event iterator.",
        "invalidState",
      );
    }
    this.iteratorStarted = true;
    try {
      while (true) {
        const result = await this.events.next();
        if (result.done) {
          return;
        }
        yield result.value;
      }
    } finally {
      if (this.state === KnownVoiceAgentConnectionState.Connected) {
        await this.close();
      }
    }
  }

  private handleMessage(data: string | ArrayBuffer): void {
    try {
      const event = deserializeVoiceAgentServerEvent(data);
      this.tracing?.received(event);
      this.events.enqueue(event);
    } catch (error) {
      const protocolError =
        error instanceof VoiceAgentProtocolError
          ? error
          : new VoiceAgentProtocolError("Failed to process a voice-agent event.", { cause: error });
      // finish() closes the transport itself, so no additional close is needed here.
      this.finish(1002, protocolError.message, false, protocolError);
    }
  }

  private handleEventQueueOverflow(cause: Error): void {
    if (this.finished) {
      return;
    }
    const error = new VoiceAgentConnectionError(cause.message, "connectionClosed", {
      cause,
    });
    this.finish(1006, error.message, false, error);
  }

  private handleClose(code: number, reason: string, wasClean: boolean): void {
    if (this.finished) {
      return;
    }
    this.transportCloseReceived = true;
    // Browsers report wasClean for any completed close handshake, including error codes such as 1011.
    const clean = wasClean && isCleanCloseCode(code);
    if (clean || this.state === KnownVoiceAgentConnectionState.Closing) {
      this.finish(code, reason, clean);
    } else {
      const error = new VoiceAgentConnectionError(
        `Voice-agent connection closed unexpectedly (${code}${reason ? `: ${reason}` : ""}).`,
        "connectionClosed",
        { closeCode: code },
      );
      this.finish(code, reason, false, error);
    }
  }

  private async getStartupCloseError(): Promise<Error> {
    const { code, error } = await this.closed;
    return (
      error ??
      new VoiceAgentConnectionError(
        "Voice-agent connection closed during startup.",
        "connectionClosed",
        { closeCode: code },
      )
    );
  }

  private handleTransportError(cause: Error): void {
    if (this.finished) {
      return;
    }
    const error = new VoiceAgentConnectionError(
      "Voice-agent WebSocket transport failed.",
      "connectionClosed",
      {
        cause,
      },
    );
    this.finish(1006, cause.message, false, error);
  }

  private finish(code: number, reason: string, wasClean: boolean, error?: Error): void {
    if (this.finished) {
      return;
    }
    this.finished = true;
    this.tracing?.close(code, wasClean, error);
    if (error) {
      this.events.fail(error);
    } else {
      this.events.close();
    }
    this.setState(KnownVoiceAgentConnectionState.Disconnected);
    this.resolveClose({ code, reason, wasClean, error });
    logger.info("Voice-agent connection closed", { code, reason, wasClean });
    void this.closeTransport(code, reason).catch((closeError: unknown) => {
      logger.warning("Failed to close the voice-agent transport", { error: closeError });
    });
  }

  private closeTransport(code: number, reason: string): Promise<void> {
    // Cache the promise before invoking a transport that can report closure synchronously.
    this.transportClosing ??= Promise.resolve().then(() => this.transport.close(code, reason));
    return this.transportClosing;
  }

  private setState(state: VoiceAgentConnectionState): void {
    if (state === this.currentState) {
      return;
    }
    const previousState = this.currentState;
    this.currentState = state;
    try {
      this.connectOptions.onConnectionStateChange?.(state, previousState);
    } catch (error) {
      // A throwing caller callback must never interrupt connection lifecycle/cleanup.
      logger.warning("onConnectionStateChange callback threw an error", { error });
    }
  }
}

/** @internal */
export function normalizeEndpoint(endpoint: string): string {
  const normalized = endpoint.trim();
  if (!normalized) {
    throw new TypeError("endpoint must not be empty.");
  }
  const url = new URL(normalized.includes("://") ? normalized : `https://${normalized}`);
  if (url.protocol !== "https:") {
    throw new TypeError(
      "endpoint must use https; a plaintext endpoint would send the bearer token over an unencrypted connection.",
    );
  }
  return url.toString();
}

/** @internal */
export function buildWebSocketUrl(
  endpoint: string,
  agentName: string,
  apiVersion: string,
  options: VoiceAgentRealtimeClientConnectOptions,
  suffix = "",
  allowStructuredInputsQuery = false,
): string {
  const url = new URL(endpoint);
  url.protocol = "wss:";
  const pathname = url.pathname;
  let pathnameEnd = pathname.length;
  while (pathnameEnd > 0 && pathname.charCodeAt(pathnameEnd - 1) === 47) {
    pathnameEnd--;
  }
  url.pathname = `${pathname.slice(0, pathnameEnd)}/agents/${encodeURIComponent(agentName)}/endpoint/protocols/voice${suffix}`;
  if (
    options.query !== undefined &&
    (options.query === null ||
      typeof options.query !== "object" ||
      ![Object.prototype, null].includes(Object.getPrototypeOf(options.query)))
  ) {
    throw new TypeError("query must be a record of query parameters.");
  }
  for (const [name, value] of Object.entries(options.query ?? {})) {
    const normalizedName = name.toLowerCase();
    const explicitStructuredInputs = allowStructuredInputsQuery && name === "structured_inputs";
    if (
      (reservedQueryParameters.has(normalizedName) && !explicitStructuredInputs) ||
      normalizedName.startsWith("h-")
    ) {
      throw new TypeError(`Query parameter "${name}" is reserved; use the SDK's typed options.`);
    }
    if (explicitStructuredInputs && value !== undefined) {
      validateStructuredInputsQuery(value);
      url.searchParams.delete("structured_input");
    }
    if (value === undefined) {
      url.searchParams.delete(name);
    } else if (
      typeof value === "string" ||
      typeof value === "boolean" ||
      (typeof value === "number" && Number.isFinite(value))
    ) {
      url.searchParams.set(name, String(value));
    } else {
      throw new TypeError(
        `Query parameter "${name}" must be a string, boolean, finite number, or undefined.`,
      );
    }
  }
  url.searchParams.set("api-version", apiVersion);
  url.searchParams.set("x-ms-client-sdk", `azsdk-js-ai-projects/${SDK_VERSION}`);
  if (options.agentSessionId) {
    url.searchParams.set("agent_session_id", options.agentSessionId);
  }
  if (options.store !== undefined) {
    url.searchParams.set("store", String(options.store));
  }
  if (options.agentVersionOverride) {
    url.searchParams.set("agent_version_override", options.agentVersionOverride);
  }
  if (options.transport) {
    url.searchParams.set("transport", options.transport);
  }
  return url.toString();
}

function validateStructuredInputsQuery(value: string | number | boolean): void {
  const message = "query.structured_inputs must be a JSON-object string.";
  if (typeof value !== "string") throw new TypeError(message);
  let inputs: unknown;
  try {
    inputs = JSON.parse(value);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    // JSON parser diagnostics can embed prompt values; redact them before preserving the cause.
    error.message = "Invalid JSON in query.structured_inputs.";
    error.stack = `${error.name}: ${error.message}`;
    throw new TypeError(message, { cause: error });
  }
  if (inputs === null || typeof inputs !== "object" || Array.isArray(inputs)) {
    throw new TypeError(message);
  }
}

/** @internal */
export function buildHeaders(
  token: string,
  clientOptions: VoiceAgentRealtimeClientOptions,
  options: Pick<VoiceAgentRealtimeClientConnectOptions, "foundryFeatures"> = {},
): Record<string, string> {
  const sdkUserAgent = `azsdk-js-ai-projects/${SDK_VERSION}`;
  const headers: Record<string, string> = {
    authorization: `Bearer ${token}`,
    "x-ms-client-request-id": createRequestId(),
    "x-ms-client-sdk": sdkUserAgent,
    "user-agent": clientOptions.userAgentPrefix
      ? `${clientOptions.userAgentPrefix} ${sdkUserAgent}`
      : sdkUserAgent,
  };
  if (options.foundryFeatures !== undefined) {
    headers["foundry-features"] = options.foundryFeatures;
  }
  return headers;
}

function createRequestId(): string {
  return (
    globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
}
