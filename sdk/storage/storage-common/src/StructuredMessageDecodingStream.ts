// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AbortError } from "@azure/abort-controller";
import { getErrorMessage } from "@azure/core-util";
import { Readable } from "node:stream";
import { logger } from "./log.js";
import { StructuredMessageDecoding } from "./StructuredMessageDecoding.js";

/**
 * To decode structured body for CRC64 content validtion in storage downloading.
 * @param source -
 */
export async function structuredMessageDecodingBrowser(
  source: Blob | ReadableStream<Uint8Array>,
): Promise<Blob> {
  /* eslint-disable no-unused-expressions */
  source;
  throw new Error("structuredMessageDecodingBrowser is only for Browser");
}

/**
 * Options used when creating StructuredMessageDecodingStream
 */
export interface StructuredMessageDecodingStreamOptions {
  /**
   * A threshold, not a limit. Dictates the amount of data that a stream buffers before it stops asking for more data.
   * It doesn't apply to the last segment of the message, which is held in full until its CRC64 and
   * the message's CRC64 match.
   */
  highWaterMark?: number;
}

/**
 * Decodes the structured body of a download for CRC64 content validation. Each segment's content is
 * passed on before its CRC64 is checked, except the last segment's, which is passed on only after its
 * CRC64 and the message's CRC64 match. If a CRC64 check fails, the stream fails with an error named
 * `StorageCrc64ValidationError`.
 * @param source - The structured body of the download response.
 * @param options - Options for the decoded stream.
 * @returns The decoded content.
 */
export function structuredMessageDecodingStream(
  source: NodeJS.ReadableStream,
  options: StructuredMessageDecodingStreamOptions,
): NodeJS.ReadableStream {
  return new StructuredMessageDecodingStream(source, options);
}

class StructuredMessageDecodingStream extends Readable {
  private source: NodeJS.ReadableStream;
  private decodingMethods: StructuredMessageDecoding;
  public constructor(
    source: NodeJS.ReadableStream,
    options: StructuredMessageDecodingStreamOptions,
  ) {
    super({ highWaterMark: options.highWaterMark });
    this.source = source;
    this.decodingMethods = new StructuredMessageDecoding((dataToHandle) => {
      if (!this.push(dataToHandle)) {
        source.pause();
      }
    }, /* holdLastSegment */ true);
    this.setSourceEventHandlers();
  }

  public _read(): void {
    this.source.resume();
  }

  private setSourceEventHandlers() {
    this.source.on("data", this.sourceDataHandler);
    this.source.on("end", this.sourceErrorOrEndHandler);
    this.source.on("error", this.sourceErrorOrEndHandler);
    // needed for Node14
    this.source.on("aborted", this.sourceAbortedHandler);
  }

  private removeSourceEventHandlers() {
    this.source.removeListener("data", this.sourceDataHandler);
    this.source.removeListener("end", this.sourceErrorOrEndHandler);
    this.source.removeListener("error", this.sourceErrorOrEndHandler);
    this.source.removeListener("aborted", this.sourceAbortedHandler);
    // The source can still fail after this stream stops reading it, for example while it's being
    // destroyed, and Node.js throws an "error" event that has no listener as an uncaught exception.
    this.source.on("error", logSourceError);
  }
  private sourceDataHandler = (data: Buffer) => {
    try {
      this.decodingMethods.sourceDataHandler(data);
    } catch (err) {
      this.destroy(err as Error);
    }
  };

  private sourceAbortedHandler = () => {
    const abortError = new AbortError("The operation was aborted.");
    this.destroy(abortError);
  };

  private sourceErrorOrEndHandler = (err?: Error) => {
    if (err) {
      this.destroy(err);
      return;
    }

    this.removeSourceEventHandlers();
  };

  _destroy(error: Error | null, callback: (error?: Error) => void): void {
    // remove listener from source and release source
    this.removeSourceEventHandlers();
    (this.source as Readable).destroy();
    this.decodingMethods.discardHeldData();

    callback(error === null ? undefined : error);
  }
}

function logSourceError(error: unknown): void {
  logger.info(
    `StructuredMessageDecodingStream: ignored an error from a source it no longer reads: ${getErrorMessage(error)}`,
  );
}
