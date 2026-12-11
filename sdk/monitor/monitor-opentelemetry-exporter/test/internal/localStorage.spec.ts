// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { diag } from "@opentelemetry/api";
import { ExportResultCode } from "@opentelemetry/core";
import { RestError, createHttpHeaders } from "@azure/core-rest-pipeline";
import type { HttpClient } from "@azure/core-rest-pipeline";
import "../../src/platform/nodejs/index.js";
import { BaseSender } from "../../src/platform/nodejs/baseSender.js";
import { HttpSender } from "../../src/platform/nodejs/httpSender.js";
import { ConfigurationManager } from "../../src/_configuration/configurationManager.js";
import { ConfigurationProfile } from "../../src/_configuration/configurationProfile.js";
import { makeOneSettingsRequest } from "../../src/_configuration/utils.js";
import { FileSystemPersist } from "../../src/platform/nodejs/persist/fileSystemPersist.js";
import { FileAccessControl } from "../../src/platform/nodejs/persist/fileAccessControl.js";
import * as helpers from "../../src/platform/nodejs/persist/fileSystemHelpers.js";
import type { SenderResult } from "../../src/types.js";
import type { AzureMonitorExporterOptions } from "../../src/config.js";
import type { TelemetryItem as Envelope } from "../../src/generated/index.js";
import { DropCode } from "../../src/export/statsbeat/types.js";

vi.mock("../../src/_configuration/utils.js", () => ({ makeOneSettingsRequest: vi.fn() }));

const enabled = { FEATURE_LOCAL_STORAGE: '{"default":"enabled"}' };
const disabled = { FEATURE_LOCAL_STORAGE: '{"default":"disabled"}' };
const batch: Envelope[] = [{ name: "test", time: new Date(0) }];
const configuration = ConfigurationManager.getInstance();

class StorageSender extends BaseSender {
  public send = vi
    .fn<() => Promise<SenderResult>>()
    .mockResolvedValue({ statusCode: 200, result: "" });
  public handlePermanentRedirect(): boolean {
    return true;
  }
  protected getStartupReplayDelayMs(): number {
    return 1000;
  }
  protected getReplayBatchDelayMs(): number {
    return 200;
  }
}

function deferred<T>(): {
  promise: Promise<T>;
  resolve: (value: T) => void;
  reject: (error: Error) => void;
} {
  let complete!: (value: T) => void;
  let fail!: (error: Error) => void;
  const promise = new Promise<T>((resolve, reject) => {
    complete = resolve;
    fail = reject;
  });
  return { promise, resolve: complete, reject: fail };
}

describe("OneSettings local storage", () => {
  let directory: string;
  let senders: StorageSender[];
  let persisters: FileSystemPersist[];
  let fileProtection: boolean;

  beforeEach(async () => {
    directory = await mkdtemp(join(tmpdir(), "azmon-storage-toggle-"));
    senders = [];
    persisters = [];
    configuration.reset();
    ConfigurationProfile.getInstance().reset();
    vi.mocked(makeOneSettingsRequest).mockReset();
    vi.spyOn(FileAccessControl, "checkFileProtection").mockImplementation(() => {});
    fileProtection = FileAccessControl.OS_PROVIDES_FILE_PROTECTION;
    FileAccessControl.OS_PROVIDES_FILE_PROTECTION = true;
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
  });

  afterEach(async () => {
    configuration.reset();
    await Promise.all(senders.map((sender) => sender.shutdown()));
    for (const persister of persisters) {
      persister.shutdown();
    }
    vi.useRealTimers();
    vi.restoreAllMocks();
    FileAccessControl.OS_PROVIDES_FILE_PROTECTION = fileProtection;
    await rm(directory, { recursive: true, force: true });
  });

  function createSender(
    options: AzureMonitorExporterOptions = {},
    isStatsbeatSender = false,
  ): StorageSender {
    const sender = new StorageSender({
      instrumentationKey: "00000000-0000-4000-8000-000000000001",
      endpointUrl: "https://example.test",
      trackStatsbeat: false,
      isStatsbeatSender,
      exporterOptions: { storageDirectory: directory, ...options },
    });
    senders.push(sender);
    return sender;
  }

  function createPersister(
    active: () => boolean,
    options: AzureMonitorExporterOptions = {},
  ): FileSystemPersist {
    const persister = new FileSystemPersist(
      "storage-test",
      { storageDirectory: directory, ...options },
      undefined,
      active,
    );
    persisters.push(persister);
    return persister;
  }

  async function publish(settings: Record<string, unknown>): Promise<void> {
    const response = {
      hasException: false,
      statusCode: 200,
      refreshIntervalMs: 3600000,
      settings: {},
    };
    vi.mocked(makeOneSettingsRequest)
      .mockResolvedValueOnce({ ...response, etag: '"test"' })
      .mockResolvedValueOnce({ ...response, settings });
    await configuration.getConfigurationAndRefreshInterval();
  }

  it.each([
    { replayMethod: "sendFirstPersistedFile", isStatsbeatSender: false },
    { replayMethod: "sendAllPersistedFiles", isStatsbeatSender: false },
    { replayMethod: "sendFirstPersistedFile", isStatsbeatSender: true },
    { replayMethod: "sendAllPersistedFiles", isStatsbeatSender: true },
  ] as const)(
    "serializes persisted timestamps after restart: $replayMethod, Statsbeat=$isStatsbeatSender",
    async ({ replayMethod, isStatsbeatSender }) => {
      const sendRequest = vi.fn<HttpClient["sendRequest"]>(async (request) => ({
        request,
        status: 200,
        headers: createHttpHeaders(),
        bodyAsText: '{"itemsReceived":1,"itemsAccepted":1,"errors":[]}',
      }));
      const options = {
        instrumentationKey: "00000000-0000-4000-8000-000000000001",
        endpointUrl: "https://example.test",
        trackStatsbeat: false,
        isStatsbeatSender,
        exporterOptions: {
          storageDirectory: directory,
          httpClient: { sendRequest },
          retryOptions: { maxRetries: 0 },
        },
      };
      const writer = new HttpSender(options);
      try {
        expect(await writer["persister"].push(batch)).toBe(true);
      } finally {
        await writer.shutdown();
      }

      const reader = new HttpSender(options);
      try {
        await reader[replayMethod]();
        expect(sendRequest).toHaveBeenCalledOnce();
        expect(sendRequest.mock.calls[0][0].body).toBe(JSON.stringify(batch));
        expect(await reader["persister"].shift()).toBeNull();
      } finally {
        await reader.shutdown();
      }
    },
  );

  it("applies cached disable to late senders, including SDK Stats senders", async () => {
    await publish(disabled);
    for (const stats of [false, true]) {
      const sender = createSender({}, stats);
      expect(sender["storageEnabled"]).toBe(false);
      expect(sender["startupReplayTimer"]).toBeNull();
      expect(await sender["persister"].push(batch)).toBe(false);
    }
    expect(await readdir(directory)).toEqual([]);
  });

  it("never overrides an explicit local opt-out or starts replay for it", async () => {
    const sender = createSender({ disableOfflineStorage: true });
    await publish(disabled);
    await publish(enabled);
    expect(sender["storageEnabled"]).toBe(false);
    expect(sender["startupReplayTimer"]).toBeNull();
    expect(configuration["callbacks"]).toHaveLength(0);
    expect(await readdir(directory)).toEqual([]);
  });

  it("updates and preserves state without logging feature settings", async () => {
    const sender = createSender();
    const debug = vi.spyOn(diag, "debug");
    await sender["storageCallback"]({});
    expect(sender["storageEnabled"]).toBe(true);
    await sender["storageCallback"](disabled);
    await sender["storageCallback"]({ other: "setting" });
    expect(sender["storageEnabled"]).toBe(false);
    expect(debug).not.toHaveBeenCalled();
    await sender["storageCallback"]({ FEATURE_LOCAL_STORAGE: '{"default":"unexpected"}' });
    expect(sender["storageEnabled"]).toBe(false);
    await sender["storageCallback"](enabled);
    expect(sender["storageEnabled"]).toBe(true);
    expect(debug).not.toHaveBeenCalled();
  });

  it("preserves enabled and disabled states for malformed feature settings", async () => {
    const sender = createSender();
    await sender["storageCallback"]({ FEATURE_LOCAL_STORAGE: "invalid" });
    expect(sender["storageEnabled"]).toBe(true);
    await sender["storageCallback"](disabled);
    await sender["storageCallback"]({ FEATURE_LOCAL_STORAGE: "invalid" });
    expect(sender["storageEnabled"]).toBe(false);
  });

  it("evaluates targeted overrides using the SDK profile", async () => {
    ConfigurationProfile.getInstance().fill({ os: "linux", component: "ext", version: "1.0.0" });
    const sender = createSender();
    await publish({
      FEATURE_LOCAL_STORAGE: JSON.stringify({
        default: "enabled",
        override: [{ os: "linux", component: "ext", ver: "1.0.0" }],
      }),
    });
    expect(sender["storageEnabled"]).toBe(false);
  });

  it("preserves files during a pause and replays them once after re-enable", async () => {
    const sender = createSender();
    await sender["persister"].push(batch);
    await sender["storageCallback"](disabled);
    await vi.advanceTimersByTimeAsync(10000);
    expect(sender.send).not.toHaveBeenCalled();
    expect(await sender["persister"].shift()).toBeNull();

    await sender["storageCallback"](enabled);
    await sender["storageCallback"](enabled);
    await vi.advanceTimersByTimeAsync(999);
    expect(sender.send).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    await Promise.all([...sender["replayOperations"]]);
    expect(sender.send).toHaveBeenCalledOnce();
    expect(await sender["persister"].shift()).toBeNull();
  });

  it("continues normal sends while rejecting new persistence during a pause", async () => {
    const sender = createSender();
    await sender["storageCallback"](disabled);
    expect((await sender.exportEnvelopes(batch)).code).toBe(ExportResultCode.SUCCESS);
    sender.send.mockResolvedValueOnce({ statusCode: 503, result: "" });
    expect((await sender.exportEnvelopes(batch)).code).toBe(ExportResultCode.FAILED);
    expect(sender["retryTimer"]).toBeNull();
    expect(await readdir(directory)).toEqual([]);
  });

  it("counts new paused writes as storage-disabled drops without logging feature state", async () => {
    const debug = vi.spyOn(diag, "debug");
    const metrics = { countDroppedItems: vi.fn() };
    const persister = new FileSystemPersist(
      "stats-test",
      { storageDirectory: directory },
      () => metrics,
      () => false,
    );
    persisters.push(persister);
    expect(await persister.push(batch)).toBe(false);
    expect(metrics.countDroppedItems).toHaveBeenCalledExactlyOnceWith(
      batch,
      DropCode.CLIENT_STORAGE_DISABLED,
    );
    expect(debug).not.toHaveBeenCalled();
  });

  it("restores a destructively shifted batch when disable wins the race", async () => {
    const sender = createSender();
    const pending = deferred<unknown[]>();
    vi.spyOn(sender["persister"], "shift").mockReturnValueOnce(pending.promise);
    const replay = sender["sendFirstPersistedFile"]();
    await sender["storageCallback"](disabled);
    pending.resolve(batch);
    await replay;
    expect(sender.send).not.toHaveBeenCalled();
    expect(await sender["persister"].shift()).toBeNull();
    await sender["storageCallback"](enabled);
    expect(await sender["persister"].shift()).toEqual(batch);
  });

  it("waits for an old replay before restarting after rapid toggles", async () => {
    const sender = createSender();
    const pending = deferred<unknown[]>();
    vi.spyOn(sender["persister"], "shift").mockReturnValueOnce(pending.promise);
    const replay = sender["sendFirstPersistedFile"]();
    await sender["storageCallback"](disabled);
    const restarting = sender["storageCallback"](enabled);
    expect(sender["startupReplayTimer"]).toBeNull();
    pending.resolve(batch);
    await Promise.all([replay, restarting]);
    expect(sender.send).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1000);
    await Promise.all([...sender["replayOperations"]]);
    expect(sender.send).toHaveBeenCalledOnce();
  });

  it("does not restart when disabled again while a prior replay is draining", async () => {
    const sender = createSender();
    const pending = deferred<unknown[]>();
    vi.spyOn(sender["persister"], "shift").mockReturnValueOnce(pending.promise);
    const replay = sender["sendFirstPersistedFile"]();
    await sender["storageCallback"](disabled);
    const restarting = sender["storageCallback"](enabled);
    await sender["storageCallback"](disabled);
    pending.resolve(batch);
    await Promise.all([replay, restarting]);
    await vi.advanceTimersByTimeAsync(10000);
    expect(sender["startupReplayTimer"]).toBeNull();
    expect(sender.send).not.toHaveBeenCalled();
  });

  it("preserves an in-flight replay retry while pausing subsequent batches", async () => {
    const sender = createSender();
    await sender["persister"].push(batch);
    const sending = deferred<void>();
    const result = deferred<SenderResult>();
    sender.send.mockImplementationOnce(() => {
      sending.resolve();
      return result.promise;
    });
    const replay = sender["sendAllPersistedFiles"]();
    await sending.promise;
    await sender["storageCallback"](disabled);
    result.resolve({ statusCode: 503, result: "", retryAfterMs: 5000 });
    await replay;
    expect(sender.send).toHaveBeenCalledOnce();
    await sender["storageCallback"](enabled);
    await vi.advanceTimersByTimeAsync(4999);
    expect(sender.send).toHaveBeenCalledOnce();
    await vi.advanceTimersByTimeAsync(1);
    await Promise.all([...sender["replayOperations"]]);
    expect(sender.send).toHaveBeenCalledTimes(2);
  });

  it.each(
    (["sendFirstPersistedFile", "sendAllPersistedFiles"] as const).flatMap((replayMethod) =>
      (["success", "permanent-failure", "retry", "partial", "pause", "shutdown"] as const).map(
        (outcome) => ({ replayMethod, outcome }),
      ),
    ),
  )(
    "reserves routed replay capacity for $replayMethod on $outcome",
    async ({ replayMethod, outcome }) => {
      const exporterRoot = join(directory, "exporter");
      const root = join(exporterRoot, "routes");
      const sender = new StorageSender({
        instrumentationKey: "",
        endpointUrl: "https://example.test",
        trackStatsbeat: false,
        isRouted: true,
        storagePartition: { exporterRoot, root, name: "a".repeat(64) },
        exporterOptions: {},
      });
      senders.push(sender);
      const competing = new FileSystemPersist("", {}, undefined, undefined, {
        exporterRoot,
        root,
        name: "b".repeat(64),
      });
      persisters.push(competing);
      const persister = sender["persister"];
      expect(persister).toBeInstanceOf(FileSystemPersist);
      if (!(persister instanceof FileSystemPersist)) {
        throw new Error("Expected real filesystem persistence");
      }
      const original: Envelope[] = [
        { name: "first", time: new Date(0), instrumentationKey: "first-key" },
        { name: "second", time: new Date(0), instrumentationKey: "second-key" },
      ];
      persister.maxBytesOnDisk = competing.maxBytesOnDisk = Buffer.byteLength(
        JSON.stringify(original),
      );
      expect(await persister.push(original)).toBe(true);

      const sending = deferred<void>();
      const result = deferred<SenderResult>();
      sender.send.mockImplementationOnce(() => {
        sending.resolve();
        return result.promise;
      });
      const replay = sender[replayMethod]();
      await sending.promise;
      let stopping: Promise<void> | undefined;
      try {
        expect(await competing.push(original)).toBe(false);
      } finally {
        if (outcome === "pause") {
          await sender["storageCallback"](disabled);
        } else if (outcome === "shutdown") {
          stopping = sender.shutdown();
        }
        if (outcome === "shutdown") {
          result.reject(new RestError("Connection reset", { code: "ECONNRESET" }));
        } else if (outcome === "partial") {
          result.resolve({
            statusCode: 206,
            result: JSON.stringify({
              itemsReceived: 2,
              itemsAccepted: 1,
              errors: [{ index: 1, statusCode: 503, message: "retry" }],
            }),
            retryAfterMs: 60_000,
          });
        } else {
          result.resolve({
            statusCode: outcome === "success" ? 200 : outcome === "permanent-failure" ? 400 : 503,
            result: "",
            retryAfterMs: 60_000,
          });
        }
        await replay;
        await stopping;
      }
      if (outcome === "pause") {
        await sender["storageCallback"](enabled);
      }
      const restored = await persister.shift();
      if (outcome === "success" || outcome === "permanent-failure") {
        expect(restored).toBeNull();
      } else {
        expect(restored).toEqual(outcome === "partial" ? [original[1]] : original);
        if (Array.isArray(restored)) {
          persister.release(restored);
        }
      }
      expect(await competing.push(original)).toBe(true);
    },
  );

  it("restores replay without following a redirect received while paused", async () => {
    const sender = createSender();
    await sender["persister"].push(batch);
    const sending = deferred<void>();
    const result = deferred<SenderResult>();
    sender.send.mockImplementationOnce(() => {
      sending.resolve();
      return result.promise;
    });
    const replay = sender["sendFirstPersistedFile"]();
    await sending.promise;
    await sender["storageCallback"](disabled);
    const error = new RestError("redirect", { statusCode: 307 });
    Object.assign(error, {
      response: { headers: createHttpHeaders({ location: "https://example.test/next" }) },
    });
    sender.send.mockReset().mockResolvedValue({ statusCode: 200, result: "" });
    result.reject(error);
    await replay;
    expect(sender.send).not.toHaveBeenCalled();
    await sender["storageCallback"](enabled);
    expect(await sender["persister"].shift()).toEqual(batch);
  });

  it("cancels retry timers and honors their deadline when re-enabled", async () => {
    const sender = createSender();
    sender["scheduleRetryTimer"](10000);
    await sender["storageCallback"](disabled);
    expect(sender["retryTimer"]).toBeNull();
    expect(sender["startupReplayTimer"]).toBeNull();
    await sender["storageCallback"](enabled);
    const shift = vi.spyOn(sender["persister"], "shift");
    await vi.advanceTimersByTimeAsync(9999);
    expect(shift).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    await Promise.all([...sender["replayOperations"]]);
    expect(shift).toHaveBeenCalledOnce();
  });

  it.each([
    { statusCode: 400, retryAfterMs: undefined, delay: 0 },
    { statusCode: 503, retryAfterMs: 5000, delay: 5000 },
  ])(
    "coalesces overlapping replay requests and honors a $statusCode response deadline",
    async ({ statusCode, retryAfterMs, delay }) => {
      const sender = createSender();
      await vi.advanceTimersByTimeAsync(1000);
      await Promise.all([...sender["replayOperations"]]);
      await sender["persister"].push(batch);
      const shift = vi.spyOn(sender["persister"], "shift");
      const sending = deferred<void>();
      const result = deferred<SenderResult>();
      sender.send.mockImplementationOnce(() => {
        sending.resolve();
        return result.promise;
      });
      const replay = sender["sendFirstPersistedFile"]();
      await sending.promise;
      const queuedBatch = [{ name: "queued", time: new Date(0) }];
      sender.send.mockResolvedValueOnce({ statusCode: 503, result: "", retryAfterMs: 1000 });
      await sender.exportEnvelopes(queuedBatch);
      await vi.advanceTimersByTimeAsync(1000);
      await Promise.all([sender["sendFirstPersistedFile"](), sender["sendAllPersistedFiles"]()]);
      const shiftsWhileSending = shift.mock.calls.length;

      result.resolve({ statusCode, result: "", retryAfterMs });
      await replay;
      expect(shiftsWhileSending).toBe(1);
      expect(sender["retryTimer"]).not.toBeNull();
      if (delay > 0) {
        await vi.advanceTimersByTimeAsync(delay - 1);
        expect(sender.send).toHaveBeenCalledTimes(2);
      }
      await vi.advanceTimersByTimeAsync(delay > 0 ? 1 : 0);
      await Promise.all([...sender["replayOperations"]]);

      expect(shift).toHaveBeenCalledTimes(2);
      expect(sender.send).toHaveBeenCalledTimes(3);
      expect(sender.send).toHaveBeenLastCalledWith(queuedBatch);
    },
  );

  it("reschedules overlapping replay requests even when the active replay rejects", async () => {
    const sender = createSender();
    await vi.advanceTimersByTimeAsync(1000);
    await Promise.all([...sender["replayOperations"]]);
    await sender["persister"].push(batch);
    const shift = deferred<unknown[]>();
    vi.spyOn(sender["persister"], "shift").mockReturnValueOnce(shift.promise);
    const replay = sender["sendFirstPersistedFile"]();
    await sender["sendFirstPersistedFile"]();
    const rejected = expect(replay).rejects.toThrow(
      "Failed to fetch persisted file. Check retry storage permissions.",
    );
    shift.reject(new Error("Disk read failed at private retry path"));
    await rejected;
    expect(sender["retryTimer"]).not.toBeNull();
    await vi.advanceTimersByTimeAsync(0);
    await Promise.all([...sender["replayOperations"]]);
    expect(sender.send).toHaveBeenCalledExactlyOnceWith(batch);
  });

  it.each(["pause", "shutdown"])("cancels overlapping replay requests on %s", async (action) => {
    const sender = createSender();
    await vi.advanceTimersByTimeAsync(1000);
    await Promise.all([...sender["replayOperations"]]);
    await sender["persister"].push(batch);
    const sending = deferred<void>();
    const result = deferred<SenderResult>();
    sender.send.mockImplementationOnce(() => {
      sending.resolve();
      return result.promise;
    });
    const replay = sender["sendFirstPersistedFile"]();
    await sending.promise;
    const queuedBatch = [{ name: "queued", time: new Date(0) }];
    sender.send.mockResolvedValueOnce({ statusCode: 503, result: "", retryAfterMs: 1000 });
    await sender.exportEnvelopes(queuedBatch);
    await vi.advanceTimersByTimeAsync(1000);
    const stopping = action === "pause" ? sender["storageCallback"](disabled) : sender.shutdown();
    result.resolve({ statusCode: 400, result: "" });
    await Promise.all([replay, stopping]);
    await vi.advanceTimersByTimeAsync(60000);

    expect(sender["retryTimer"]).toBeNull();
    expect(sender.send).toHaveBeenCalledTimes(2);
    if (action === "pause") {
      await sender["storageCallback"](enabled);
      await vi.advanceTimersByTimeAsync(1000);
      await Promise.all([...sender["replayOperations"]]);
      expect(sender.send).toHaveBeenCalledTimes(3);
      expect(sender.send).toHaveBeenLastCalledWith(queuedBatch);
    }
  });

  it("unregisters shutdown senders and cancels their maintenance timer", async () => {
    const sender = createSender();
    expect(configuration["callbacks"]).toHaveLength(1);
    await sender.shutdown();
    expect(configuration["callbacks"]).toHaveLength(0);
    await publish(disabled);
    await publish(enabled);
    await vi.advanceTimersByTimeAsync(3600000);
    expect(sender["startupReplayTimer"]).toBeNull();
    expect(sender.send).not.toHaveBeenCalled();
  });

  it("cancels cleanup immediately while shutdown waits for an in-flight replay", async () => {
    const sender = createSender();
    await sender["persister"].push(batch);
    const sending = deferred<void>();
    const result = deferred<SenderResult>();
    sender.send.mockImplementationOnce(() => {
      sending.resolve();
      return result.promise;
    });
    const replay = sender["sendFirstPersistedFile"]();
    await sending.promise;
    const closing = sender.shutdown();
    try {
      expect(vi.getTimerCount()).toBe(0);
      await vi.advanceTimersByTimeAsync(3600000);
    } finally {
      result.reject(new RestError("Connection reset", { code: "ECONNRESET" }));
      await Promise.all([replay, closing]);
    }

    expect(await sender["persister"].shift()).toEqual(batch);
  });

  it("stops a pending write before creating a file if disabled during directory setup", async () => {
    let active = true;
    const persister = createPersister(() => active);
    const setup = deferred<void>();
    const original = helpers.confirmDirExists;
    vi.spyOn(helpers, "confirmDirExists").mockImplementationOnce(async (location) => {
      await original(location);
      await setup.promise;
    });
    const write = persister.push(batch);
    active = false;
    setup.resolve();
    expect(await write).toBe(false);
    active = true;
    expect(await persister.shift()).toBeNull();
  });

  it("leaves a file in place when disabled between reading and unlinking", async () => {
    const active = vi.fn(() => true);
    const persister = createPersister(active);
    await persister.push(batch);
    active.mockReturnValueOnce(true).mockReturnValue(false);
    expect(await persister.shift()).toBeNull();
    active.mockReturnValue(true);
    expect(await persister.shift()).toEqual(batch);
  });

  it("keeps retention cleanup available while paused", async () => {
    let active = true;
    const persister = createPersister(() => active);
    await persister.push(batch);
    active = false;
    vi.setSystemTime(Date.now() + persister.fileRetemptionPeriod + 1);
    await persister.cleanExpiredFiles();
    active = true;
    expect(await persister.shift()).toBeNull();
  });

  it("never uses restoration to bypass local opt-outs or file-protection failures", async () => {
    const optedOut = createPersister(() => true, { disableOfflineStorage: true });
    expect(await optedOut.restore(batch)).toBe(false);
    FileAccessControl.OS_PROVIDES_FILE_PROTECTION = false;
    const unavailable = createPersister(() => true);
    expect(await unavailable.restore(batch)).toBe(false);
    expect(await readdir(directory)).toEqual([]);
  });
});
