// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, it, assert } from "vitest";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import { toHttpHeadersLike } from "@azure/storage-common/compatibility";
import type { HttpOperationResponse, IHttpClient, WebResource } from "../src/index.js";
import {
  AnonymousCredential,
  DataLakeFileSystemClient,
  DataLakeServiceClient,
  newPipeline,
} from "../src/index.js";

function createMockGetPropertiesClient(headerValue?: string): DataLakeFileSystemClient {
  const httpClient: IHttpClient = {
    async sendRequest(request: WebResource): Promise<HttpOperationResponse> {
      const headers: Record<string, string> = {
        etag: '"0x8DC000000000001"',
        "last-modified": "Wed, 16 Dec 2026 00:00:00 GMT",
        date: "Wed, 16 Dec 2026 00:00:00 GMT",
        "x-ms-version": "2027-05-07",
        "x-ms-request-id": "req-get-props",
        "x-ms-lease-status": "unlocked",
        "x-ms-lease-state": "available",
        "x-ms-has-immutability-policy": "false",
        "x-ms-has-legal-hold": "false",
        ...(headerValue !== undefined
          ? { "x-ms-blob-level-immutable-storage-enabled": headerValue }
          : {}),
      };
      return {
        request,
        status: 200,
        headers: toHttpHeadersLike(createHttpHeaders(headers)),
      };
    },
  };

  const pipeline = newPipeline(new AnonymousCredential(), { httpClient });
  return new DataLakeFileSystemClient("https://myaccount.dfs.core.windows.net/myfs", pipeline);
}

function createMockListFileSystemsClient(): DataLakeServiceClient {
  const bodyAsText = `<?xml version="1.0" encoding="utf-8"?>
<EnumerationResults ServiceEndpoint="https://myaccount.blob.core.windows.net/">
  <Containers>
    <Container>
      <Name>fs-enabled</Name>
      <Properties>
        <Last-Modified>Wed, 16 Dec 2026 00:00:00 GMT</Last-Modified>
        <Etag>"0x8DC000000000001"</Etag>
        <LeaseStatus>unlocked</LeaseStatus>
        <LeaseState>available</LeaseState>
        <PublicAccess>container</PublicAccess>
        <HasImmutabilityPolicy>false</HasImmutabilityPolicy>
        <HasLegalHold>false</HasLegalHold>
        <BlobLevelImmutableStorageEnabled>true</BlobLevelImmutableStorageEnabled>
      </Properties>
    </Container>
    <Container>
      <Name>fs-disabled</Name>
      <Properties>
        <Last-Modified>Wed, 16 Dec 2026 00:00:00 GMT</Last-Modified>
        <Etag>"0x8DC000000000002"</Etag>
        <LeaseStatus>unlocked</LeaseStatus>
        <LeaseState>available</LeaseState>
        <HasImmutabilityPolicy>false</HasImmutabilityPolicy>
        <HasLegalHold>false</HasLegalHold>
        <BlobLevelImmutableStorageEnabled>false</BlobLevelImmutableStorageEnabled>
      </Properties>
    </Container>
    <Container>
      <Name>fs-absent</Name>
      <Properties>
        <Last-Modified>Wed, 16 Dec 2026 00:00:00 GMT</Last-Modified>
        <Etag>"0x8DC000000000003"</Etag>
        <LeaseStatus>unlocked</LeaseStatus>
        <LeaseState>available</LeaseState>
        <HasImmutabilityPolicy>false</HasImmutabilityPolicy>
        <HasLegalHold>false</HasLegalHold>
      </Properties>
    </Container>
  </Containers>
  <NextMarker />
</EnumerationResults>`;

  const httpClient: IHttpClient = {
    async sendRequest(request: WebResource): Promise<HttpOperationResponse> {
      return {
        request,
        status: 200,
        headers: toHttpHeadersLike(
          createHttpHeaders({
            "content-type": "application/xml",
            date: "Wed, 16 Dec 2026 00:00:00 GMT",
            "x-ms-version": "2027-05-07",
            "x-ms-request-id": "req-list-fs",
          }),
        ),
        bodyAsText,
      };
    },
  };

  const pipeline = newPipeline(new AnonymousCredential(), { httpClient });
  return new DataLakeServiceClient("https://myaccount.dfs.core.windows.net/", pipeline);
}

describe("File system blob-level immutable storage", () => {
  it("getProperties maps x-ms-blob-level-immutable-storage-enabled=true", async () => {
    const client = createMockGetPropertiesClient("true");
    const result = await client.getProperties();

    assert.strictEqual(result.hasBlobLevelImmutableStorage, true);
    assert.strictEqual(result._response.parsedHeaders.hasBlobLevelImmutableStorage, true);
    assert.isFalse("isBlobLevelImmutableStorageEnabled" in result);
    assert.isFalse("isBlobLevelImmutableStorageEnabled" in result._response.parsedHeaders);
  });

  it("getProperties maps x-ms-blob-level-immutable-storage-enabled=false", async () => {
    const client = createMockGetPropertiesClient("false");
    const result = await client.getProperties();

    assert.strictEqual(result.hasBlobLevelImmutableStorage, false);
    assert.strictEqual(result._response.parsedHeaders.hasBlobLevelImmutableStorage, false);
    assert.isFalse("isBlobLevelImmutableStorageEnabled" in result);
    assert.isFalse("isBlobLevelImmutableStorageEnabled" in result._response.parsedHeaders);
  });

  it("getProperties leaves hasBlobLevelImmutableStorage undefined when header is absent", async () => {
    const client = createMockGetPropertiesClient();
    const result = await client.getProperties();

    assert.isUndefined(result.hasBlobLevelImmutableStorage);
    assert.isUndefined(result._response.parsedHeaders.hasBlobLevelImmutableStorage);
    assert.isFalse("isBlobLevelImmutableStorageEnabled" in result);
    assert.isFalse("isBlobLevelImmutableStorageEnabled" in result._response.parsedHeaders);
  });

  it("listFileSystems maps BlobLevelImmutableStorageEnabled for item iteration", async () => {
    const client = createMockListFileSystemsClient();
    const items = [];
    for await (const item of client.listFileSystems()) {
      items.push(item);
    }

    assert.strictEqual(items.length, 3);

    assert.strictEqual(items[0].name, "fs-enabled");
    assert.strictEqual(items[0].properties.hasBlobLevelImmutableStorage, true);
    assert.strictEqual(items[0].properties.publicAccess, "filesystem");
    assert.isFalse("isBlobLevelImmutableStorageEnabled" in items[0].properties);

    assert.strictEqual(items[1].name, "fs-disabled");
    assert.strictEqual(items[1].properties.hasBlobLevelImmutableStorage, false);
    assert.isFalse("isBlobLevelImmutableStorageEnabled" in items[1].properties);

    assert.strictEqual(items[2].name, "fs-absent");
    assert.isUndefined(items[2].properties.hasBlobLevelImmutableStorage);
    assert.isFalse("isBlobLevelImmutableStorageEnabled" in items[2].properties);
  });

  it("listFileSystems maps BlobLevelImmutableStorageEnabled for byPage iteration", async () => {
    const client = createMockListFileSystemsClient();
    const pages = [];
    for await (const page of client.listFileSystems().byPage()) {
      pages.push(page);
    }

    assert.strictEqual(pages.length, 1);
    const items = pages[0].fileSystemItems;
    assert.strictEqual(items.length, 3);

    assert.strictEqual(items[0].name, "fs-enabled");
    assert.strictEqual(items[0].properties.hasBlobLevelImmutableStorage, true);
    assert.strictEqual(items[0].properties.publicAccess, "filesystem");
    assert.isFalse("isBlobLevelImmutableStorageEnabled" in items[0].properties);

    assert.strictEqual(items[1].name, "fs-disabled");
    assert.strictEqual(items[1].properties.hasBlobLevelImmutableStorage, false);
    assert.isFalse("isBlobLevelImmutableStorageEnabled" in items[1].properties);

    assert.strictEqual(items[2].name, "fs-absent");
    assert.isUndefined(items[2].properties.hasBlobLevelImmutableStorage);
    assert.isFalse("isBlobLevelImmutableStorageEnabled" in items[2].properties);

    assert.isFalse("containerItems" in pages[0]);
    const responseDesc = Object.getOwnPropertyDescriptor(pages[0], "_response");
    assert.isDefined(responseDesc);
    assert.strictEqual(responseDesc?.enumerable, false);
    assert.strictEqual(responseDesc?.writable, true);
    assert.strictEqual(responseDesc?.configurable, true);
    assert.strictEqual(pages[0]._response.parsedBody.fileSystemItems.length, 3);
    assert.strictEqual(
      pages[0]._response.parsedBody.fileSystemItems[0].properties.hasBlobLevelImmutableStorage,
      true,
    );
    assert.isFalse("containerItems" in pages[0]._response.parsedBody);
    assert.isFalse(JSON.stringify(pages[0]).includes("isBlobLevelImmutableStorageEnabled"));
  });
});
