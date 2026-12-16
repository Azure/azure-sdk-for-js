// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Readable } from "node:stream";
import { assert, describe, expect, it } from "vitest";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import { toHttpHeadersLike } from "@azure/storage-common/compatibility";
import { Table, Utf8, tableToIPC, vectorFromArray } from "apache-arrow";
import type {
  AccessTier,
  HttpOperationResponse,
  IHttpClient,
  TierManagedBy,
  TurboStatus,
  WebResource,
} from "../../src/index.js";
import {
  AnonymousCredential,
  BlobBatchClient,
  BlobClient,
  BlockBlobClient,
  BlockBlobTier,
  ContainerClient,
  KnownTierManagedBy,
  KnownTurboStatus,
  StorageResponseFormat,
  newPipeline,
} from "../../src/index.js";
import { fetchLayout } from "../../src/utils/BlobLayoutSegment.js";
import {
  ApacheArrowContentType,
  StorageBlobLoggingAllowedHeaderNames,
} from "../../src/utils/constants.js";
import { layoutContext } from "./layoutTestUtils.js";

const ACCOUNT_URL = "https://fakeaccount.blob.core.windows.net";
const CONTAINER_URL = `${ACCOUNT_URL}/fakecontainer`;
const BLOB_URL = `${CONTAINER_URL}/fakeblob`;
const SOURCE_BLOB_URL = `${CONTAINER_URL}/sourceblob`;

interface FakeAnswer {
  status: number;
  headers?: Record<string, string>;
  body?: string | Uint8Array;
}

function createMockPipeline(
  answers: FakeAnswer[],
  onRequest?: (request: WebResource) => Promise<void> | void,
) {
  let callIndex = 0;
  const httpClient: IHttpClient = {
    async sendRequest(request: WebResource): Promise<HttpOperationResponse> {
      await onRequest?.(request);
      if (callIndex >= answers.length) {
        throw new Error(
          `Unexpected extra request #${callIndex + 1}: ${request.method} ${request.url}`,
        );
      }
      const answer = answers[callIndex++];

      const response: HttpOperationResponse = {
        request,
        status: answer.status,
        headers: toHttpHeadersLike(createHttpHeaders(answer.headers ?? {})),
      };

      if (answer.body !== undefined && request.method !== "HEAD") {
        const bytes =
          typeof answer.body === "string" ? Buffer.from(answer.body, "utf-8") : answer.body;
        const shouldStream =
          Boolean(request.streamResponseBody) ||
          Boolean(request.streamResponseStatusCodes?.has(Number.POSITIVE_INFINITY)) ||
          Boolean(request.streamResponseStatusCodes?.has(answer.status));
        if (shouldStream) {
          response.readableStreamBody = Readable.from([bytes]);
        } else {
          response.bodyAsText =
            typeof answer.body === "string"
              ? answer.body
              : Buffer.from(answer.body).toString("utf-8");
        }
      }

      return response;
    },
  };

  return newPipeline(new AnonymousCredential(), {
    httpClient,
    retryOptions: { maxTries: 1 },
  });
}

describe("Turbo Tier", () => {
  describe("request paths sending x-ms-access-tier: Turbo", () => {
    it("BlobClient.setAccessTier sends x-ms-access-tier: Turbo and service version 2027-05-07", async () => {
      const requests: WebResource[] = [];
      const blobClient = new BlobClient(
        BLOB_URL,
        createMockPipeline([{ status: 200 }], (req) => {
          requests.push(req);
        }),
      );

      const tier: AccessTier = BlockBlobTier.Turbo;
      await blobClient.setAccessTier(tier);

      assert.strictEqual(requests.length, 1);
      assert.strictEqual(requests[0].headers.get("x-ms-access-tier"), "Turbo");
      assert.strictEqual(requests[0].headers.get("x-ms-version"), "2027-05-07");
    });

    it("BlobClient.setAccessTier surfaces service error responses", async () => {
      const blobClient = new BlobClient(
        BLOB_URL,
        createMockPipeline([
          {
            status: 400,
            headers: {
              "content-type": "application/xml",
              "x-ms-error-code": "InvalidHeaderValue",
            },
            body:
              '<?xml version="1.0" encoding="utf-8"?>' +
              "<Error><Code>InvalidHeaderValue</Code><Message>The value for one of the HTTP headers is not in the correct format.</Message></Error>",
          },
        ]),
      );

      await expect(blobClient.setAccessTier(BlockBlobTier.Turbo)).rejects.toMatchObject({
        statusCode: 400,
        code: "InvalidHeaderValue",
      });
    });

    it("BlockBlobClient.upload sends x-ms-access-tier: Turbo", async () => {
      const requests: WebResource[] = [];
      const blockBlobClient = new BlockBlobClient(
        BLOB_URL,
        createMockPipeline([{ status: 201 }], (req) => {
          requests.push(req);
        }),
      );

      await blockBlobClient.upload("hello", 5, { tier: BlockBlobTier.Turbo });

      assert.strictEqual(requests.length, 1);
      assert.strictEqual(requests[0].headers.get("x-ms-access-tier"), "Turbo");
    });

    it("BlockBlobClient.uploadData sends x-ms-access-tier: Turbo on multi-block commit", async () => {
      const requests: WebResource[] = [];
      const blockBlobClient = new BlockBlobClient(
        BLOB_URL,
        createMockPipeline([{ status: 201 }, { status: 201 }, { status: 201 }], (req) => {
          requests.push(req);
        }),
      );

      await blockBlobClient.uploadData(Buffer.from("abcdefgh"), {
        blockSize: 4,
        maxSingleShotSize: 4,
        concurrency: 1,
        tier: BlockBlobTier.Turbo,
      });

      assert.strictEqual(requests.length, 3);
      const commitReq = requests[2];
      assert.strictEqual(new URL(commitReq.url).searchParams.get("comp"), "blocklist");
      assert.strictEqual(commitReq.headers.get("x-ms-access-tier"), "Turbo");
    });

    it("BlockBlobClient.commitBlockList sends x-ms-access-tier: Turbo", async () => {
      const requests: WebResource[] = [];
      const blockBlobClient = new BlockBlobClient(
        BLOB_URL,
        createMockPipeline([{ status: 201 }], (req) => {
          requests.push(req);
        }),
      );

      const blockId = Buffer.from("block-0001").toString("base64");
      await blockBlobClient.commitBlockList([blockId], { tier: BlockBlobTier.Turbo });

      assert.strictEqual(requests.length, 1);
      assert.strictEqual(requests[0].headers.get("x-ms-access-tier"), "Turbo");
    });

    it("BlockBlobClient.syncUploadFromURL sends x-ms-access-tier: Turbo", async () => {
      const requests: WebResource[] = [];
      const blockBlobClient = new BlockBlobClient(
        BLOB_URL,
        createMockPipeline([{ status: 201 }], (req) => {
          requests.push(req);
        }),
      );

      await blockBlobClient.syncUploadFromURL(SOURCE_BLOB_URL, { tier: BlockBlobTier.Turbo });

      assert.strictEqual(requests.length, 1);
      assert.strictEqual(requests[0].headers.get("x-ms-access-tier"), "Turbo");
    });

    it("BlobClient.syncCopyFromURL sends x-ms-access-tier: Turbo", async () => {
      const requests: WebResource[] = [];
      const blobClient = new BlobClient(
        BLOB_URL,
        createMockPipeline([{ status: 202, headers: { "x-ms-copy-status": "success" } }], (req) => {
          requests.push(req);
        }),
      );

      await blobClient.syncCopyFromURL(SOURCE_BLOB_URL, { tier: BlockBlobTier.Turbo });

      assert.strictEqual(requests.length, 1);
      assert.strictEqual(requests[0].headers.get("x-ms-access-tier"), "Turbo");
    });

    it("BlobClient.beginCopyFromURL sends x-ms-access-tier: Turbo and polls to completion", async () => {
      const requests: WebResource[] = [];
      const blobClient = new BlobClient(
        BLOB_URL,
        createMockPipeline(
          [
            {
              status: 202,
              headers: { "x-ms-copy-id": "copy-1", "x-ms-copy-status": "pending" },
            },
            {
              status: 200,
              headers: { "x-ms-copy-id": "copy-1", "x-ms-copy-status": "success" },
            },
          ],
          (req) => {
            requests.push(req);
          },
        ),
      );

      const poller = await blobClient.beginCopyFromURL(SOURCE_BLOB_URL, {
        tier: BlockBlobTier.Turbo,
        intervalInMs: 0,
      });
      const result = await poller.pollUntilDone();

      assert.strictEqual(requests.length, 2);
      assert.strictEqual(requests[0].headers.get("x-ms-access-tier"), "Turbo");
      assert.strictEqual(requests[1].method, "HEAD");
      assert.strictEqual(result.copyStatus, "success");
    });

    it("BlobBatchClient.setBlobsAccessTier embeds x-ms-access-tier: Turbo in batch subrequests", async () => {
      let capturedBatchBody = "";
      const boundary = "batchresponse_turbo_test";
      const batchResponseBody = [
        `--${boundary}`,
        "Content-Type: application/http",
        "Content-ID: 0",
        "",
        "HTTP/1.1 200 OK",
        "x-ms-request-id: 00000000-0000-0000-0000-000000000001",
        "x-ms-version: 2027-05-07",
        "",
        "",
        `--${boundary}--`,
        "",
      ].join("\r\n");

      const batchClient = new BlobBatchClient(
        ACCOUNT_URL,
        createMockPipeline(
          [
            {
              status: 202,
              headers: { "content-type": `multipart/mixed; boundary=${boundary}` },
              body: batchResponseBody,
            },
          ],
          (req) => {
            assert.isString(req.body);
            capturedBatchBody = req.body as string;
          },
        ),
      );

      const blobClient = new BlobClient(BLOB_URL, new AnonymousCredential());
      const res = await batchClient.setBlobsAccessTier([blobClient], BlockBlobTier.Turbo);

      assert.strictEqual(res.subResponsesSucceededCount, 1);
      assert.include(capturedBatchBody, "x-ms-access-tier: Turbo");
    });
  });

  describe("response headers on BlobClient.getProperties and BlobClient.download", () => {
    it("BlobClient.getProperties exposes turboStatus and tierManagedBy (known, absent, empty, and unknown values)", async () => {
      const cases: Array<{
        headers: Record<string, string>;
        expectedTier?: AccessTier;
        expectedTurboStatus?: TurboStatus;
        expectedTierManagedBy?: TierManagedBy;
      }> = [
        {
          headers: {
            "x-ms-access-tier": "Turbo",
            "x-ms-turbo-status": "pending",
            "x-ms-tier-managed-by": "system",
          },
          expectedTier: "Turbo",
          expectedTurboStatus: KnownTurboStatus.Pending,
          expectedTierManagedBy: KnownTierManagedBy.System,
        },
        {
          headers: {
            "x-ms-access-tier": "Turbo",
            "x-ms-tier-managed-by": "user",
          },
          expectedTier: "Turbo",
          expectedTurboStatus: undefined,
          expectedTierManagedBy: KnownTierManagedBy.User,
        },
        {
          headers: {
            "x-ms-access-tier": "Hot",
          },
          expectedTier: "Hot",
          expectedTurboStatus: undefined,
          expectedTierManagedBy: undefined,
        },
        {
          headers: {
            "x-ms-access-tier": "Turbo",
            "x-ms-turbo-status": "",
            "x-ms-tier-managed-by": "",
          },
          expectedTier: "Turbo",
          expectedTurboStatus: "",
          expectedTierManagedBy: "",
        },
        {
          headers: {
            "x-ms-access-tier": "Turbo",
            "x-ms-turbo-status": "future-status",
            "x-ms-tier-managed-by": "future-manager",
          },
          expectedTier: "Turbo",
          expectedTurboStatus: "future-status",
          expectedTierManagedBy: "future-manager",
        },
      ];

      for (const testCase of cases) {
        const blobClient = new BlobClient(
          BLOB_URL,
          createMockPipeline([{ status: 200, headers: testCase.headers }]),
        );

        const props = await blobClient.getProperties();
        assert.strictEqual(props.accessTier, testCase.expectedTier);
        assert.strictEqual(props.turboStatus, testCase.expectedTurboStatus);
        assert.strictEqual(props.tierManagedBy, testCase.expectedTierManagedBy);
      }
    });

    it("BlobClient.download exposes turboStatus and tierManagedBy via BlobDownloadResponse getters on 200 and 206", async () => {
      const cases: Array<{
        status: number;
        headers: Record<string, string>;
        expectedTier: AccessTier;
        expectedTurboStatus?: TurboStatus;
        expectedTierManagedBy?: TierManagedBy;
      }> = [
        {
          status: 200,
          headers: {
            etag: '"0x8DBD04FB1106DA9"',
            "content-length": "5",
            "x-ms-access-tier": "Turbo",
            "x-ms-turbo-status": "pending",
            "x-ms-tier-managed-by": "system",
          },
          expectedTier: "Turbo",
          expectedTurboStatus: KnownTurboStatus.Pending,
          expectedTierManagedBy: KnownTierManagedBy.System,
        },
        {
          status: 206,
          headers: {
            etag: '"0x8DBD04FB1106DA9"',
            "content-length": "5",
            "x-ms-access-tier": "Turbo",
            "x-ms-turbo-status": "pending",
            "x-ms-tier-managed-by": "user",
            "content-range": "bytes 0-4/10",
          },
          expectedTier: "Turbo",
          expectedTurboStatus: KnownTurboStatus.Pending,
          expectedTierManagedBy: KnownTierManagedBy.User,
        },
        {
          status: 200,
          headers: {
            etag: '"0x8DBD04FB1106DA9"',
            "content-length": "5",
            "x-ms-access-tier": "Hot",
          },
          expectedTier: "Hot",
          expectedTurboStatus: undefined,
          expectedTierManagedBy: undefined,
        },
        {
          status: 200,
          headers: {
            etag: '"0x8DBD04FB1106DA9"',
            "content-length": "5",
            "x-ms-access-tier": "Turbo",
            "x-ms-turbo-status": "custom-status",
            "x-ms-tier-managed-by": "custom-owner",
          },
          expectedTier: "Turbo",
          expectedTurboStatus: "custom-status",
          expectedTierManagedBy: "custom-owner",
        },
      ];

      for (const testCase of cases) {
        const blobClient = new BlobClient(
          BLOB_URL,
          createMockPipeline([
            { status: testCase.status, headers: testCase.headers, body: "hello" },
          ]),
        );

        const downloaded = await blobClient.download(0, testCase.status === 206 ? 5 : undefined);
        assert.strictEqual(downloaded.accessTier, testCase.expectedTier);
        assert.strictEqual(downloaded.turboStatus, testCase.expectedTurboStatus);
        assert.strictEqual(downloaded.tierManagedBy, testCase.expectedTierManagedBy);
        if (downloaded.readableStreamBody) {
          for await (const _ of downloaded.readableStreamBody) {
            // drain stream cleanly
          }
        }
      }
    });
  });

  describe("XML blob listings", () => {
    const flatXml =
      `<?xml version="1.0" encoding="utf-8"?>` +
      `<EnumerationResults ServiceEndpoint="${ACCOUNT_URL}/" ContainerName="fakecontainer">` +
      `<Blobs>` +
      `<Blob><Name>turbo-pending</Name><Properties>` +
      `<Last-Modified>Thu, 19 Oct 2023 03:01:29 GMT</Last-Modified><Etag>0x1</Etag>` +
      `<AccessTier>Turbo</AccessTier><TurboStatus>pending</TurboStatus><TierManagedBy>system</TierManagedBy>` +
      `</Properties></Blob>` +
      `<Blob><Name>turbo-user</Name><Properties>` +
      `<Last-Modified>Thu, 19 Oct 2023 03:01:29 GMT</Last-Modified><Etag>0x2</Etag>` +
      `<AccessTier>Turbo</AccessTier><TierManagedBy>user</TierManagedBy>` +
      `</Properties></Blob>` +
      `<Blob><Name>hot-none</Name><Properties>` +
      `<Last-Modified>Thu, 19 Oct 2023 03:01:29 GMT</Last-Modified><Etag>0x3</Etag>` +
      `<AccessTier>Hot</AccessTier>` +
      `</Properties></Blob>` +
      `<Blob><Name>turbo-extensible</Name><Properties>` +
      `<Last-Modified>Thu, 19 Oct 2023 03:01:29 GMT</Last-Modified><Etag>0x4</Etag>` +
      `<AccessTier>Turbo</AccessTier><TurboStatus>unknown-state</TurboStatus><TierManagedBy>unknown-owner</TierManagedBy>` +
      `</Properties></Blob>` +
      `</Blobs><NextMarker /></EnumerationResults>`;

    it("listBlobsFlat parses TurboStatus and TierManagedBy from XML", async () => {
      const containerClient = new ContainerClient(
        CONTAINER_URL,
        createMockPipeline([
          { status: 200, headers: { "content-type": "application/xml" }, body: flatXml },
        ]),
      );

      const items = [];
      for await (const item of containerClient.listBlobsFlat({
        responseFormat: StorageResponseFormat.Xml,
      })) {
        items.push(item);
      }

      assert.strictEqual(items.length, 4);
      assert.strictEqual(items[0].properties.accessTier, "Turbo");
      assert.strictEqual(items[0].properties.turboStatus, KnownTurboStatus.Pending);
      assert.strictEqual(items[0].properties.tierManagedBy, KnownTierManagedBy.System);

      assert.strictEqual(items[1].properties.accessTier, "Turbo");
      assert.isUndefined(items[1].properties.turboStatus);
      assert.strictEqual(items[1].properties.tierManagedBy, KnownTierManagedBy.User);

      assert.strictEqual(items[2].properties.accessTier, "Hot");
      assert.isUndefined(items[2].properties.turboStatus);
      assert.isUndefined(items[2].properties.tierManagedBy);

      assert.strictEqual(items[3].properties.turboStatus, "unknown-state");
      assert.strictEqual(items[3].properties.tierManagedBy, "unknown-owner");
    });

    it("listBlobsFlat preserves TurboStatus and TierManagedBy across multi-page XML continuation", async () => {
      const page1Xml =
        `<?xml version="1.0" encoding="utf-8"?>` +
        `<EnumerationResults ServiceEndpoint="${ACCOUNT_URL}/" ContainerName="fakecontainer">` +
        `<Blobs><Blob><Name>blob-1</Name><Properties>` +
        `<Last-Modified>Thu, 19 Oct 2023 03:01:29 GMT</Last-Modified><Etag>0x1</Etag>` +
        `<AccessTier>Turbo</AccessTier><TurboStatus>pending</TurboStatus><TierManagedBy>system</TierManagedBy>` +
        `</Properties></Blob></Blobs><NextMarker>xml-marker-2</NextMarker></EnumerationResults>`;
      const page2Xml =
        `<?xml version="1.0" encoding="utf-8"?>` +
        `<EnumerationResults ServiceEndpoint="${ACCOUNT_URL}/" ContainerName="fakecontainer">` +
        `<Blobs><Blob><Name>blob-2</Name><Properties>` +
        `<Last-Modified>Thu, 19 Oct 2023 03:01:29 GMT</Last-Modified><Etag>0x2</Etag>` +
        `<AccessTier>Turbo</AccessTier><TierManagedBy>user</TierManagedBy>` +
        `</Properties></Blob></Blobs><NextMarker /></EnumerationResults>`;

      const requests: WebResource[] = [];
      const containerClient = new ContainerClient(
        CONTAINER_URL,
        createMockPipeline(
          [
            { status: 200, headers: { "content-type": "application/xml" }, body: page1Xml },
            { status: 200, headers: { "content-type": "application/xml" }, body: page2Xml },
          ],
          (req) => {
            requests.push(req);
          },
        ),
      );

      const firstPage = (
        await containerClient
          .listBlobsFlat({ responseFormat: StorageResponseFormat.Xml })
          .byPage()
          .next()
      ).value;
      assert.strictEqual(firstPage.continuationToken, "xml-marker-2");
      assert.strictEqual(
        firstPage.segment.blobItems[0].properties.turboStatus,
        KnownTurboStatus.Pending,
      );

      const secondPage = (
        await containerClient
          .listBlobsFlat({ responseFormat: StorageResponseFormat.Xml })
          .byPage({ continuationToken: firstPage.continuationToken })
          .next()
      ).value;
      assert.strictEqual(new URL(requests[1].url).searchParams.get("marker"), "xml-marker-2");
      assert.isUndefined(secondPage.segment.blobItems[0].properties.turboStatus);
      assert.strictEqual(
        secondPage.segment.blobItems[0].properties.tierManagedBy,
        KnownTierManagedBy.User,
      );
    });

    it("listBlobsByHierarchy parses TurboStatus and TierManagedBy from XML", async () => {
      const hierarchyXml =
        `<?xml version="1.0" encoding="utf-8"?>` +
        `<EnumerationResults ServiceEndpoint="${ACCOUNT_URL}/" ContainerName="fakecontainer">` +
        `<Delimiter>/</Delimiter><Blobs>` +
        `<Blob><Name>turbo-blob</Name><Properties>` +
        `<Last-Modified>Thu, 19 Oct 2023 03:01:29 GMT</Last-Modified><Etag>0x1</Etag>` +
        `<AccessTier>Turbo</AccessTier><TurboStatus>pending</TurboStatus><TierManagedBy>system</TierManagedBy>` +
        `</Properties></Blob>` +
        `<BlobPrefix><Name>dir/</Name></BlobPrefix>` +
        `</Blobs><NextMarker /></EnumerationResults>`;

      const containerClient = new ContainerClient(
        CONTAINER_URL,
        createMockPipeline([
          { status: 200, headers: { "content-type": "application/xml" }, body: hierarchyXml },
        ]),
      );

      const blobs = [];
      const prefixes = [];
      for await (const item of containerClient.listBlobsByHierarchy("/", {
        responseFormat: StorageResponseFormat.Xml,
      })) {
        if (item.kind === "prefix") {
          prefixes.push(item.name);
        } else {
          blobs.push(item);
        }
      }

      assert.deepEqual(prefixes, ["dir/"]);
      assert.strictEqual(blobs.length, 1);
      assert.strictEqual(blobs[0].properties.accessTier, "Turbo");
      assert.strictEqual(blobs[0].properties.turboStatus, KnownTurboStatus.Pending);
      assert.strictEqual(blobs[0].properties.tierManagedBy, KnownTierManagedBy.System);
    });

    it("default Arrow listing falls back to XML and preserves turboStatus and tierManagedBy in items and parsedBody", async () => {
      const hierarchyXml =
        `<?xml version="1.0" encoding="utf-8"?>` +
        `<EnumerationResults ServiceEndpoint="${ACCOUNT_URL}/" ContainerName="fakecontainer">` +
        `<Delimiter>/</Delimiter><Blobs>` +
        `<Blob><Name>fallback-blob</Name><Properties>` +
        `<Last-Modified>Thu, 19 Oct 2023 03:01:29 GMT</Last-Modified><Etag>0x1</Etag>` +
        `<AccessTier>Turbo</AccessTier><TurboStatus>pending</TurboStatus><TierManagedBy>system</TierManagedBy>` +
        `</Properties></Blob>` +
        `<BlobPrefix><Name>dir/</Name></BlobPrefix>` +
        `</Blobs><NextMarker /></EnumerationResults>`;

      const requests: WebResource[] = [];
      const containerClient = new ContainerClient(
        CONTAINER_URL,
        createMockPipeline(
          [
            { status: 200, headers: { "content-type": "application/xml" }, body: flatXml },
            { status: 200, headers: { "content-type": "application/xml" }, body: hierarchyXml },
          ],
          (req) => {
            requests.push(req);
          },
        ),
      );

      const flatPage = (await containerClient.listBlobsFlat().byPage().next()).value;
      assert.strictEqual(
        requests[0].headers.get("accept"),
        `${ApacheArrowContentType},application/xml`,
      );
      assert.strictEqual(
        flatPage.segment.blobItems[0].properties.turboStatus,
        KnownTurboStatus.Pending,
      );
      assert.strictEqual(
        flatPage.segment.blobItems[0].properties.tierManagedBy,
        KnownTierManagedBy.System,
      );
      assert.strictEqual(
        flatPage._response.parsedBody.segment.blobItems[0].properties.turboStatus,
        KnownTurboStatus.Pending,
      );
      assert.strictEqual(
        flatPage._response.parsedBody.segment.blobItems[0].properties.tierManagedBy,
        KnownTierManagedBy.System,
      );

      const hierarchyPage = (await containerClient.listBlobsByHierarchy("/").byPage().next()).value;
      assert.strictEqual(
        requests[1].headers.get("accept"),
        `${ApacheArrowContentType},application/xml`,
      );
      assert.strictEqual(
        hierarchyPage.segment.blobItems[0].properties.turboStatus,
        KnownTurboStatus.Pending,
      );
      assert.strictEqual(
        hierarchyPage.segment.blobItems[0].properties.tierManagedBy,
        KnownTierManagedBy.System,
      );
      assert.strictEqual(
        hierarchyPage._response.parsedBody.segment.blobItems[0].properties.turboStatus,
        KnownTurboStatus.Pending,
      );
      assert.strictEqual(
        hierarchyPage._response.parsedBody.segment.blobItems[0].properties.tierManagedBy,
        KnownTierManagedBy.System,
      );
    });
  });

  describe("Apache Arrow blob listings", () => {
    it("listBlobsFlat parses TurboStatus and TierManagedBy columns from Arrow IPC", async () => {
      const arrowBody = tableToIPC(
        new Table({
          Name: vectorFromArray(
            ["turbo-pending", "turbo-user", "hot-null", "turbo-extensible"],
            new Utf8(),
          ),
          AccessTier: vectorFromArray(["Turbo", "Turbo", "Hot", "Turbo"], new Utf8()),
          TurboStatus: vectorFromArray(["pending", null, null, "future-turbo"], new Utf8()),
          TierManagedBy: vectorFromArray(["system", "user", null, "future-mgr"], new Utf8()),
        }),
        "stream",
      );

      const containerClient = new ContainerClient(
        CONTAINER_URL,
        createMockPipeline([
          { status: 200, headers: { "content-type": ApacheArrowContentType }, body: arrowBody },
        ]),
      );

      const items = [];
      for await (const item of containerClient.listBlobsFlat({
        responseFormat: StorageResponseFormat.Arrow,
      })) {
        items.push(item);
      }

      assert.strictEqual(items.length, 4);
      assert.strictEqual(items[0].properties.accessTier, "Turbo");
      assert.strictEqual(items[0].properties.turboStatus, KnownTurboStatus.Pending);
      assert.strictEqual(items[0].properties.tierManagedBy, KnownTierManagedBy.System);

      assert.strictEqual(items[1].properties.accessTier, "Turbo");
      assert.isUndefined(items[1].properties.turboStatus);
      assert.strictEqual(items[1].properties.tierManagedBy, KnownTierManagedBy.User);

      assert.strictEqual(items[2].properties.accessTier, "Hot");
      assert.isUndefined(items[2].properties.turboStatus);
      assert.isUndefined(items[2].properties.tierManagedBy);

      assert.strictEqual(items[3].properties.turboStatus, "future-turbo");
      assert.strictEqual(items[3].properties.tierManagedBy, "future-mgr");
    });

    it("listBlobsFlat preserves TurboStatus and TierManagedBy across multi-page Arrow continuation", async () => {
      const page1Table = new Table({
        Name: vectorFromArray(["arrow-blob-1"], new Utf8()),
        AccessTier: vectorFromArray(["Turbo"], new Utf8()),
        TurboStatus: vectorFromArray(["pending"], new Utf8()),
        TierManagedBy: vectorFromArray(["system"], new Utf8()),
      });
      page1Table.schema.metadata.set("NextMarker", "arrow-marker-2");
      const page1Body = tableToIPC(page1Table, "stream");

      const page2Body = tableToIPC(
        new Table({
          Name: vectorFromArray(["arrow-blob-2"], new Utf8()),
          AccessTier: vectorFromArray(["Turbo"], new Utf8()),
          TurboStatus: vectorFromArray([""], new Utf8()),
          TierManagedBy: vectorFromArray(["user"], new Utf8()),
        }),
        "stream",
      );

      const requests: WebResource[] = [];
      const containerClient = new ContainerClient(
        CONTAINER_URL,
        createMockPipeline(
          [
            { status: 200, headers: { "content-type": ApacheArrowContentType }, body: page1Body },
            { status: 200, headers: { "content-type": ApacheArrowContentType }, body: page2Body },
          ],
          (req) => {
            requests.push(req);
          },
        ),
      );

      const firstPage = (
        await containerClient
          .listBlobsFlat({ responseFormat: StorageResponseFormat.Arrow })
          .byPage()
          .next()
      ).value;
      assert.strictEqual(firstPage.continuationToken, "arrow-marker-2");
      assert.strictEqual(
        firstPage.segment.blobItems[0].properties.turboStatus,
        KnownTurboStatus.Pending,
      );

      const secondPage = (
        await containerClient
          .listBlobsFlat({ responseFormat: StorageResponseFormat.Arrow })
          .byPage({ continuationToken: firstPage.continuationToken })
          .next()
      ).value;
      assert.strictEqual(new URL(requests[1].url).searchParams.get("marker"), "arrow-marker-2");
      assert.strictEqual(secondPage.segment.blobItems[0].properties.turboStatus, "");
      assert.strictEqual(
        secondPage.segment.blobItems[0].properties.tierManagedBy,
        KnownTierManagedBy.User,
      );
    });

    it("listBlobsFlat leaves turboStatus and tierManagedBy undefined when Arrow schema omits those columns", async () => {
      const arrowBody = tableToIPC(
        new Table({
          Name: vectorFromArray(["legacy-blob"], new Utf8()),
          AccessTier: vectorFromArray(["Hot"], new Utf8()),
        }),
        "stream",
      );

      const containerClient = new ContainerClient(
        CONTAINER_URL,
        createMockPipeline([
          { status: 200, headers: { "content-type": ApacheArrowContentType }, body: arrowBody },
        ]),
      );

      const items = [];
      for await (const item of containerClient.listBlobsFlat({
        responseFormat: StorageResponseFormat.Arrow,
      })) {
        items.push(item);
      }

      assert.strictEqual(items.length, 1);
      assert.strictEqual(items[0].properties.accessTier, "Hot");
      assert.isUndefined(items[0].properties.turboStatus);
      assert.isUndefined(items[0].properties.tierManagedBy);
    });

    it("listBlobsByHierarchy parses TurboStatus and TierManagedBy from Arrow IPC alongside prefixes", async () => {
      const arrowBody = tableToIPC(
        new Table({
          ResourceType: vectorFromArray(["Blob", "BlobPrefix"], new Utf8()),
          Name: vectorFromArray(["turbo-blob", "folder/"], new Utf8()),
          AccessTier: vectorFromArray(["Turbo", null], new Utf8()),
          TurboStatus: vectorFromArray(["pending", null], new Utf8()),
          TierManagedBy: vectorFromArray(["system", null], new Utf8()),
        }),
        "stream",
      );

      const containerClient = new ContainerClient(
        CONTAINER_URL,
        createMockPipeline([
          { status: 200, headers: { "content-type": ApacheArrowContentType }, body: arrowBody },
        ]),
      );

      const blobs = [];
      const prefixes = [];
      for await (const item of containerClient.listBlobsByHierarchy("/", {
        responseFormat: StorageResponseFormat.Arrow,
      })) {
        if (item.kind === "prefix") {
          prefixes.push(item.name);
        } else {
          blobs.push(item);
        }
      }

      assert.deepEqual(prefixes, ["folder/"]);
      assert.strictEqual(blobs.length, 1);
      assert.strictEqual(blobs[0].properties.accessTier, "Turbo");
      assert.strictEqual(blobs[0].properties.turboStatus, KnownTurboStatus.Pending);
      assert.strictEqual(blobs[0].properties.tierManagedBy, KnownTierManagedBy.System);
    });
  });

  describe("Get Blob Layout 204 No Content handling", () => {
    it("fetchLayout returns empty segments on a bodyless 204 response and stops paging", async () => {
      const { context, calls } = layoutContext([{ etag: "etag-204" }]);
      const segments = await fetchLayout(context);

      assert.deepEqual(segments, []);
      assert.lengthOf(calls, 1);
    });

    it("fetchLayout retains page 1 segments when a continuation page returns bodyless 204", async () => {
      const { context, calls } = layoutContext([
        {
          etag: "etag-page-1",
          nextMarker: "marker-1",
          ranges: { range: [{ start: 0, end: 99, endpointIndex: 0 }] },
          endpoints: { endpoint: [{ index: 0, value: "https://a:443/" }] },
        },
        { etag: "etag-page-2" },
      ]);

      const segments = await fetchLayout(context);

      assert.deepEqual(segments, [{ start: 0, end: 99, endpoint: "https://a:443/" }]);
      assert.lengthOf(calls, 2);
      assert.strictEqual(calls[1].marker, "marker-1");
    });

    it("BlobClient.downloadToBuffer falls back to the account endpoint when Get Blob Layout returns 204", async () => {
      const requests: WebResource[] = [];
      const blobClient = new BlobClient(
        BLOB_URL,
        createMockPipeline(
          [
            {
              status: 206,
              headers: {
                etag: '"etag-1"',
                "content-length": "4",
                "content-range": "bytes 0-3/8",
                "x-ms-download-hint": "layout",
              },
              body: "part",
            },
            {
              status: 204,
              headers: { etag: '"etag-1"' },
            },
            {
              status: 206,
              headers: {
                etag: '"etag-1"',
                "content-length": "4",
                "content-range": "bytes 4-7/8",
              },
              body: "1234",
            },
          ],
          (req) => {
            requests.push(req);
          },
        ),
      );

      const buf = await blobClient.downloadToBuffer(0, 8, {
        blockSize: 4,
        concurrency: 1,
        layoutAwareRouting: "enabled",
      });

      assert.strictEqual(buf.toString("utf-8"), "part1234");
      const layoutRequests = requests.filter(
        (r) => new URL(r.url).searchParams.get("comp") === "layout",
      );
      assert.lengthOf(layoutRequests, 1);
      assert.isTrue(
        requests.every((r) => new URL(r.url).host === "fakeaccount.blob.core.windows.net"),
      );
    });
  });

  describe("logging allow-list", () => {
    it("allows x-ms-turbo-status and x-ms-tier-managed-by headers to be logged without redaction", () => {
      assert.include(StorageBlobLoggingAllowedHeaderNames, "x-ms-access-tier");
      assert.include(StorageBlobLoggingAllowedHeaderNames, "x-ms-turbo-status");
      assert.include(StorageBlobLoggingAllowedHeaderNames, "x-ms-tier-managed-by");
    });
  });
});
