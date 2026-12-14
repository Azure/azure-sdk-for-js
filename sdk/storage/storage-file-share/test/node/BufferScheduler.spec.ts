// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, it, assert, expect } from "vitest";
import { PassThrough } from "node:stream";
import { BufferScheduler } from "../../src/utils/BufferScheduler.js";

describe("BufferScheduler", () => {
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

  it("starts no queued upload when a running upload finishes after an abort", async () => {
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
      async (_buffer, offset) => {
        startedOffsets.push(offset!);
        await finished;
      },
      1,
    );
    const abortController = new AbortController();
    const schedulerPromise = scheduler.do({ abortSignal: abortController.signal });

    // Three buffers' worth with two buffers and one upload at a time: offset 0 uploads, offset 4
    // waits in the queue, and the last 4 bytes wait for a free buffer.
    stream.write(Buffer.from("123456789012"));
    await new Promise((resolve) => setImmediate(resolve));
    abortController.abort();
    await expect(schedulerPromise).rejects.toMatchObject({ name: "AbortError" });

    // The running upload finishes, which frees a buffer and an upload slot.
    finish();
    await new Promise((resolve) => setImmediate(resolve));
    assert.deepEqual(startedOffsets, [0], "nothing should be uploaded after the abort");
  });

  it("stops reading the stream at the abort, then leaves it to the caller", async () => {
    const stream = new PassThrough();
    let calls = 0;
    let fail!: (err: Error) => void;
    const failed = new Promise<void>((_resolve, reject) => {
      fail = reject;
    });
    // One buffer and one upload slot stay free, so data sent after the abort could be uploaded.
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

    // The caller takes the stream back and sends more data, then the running upload fails.
    stream.resume();
    stream.write(Buffer.from("5678"));
    fail(new Error("The operation was aborted."));
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(calls, 1, "data sent after the abort should not be uploaded");
    assert.isFalse(stream.isPaused(), "the scheduler should not pause the stream again");
    // A later error from the stream must not end the process.
    assert.doesNotThrow(() => stream.emit("error", new Error("ENOENT: no such file or directory")));
  });

  it("uploads no more buffers, and leaves the stream to the caller, once an upload aborts before its first await", async () => {
    const stream = new PassThrough();
    const startedOffsets: number[] = [];
    const abortController = new AbortController();
    const scheduler = new BufferScheduler(
      stream,
      4,
      4,
      async (_buffer, offset) => {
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
    assert.deepEqual(startedOffsets, [0], "no buffer should be uploaded after the abort");
    await new Promise((resolve) => setImmediate(resolve));
    assert.isFalse(stream.isPaused(), "the scheduler should not pause the stream again");
  });

  it("doesn't resume the stream when an upload it starts after a buffer frees aborts before its first await", async () => {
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
      async (_buffer, offset) => {
        if (offset === 0) {
          await released;
        } else {
          abortController.abort();
        }
      },
      1,
    );
    const schedulerPromise = scheduler.do({ abortSignal: abortController.signal });

    // Three buffers' worth with two buffers: the stream waits until the first upload finishes.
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
});
