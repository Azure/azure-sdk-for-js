// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { lstat, readdir, unlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { DiagLogger } from "@opentelemetry/api";
import {
  getLogDirectory,
  isSafeLogFile,
  openExistingLogFile,
  openLogFileForAppend,
} from "./diagnosticLogFile.js";

// Capture the unpatched sink to prevent recursive diagnostic collection.
const originalConsoleLog: (...args: unknown[]) => void = console.log.bind(console);
const maxWritesPerDirectoryCheck = 64;

export class DiagFileConsoleLogger implements DiagLogger {
  private _TAG = "DiagFileConsoleLogger:";
  private _cleanupTimeOut = 60 * 30 * 1000; // 30 minutes;
  private _fileCleanupTimer: NodeJS.Timeout | null = null;
  private _tempDir: string;
  private _logFileName: string;
  private _fileWrites: Promise<void> = Promise.resolve();
  private _pendingBatch?: unknown[][];
  private _logToFile = false;
  private _logToConsole = true;
  private _maxHistory: number;
  private _maxSizeBytes: number;
  private _logDestination: string | undefined;

  constructor() {
    this._logDestination = process.env.APPLICATIONINSIGHTS_LOG_DESTINATION; // destination can be one of file, console or file+console
    if (this._logDestination === "file+console") {
      this._logToFile = true;
    }
    if (this._logDestination === "file") {
      this._logToFile = true;
      this._logToConsole = false;
    }
    this._maxSizeBytes = 50000;
    this._maxHistory = 1;
    this._logFileName = "applicationinsights.log";

    this._tempDir = path.resolve(
      process.env.APPLICATIONINSIGHTS_LOGDIR || path.join(os.tmpdir(), "appInsights-node"),
    );
    if (this._logToFile) {
      if (!this._fileCleanupTimer) {
        this._fileCleanupTimer = setInterval(() => {
          // eslint-disable-next-line @typescript-eslint/no-floating-promises
          this._fileCleanupTask();
        }, this._cleanupTimeOut);
        this._fileCleanupTimer.unref();
      }
    }
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  public error(message?: any, ...args: any[]): void {
    if (this._shouldFilterResourceAttributeWarning(message, args)) {
      return;
    }
    if (this._shouldFilterAzureMonitorExporterWarning(message)) {
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    this.logMessage(message, args);
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  public warn(message?: any, ...args: any[]): void {
    if (this._shouldFilterResourceAttributeWarning(message, args)) {
      return;
    }
    if (this._shouldFilterAzureMonitorExporterWarning(message)) {
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    this.logMessage(message, args);
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  public info(message?: any, ...args: any[]): void {
    if (this._shouldFilterResourceAttributeWarning(message, args)) {
      return;
    }
    if (this._shouldFilterAzureMonitorExporterWarning(message)) {
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    this.logMessage(message, args);
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  public debug(message?: any, ...args: any[]): void {
    if (this._shouldFilterResourceAttributeWarning(message, args)) {
      return;
    }
    if (this._shouldFilterAzureMonitorExporterWarning(message)) {
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    this.logMessage(message, args);
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  public verbose(message?: any, ...args: any[]): void {
    if (this._shouldFilterResourceAttributeWarning(message, args)) {
      return;
    }
    if (this._shouldFilterAzureMonitorExporterWarning(message)) {
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    this.logMessage(message, args);
  }

  public async logMessage(message?: unknown, ...optionalParams: unknown[]): Promise<void> {
    const args = message ? [message, ...optionalParams] : optionalParams;
    if (this._logToConsole) {
      this._writeToConsole(...args);
    }
    if (this._logToFile) {
      if (!this._pendingBatch || this._pendingBatch.length === maxWritesPerDirectoryCheck) {
        const batch = [args];
        this._pendingBatch = batch;
        this._fileWrites = this._fileWrites.then(() => {
          // Writes arriving during validation or rotation belong to a later batch.
          if (this._pendingBatch === batch) this._pendingBatch = undefined;
          return this._writeBatch(batch);
        });
      } else {
        this._pendingBatch.push(args);
      }
      await this._fileWrites;
    }
  }

  private _writeToConsole(...args: unknown[]): void {
    originalConsoleLog(...args);
  }

  /**
   * Checks if the warning message should be filtered out to avoid showing
   * non-actionable warnings to customers
   */
  private _shouldFilterResourceAttributeWarning(message?: any, args?: any[]): boolean {
    const messagesToFilter = [
      "accessing resource attributes before async attributes settled",
      "resource attributes being accessed before async attributes finished",
      "async attributes settled",
      "unsettled resource attribute",
      "resource attributes accessed before async detection completed",
      "module @azure/core-tracing has been loaded before @azure/opentelemetry-instrumentation-azure-sdk",
    ];

    const stringsToInspect: string[] = [];
    if (typeof message === "string") {
      stringsToInspect.push(message.toLowerCase());
    }
    if (args && Array.isArray(args)) {
      for (const arg of args) {
        if (typeof arg === "string") {
          stringsToInspect.push(arg.toLowerCase());
        }
      }
    }

    for (const text of stringsToInspect) {
      if (messagesToFilter.some((filterText) => text.includes(filterText))) {
        return true;
      }
    }

    if (typeof message === "string") {
      const messageParts = message.split(" ");
      if (
        messageParts.length >= 3 &&
        messageParts[0].toLowerCase() === "accessing" &&
        messageParts[1].toLowerCase() === "resource" &&
        messageParts[2].toLowerCase() === "attributes"
      ) {
        return true;
      }
    }

    return false;
  }

  private _shouldFilterAzureMonitorExporterWarning(message?: any): boolean {
    if (typeof message !== "string") {
      return false;
    }

    const text = message.toLowerCase();
    if (!text.includes("otel_metrics_exporter")) {
      return false;
    }

    const matchesUnsupportedValue = text.includes("unsupported otel_metrics_exporter value");

    return matchesUnsupportedValue && text.includes("azure_monitor");
  }

  private async _writeBatch(batch: unknown[][]): Promise<void> {
    let directory: string;
    try {
      directory = await getLogDirectory(this._tempDir, true);
    } catch (error) {
      this._reportWriteFailure(error, batch);
      return;
    }
    for (const args of batch) {
      try {
        await this._storeToDisk(directory, args);
      } catch (error) {
        this._reportWriteFailure(error, [args]);
      }
    }
  }

  private _reportWriteFailure(error: unknown, messages: unknown[][]): void {
    this._writeToConsole(this._TAG, `Failed to log to file: ${String(error)}`);
    if (!this._logToConsole) {
      for (const args of messages) this._writeToConsole(...args);
    }
  }

  private async _storeToDisk(directory: string, args: unknown[]): Promise<void> {
    const active = path.join(directory, this._logFileName);
    const file = await openLogFileForAppend(active);
    try {
      const entry = await file.stat({ bigint: true });
      if (entry.size > this._maxSizeBytes) {
        const backup = path.join(directory, `${Date.now()}.${this._logFileName}`);
        // Windows append handles cannot truncate. Reopen the same file, without O_TRUNC.
        const rotation = await openExistingLogFile(active, entry, "rotate");
        try {
          await writeFile(backup, await rotation.readFile(), { flag: "wx", mode: 0o600 });
          await rotation.truncate(0);
        } finally {
          await rotation.close();
        }
      }
      await file.appendFile(`${args.join(",")}\r\n`);
    } finally {
      await file.close();
    }
  }

  private async _fileCleanupTask(): Promise<void> {
    try {
      const directory = await getLogDirectory(this._tempDir, false);
      const files: string[] = [];
      for (const name of await readdir(directory)) {
        if (/^\d+\.applicationinsights\.log$/.test(name)) {
          const filename = path.join(directory, name);
          if (await isSafeLogFile(filename, await lstat(filename, { bigint: true }))) {
            files.push(name);
          } else {
            this._writeToConsole(this._TAG, `Skipping unsafe diagnostic log backup: ${name}`);
          }
        }
      }
      files.sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
      for (const name of files.slice(0, Math.max(0, files.length - this._maxHistory))) {
        await unlink(path.join(directory, name));
      }
    } catch (error) {
      this._writeToConsole(this._TAG, `Failed to cleanup log files: ${String(error)}`);
    }
  }
}
