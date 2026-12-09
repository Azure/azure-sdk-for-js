// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { execFile } from "@azure/core-process";
import { constants, type BigIntStats } from "node:fs";
import { lstat, mkdir, open, readlink, type FileHandle } from "node:fs/promises";
import path from "node:path";

const isWindows = process.platform === "win32";
const appendFlags = constants.O_WRONLY | constants.O_APPEND;
const readOnlyRights = new Set([
  "read",
  "list",
  "execute",
  "search",
  "readattr",
  "readextattr",
  "readsecurity",
  "file_inherit",
  "directory_inherit",
  "limit_inherit",
  "only_inherit",
]);

async function hasSafeMacAcl(filename: string, uid: number): Promise<boolean> {
  // -n prints ACL principals as UUIDs, -q keeps each filename on one line.
  const options = { env: { LC_ALL: "C" }, encoding: "utf8", timeout: 5000 } as const;
  const { stdout, stderr } = await execFile("/bin/ls", ["-ldneq", filename], options);
  const [header, ...entries] = stdout.trimEnd().split("\n");
  if (
    stderr ||
    !/^[d-][rwxstST-]{9}[@+% ]/.test(header) ||
    (header[10] === "+" && !entries.length)
  ) {
    return false;
  }
  let owner: string | undefined;
  for (const entry of entries) {
    const ace = /^\s*\d+: ([\dA-F-]{36})(?: inherited)? (allow|deny) ([\w,]+)$/i.exec(entry);
    if (!ace) return false;
    const [, principal, type, rights] = ace;
    if (type === "deny" || rights.split(",").every((right) => readOnlyRights.has(right))) continue;
    if (owner === undefined) {
      const args = ["getuuid", "-u", String(uid)];
      const result = await execFile("/usr/bin/dsmemberutil", args, options);
      owner = result.stdout.trim().toUpperCase();
    }
    if (principal.toUpperCase() !== owner) return false;
  }
  return true;
}

function isFsError(error: unknown, code: string): boolean {
  return error instanceof Error && "code" in error && error.code === code;
}

/**
 * Check from the root down: once a component is trusted, another user must not be
 * able to replace its children. A sticky ancestor (e.g. /tmp) also protects a
 * trusted owner's child, but is never suitable as the log directory itself.
 */
export async function getLogDirectory(directory: string, create: boolean): Promise<string> {
  async function check(requested: string, leaf: boolean, links: number): Promise<string> {
    const parent = path.dirname(requested);
    const current =
      parent === requested
        ? requested
        : path.join(await check(parent, false, links), path.basename(requested));
    if (leaf && create) {
      try {
        await mkdir(current, { mode: 0o700 });
      } catch (error) {
        if (!isFsError(error, "EEXIST")) throw error;
      }
    }
    const stats = await lstat(current);
    // Allow system aliases such as macOS /var. Validate the target's ancestry
    // too, and only use the checked path, not the alias, for subsequent I/O.
    if (
      !isWindows &&
      !leaf &&
      stats.isSymbolicLink() &&
      stats.uid === 0 &&
      links < 40 &&
      ((await lstat(path.dirname(current))).mode & 0o022) === 0
    ) {
      return check(path.resolve(path.dirname(current), await readlink(current)), false, links + 1);
    }
    const trustedOwner = stats.uid === process.geteuid?.() || (!leaf && stats.uid === 0);
    const protectedEntries = (stats.mode & 0o022) === 0 || (!leaf && (stats.mode & 0o1000) !== 0);
    if (
      !stats.isDirectory() ||
      (!isWindows && !(trustedOwner && protectedEntries)) ||
      (process.platform === "darwin" && !(await hasSafeMacAcl(current, stats.uid)))
    ) {
      throw new Error(`Unsafe diagnostic log directory: ${current}`);
    }
    return current;
  }
  return check(directory, true, 0);
}

function isLogFile(stats: BigIntStats): boolean {
  return (
    stats.isFile() &&
    stats.nlink === 1n &&
    (isWindows || (Number(stats.uid) === process.geteuid?.() && (stats.mode & 0o022n) === 0n))
  );
}

export async function isSafeLogFile(filename: string, stats: BigIntStats): Promise<boolean> {
  return (
    isLogFile(stats) &&
    (process.platform !== "darwin" || hasSafeMacAcl(filename, Number(stats.uid)))
  );
}

export async function openLogFileForAppend(filename: string): Promise<FileHandle> {
  try {
    return await open(filename, appendFlags | constants.O_CREAT | constants.O_EXCL, 0o600);
  } catch (error) {
    if (!isFsError(error, "EEXIST")) throw error;
  }

  return openExistingLogFile(filename, await lstat(filename, { bigint: true }), "append");
}

export async function openExistingLogFile(
  filename: string,
  entry: BigIntStats,
  operation: "append" | "rotate",
): Promise<FileHandle> {
  if (!(await isSafeLogFile(filename, entry))) {
    throw new Error(`Unsafe diagnostic log file: ${filename}`);
  }
  const flags = operation === "append" ? appendFlags : constants.O_RDWR;
  const handle = await open(
    filename,
    flags | (isWindows ? 0 : constants.O_NOFOLLOW | constants.O_NONBLOCK),
  );
  try {
    const actual = await handle.stat({ bigint: true });
    if (!isLogFile(actual) || actual.dev !== entry.dev || actual.ino !== entry.ino) {
      throw new Error(`Unsafe diagnostic log file: ${filename}`);
    }
    return handle;
  } catch (error) {
    await handle.close();
    throw error;
  }
}
