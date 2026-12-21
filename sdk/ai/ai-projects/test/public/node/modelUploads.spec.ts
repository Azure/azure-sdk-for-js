// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AIProjectClient } from "@azure/ai-projects";
import type { HttpClient, PipelineRequest } from "@azure/core-rest-pipeline";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import fs, { readFileSync } from "node:fs";
import nodePath from "node:path";
import type { Readable } from "node:stream";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const storage = vi.hoisted(() => ({
  construct: vi.fn<(url: string) => void>(),
  upload: vi.fn<(name: string, data: Buffer) => Promise<void>>(),
  uploaded: new Set<string>(),
}));

vi.mock("@azure/storage-blob", () => ({
  BlobServiceClient: class {
    constructor(url: string) {
      storage.construct(url);
    }

    getContainerClient(): {
      listBlobsFlat: (options: { prefix?: string }) => AsyncIterable<{ name: string }>;
      getBlockBlobClient: (name: string) => {
        uploadStream: (stream: Readable) => Promise<{ etag?: string }>;
      };
    } {
      return {
        async *listBlobsFlat({ prefix = "" }) {
          for (const name of storage.uploaded) {
            if (name.startsWith(prefix)) {
              yield { name };
            }
          }
        },
        getBlockBlobClient: (name: string) => ({
          uploadStream: async (stream: Readable) => {
            const chunks: Buffer[] = [];
            for await (const chunk of stream) {
              chunks.push(Buffer.from(chunk));
            }
            await storage.upload(name.slice(name.indexOf("/") + 1), Buffer.concat(chunks));
            storage.uploaded.add(name);
            return {};
          },
        }),
      };
    }
  },
}));

const fixtureFolder = new URL("./datasets/data/sample_folder/", import.meta.url);
const blobUri = "https://storage.example.test/model";
const sasUri = `${blobUri}?sig=OFFLINE_FAKE_SIGNATURE`;

function createClient(): { client: AIProjectClient; requests: PipelineRequest[] } {
  const requests: PipelineRequest[] = [];
  let polls = 0;
  const httpClient: HttpClient = {
    async sendRequest(request) {
      requests.push(request);
      const pathname = new URL(request.url).pathname;
      let status = 200;
      let body: object;
      if (request.method === "POST" && pathname.endsWith("/startPendingUpload")) {
        body = {
          pendingUploadId: "pending-model",
          pendingUploadType: "TemporaryBlobReference",
          version: "1",
          blobReference: { blobUri, credential: { credentialType: "SAS", sasUri } },
        };
      } else if (request.method === "POST" && pathname.endsWith("/createAsync")) {
        status = 202;
        body = {};
      } else if (request.method === "GET" && pathname.endsWith("/models/model/versions/1")) {
        polls++;
        status = polls === 1 ? 404 : 200;
        body =
          status === 404
            ? { error: { code: "NotFound", message: "Model is not ready." } }
            : { name: "model", version: "1", blobUri };
      } else {
        throw new Error(`Unexpected request: ${request.method} ${request.url}`);
      }
      return {
        request,
        status,
        headers: createHttpHeaders({ "content-type": "application/json" }),
        bodyAsText: JSON.stringify(body),
      };
    },
  };

  return {
    client: new AIProjectClient(
      "https://example.test/api/projects/test-project",
      { getToken: async () => ({ token: "offline-token", expiresOnTimestamp: Infinity }) },
      { httpClient, retryOptions: { maxRetries: 0 } },
    ),
    requests,
  };
}

describe("Node.js model uploads", () => {
  beforeEach(() => {
    storage.uploaded.clear();
    storage.construct.mockClear();
    storage.upload.mockReset().mockResolvedValue(undefined);
  });

  it("uploads local files and polls for the model version", async () => {
    const { client, requests } = createClient();
    const result = await client.beta.models.create("model", "1", fileURLToPath(fixtureFolder), {
      pollingInterval: 0,
      weightType: "FullWeight",
      description: "Offline model",
    });

    expect(result).toMatchObject({ name: "model", version: "1", blobUri });
    expect(storage.construct).toHaveBeenCalledExactlyOnceWith(sasUri);
    expect(storage.upload).toHaveBeenCalledTimes(2);
    for (const name of ["sample_file1.txt", "sample_file2.txt"]) {
      expect(storage.upload).toHaveBeenCalledWith(name, readFileSync(new URL(name, fixtureFolder)));
    }
    expect(requests.map((request) => request.method)).toEqual(["POST", "POST", "GET", "GET"]);
    const body = JSON.parse(String(requests[1].body));
    expect(body).toMatchObject({
      blobUri: expect.stringMatching(
        /^https:\/\/storage\.example\.test\/model\/upload-[\da-f-]+\/$/,
      ),
      weightType: "FullWeight",
      description: "Offline model",
    });
    const prefix = body.blobUri.slice(blobUri.length + 1);
    expect([...storage.uploaded].sort()).toEqual(
      ["sample_file1.txt", "sample_file2.txt"].map((name) => `${prefix}${name}`),
    );
  });

  it("propagates upload failures without registering a model version", async () => {
    const { client, requests } = createClient();
    const failure = new Error("Model upload failed.");
    storage.upload.mockRejectedValueOnce(failure);

    await expect(
      client.beta.models.create("model", "1", fileURLToPath(fixtureFolder)),
    ).rejects.toBe(failure);
    expect(requests.map((request) => request.method)).toEqual(["POST"]);
  });
});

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

describe("Node.js model uploads do not follow symbolic links", () => {
  const tempBase = fileURLToPath(new URL("../../../temp/", import.meta.url));
  const externalContent = "EXTERNAL_MODEL_CONTENT";
  let root: string;
  let sourceDir: string;
  let externalDir: string;
  let externalFile: string;

  function uploadedNames(): string[] {
    return storage.upload.mock.calls.map(([name]) => name).sort();
  }

  beforeEach(() => {
    storage.uploaded.clear();
    storage.construct.mockClear();
    storage.upload.mockReset().mockResolvedValue(undefined);
    fs.mkdirSync(tempBase, { recursive: true });
    root = fs.mkdtempSync(nodePath.join(tempBase, "model-symlinks-"));
    sourceDir = nodePath.join(root, "model");
    externalDir = nodePath.join(root, "external");
    fs.mkdirSync(nodePath.join(sourceDir, "nested"), { recursive: true });
    fs.mkdirSync(externalDir);
    fs.writeFileSync(nodePath.join(sourceDir, "weights.bin"), "weights");
    fs.writeFileSync(nodePath.join(sourceDir, "nested", "config.json"), "{}");
    externalFile = nodePath.join(externalDir, "external.txt");
    fs.writeFileSync(externalFile, externalContent);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    fs.rmSync(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  });

  async function createModel(source: string): Promise<PipelineRequest[]> {
    const { client, requests } = createClient();
    await client.beta.models.create("model", "1", source, { pollingInterval: 0 });
    return requests;
  }

  async function expectRejectedBeforeUpload(source: string, message: RegExp): Promise<void> {
    const { client, requests } = createClient();
    await expect(
      client.beta.models.create("model", "1", source, { pollingInterval: 0 }),
    ).rejects.toThrow(message);
    expect(requests).toHaveLength(0);
    expect(storage.upload).not.toHaveBeenCalled();
  }

  function linkMessage(relativePath: string): RegExp {
    return new RegExp(
      `'${relativePath}' is a symbolic link or junction, which is not supported\\. Model sources must contain only regular files\\. .*Hugging Face Hub cache.*copy them into a regular folder first`,
    );
  }

  it("rejects a symlink to a file with guidance", async (ctx) => {
    if (!trySymlink(externalFile, nodePath.join(sourceDir, "link.txt"), "file")) {
      ctx.skip();
    }
    await expectRejectedBeforeUpload(sourceDir, linkMessage("link.txt"));
  });

  it("rejects a link to a directory with guidance", async (ctx) => {
    if (!trySymlink(externalDir, nodePath.join(sourceDir, "nested", "linkdir"), "dir")) {
      ctx.skip();
    }
    await expectRejectedBeforeUpload(sourceDir, linkMessage("nested/linkdir"));
  });

  it("rejects a link loop", async (ctx) => {
    if (!trySymlink(sourceDir, nodePath.join(sourceDir, "nested", "loop"), "dir")) {
      ctx.skip();
    }
    await expectRejectedBeforeUpload(sourceDir, linkMessage("nested/loop"));
  });

  it("rejects an entry that the directory listing reports as a link", async () => {
    const nested = nodePath.resolve(sourceDir, "nested");
    const originalReaddir = fs.promises.readdir.bind(fs.promises);
    const originalRealpath = fs.promises.realpath.bind(fs.promises);
    vi.spyOn(fs.promises, "readdir").mockImplementation((async (
      path: fs.PathLike,
      opts?: unknown,
    ) => {
      const entries = await originalReaddir(path, opts as never);
      if (nodePath.resolve(String(path)) === nodePath.resolve(sourceDir)) {
        for (const entry of entries as unknown as fs.Dirent[]) {
          if (entry.name === "nested") {
            entry.isSymbolicLink = () => true;
          }
        }
      }
      return entries;
    }) as typeof fs.promises.readdir);
    vi.spyOn(fs.promises, "realpath").mockImplementation((async (path: fs.PathLike) =>
      nodePath.resolve(String(path)) === nested
        ? originalRealpath(externalDir)
        : originalRealpath(path)) as typeof fs.promises.realpath);
    await expectRejectedBeforeUpload(sourceDir, linkMessage("nested"));
  });

  it("rejects a folder that contains only links", async (ctx) => {
    fs.rmSync(nodePath.join(sourceDir, "nested"), { recursive: true });
    fs.rmSync(nodePath.join(sourceDir, "weights.bin"));
    if (!trySymlink(externalDir, nodePath.join(sourceDir, "snapshot"), "dir")) {
      ctx.skip();
    }
    await expectRejectedBeforeUpload(sourceDir, linkMessage("snapshot"));
  });

  it("rejects a folder that contains no files", async () => {
    fs.rmSync(nodePath.join(sourceDir, "nested", "config.json"));
    fs.rmSync(nodePath.join(sourceDir, "weights.bin"));
    await expectRejectedBeforeUpload(
      sourceDir,
      /^The provided folder contains no files to upload\.$/,
    );
  });

  it("rejects a symlinked source folder before any network call", async (ctx) => {
    const linkPath = nodePath.join(root, "linked-model");
    if (!trySymlink(externalDir, linkPath, "dir")) {
      ctx.skip();
    }
    const { client, requests } = createClient();
    for (const source of [linkPath, `${linkPath}${nodePath.sep}`, `${linkPath}/.`]) {
      await expect(client.beta.models.create("model", "1", source)).rejects.toThrow(
        /folder is a symbolic link/,
      );
    }
    expect(requests).toHaveLength(0);
    expect(storage.upload).not.toHaveBeenCalled();
  });

  it("rejects a missing source folder before any network call", async () => {
    const { client, requests } = createClient();
    await expect(
      client.beta.models.create("model", "1", nodePath.join(root, "missing")),
    ).rejects.toThrow(/does not exist/);
    expect(requests).toHaveLength(0);
  });

  it("rejects an empty source path before accessing the filesystem", async () => {
    const lstat = vi.spyOn(fs.promises, "lstat").mockRejectedValue(new Error("Unexpected lstat"));
    await expectRejectedBeforeUpload("", /path must not be empty/);
    expect(lstat).not.toHaveBeenCalled();
  });

  it.each([
    {
      change: "overwritten",
      update: (target: string, newTime: Date): void => {
        fs.writeFileSync(target, "updated");
        fs.utimesSync(target, newTime, newTime);
      },
    },
    {
      change: "truncated",
      update: (target: string, newTime: Date): void => {
        fs.writeFileSync(target, "");
        fs.utimesSync(target, newTime, newTime);
      },
    },
  ])("does not register a model when a file is $change during transfer", async ({ update }) => {
    const { client, requests } = createClient();
    const target = nodePath.join(sourceDir, "weights.bin");
    const newTime = new Date("2025-01-01T00:00:00Z");
    storage.upload.mockImplementation(async (name) => {
      if (name === "weights.bin") {
        update(target, newTime);
      }
    });

    await expect(
      client.beta.models.create("model", "1", sourceDir, { pollingInterval: 0 }),
    ).rejects.toThrow(/weights\.bin.*changed during upload/);
    expect(storage.upload).toHaveBeenCalledWith("weights.bin", Buffer.from("weights"));
    expect(requests.map((request) => request.method)).toEqual(["POST"]);
  });

  it.skipIf(process.platform === "win32")("skips FIFOs", async () => {
    const { execFileSync } = await import("node:child_process");
    execFileSync("mkfifo", [nodePath.join(sourceDir, "pipe")]);
    await createModel(sourceDir);
    expect(uploadedNames()).toEqual(["nested/config.json", "weights.bin"]);
  });
});
