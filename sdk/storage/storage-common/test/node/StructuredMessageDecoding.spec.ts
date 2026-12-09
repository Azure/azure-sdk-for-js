// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Readable } from "node:stream";
import { arrayBuffer } from "node:stream/consumers";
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
    "fails with a StorageCrc64ValidationError when $part doesn't match its checksum",
    async ({ index, message }) => {
      await StorageCRC64Calculator.init();
      const content = Buffer.alloc(1024, 1);
      const { body } = await structuredMessageEncoding(content, content.length);
      const encoded = Buffer.from(await arrayBuffer(body as NodeJS.ReadableStream));
      encoded[index] ^= 0xff;

      const decoded = structuredMessageDecodingStream(Readable.from([encoded]), {});

      await expect(arrayBuffer(decoded)).rejects.toMatchObject({
        name: "StorageCrc64ValidationError",
        message,
      });
    },
  );
});
