// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { execFile } from "@azure/core-process";
import {
  chmod,
  link,
  lstat,
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from "vitest";
import { DiagFileConsoleLogger } from "../../../../../src/shared/logging/diagFileConsoleLogger.js";
import * as diagnosticLogFile from "../../../../../src/shared/logging/diagnosticLogFile.js";

describe("DiagFileConsoleLogger", () => {
  const filename = "applicationinsights.log";
  const unix = process.platform !== "win32";
  let fixture: string;
  let directory: string;
  let logger: DiagFileConsoleLogger;

  function configure(destination?: string, logdir = directory): Mock<(...args: unknown[]) => void> {
    vi.stubEnv("APPLICATIONINSIGHTS_LOG_DESTINATION", destination);
    vi.stubEnv("APPLICATIONINSIGHTS_LOGDIR", logdir);
    logger = new DiagFileConsoleLogger();
    const sink = vi.fn<(...args: unknown[]) => void>();
    if (destination) logger["_writeToConsole"] = sink;
    return sink;
  }

  beforeEach(async () => {
    // On Unix, CI can point TMPDIR into a workspace the logger must reject.
    fixture = await mkdtemp(path.join(unix ? "/tmp" : os.tmpdir(), "monitor-diag-"));
    directory = path.join(fixture, "logs");
  });

  afterEach(async () => {
    if (logger?.["_fileCleanupTimer"]) clearInterval(logger["_fileCleanupTimer"]);
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    await rm(fixture, { recursive: true, force: true });
  });

  it("uses only the original console by default", async () => {
    configure();
    // The logger captures console.log before instrumentation patches it.
    const patched = vi.spyOn(console, "log").mockImplementation(() => {});
    await logger.logMessage("console diagnostic");
    expect(patched).not.toHaveBeenCalled();
    expect(await readdir(fixture)).toEqual([]);
    expect(logger["_fileCleanupTimer"]).toBeNull();
  });

  it("appends each diagnostic once in the default file directory", async () => {
    vi.spyOn(os, "tmpdir").mockReturnValue(fixture);
    const check = vi.spyOn(diagnosticLogFile, "getLogDirectory");
    const sink = configure("file", "");
    await Promise.all([logger.logMessage("one"), logger.logMessage("two")]);
    expect(check).toHaveBeenCalledTimes(1);
    directory = path.join(fixture, "appInsights-node");
    const active = path.join(directory, filename);
    expect(await readFile(active, "utf8")).toBe("one\r\ntwo\r\n");
    expect(sink).not.toHaveBeenCalled();
    expect(logger["_fileCleanupTimer"]).not.toBeNull();
    if (unix) {
      expect((await lstat(directory)).mode & 0o077).toBe(0);
      expect((await lstat(active)).mode & 0o077).toBe(0);
    }
  });

  it("limits a failed directory check to one batch and writes the rest of the queue", async () => {
    const sink = configure("file");
    const check = vi
      .spyOn(diagnosticLogFile, "getLogDirectory")
      .mockRejectedValueOnce(new Error("Unsafe diagnostic log directory"));
    const messages = Array.from({ length: 66 }, (_, i) => `message ${i}`);
    await Promise.all(messages.map((message) => logger.logMessage(message)));
    expect(check).toHaveBeenCalledTimes(2);
    expect(sink.mock.calls.filter((args) => args.length === 1).map(([message]) => message)).toEqual(
      messages.slice(0, 64),
    );
    expect(await readFile(path.join(directory, filename), "utf8")).toBe(
      "message 64\r\nmessage 65\r\n",
    );
  });

  it("rotates in a custom directory and retains only the newest backup", async () => {
    const sink = configure("file+console", path.relative(process.cwd(), directory));
    const now = vi.spyOn(Date, "now").mockReturnValue(10);
    logger["_maxSizeBytes"] = 1;
    await logger.logMessage("one");
    await logger.logMessage("two");
    now.mockReturnValue(20);
    await logger.logMessage("three");
    expect(sink.mock.calls).toEqual([["one"], ["two"], ["three"]]);
    expect(await readFile(path.join(directory, `10.${filename}`), "utf8")).toBe("one\r\n");
    await writeFile(path.join(directory, `5.${filename}.other`), "unrelated");
    await logger["_fileCleanupTask"]();
    expect((await readdir(directory)).sort()).toEqual([
      `20.${filename}`,
      `5.${filename}.other`,
      filename,
    ]);
    expect(await readFile(path.join(directory, `20.${filename}`), "utf8")).toBe("two\r\n");
    expect(await readFile(path.join(directory, filename), "utf8")).toBe("three\r\n");
  });

  it.each(["file", "file+console"])(
    "preserves both files on a rotation collision (%s)",
    async (destination) => {
      const sink = configure(destination);
      await logger.logMessage("original");
      const backup = path.join(directory, `42.${filename}`);
      await writeFile(backup, "existing");
      vi.spyOn(Date, "now").mockReturnValue(42);
      logger["_maxSizeBytes"] = 1;
      sink.mockClear();
      await logger.logMessage("new diagnostic");
      expect(await readFile(backup, "utf8")).toBe("existing");
      expect(await readFile(path.join(directory, filename), "utf8")).toBe("original\r\n");
      expect(sink.mock.calls.filter(([arg]) => arg === "new diagnostic")).toHaveLength(1);
      expect(sink).toHaveBeenCalledWith(
        "DiagFileConsoleLogger:",
        expect.stringContaining("Failed to log to file"),
      );
    },
  );

  it.runIf(unix).each(["default", "custom"])(
    "rejects a replaceable ancestor of the %s log directory",
    async (destination) => {
      const parent = path.join(fixture, "parent");
      await mkdir(parent, { mode: 0o700 });
      vi.spyOn(os, "tmpdir").mockReturnValue(parent);
      const dir = path.join(parent, destination === "default" ? "appInsights-node" : "logs");
      const sink = configure("file", destination === "default" ? "" : dir);
      await logger.logMessage("first");
      const backup = path.join(dir, `1.${filename}`);
      await writeFile(backup, "keep", { mode: 0o600 });
      // A private leaf is not sufficient if another user can replace it.
      await chmod(parent, 0o777);
      await logger.logMessage("console only");
      logger["_maxHistory"] = 0;
      await logger["_fileCleanupTask"]();
      expect(await readFile(path.join(dir, filename), "utf8")).toBe("first\r\n");
      expect(await readFile(backup, "utf8")).toBe("keep");
      expect(sink).toHaveBeenCalledWith("console only");
    },
  );

  it("rejects a rotation handle that does not match the active file", async () => {
    const active = path.join(fixture, filename);
    const other = path.join(fixture, "other");
    await writeFile(active, "active", { mode: 0o600 });
    await writeFile(other, "other", { mode: 0o600 });
    const entry = await lstat(active, { bigint: true });
    await expect(diagnosticLogFile.openExistingLogFile(other, entry, "rotate")).rejects.toThrow(
      "Unsafe diagnostic log file",
    );
    expect(await readFile(other, "utf8")).toBe("other");
  });

  it.runIf(process.platform === "darwin").each(["ancestor", "directory", "file"])(
    "checks macOS ACLs on the %s even when its mode is private",
    async (target) => {
      await mkdir(directory, { mode: 0o700 });
      const active = path.join(directory, filename);
      await writeFile(active, "", { mode: 0o600 });
      const entry = target === "file" ? active : target === "directory" ? directory : fixture;
      const right = target === "file" ? "append" : "delete_child";
      const sink = configure("file");
      await execFile("/bin/chmod", ["+a", `user:${os.userInfo().username} allow ${right}`, entry]);
      await logger.logMessage("owner only");
      expect(sink).not.toHaveBeenCalled();
      expect(await readFile(active, "utf8")).toBe("owner only\r\n");

      await execFile("/bin/chmod", ["+a", `group:everyone allow ${right}`, entry]);
      expect((await lstat(entry)).mode & 0o022).toBe(0);
      await logger.logMessage("console only");
      expect(sink.mock.calls.filter(([arg]) => arg === "console only")).toHaveLength(1);
      expect(sink).toHaveBeenCalledWith(
        "DiagFileConsoleLogger:",
        expect.stringContaining("Unsafe diagnostic log"),
      );
      expect(await readFile(active, "utf8")).toBe("owner only\r\n");
    },
  );

  it.runIf(unix).each(["shared", "symlink"])("rejects a %s log directory", async (kind) => {
    const sink = configure("file");
    if (kind === "shared") {
      await mkdir(directory);
      await chmod(directory, 0o777);
    } else {
      await symlink(path.join(fixture, "absent"), directory);
    }
    await logger.logMessage("console only");
    expect(sink).toHaveBeenCalledWith("console only");
    expect(sink).toHaveBeenCalledWith(
      "DiagFileConsoleLogger:",
      expect.stringContaining("Unsafe diagnostic log directory"),
    );
  });

  it.runIf(unix).each(["symlink", "hard link", "shared file", "directory"])(
    "rejects a %s as the active file",
    async (kind) => {
      const sink = configure("file");
      await mkdir(directory, { mode: 0o700 });
      const active = path.join(directory, filename);
      if (kind === "symlink") {
        await symlink(path.join(directory, "absent"), active);
      } else if (kind === "directory") {
        await mkdir(active);
      } else {
        await writeFile(active, "existing", { mode: 0o600 });
        if (kind === "hard link") await link(active, path.join(directory, "second-name"));
        else await chmod(active, 0o666);
      }
      await logger.logMessage("console only");
      expect(sink).toHaveBeenCalledWith("console only");
      expect(sink).toHaveBeenCalledWith(
        "DiagFileConsoleLogger:",
        expect.stringContaining("Unsafe diagnostic log file"),
      );
    },
  );

  it.runIf(unix)("does not delete or count unsafe entries during retention", async () => {
    const sink = configure("file");
    await mkdir(directory, { mode: 0o700 });
    const safe = `1.${filename}`;
    const unsafe = `2.${filename}`;
    await writeFile(path.join(directory, safe), "keep", { mode: 0o600 });
    await symlink(path.join(directory, "absent"), path.join(directory, unsafe));
    await logger["_fileCleanupTask"]();
    expect((await readdir(directory)).sort()).toEqual([safe, unsafe]);
    expect(sink).toHaveBeenCalledWith(
      "DiagFileConsoleLogger:",
      expect.stringContaining("Skipping unsafe"),
    );
  });
});
