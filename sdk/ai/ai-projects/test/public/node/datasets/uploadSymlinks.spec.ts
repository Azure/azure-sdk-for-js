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
});
