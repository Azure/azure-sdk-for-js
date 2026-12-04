// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { HttpClient } from "@azure/core-rest-pipeline";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import type * as StorageBlob from "@azure/storage-blob";
import fs from "node:fs";
import nodePath from "node:path";
import type { Readable } from "node:stream";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AIProjectClient } from "../../../../src/index.js";

const uploaded = vi.hoisted(() => new Map<string, string>());
let requestCount = 0;
let datasetCreated = false;

vi.mock("@azure/storage-blob", async (importOriginal) => {
  const original = await importOriginal<typeof StorageBlob>();
  return {
    ...original,
    ContainerClient: class {
      readonly url: string;
      readonly storageClientContext = { pipeline: { addPolicy: () => undefined } };

      constructor(url: string) {
        this.url = url;
      }

      getBlockBlobClient(name: string): {
        url: string;
        uploadStream: (stream: Readable) => Promise<void>;
      } {
        return {
          url: `${this.url}/${name}`,
          uploadStream: async (stream) => {
            const chunks: Buffer[] = [];
            for await (const chunk of stream) {
              chunks.push(Buffer.from(chunk));
            }
            uploaded.set(name, Buffer.concat(chunks).toString("utf8"));
          },
        };
      }
    },
  };
});

const datasetName = "offline-dataset";
const datasetVersion = "1";
const containerUrl = "https://storage.example.test/container";
const tempBase = fileURLToPath(new URL("../../../../temp/", import.meta.url));
const secret = "OUTSIDE_SECRET_CONTENT";

function createClient(): AIProjectClient {
  const httpClient: HttpClient = {
    async sendRequest(request) {
      requestCount++;
      if (request.method !== "POST") {
        datasetCreated = true;
      }
      const body =
        request.method === "POST"
          ? {
              pendingUploadId: "offline-pending-upload-id",
              pendingUploadType: "BlobReference",
              blobReference: {
                blobUri: containerUrl,
                storageAccountArmId: "/subscriptions/test",
                credential: { credentialType: "SAS", sasUri: `${containerUrl}?sig=fake` },
              },
            }
          : { name: datasetName, version: datasetVersion, type: "uri_folder" };
      return {
        request,
        status: 200,
        headers: createHttpHeaders({ "content-type": "application/json" }),
        bodyAsText: JSON.stringify(body),
      };
    },
  };
  return new AIProjectClient(
    "https://example.test/api/projects/test-project",
    { getToken: async () => ({ token: "offline-token", expiresOnTimestamp: Infinity }) },
    { httpClient, retryOptions: { maxRetries: 0 } },
  );
}

/** Returns false when the platform does not allow creating the link (e.g. Windows without privileges). */
function trySymlink(target: string, linkPath: string, type: "file" | "dir"): boolean {
  try {
    // Junctions do not require elevated privileges on Windows.
    fs.symlinkSync(
      target,
      linkPath,
      type === "dir" && process.platform === "win32" ? "junction" : type,
    );
    return true;
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "EPERM" || code === "EACCES" || code === "ENOSYS") {
      return false;
    }
    throw error;
  }
}

describe("dataset uploads do not follow symbolic links", () => {
  let root: string;
  let uploadDir: string;
  let outsideDir: string;
  let outsideFile: string;

  beforeEach(() => {
    uploaded.clear();
    requestCount = 0;
    datasetCreated = false;
    fs.mkdirSync(tempBase, { recursive: true });
    root = fs.mkdtempSync(nodePath.join(tempBase, "dataset-symlinks-"));
    uploadDir = nodePath.join(root, "upload");
    outsideDir = nodePath.join(root, "outside");
    fs.mkdirSync(nodePath.join(uploadDir, "nested"), { recursive: true });
    fs.mkdirSync(outsideDir);
    fs.writeFileSync(nodePath.join(uploadDir, "top.txt"), "top");
    fs.writeFileSync(nodePath.join(uploadDir, "nested", "inner.txt"), "inner");
    outsideFile = nodePath.join(outsideDir, "secret.txt");
    fs.writeFileSync(outsideFile, secret);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    fs.rmSync(root, { recursive: true, force: true });
  });

  it("uploads regular and nested files", async () => {
    await createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
    expect(Object.fromEntries(uploaded)).toEqual({ "top.txt": "top", "nested/inner.txt": "inner" });
  });

  it("does not upload a symlink to a file outside the folder", async (ctx) => {
    if (!trySymlink(outsideFile, nodePath.join(uploadDir, "link.txt"), "file")) {
      ctx.skip();
    }
    await createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
    expect([...uploaded.keys()].sort()).toEqual(["nested/inner.txt", "top.txt"]);
    expect([...uploaded.values()]).not.toContain(secret);
  });

  it("does not traverse a symlink to a directory outside the folder", async (ctx) => {
    if (!trySymlink(outsideDir, nodePath.join(uploadDir, "linkdir"), "dir")) {
      ctx.skip();
    }
    await createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
    expect([...uploaded.keys()].sort()).toEqual(["nested/inner.txt", "top.txt"]);
    expect([...uploaded.values()]).not.toContain(secret);
  });

  it("rejects uploadFile on a symlink", async (ctx) => {
    const linkPath = nodePath.join(uploadDir, "link.txt");
    if (!trySymlink(outsideFile, linkPath, "file")) {
      ctx.skip();
    }
    await expect(
      createClient().datasets.uploadFile(datasetName, datasetVersion, linkPath),
    ).rejects.toThrow(/symbolic link/);
    expect(uploaded.size).toBe(0);
  });
  it("rejects uploadFolder on a symlinked folder before any network call", async (ctx) => {
    const linkPath = nodePath.join(root, "data");
    if (!trySymlink(outsideDir, linkPath, "dir")) {
      ctx.skip();
    }
    for (const folderPath of [linkPath, `${linkPath}${nodePath.sep}`, `${linkPath}/.`]) {
      await expect(
        createClient().datasets.uploadFolder(datasetName, datasetVersion, folderPath),
      ).rejects.toThrow(/folder is a symbolic link/);
    }
    expect(requestCount).toBe(0);
    expect(uploaded.size).toBe(0);
  });

  it("uploads a clean tree when the native realpath fails", async () => {
    vi.spyOn(fs.promises, "realpath").mockRejectedValue(
      Object.assign(new Error("operation not permitted"), { code: "EPERM" }),
    );
    await createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
    expect(Object.fromEntries(uploaded)).toEqual({ "top.txt": "top", "nested/inner.txt": "inner" });
  });

  it("uploads a clean tree when realpath fails only for entries", async () => {
    const originalRealpath = fs.promises.realpath.bind(fs.promises);
    vi.spyOn(fs.promises, "realpath").mockImplementation((async (path: fs.PathLike) => {
      const resolved = nodePath.resolve(String(path));
      if (resolved === nodePath.resolve(uploadDir) || String(path).startsWith("/proc/self/fd/")) {
        return originalRealpath(path);
      }
      throw Object.assign(new Error("unknown error"), { code: "EUNKNOWN" });
    }) as typeof fs.promises.realpath);
    await createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
    expect(Object.fromEntries(uploaded)).toEqual({ "top.txt": "top", "nested/inner.txt": "inner" });
  });

  it("skips links to directories when the native realpath fails", async (ctx) => {
    if (!trySymlink(outsideDir, nodePath.join(uploadDir, "linkdir"), "dir")) {
      ctx.skip();
    }
    vi.spyOn(fs.promises, "realpath").mockRejectedValue(
      Object.assign(new Error("illegal operation on a directory"), { code: "EISDIR" }),
    );
    await createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
    expect([...uploaded.keys()].sort()).toEqual(["nested/inner.txt", "top.txt"]);
    expect([...uploaded.values()]).not.toContain(secret);
  });

  it("accepts entries reported as links on Windows only when they resolve to themselves", async () => {
    // Windows reports every reparse point (e.g. cloud-file placeholders) as a link in readdir.
    const originalReaddir = fs.promises.readdir.bind(fs.promises);
    const reportedAsLinks = new Set(["upload", "nested", "top.txt"]);
    vi.spyOn(fs.promises, "readdir").mockImplementation((async (
      path: fs.PathLike,
      opts?: unknown,
    ) => {
      const entries = await originalReaddir(path, opts as never);
      for (const entry of entries as unknown as fs.Dirent[]) {
        if (typeof entry === "object" && reportedAsLinks.has(entry.name)) {
          entry.isSymbolicLink = () => true;
        }
      }
      return entries;
    }) as typeof fs.promises.readdir);
    const upload = createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
    if (process.platform === "win32") {
      await upload;
      expect(Object.fromEntries(uploaded)).toEqual({
        "top.txt": "top",
        "nested/inner.txt": "inner",
      });
    } else {
      await expect(upload).rejects.toThrow(/folder is a symbolic link/);
      expect(requestCount).toBe(0);
    }
  });

  it("does not create a dataset when enumeration fails", async () => {
    const originalReaddir = fs.promises.readdir.bind(fs.promises);
    vi.spyOn(fs.promises, "readdir").mockImplementation((async (
      path: fs.PathLike,
      opts?: unknown,
    ) => {
      if (nodePath.resolve(String(path)) === nodePath.resolve(uploadDir, "nested")) {
        throw Object.assign(new Error("permission denied"), { code: "EACCES" });
      }
      return originalReaddir(path, opts as never);
    }) as typeof fs.promises.readdir);
    await expect(
      createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir),
    ).rejects.toThrow(/permission denied/);
    expect(requestCount).toBe(0);
    expect(uploaded.size).toBe(0);
  });

  describe.runIf(process.platform === "win32")("volume GUID junctions", () => {
    const junctions: string[] = [];

    afterEach(() => {
      // Remove the links first: fs.rmSync would follow them like Node's lstat does.
      for (const junction of junctions.splice(0)) {
        fs.rmdirSync(junction);
      }
    });

    /** Creates a junction whose target is a \\?\Volume{GUID}\ path, which lstat reports as a directory. */
    async function tryVolumeJunction(target: string, linkPath: string): Promise<boolean> {
      const { execFileSync } = await import("node:child_process");
      let volume: string;
      try {
        volume = execFileSync("mountvol", [nodePath.parse(target).root, "/L"], {
          encoding: "utf8",
        }).trim();
      } catch {
        return false;
      }
      if (!/^\\\\\?\\Volume\{[0-9a-f-]+\}\\$/i.test(volume)) {
        return false;
      }
      try {
        fs.symlinkSync(
          volume + target.slice(nodePath.parse(target).root.length),
          linkPath,
          "junction",
        );
      } catch {
        return false;
      }
      junctions.push(linkPath);
      return fs.existsSync(nodePath.join(linkPath, "secret.txt"));
    }

    it("skips a volume GUID junction inside the folder", async (ctx) => {
      if (!(await tryVolumeJunction(outsideDir, nodePath.join(uploadDir, "volume-link")))) {
        ctx.skip();
      }
      await createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
      expect([...uploaded.keys()].sort()).toEqual(["nested/inner.txt", "top.txt"]);
      expect([...uploaded.values()]).not.toContain(secret);
    });

    it("skips a volume GUID junction when the native realpath fails", async (ctx) => {
      if (!(await tryVolumeJunction(outsideDir, nodePath.join(uploadDir, "volume-link")))) {
        ctx.skip();
      }
      vi.spyOn(fs.promises, "realpath").mockRejectedValue(
        Object.assign(new Error("operation not permitted"), { code: "EPERM" }),
      );
      await createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
      expect([...uploaded.keys()].sort()).toEqual(["nested/inner.txt", "top.txt"]);
      expect([...uploaded.values()]).not.toContain(secret);
    });

    it("rejects a volume GUID junction as the folder", async (ctx) => {
      const linkPath = nodePath.join(root, "volume-root");
      if (!(await tryVolumeJunction(outsideDir, linkPath))) {
        ctx.skip();
      }
      await expect(
        createClient().datasets.uploadFolder(datasetName, datasetVersion, linkPath),
      ).rejects.toThrow(/folder is a symbolic link/);
      expect(requestCount).toBe(0);
      expect(uploaded.size).toBe(0);
    });
  });

  describe("when a parent directory is swapped for a link during upload", () => {
    let subDir: string;
    let subData: string;
    let movedSubDir: string;
    let outsideIno: bigint;
    let swapped = false;

    function swap(): void {
      fs.renameSync(subDir, movedSubDir);
      if (!trySymlink(outsideDir, subDir, "dir")) {
        fs.renameSync(movedSubDir, subDir);
        throw new Error("symlinks unsupported");
      }
      swapped = true;
    }

    function unswap(): void {
      if (swapped) {
        fs.unlinkSync(subDir);
        fs.renameSync(movedSubDir, subDir);
        swapped = false;
      }
    }

    beforeEach((ctx) => {
      subDir = nodePath.join(uploadDir, "sub");
      movedSubDir = nodePath.join(root, "sub-moved");
      subData = nodePath.join(subDir, "data.txt");
      fs.mkdirSync(subDir);
      fs.writeFileSync(subData, "decoy");
      fs.writeFileSync(nodePath.join(outsideDir, "data.txt"), secret);
      outsideIno = fs.statSync(nodePath.join(outsideDir, "data.txt"), { bigint: true }).ino;
      const probe = nodePath.join(root, "probe");
      if (!trySymlink(outsideDir, probe, "dir")) {
        ctx.skip();
      }
      fs.unlinkSync(probe);
    });

    afterEach(() => {
      unswap();
    });

    /**
     * Simulates an attacker who points `sub` outside the folder while the file is enumerated with
     * lstat and opened, but restores it for the realpath containment check.
     */
    function installSwapHooks(restoreAfterOpen: boolean): { openedOutside: () => boolean } {
      let openedOutside = false;
      const isTarget = (path: unknown): boolean =>
        nodePath.resolve(String(path)) === nodePath.resolve(subData);
      const originalLstat = fs.promises.lstat.bind(fs.promises);
      const originalOpen = fs.promises.open.bind(fs.promises);
      let enumerated = false;
      vi.spyOn(fs.promises, "lstat").mockImplementation((async (
        path: fs.PathLike,
        opts?: fs.StatOptions,
      ) => {
        if (!enumerated && isTarget(path)) {
          enumerated = true;
          swap();
          try {
            return await originalLstat(path, opts);
          } finally {
            unswap();
          }
        }
        return originalLstat(path, opts);
      }) as typeof fs.promises.lstat);
      vi.spyOn(fs.promises, "open").mockImplementation(async (path, flags, mode) => {
        if (!isTarget(path)) {
          return originalOpen(path, flags, mode);
        }
        swap();
        const handle = await originalOpen(path, flags, mode);
        openedOutside = (await handle.stat({ bigint: true })).ino === outsideIno;
        if (restoreAfterOpen) {
          unswap();
        }
        return handle;
      });
      return { openedOutside: () => openedOutside };
    }

    for (const restoreAfterOpen of [false, true]) {
      it(`aborts the whole upload (restored after open: ${restoreAfterOpen})`, async () => {
        const hooks = installSwapHooks(restoreAfterOpen);
        await expect(
          createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir),
        ).rejects.toMatchObject({ name: "UploadIntegrityError" });
        expect(hooks.openedOutside()).toBe(true);
        expect([...uploaded.values()]).not.toContain(secret);
        expect(datasetCreated).toBe(false);
      });
    }
  });
});
