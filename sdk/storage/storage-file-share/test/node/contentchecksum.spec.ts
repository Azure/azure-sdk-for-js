// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import * as buffer from "node:buffer";
import * as fs from "node:fs";
import * as path from "node:path";
import { Readable } from "node:stream";
import { arrayBuffer } from "node:stream/consumers";

import { isLiveMode } from "@azure-tools/test-recorder";
import type { Recorder } from "@azure-tools/test-recorder";
import type { FullOperationResponse } from "@azure-rest/core-client";
import { createHttpHeaders, createPipelineRequest } from "@azure/core-rest-pipeline";
import { StorageCRC64Calculator, structuredMessageEncoding } from "@azure/storage-common";
import type { ShareClient } from "../../src/index.js";
import { ShareFileClient } from "../../src/index.js";
import { addStorageCompatResponse } from "../../src/generated/static-helpers/storageCompatResponse.js";
import {
  createRandomLocalFile,
  // compareBodyWithUint8Array,
  getBSU,
  getUniqueName,
  createAndStartRecorder,
} from "../utils/index.js";
import { describe, it, assert, expect, beforeEach, afterEach, beforeAll, afterAll } from "vitest";
import { readStreamToLocalFileWithLogs } from "../utils/testutils.node.js";
import { RetriableReadableStreamOptions } from "../../src/utils/RetriableReadableStream.js";

// uploadData
// uploadFile
// downloadToBuffer
// downloadToFile
// uploadStream

describe("ContentChecksumValidation with client config - CRC64", () => {
  let shareName: string;
  let shareClient: ShareClient;
  let fileName: string;
  let fileClient: ShareFileClient;
  let recorder: Recorder;
  let tempFileSmall: string;
  let tempFileSmallLength: number;
  let tempFileLarge: string;
  let tempFileLargeLength: number;
  const tempFolderPath = "temp";
  const timeoutForLargeFileUploadingTest = 30 * 60 * 1000;

  beforeEach(async (ctx) => {
    recorder = await createAndStartRecorder(ctx);
    await recorder.addSanitizers(
      {
        removeHeaderSanitizer: {
          headersForRemoval: ["x-ms-file-rename-source", "x-ms-copy-source"],
        },
      },
      ["record", "playback"],
    );
    const serviceClient = getBSU(recorder, {
      uploadContentChecksumAlgorithm: "StorageCrc64",
      downloadContentChecksumAlgorithm: "StorageCrc64",
    });
    shareName = recorder.variable("share", getUniqueName("share"));
    shareClient = serviceClient.getShareClient(shareName);
    await shareClient.create();

    fileName = recorder.variable("file", getUniqueName("file"));
    fileClient = shareClient.getDirectoryClient("").getFileClient(fileName);
  });

  afterEach(async () => {
    if (shareClient) {
      await shareClient.delete({ deleteSnapshots: "include" });
    }
    await recorder.stop();
  });

  beforeAll(async () => {
    if (!fs.existsSync(tempFolderPath)) {
      fs.mkdirSync(tempFolderPath);
    }
    tempFileLarge = await createRandomLocalFile(tempFolderPath, 257, 1024 * 1024);
    tempFileLargeLength = 257 * 1024 * 1024;
    tempFileSmall = await createRandomLocalFile(tempFolderPath, 15, 1024 * 1024);
    tempFileSmallLength = 15 * 1024 * 1024;
  });

  afterAll(async () => {
    fs.unlinkSync(tempFileLarge);
    fs.unlinkSync(tempFileSmall);
  });

  it(
    "uploadFile should success for large data",
    { timeout: timeoutForLargeFileUploadingTest },
    async (ctx) => {
      if (!isLiveMode()) {
        ctx.skip();
      }
      await fileClient.uploadFile(tempFileLarge, {
        concurrency: 20,
        rangeSize: 4 * 1024 * 1024,
      });

      const downloadedFilePath = recorder.variable(
        "downloadedtofile.",
        getUniqueName("downloadedtofile."),
      );

      const downloadResponse = await fileClient.downloadToFile(
        downloadedFilePath,
        undefined,
        undefined,
        {
          contentChecksumAlgorithm: "Auto",
        },
      );
      assert.equal(
        downloadResponse.readableStreamBody,
        undefined,
        "Expecting response.readableStreamBody to be undefined.",
      );

      const downloadedData = await fs.readFileSync(downloadedFilePath);
      const uploadedData = await fs.readFileSync(tempFileLarge);

      fs.unlinkSync(downloadedFilePath);
      assert.ok(downloadedData.equals(uploadedData));
    },
  );

  it("uploadFile should success for small data", async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }
    await fileClient.uploadFile(tempFileSmall, {
      concurrency: 20,
      rangeSize: 4 * 1024 * 1024,
    });

    const downloadResponse = await fileClient.download(0);
    const downloadedFile = path.join(
      tempFolderPath,
      recorder.variable("downloadfile.", getUniqueName("downloadfile.")),
    );
    await readStreamToLocalFileWithLogs(downloadResponse.readableStreamBody!, downloadedFile);

    const downloadedData = await fs.readFileSync(downloadedFile);
    const uploadedData = await fs.readFileSync(tempFileSmall);

    fs.unlinkSync(downloadedFile);
    assert.ok(downloadedData.equals(uploadedData));
  });

  it("uploadFile should abort for large data", async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }
    const aborter = AbortSignal.timeout(1);

    try {
      await fileClient.uploadFile(tempFileLarge, {
        abortSignal: aborter,
        concurrency: 20,
        rangeSize: 4 * 1024 * 1024,
      });
      assert.fail();
    } catch (err: any) {
      assert.equal(err.name, "AbortError");
    }
  });

  it("uploadFile should abort for small data", async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }
    const aborter = AbortSignal.timeout(1);

    try {
      await fileClient.uploadFile(tempFileSmall, {
        abortSignal: aborter,
        concurrency: 20,
        rangeSize: 4 * 1024 * 1024,
      });
      assert.fail();
    } catch (err: any) {
      assert.equal(err.name, "AbortError");
    }
  });

  it("uploadFile should update progress for large data", async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }
    let eventTriggered = false;
    const aborter = new AbortController();

    try {
      await fileClient.uploadFile(tempFileLarge, {
        abortSignal: aborter.signal,
        concurrency: 20,
        onProgress: (ev) => {
          assert.ok(ev.loadedBytes);
          eventTriggered = true;
          aborter.abort();
        },
        rangeSize: 4 * 1024 * 1024,
      });
    } catch (err: any) {
      assert.equal(
        err.message,
        "The operation was aborted. Rejecting from abort signal callback while making request.",
        "Unexpected error caught: " + err,
      );
    }
    assert.ok(eventTriggered);
  });

  it("uploadFile should update progress for small data", async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }
    let eventTriggered = false;
    const aborter = new AbortController();

    try {
      await fileClient.uploadFile(tempFileSmall, {
        abortSignal: aborter.signal,
        concurrency: 20,
        onProgress: (ev) => {
          assert.ok(ev.loadedBytes);
          eventTriggered = true;
          aborter.abort();
        },
        rangeSize: 4 * 1024 * 1024,
      });
    } catch (err: any) {
      assert.equal(
        err.message,
        "The operation was aborted. Rejecting from abort signal callback while making request.",
        "Unexpected error caught: " + err,
      );
    }
    assert.ok(eventTriggered);
  });

  it("uploadStream should success", { timeout: timeoutForLargeFileUploadingTest }, async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }
    const rs = fs.createReadStream(tempFileLarge);
    await fileClient.uploadStream(rs, tempFileLargeLength, 4 * 1024 * 1024, 20);

    const downloadResponse = await fileClient.download(0);

    const downloadFilePath = path.join(
      tempFolderPath,
      recorder.variable("downloadFile", getUniqueName("downloadFile")),
    );
    await readStreamToLocalFileWithLogs(downloadResponse.readableStreamBody!, downloadFilePath);

    const downloadedBuffer = fs.readFileSync(downloadFilePath);
    const uploadedBuffer = fs.readFileSync(tempFileLarge);
    assert.ok(uploadedBuffer.equals(downloadedBuffer));

    fs.unlinkSync(downloadFilePath);
  });

  it("uploadStream should abort", async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }
    const rs = fs.createReadStream(tempFileLarge);
    const aborter = AbortSignal.timeout(1);

    try {
      await fileClient.uploadStream(rs, tempFileLargeLength, 4 * 1024 * 1024, 20, {
        abortSignal: aborter,
      });
      assert.fail();
    } catch (err: any) {
      assert.equal(err.name, "AbortError");
    }
  });

  it(
    "uploadStream should update progress event",
    { timeout: timeoutForLargeFileUploadingTest },
    async (ctx) => {
      if (!isLiveMode()) {
        ctx.skip();
      }
      const rs = fs.createReadStream(tempFileLarge);
      let eventTriggered = false;

      await fileClient.uploadStream(rs, tempFileLargeLength, 4 * 1024 * 1024, 20, {
        onProgress: (ev) => {
          assert.ok(ev.loadedBytes);
          eventTriggered = true;
        },
      });
      assert.ok(eventTriggered);
    },
  );

  it("uploadData should work with Buffer, ArrayBuffer and ArrayBufferView", async () => {
    const byteLength = 10;
    const arrayBuf = new ArrayBuffer(byteLength);
    const uint8Array = new Uint8Array(arrayBuf);
    for (let i = 0; i < byteLength; i++) {
      uint8Array[i] = i;
    }

    await fileClient.uploadData(arrayBuf);
    const res = await fileClient.downloadToBuffer();
    assert.ok(res.equals(Buffer.from(arrayBuf)));

    const uint8ArrayPartial = new Uint8Array(arrayBuf, 1, 3);
    await fileClient.uploadData(uint8ArrayPartial);
    const res1 = await fileClient.downloadToBuffer();
    assert.ok(res1.equals(Buffer.from(arrayBuf, 1, 3)));

    const uint16Array = new Uint16Array(arrayBuf, 4, 2);
    await fileClient.uploadData(uint16Array);
    const res2 = await fileClient.downloadToBuffer();
    assert.ok(res2.equals(Buffer.from(arrayBuf, 4, 2 * 2)));

    const buf = Buffer.from(arrayBuf, 0, 5);
    await fileClient.uploadData(buf);
    const res3 = await fileClient.downloadToBuffer();
    assert.ok(res3.equals(buf));
  });

  it(
    "downloadToBuffer should success",
    { timeout: timeoutForLargeFileUploadingTest },
    async (ctx) => {
      if (!isLiveMode()) {
        ctx.skip();
      }
      const rs = fs.createReadStream(tempFileLarge);
      await fileClient.uploadStream(rs, tempFileLargeLength, 4 * 1024 * 1024, 20);

      const buf = Buffer.alloc(tempFileLargeLength);
      await fileClient.downloadToBuffer(buf, undefined, undefined, {
        concurrency: 20,
        rangeSize: 4 * 1024 * 1024,
      });

      const localFileContent = fs.readFileSync(tempFileLarge);
      assert.ok(localFileContent.equals(buf));
    },
  );

  it(
    "downloadToBuffer should succeed - without passing the buffer",
    { timeout: timeoutForLargeFileUploadingTest },
    async (ctx) => {
      if (!isLiveMode()) {
        ctx.skip();
      }
      const rs = fs.createReadStream(tempFileLarge);
      await fileClient.uploadStream(rs, tempFileLargeLength, 4 * 1024 * 1024, 20);

      const buf = await fileClient.downloadToBuffer(0, undefined, {
        concurrency: 20,
        rangeSize: 4 * 1024 * 1024,
      });

      const localFileContent = fs.readFileSync(tempFileLarge);
      assert.ok(localFileContent.equals(buf));
    },
  );

  it("downloadToBuffer should throw an error if the count (size in bytes) is too large", async () => {
    let error;
    try {
      // casting to "any" is required since @types/node@8 doesn't have `constants` though it is present on the `buffer`,
      // "as any" can be removed once we move from @types/node v8 to v10
      await fileClient.downloadToBuffer(undefined, (buffer as any).constants.MAX_LENGTH + 1);
    } catch (err: any) {
      error = err;
    }
    assert.ok(
      error.message.includes("Unable to allocate a buffer of size:"),
      "Error is not thrown when the count (size in bytes) is too large",
    );
  });

  it("fileClient.downloadToBuffer should success when downloading a range inside file", async () => {
    await fileClient.create(8);
    await fileClient.uploadRange("aaaabbbb", 0, 8);

    const buf = Buffer.alloc(4);
    await fileClient.downloadToBuffer(buf, 4, 4, {
      rangeSize: 4,
      maxRetryRequestsPerRange: 5,
      concurrency: 1,
    });
    assert.deepStrictEqual(buf.toString(), "bbbb");

    await fileClient.downloadToBuffer(buf, 3, 4, {
      rangeSize: 4,
      maxRetryRequestsPerRange: 5,
      concurrency: 1,
    });
    assert.deepStrictEqual(buf.toString(), "abbb");

    await fileClient.downloadToBuffer(buf, 2, 4, {
      rangeSize: 4,
      maxRetryRequestsPerRange: 5,
      concurrency: 1,
    });
    assert.deepStrictEqual(buf.toString(), "aabb");

    await fileClient.downloadToBuffer(buf, 1, 4, {
      rangeSize: 4,
      maxRetryRequestsPerRange: 5,
      concurrency: 1,
    });
    assert.deepStrictEqual(buf.toString(), "aaab");

    await fileClient.downloadToBuffer(buf, 0, 4, {
      rangeSize: 4,
      maxRetryRequestsPerRange: 5,
      concurrency: 1,
    });
    assert.deepStrictEqual(buf.toString(), "aaaa");
  });

  it(
    "downloadToBuffer should abort",
    { timeout: timeoutForLargeFileUploadingTest },
    async (ctx) => {
      if (!isLiveMode()) {
        ctx.skip();
      }
      const rs = fs.createReadStream(tempFileLarge);
      await fileClient.uploadStream(rs, tempFileLargeLength, 4 * 1024 * 1024, 20);

      try {
        const buf = Buffer.alloc(tempFileLargeLength);
        await fileClient.downloadToBuffer(buf, 0, undefined, {
          abortSignal: AbortSignal.timeout(1),
          concurrency: 20,
          rangeSize: 4 * 1024 * 1024,
        });
        assert.fail();
      } catch (err: any) {
        assert.equal(err.name, "AbortError");
      }
    },
  );

  it("downloadToBuffer should update progress event", async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }
    const rs = fs.createReadStream(tempFileSmall);
    await fileClient.uploadStream(rs, tempFileSmallLength, 4 * 1024 * 1024, 10);

    let eventTriggered = false;
    const buf = Buffer.alloc(tempFileSmallLength);
    const aborter = new AbortController();
    try {
      await fileClient.downloadToBuffer(buf, 0, undefined, {
        abortSignal: aborter.signal,
        concurrency: 1,
        onProgress: () => {
          eventTriggered = true;
          aborter.abort();
        },
        rangeSize: 1 * 1024,
      });
    } catch (err: any) {
      assert.equal(
        err.message,
        "The operation was aborted. Request has already been canceled.",
        "Unexpected error caught: " + err,
      );
    }
    assert.ok(eventTriggered);
  });

  it("fileClient.download should success when internal stream unexpected ends at the stream end", async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }
    await fileClient.uploadFile(tempFileSmall, {
      rangeSize: 4 * 1024 * 1024,
      concurrency: 20,
    });

    /* eslint-disable-next-line prefer-const*/
    let retriableReadableStreamOptions: RetriableReadableStreamOptions;
    const downloadResponse = await fileClient.download(0, undefined, {
      maxRetryRequests: 1,
      onProgress: (ev) => {
        if (ev.loadedBytes >= tempFileSmallLength) {
          retriableReadableStreamOptions.doInjectErrorOnce = true;
        }
      },
    });

    retriableReadableStreamOptions = (downloadResponse.readableStreamBody! as any).options;

    const downloadedFile = path.join(
      tempFolderPath,
      recorder.variable("downloadfile.", getUniqueName("downloadfile.")),
    );
    await readStreamToLocalFileWithLogs(downloadResponse.readableStreamBody!, downloadedFile);

    const downloadedData = await fs.readFileSync(downloadedFile);
    const uploadedData = await fs.readFileSync(tempFileSmall);

    fs.unlinkSync(downloadedFile);
    assert.ok(downloadedData.equals(uploadedData));
  });

  it("fileClient.download should download full data successfully when internal stream unexpected ends", async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }
    await fileClient.uploadFile(tempFileSmall, {
      rangeSize: 4 * 1024 * 1024,
      concurrency: 20,
    });

    /* eslint-disable-next-line prefer-const*/
    let retriableReadableStreamOptions: RetriableReadableStreamOptions;
    let injectedErrors = 0;
    const downloadResponse = await fileClient.download(0, undefined, {
      maxRetryRequests: 3,
      onProgress: () => {
        if (injectedErrors++ < 3) {
          retriableReadableStreamOptions.doInjectErrorOnce = true;
        }
      },
    });

    retriableReadableStreamOptions = (downloadResponse.readableStreamBody! as any).options;

    const downloadedFile = path.join(
      tempFolderPath,
      recorder.variable("downloadfile.", getUniqueName("downloadfile.")),
    );
    await readStreamToLocalFileWithLogs(downloadResponse.readableStreamBody!, downloadedFile);

    const downloadedData = await fs.readFileSync(downloadedFile);
    const uploadedData = await fs.readFileSync(tempFileSmall);

    fs.unlinkSync(downloadedFile);
    assert.ok(downloadedData.equals(uploadedData));
  });

  it("fileClient.download should download partial data when internal stream unexpected ends", async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }
    await fileClient.uploadFile(tempFileSmall, {
      rangeSize: 4 * 1024 * 1024,
      concurrency: 20,
    });

    const partialSize = 10 * 1024;

    /* eslint-disable-next-line prefer-const*/
    let retriableReadableStreamOptions: RetriableReadableStreamOptions;
    let injectedErrors = 0;
    const downloadResponse = await fileClient.download(1, partialSize, {
      maxRetryRequests: 3,
      onProgress: () => {
        if (injectedErrors++ < 3) {
          retriableReadableStreamOptions.doInjectErrorOnce = true;
        }
      },
    });

    retriableReadableStreamOptions = (downloadResponse.readableStreamBody! as any).options;

    const downloadedFile = path.join(
      tempFolderPath,
      recorder.variable("downloadfile.", getUniqueName("downloadfile.")),
    );
    await readStreamToLocalFileWithLogs(downloadResponse.readableStreamBody!, downloadedFile);

    const downloadedData = await fs.readFileSync(downloadedFile);
    const uploadedData = await fs.readFileSync(tempFileSmall);

    fs.unlinkSync(downloadedFile);
    assert.ok(downloadedData.equals(uploadedData.slice(1, partialSize + 1)));
  });

  it("fileClient.download should download data failed when exceeding max stream retry requests", async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }
    await fileClient.uploadFile(tempFileSmall, {
      rangeSize: 4 * 1024 * 1024,
      concurrency: 20,
    });

    const downloadedFile = path.join(
      tempFolderPath,
      recorder.variable("downloadfile.", getUniqueName("downloadfile.")),
    );

    let retriableReadableStreamOptions: RetriableReadableStreamOptions;
    let injectedErrors = 0;
    let expectedError = false;

    try {
      const downloadResponse = await fileClient.download(0, undefined, {
        maxRetryRequests: 0,
        onProgress: () => {
          if (injectedErrors++ < 1) {
            retriableReadableStreamOptions.doInjectErrorOnce = true;
          }
        },
      });
      retriableReadableStreamOptions = (downloadResponse.readableStreamBody! as any).options;
      await readStreamToLocalFileWithLogs(downloadResponse.readableStreamBody!, downloadedFile);
    } catch (error: any) {
      expectedError = true;
    }

    assert.ok(expectedError);
    fs.unlinkSync(downloadedFile);
  });

  it("fileClient.download should abort after retries", async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }
    await fileClient.uploadFile(tempFileSmall, {
      rangeSize: 4 * 1024 * 1024,
      concurrency: 20,
    });

    const downloadedFile = path.join(
      tempFolderPath,
      recorder.variable("downloadfile.", getUniqueName("downloadfile.")),
    );

    let retriableReadableStreamOptions: RetriableReadableStreamOptions;
    let injectedErrors = 0;

    try {
      const aborter = new AbortController();
      const downloadResponse = await fileClient.download(0, undefined, {
        abortSignal: aborter.signal,
        maxRetryRequests: 3,
        onProgress: () => {
          if (injectedErrors++ < 2) {
            // Triger 2 times of retry
            retriableReadableStreamOptions.doInjectErrorOnce = true;
          } else {
            // Trigger aborter
            aborter.abort();
          }
        },
      });
      retriableReadableStreamOptions = (downloadResponse.readableStreamBody! as any).options;
      await readStreamToLocalFileWithLogs(downloadResponse.readableStreamBody!, downloadedFile);
    } catch (error: any) {
      assert.equal(error.name, "AbortError", "Unexpected error caught: " + error);
    }

    fs.unlinkSync(downloadedFile);
  });

  it("downloadToFile should success", async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }
    const downloadedFilePath = recorder.variable(
      "downloadedtofile.",
      getUniqueName("downloadedtofile."),
    );
    const rs = fs.createReadStream(tempFileSmall);
    await fileClient.uploadStream(rs, tempFileSmallLength, 4 * 1024 * 1024, 20);

    const response = await fileClient.downloadToFile(downloadedFilePath, 0, undefined);

    assert.equal(
      response.readableStreamBody,
      undefined,
      "Expecting response.readableStreamBody to be undefined.",
    );

    const localFileContent = fs.readFileSync(tempFileSmall);
    const downloadedFileContent = fs.readFileSync(downloadedFilePath);
    assert.ok(localFileContent.equals(downloadedFileContent));

    fs.unlinkSync(downloadedFilePath);
  });
});

describe("ShareFileClient.download with CRC64 validation of data that doesn't match its checksum", () => {
  /** The structured message for `content`, with byte `index` of the first segment's content flipped. */
  async function encodeWithFlippedByte(content: Buffer, index: number): Promise<Buffer> {
    await StorageCRC64Calculator.init();
    const { body } = await structuredMessageEncoding(content, content.length);
    const encoded = Buffer.from(await arrayBuffer(body as NodeJS.ReadableStream));
    // The 13-byte message header and the first 10-byte segment header come before the content.
    encoded[13 + 10 + index] ^= 0xff;
    return encoded;
  }

  /** A client whose downloads return `encoded` as the structured body of `contentLength` bytes. */
  function clientReturning(
    encoded: Buffer,
    contentLength: number,
  ): { client: ShareFileClient; downloads: { count: number } } {
    const client = new ShareFileClient("https://myaccount.file.core.windows.net/share/file");
    const downloads = { count: 0 };
    (client as any).context = {
      download: async () => {
        downloads.count++;
        const rawResponse = {
          request: createPipelineRequest({ url: client.url }),
          status: 200,
          headers: createHttpHeaders(),
          bodyAsText: "",
        } as FullOperationResponse;
        return addStorageCompatResponse(
          rawResponse,
          { readableStreamBody: Readable.from([encoded]) },
          {
            contentLength: encoded.length,
            etag: "etag-1",
            structuredBodyType: "XSM/1.0; properties=crc64",
            structuredContentLength: contentLength,
          },
        );
      },
    };
    return { client, downloads };
  }

  it("fails when the only segment doesn't match its checksum", async () => {
    const content = Buffer.alloc(1024, 1);
    const { client } = clientReturning(await encodeWithFlippedByte(content, 100), content.length);

    const response = await client.download(0, undefined, {
      contentChecksumAlgorithm: "StorageCrc64",
    });

    await expect(arrayBuffer(response.readableStreamBody!)).rejects.toThrow(
      "Segment check sum mismatch",
    );
  });

  it("fails without resuming when an earlier segment doesn't match its checksum", async () => {
    // A segment holds at most 4 MiB, so this content has two.
    const content = Buffer.alloc(4 * 1024 * 1024 + 1024, 1);
    const encoded = await encodeWithFlippedByte(content, 100);
    // Bytes 11-12 of the message header hold the number of segments.
    assert.equal(encoded.readUInt16LE(11), 2);
    const { client, downloads } = clientReturning(encoded, content.length);

    const response = await client.download(0, undefined, {
      contentChecksumAlgorithm: "StorageCrc64",
    });

    await expect(arrayBuffer(response.readableStreamBody!)).rejects.toThrow(
      "Segment check sum mismatch",
    );
    assert.equal(downloads.count, 1);
  });
});
