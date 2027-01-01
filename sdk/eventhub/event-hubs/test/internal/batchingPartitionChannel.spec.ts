// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { afterEach, assert, describe, it, vi } from "vitest";
import { BatchingPartitionChannel } from "../../src/batchingPartitionChannel.js";
import type { EventHubProducerClient } from "../../src/index.js";

describe("BatchingPartitionChannel", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("sends within maxWaitTimeInMs when the system clock is set back", async () => {
    const abortController = new AbortController();
    let onSent: () => void;
    const sent = new Promise<string>((resolve) => {
      onSent = () => resolve("sent");
    });
    const batch = {
      count: 0,
      tryAdd() {
        this.count++;
        return true;
      },
    };
    const channel = new BatchingPartitionChannel({
      loopAbortSignal: abortController.signal,
      maxBufferSize: 10,
      maxWaitTimeInMs: 200,
      onSendEventsErrorHandler: async () => {},
      partitionId: "0",
      producer: {
        createBatch: async () => ({ ...batch }),
        sendBatch: async () => onSent(),
      } as unknown as EventHubProducerClient,
    });

    const now = Date.now();
    await channel.enqueueEvent({ body: 1 });
    vi.spyOn(Date, "now").mockReturnValue(now - 3600 * 1000);
    await channel.enqueueEvent({ body: 2 });

    const timeout = new Promise<string>((resolve) => setTimeout(() => resolve("not sent"), 2000));
    try {
      assert.equal(await Promise.race([sent, timeout]), "sent");
    } finally {
      abortController.abort();
    }
  });
});
