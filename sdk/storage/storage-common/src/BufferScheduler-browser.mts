// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AbortSignalLike } from "@azure/abort-controller";
import type { NodeReadableStream } from "@azure/core-rest-pipeline";

// BufferScheduler is only available in Node.js runtime.
// This stub provides a matching interface for browser type-checking.
export type OutgoingHandler = (
  body: () => NodeReadableStream,
  length: number,
  offset?: number,
) => Promise<unknown>;

export class BufferScheduler {
  constructor(
    _readable: NodeReadableStream,
    _bufferSize: number,
    _maxBuffers: number,
    _outgoingHandler: OutgoingHandler,
    _concurrency: number,
    _encoding?: string,
  ) {
    throw new Error("BufferScheduler is not supported in non-Node.js environments.");
  }

  // Declared with the Node.js parameter name so the API reports match; the stub never reads it.
  do(options?: { abortSignal?: AbortSignalLike }): Promise<void>;
  async do(): Promise<void> {
    throw new Error("BufferScheduler is not supported in non-Node.js environments.");
  }
}
