// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PassThrough } from "node:stream";
import { arrayBuffer } from "node:stream/consumers";
import { finished } from "node:stream/promises";
import { describe, it, expect } from "vitest";
import {
  StorageCRC64Calculator,
  structuredMessageDecodingStream,
  structuredMessageEncoding,
} from "../../src/index.js";

describe("structuredMessageDecodingStream", () => {
  it.each([
    // The 13-byte message header and the 10-byte segment header come before the content.
    {
      part: "a segment",
      index: 13 + 10 + 100,
      message: "Segment check sum mismatch, segmentNumber: 0",
    },
    // The segment's 8-byte CRC64 follows its content, then the message's own 8-byte CRC64.
    { part: "the whole message", index: 13 + 10 + 1024 + 8 + 7, message: "Check sum mismatch" },
  ])(
    "fails with a StorageCrc64ValidationError and passes nothing on when $part doesn't match its checksum",
    async ({ index, message }) => {
      await StorageCRC64Calculator.init();
      const content = Buffer.alloc(1024, 1);
      const { body } = await structuredMessageEncoding(content, content.length);
      const encoded = Buffer.from(await arrayBuffer(body as NodeJS.ReadableStream));
      encoded[index] ^= 0xff;

      const source = new PassThrough();
      const decoded = structuredMessageDecodingStream(source, {});
      const received: Buffer[] = [];
      decoded.on("data", (chunk: Buffer) => received.push(chunk));
      const done = finished(decoded);
      // Start flowing first, so content passed on before the check would reach the listener at once.
      await new Promise((resolve) => setImmediate(resolve));
      source.end(encoded);

      await expect(done).rejects.toMatchObject({
        name: "StorageCrc64ValidationError",
        message,
      });
      // The only segment is the last one, which is held, so none of its content is passed on.
      expect(received).toHaveLength(0);
    },
  );

  it.each([
    { segments: 1, contentLength: 1024, later: 16 },
    // A segment holds at most 4 MiB of content, so this message has two.
    { segments: 2, contentLength: 4 * 1024 * 1024 + 1024, later: 16 },
    // Only the message's checksum comes later; the segment's arrives with the content.
    { segments: 1, contentLength: 1024, later: 8 },
    // Part of the last segment's content comes later too.
    { segments: 1, contentLength: 1024, later: 16 + 512 },
  ])(
    "passes on the last segment's data only after its checksum and the message's arrive (segments: $segments, bytes later: $later)",
    async ({ segments, contentLength, later }) => {
      await StorageCRC64Calculator.init();
      // 0 to 250 repeated, so content passed on out of order doesn't match.
      const content = Buffer.alloc(
        contentLength,
        Uint8Array.from({ length: 251 }, (_, i) => i),
      );
      const { body } = await structuredMessageEncoding(content, content.length);
      const encoded = Buffer.from(await arrayBuffer(body as NodeJS.ReadableStream));
      // The message header's segment count, after its version, length and flags.
      expect(encoded.readUInt16LE(11)).toBe(segments);
      const source = new PassThrough();
      const decoded = structuredMessageDecodingStream(source, {});
      const received: Buffer[] = [];
      decoded.on("data", (chunk: Buffer) => received.push(chunk));

      // The segment's and the message's 8-byte checksums end the message, and can come in a later chunk.
      source.write(encoded.subarray(0, encoded.length - later));
      await new Promise((resolve) => setTimeout(resolve, 10));
      const early = Buffer.concat(received);
      expect(early.length).toBe((segments - 1) * 4 * 1024 * 1024);
      expect(early.equals(content.subarray(0, early.length))).toBe(true);

      source.end(encoded.subarray(encoded.length - later));
      await finished(decoded);
      const all = Buffer.concat(received);
      expect(all.length).toBe(contentLength);
      expect(all.equals(content)).toBe(true);
    },
  );
});
