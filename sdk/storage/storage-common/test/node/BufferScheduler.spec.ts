// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, it, assert, expect } from "vitest";
import { getEventListeners } from "node:events";
import { PassThrough } from "node:stream";
import { BufferScheduler } from "../../src/BufferScheduler.js";

describe("BufferScheduler", () => {
  it("throws a RangeError for a buffer size that isn't a positive integer or a buffer count that isn't positive", () => {
    const stream = new PassThrough();
    const handler = async (): Promise<void> => {};

    for (const bufferSize of [{} as number, NaN, 1.5, 0, -1]) {
      expect(() => new BufferScheduler(stream, bufferSize, 2, handler, 1)).toThrow(
        new RangeError(`bufferSize must be an integer larger than 0, current is ${bufferSize}`),
      );
    }
    for (const maxBuffers of [{} as number, NaN, 0, -1]) {
      expect(() => new BufferScheduler(stream, 8, maxBuffers, handler, 1)).toThrow(
        new RangeError(`maxBuffers must be larger than 0, current is ${maxBuffers}`),
      );
    }
    // A numeric string size worked before and still does.
    assert.doesNotThrow(() => new BufferScheduler(stream, "8" as unknown as number, 2, handler, 1));
  });

  it("treats a fractional buffer count like the next whole number", async () => {
    const stream = new PassThrough();
    const startedOffsets: number[] = [];
    const scheduler = new BufferScheduler(
      stream,
      4,
      2.1,
      async (_body, _length, offset) => {
        startedOffsets.push(offset!);
        await new Promise<void>(() => {});
      },
      10,
    );
    void scheduler.do();

    // Four buffers' worth: every handler keeps its buffer, so only the buffer count limits them.
    stream.write(Buffer.from("1234567890123456"));
    await new Promise((resolve) => setImmediate(resolve));
    assert.deepEqual(startedOffsets, [0, 4, 8], "2.1 buffers should act like 3");
  });

  it("rejects with an AbortError when aborted while the stream waits for data", async () => {
    const stream = new PassThrough();
    let handled = 0;
    const scheduler = new BufferScheduler(
      stream,
      8,
      2,
      async () => {
        handled++;
      },
      1,
    );
    const abortController = new AbortController();
    const schedulerPromise = scheduler.do({ abortSignal: abortController.signal });

    // Less than one buffer arrives, then the source stops sending.
    stream.write(Buffer.from("1234"));
    await new Promise((resolve) => setImmediate(resolve));
    stream.pause();
    abortController.abort();

    let error: unknown;
    try {
      await schedulerPromise;
    } catch (e) {
      error = e;
    }

    assert.equal((error as Error)?.name, "AbortError", "do() should reject with an AbortError");
    assert.equal(handled, 0, "no buffer should be handed to the outgoing handler");
    assert.lengthOf(getEventListeners(abortController.signal, "abort"), 0);
    // A later error from the stream must not end the process.
    assert.doesNotThrow(() => stream.emit("error", new Error("ENOENT: no such file or directory")));
  });

  it("starts no queued buffer when a running handler finishes after an abort", async () => {
    const stream = new PassThrough();
    const startedOffsets: number[] = [];
    let finish!: () => void;
    const finished = new Promise<void>((resolve) => {
      finish = resolve;
    });
    const scheduler = new BufferScheduler(
      stream,
      4,
      2,
      async (_body, _length, offset) => {
        startedOffsets.push(offset!);
        await finished;
      },
      1,
    );
    const abortController = new AbortController();
    const schedulerPromise = scheduler.do({ abortSignal: abortController.signal });

    // Three buffers' worth with two buffers and one handler at a time: offset 0 is handed out,
    // offset 4 waits in the queue, and the last 4 bytes wait for a free buffer.
    stream.write(Buffer.from("123456789012"));
    await new Promise((resolve) => setImmediate(resolve));
    abortController.abort();
    await expect(schedulerPromise).rejects.toMatchObject({ name: "AbortError" });

    // The running handler finishes, which frees a buffer and a handler slot.
    finish();
    await new Promise((resolve) => setImmediate(resolve));
    assert.deepEqual(startedOffsets, [0], "nothing should be handed out after the abort");
  });

  it("stops reading the stream at the abort, then leaves it to the caller", async () => {
    const stream = new PassThrough();
    let calls = 0;
    let fail!: (err: Error) => void;
    const failed = new Promise<void>((_resolve, reject) => {
      fail = reject;
    });
    // One buffer and one handler slot stay free, so data sent after the abort could be handed out.
    const scheduler = new BufferScheduler(
      stream,
      4,
      2,
      async () => {
        calls++;
        await failed;
      },
      2,
    );
    const abortController = new AbortController();
    const schedulerPromise = scheduler.do({ abortSignal: abortController.signal });

    stream.write(Buffer.from("1234"));
    await new Promise((resolve) => setImmediate(resolve));
    abortController.abort();
    await expect(schedulerPromise).rejects.toMatchObject({ name: "AbortError" });
    assert.isTrue(stream.isPaused(), "the abort should pause the stream");

    // The caller takes the stream back and sends more data, then the running handler fails.
    stream.resume();
    stream.write(Buffer.from("5678"));
    fail(new Error("The operation was aborted."));
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(calls, 1, "data sent after the abort should not reach the handler");
    assert.isFalse(stream.isPaused(), "the scheduler should not pause the stream again");
  });

  it("hands out no more buffers, and leaves the stream to the caller, once a handler aborts before its first await", async () => {
    const stream = new PassThrough();
    const startedOffsets: number[] = [];
    const abortController = new AbortController();
    const scheduler = new BufferScheduler(
      stream,
      4,
      4,
      async (_body, _length, offset) => {
        startedOffsets.push(offset!);
        // Aborts while the scheduler is still handing out the buffers of this chunk.
        abortController.abort();
        await new Promise<void>(() => {});
      },
      2,
    );
    const schedulerPromise = scheduler.do({ abortSignal: abortController.signal });
    // The caller takes the stream back as soon as it aborts.
    abortController.signal.addEventListener("abort", () => stream.resume());

    stream.write(Buffer.from("1234567890123456"));

    let error: unknown;
    try {
      await schedulerPromise;
    } catch (e) {
      error = e;
    }
    assert.equal((error as Error)?.name, "AbortError", "do() should reject with an AbortError");
    assert.deepEqual(startedOffsets, [0], "no buffer should be handed out after the abort");
    await new Promise((resolve) => setImmediate(resolve));
    assert.isFalse(stream.isPaused(), "the scheduler should not pause the stream again");
  });

  it("doesn't resume the stream when a handler it starts after a buffer frees aborts before its first await", async () => {
    const stream = new PassThrough();
    const abortController = new AbortController();
    let release!: () => void;
    const released = new Promise<void>((resolve) => {
      release = resolve;
    });
    const scheduler = new BufferScheduler(
      stream,
      4,
      2,
      async (_body, _length, offset) => {
        if (offset === 0) {
          await released;
        } else {
          abortController.abort();
        }
      },
      1,
    );
    const schedulerPromise = scheduler.do({ abortSignal: abortController.signal });

    // Three buffers' worth with two buffers: the stream waits until the first handler finishes.
    stream.write(Buffer.from("123456789012"));
    await new Promise((resolve) => setImmediate(resolve));
    assert.isTrue(stream.isPaused(), "the stream should wait for a free buffer");
    release();

    let error: unknown;
    try {
      await schedulerPromise;
    } catch (e) {
      error = e;
    }
    assert.equal((error as Error)?.name, "AbortError", "do() should reject with an AbortError");
    await new Promise((resolve) => setImmediate(resolve));
    assert.isTrue(
      stream.isPaused(),
      "the scheduler should leave the stream paused after the abort",
    );
  });

  it("rejects without reading the stream when the signal is already aborted", async () => {
    const stream = new PassThrough();
    const scheduler = new BufferScheduler(stream, 8, 2, async () => {}, 1);

    let error: unknown;
    try {
      await scheduler.do({ abortSignal: AbortSignal.abort() });
    } catch (e) {
      error = e;
    }

    assert.equal((error as Error)?.name, "AbortError", "do() should reject with an AbortError");
    assert.equal(stream.listenerCount("data"), 0, "do() should not read the stream");
    // An error the stream raises later, as a file stream does when its file can't be opened,
    // must not end the process.
    assert.doesNotThrow(() => stream.emit("error", new Error("ENOENT: no such file or directory")));
  });

  it("handles a small amount of data", async () => {
    const stream = new PassThrough();
    const testData = Buffer.from("Hello BufferScheduler ESM!");
    const results: Buffer[] = [];

    async function outgoingHandler(
      body: () => NodeJS.ReadableStream,
      _length: number,
    ): Promise<void> {
      const chunks: Buffer[] = [];
      for await (const chunk of body()) {
        if (Buffer.isBuffer(chunk)) {
          chunks.push(chunk);
        }
      }
      results.push(Buffer.concat(chunks));
    }

    const scheduler = new BufferScheduler(stream, 8, 2, outgoingHandler, 1);
    const abortController = new AbortController();
    const schedulerPromise = scheduler.do({ abortSignal: abortController.signal });

    stream.write(testData);
    stream.end();

    await schedulerPromise;

    const combined = Buffer.concat(results);
    assert.equal(combined.toString(), testData.toString(), "All data should match");
    assert.lengthOf(
      getEventListeners(abortController.signal, "abort"),
      0,
      "do() should stop listening to the signal once it resolves",
    );
  });

  it("respects concurrency", async () => {
    const stream = new PassThrough();
    const testData = Buffer.from("MLoremIpsumData123456789");
    const collected: Buffer[] = [];

    async function slowHandler(body: () => NodeJS.ReadableStream): Promise<void> {
      const chunks: Buffer[] = [];
      for await (const chunk of body()) {
        if (Buffer.isBuffer(chunk)) {
          chunks.push(chunk);
        }
      }
      await new Promise((resolve) => setTimeout(resolve, 50));
      collected.push(Buffer.concat(chunks));
    }

    const scheduler = new BufferScheduler(stream, 5, 4, slowHandler, 1);
    const schedulerPromise = scheduler.do();

    stream.write(testData.slice(0, 10));
    stream.write(testData.slice(10));
    stream.end();

    await schedulerPromise;

    const combined = Buffer.concat(collected);
    assert.equal(combined.toString(), testData.toString(), "All data should eventually arrive");
  });

  it("offset increments correctly with multiple buffers", async () => {
    const stream = new PassThrough();
    const data1 = Buffer.from("12345");
    const data2 = Buffer.from("67890");
    const offsetLog: number[] = [];

    async function handlerWithOffset(
      body: () => NodeJS.ReadableStream,
      _length: number,
      offset: number | undefined,
    ): Promise<void> {
      offsetLog.push(offset!);
      for await (const _ of body()) {
        // Consume the stream data
      }
    }

    const scheduler = new BufferScheduler(stream, 5, 2, handlerWithOffset, 2);
    const schedulerPromise = scheduler.do();

    stream.write(data1);
    stream.write(data2);
    stream.end();

    await schedulerPromise;

    assert.deepEqual(offsetLog, [0, 5], "Offset should track the starting point of each buffer");
  });

  it("rejects instead of throwing uncaught when allocation fails while resolving stream data", async () => {
    const stream = new PassThrough();
    const originalAllocUnsafe = Buffer.allocUnsafe;
    (Buffer as any).allocUnsafe = () => {
      throw new RangeError("Failed to allocate memory");
    };

    try {
      const scheduler = new BufferScheduler(stream, 4, 2, async () => {}, 1);
      const schedulerPromise = scheduler.do();

      stream.write(Buffer.from("12345678"));
      stream.end();

      let error: unknown;
      try {
        await schedulerPromise;
      } catch (e) {
        error = e;
      }

      assert.instanceOf(error, RangeError, "do() should reject with the allocation error");
    } finally {
      (Buffer as any).allocUnsafe = originalAllocUnsafe;
    }
  });

  it("rejects instead of throwing uncaught when allocation fails on the final partial buffer", async () => {
    const stream = new PassThrough();
    const originalAllocUnsafe = Buffer.allocUnsafe;
    (Buffer as any).allocUnsafe = () => {
      throw new RangeError("Failed to allocate memory");
    };

    try {
      const scheduler = new BufferScheduler(stream, 100, 2, async () => {}, 1);
      const schedulerPromise = scheduler.do();

      // Less than bufferSize so allocation happens in the "checkEnd" listener.
      stream.write(Buffer.from("hello"));
      stream.end();

      let error: unknown;
      try {
        await schedulerPromise;
      } catch (e) {
        error = e;
      }

      assert.instanceOf(error, RangeError, "do() should reject with the allocation error");
    } finally {
      (Buffer as any).allocUnsafe = originalAllocUnsafe;
    }
  });

  it("rejects instead of throwing uncaught when allocation fails while reusing a buffer", async () => {
    const stream = new PassThrough();
    const originalAllocUnsafe = Buffer.allocUnsafe;

    try {
      const scheduler = new BufferScheduler(
        stream,
        4,
        1,
        async () => {
          // Yield so the "data" listener is done; the pool then grows from reuseBuffer().
          await Promise.resolve();
          (scheduler as any).maxBuffers = 2;
          (Buffer as any).allocUnsafe = () => {
            throw new RangeError("Failed to allocate memory");
          };
        },
        1,
      );
      const schedulerPromise = scheduler.do();

      // Exceeds maxBuffers * bufferSize, so data is still unresolved when the handler settles.
      stream.write(Buffer.from("123456789012"));
      stream.end();

      let error: unknown;
      try {
        await schedulerPromise;
      } catch (e) {
        error = e;
      }

      assert.instanceOf(error, RangeError, "do() should reject with the allocation error");
    } finally {
      (Buffer as any).allocUnsafe = originalAllocUnsafe;
    }
  });

  it("does not start queued outgoing handlers after do() has rejected", async () => {
    const stream = new PassThrough();
    const startedOffsets: number[] = [];
    let release!: () => void;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });

    const scheduler = new BufferScheduler(
      stream,
      4,
      4,
      async (_body, _length, offset) => {
        startedOffsets.push(offset!);
        if (offset === 0) {
          throw new Error("upload failed");
        }
        await gate;
      },
      2,
    );
    const schedulerPromise = scheduler.do();

    // Fills four buffers, so two are still queued when the first handler fails.
    stream.write(Buffer.from("1234567890123456"));
    stream.end();

    let error: unknown;
    try {
      await schedulerPromise;
    } catch (e) {
      error = e;
    }

    assert.instanceOf(error, Error, "do() should reject with the handler error");

    release();
    await new Promise((resolve) => setImmediate(resolve));

    assert.deepEqual(startedOffsets, [0, 4], "queued buffers should not be uploaded after failure");
  });
});
