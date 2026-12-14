// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, it, assert } from "vitest";
import { toHttpHeadersLike } from "@azure/storage-common/compatibility";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import type { HttpOperationResponse, IHttpClient, WebResource } from "../src/index.js";
import {
  AnonymousCredential,
  BlobServiceClient,
  ContainerClient,
  RestError,
} from "../src/index.js";

const SERVICE_URL = "https://account.blob.core.windows.net";
const CONTAINER_URL = `${SERVICE_URL}/bap-container`;
const CONFIG_NAME = "my-bap-config";
const CONFIG_UNIQUE_ID = "11111111-2222-3333-4444-555555555555";
const BASE_HEADERS = {
  etag: '"0x8DE00000000000"',
  "last-modified": "Mon, 05 Oct 2026 00:00:00 GMT",
  date: "Mon, 05 Oct 2026 00:00:00 GMT",
  "x-ms-request-id": "00000000-0000-0000-0000-000000000000",
  "x-ms-version": "2027-05-07",
};

interface MockReply {
  status: number;
  headers?: Record<string, string>;
  bodyAsText?: string;
}

function createMockHttpClient(handler: (request: WebResource) => MockReply): {
  httpClient: IHttpClient;
  requests: WebResource[];
} {
  const requests: WebResource[] = [];
  const httpClient: IHttpClient = {
    sendRequest: async (request: WebResource): Promise<HttpOperationResponse> => {
      requests.push(request);
      const reply = handler(request);
      return {
        request,
        status: reply.status,
        headers: toHttpHeadersLike(
          createHttpHeaders({
            ...BASE_HEADERS,
            ...reply.headers,
          }),
        ),
        bodyAsText: reply.bodyAsText ?? "",
      };
    },
  };
  return { httpClient, requests };
}

function errorReply(status: number, code: string, message: string): MockReply {
  return {
    status,
    headers: { "x-ms-error-code": code },
    bodyAsText: `<?xml version="1.0" encoding="utf-8"?><Error><Code>${code}</Code><Message>${message}</Message></Error>`,
  };
}

describe("Blob Access Point", () => {
  describe("Container creation", () => {
    it("sends both Blob Access Point headers on ContainerClient.create", async () => {
      const { httpClient, requests } = createMockHttpClient(() => ({ status: 201 }));
      const client = new ContainerClient(CONTAINER_URL, new AnonymousCredential(), {
        httpClient,
        retryOptions: { maxTries: 1 },
      });

      await client.create({
        blobAccessPointConfigurationName: CONFIG_NAME,
        blobAccessPointConfigurationUniqueId: CONFIG_UNIQUE_ID,
      });

      assert.equal(requests.length, 1);
      assert.equal(requests[0].headers.get("x-ms-version"), "2027-05-07");
      assert.equal(
        requests[0].headers.get("x-ms-blob-access-point-configuration-name"),
        CONFIG_NAME,
      );
      assert.equal(
        requests[0].headers.get("x-ms-blob-access-point-configuration-unique-id"),
        CONFIG_UNIQUE_ID,
      );
    });

    it("does not let extra properties on containerEncryptionScope override Blob Access Point options", async () => {
      const { httpClient, requests } = createMockHttpClient(() => ({ status: 201 }));
      const client = new ContainerClient(CONTAINER_URL, new AnonymousCredential(), {
        httpClient,
        retryOptions: { maxTries: 1 },
      });
      const scopeWithExtras = {
        defaultEncryptionScope: "my-scope",
        preventEncryptionScopeOverride: true,
        blobAccessPointConfigurationName: "wrong-config",
        blobAccessPointConfigurationUniqueId: "99999999-9999-9999-9999-999999999999",
      };

      await client.create({
        containerEncryptionScope: scopeWithExtras,
        blobAccessPointConfigurationName: CONFIG_NAME,
        blobAccessPointConfigurationUniqueId: CONFIG_UNIQUE_ID,
      });

      assert.equal(requests.length, 1);
      assert.equal(requests[0].headers.get("x-ms-default-encryption-scope"), "my-scope");
      assert.equal(requests[0].headers.get("x-ms-deny-encryption-scope-override"), "true");
      assert.equal(
        requests[0].headers.get("x-ms-blob-access-point-configuration-name"),
        CONFIG_NAME,
      );
      assert.equal(
        requests[0].headers.get("x-ms-blob-access-point-configuration-unique-id"),
        CONFIG_UNIQUE_ID,
      );
    });

    it("omits Blob Access Point headers when options are not specified", async () => {
      const { httpClient, requests } = createMockHttpClient(() => ({ status: 201 }));
      const client = new ContainerClient(CONTAINER_URL, new AnonymousCredential(), {
        httpClient,
        retryOptions: { maxTries: 1 },
      });

      await client.create();

      assert.equal(requests.length, 1);
      assert.isUndefined(requests[0].headers.get("x-ms-blob-access-point-configuration-name"));
      assert.isUndefined(requests[0].headers.get("x-ms-blob-access-point-configuration-unique-id"));
    });

    it("forwards both headers on ContainerClient.createIfNotExists and BlobServiceClient.createContainer", async () => {
      const { httpClient, requests } = createMockHttpClient(() => ({ status: 201 }));
      const containerClient = new ContainerClient(CONTAINER_URL, new AnonymousCredential(), {
        httpClient,
        retryOptions: { maxTries: 1 },
      });
      const serviceClient = new BlobServiceClient(SERVICE_URL, new AnonymousCredential(), {
        httpClient,
        retryOptions: { maxTries: 1 },
      });

      const createIfNotExistsRes = await containerClient.createIfNotExists({
        blobAccessPointConfigurationName: CONFIG_NAME,
        blobAccessPointConfigurationUniqueId: CONFIG_UNIQUE_ID,
      });
      assert.isTrue(createIfNotExistsRes.succeeded);

      await serviceClient.createContainer("bap-from-service", {
        blobAccessPointConfigurationName: CONFIG_NAME,
        blobAccessPointConfigurationUniqueId: CONFIG_UNIQUE_ID,
      });

      assert.equal(requests.length, 2);
      for (const req of requests) {
        assert.equal(req.headers.get("x-ms-blob-access-point-configuration-name"), CONFIG_NAME);
        assert.equal(
          req.headers.get("x-ms-blob-access-point-configuration-unique-id"),
          CONFIG_UNIQUE_ID,
        );
      }
    });

    it("passes through partial header pair and surfaces 400 MissingRequiredHeader from service", async () => {
      const cases = [
        {
          label: "name only",
          options: { blobAccessPointConfigurationName: CONFIG_NAME },
          expectedName: CONFIG_NAME,
          expectedId: undefined,
        },
        {
          label: "uniqueId only",
          options: { blobAccessPointConfigurationUniqueId: CONFIG_UNIQUE_ID },
          expectedName: undefined,
          expectedId: CONFIG_UNIQUE_ID,
        },
      ];

      for (const testCase of cases) {
        const { httpClient, requests } = createMockHttpClient(() =>
          errorReply(400, "MissingRequiredHeader", "A required header is missing."),
        );
        const client = new ContainerClient(CONTAINER_URL, new AnonymousCredential(), {
          httpClient,
          retryOptions: { maxTries: 1 },
        });

        let caught: unknown;
        try {
          await client.create(testCase.options);
        } catch (err) {
          caught = err;
        }

        assert.instanceOf(caught, RestError, `expected RestError for ${testCase.label}`);
        assert.equal((caught as RestError).statusCode, 400);
        assert.equal((caught as RestError).code, "MissingRequiredHeader");
        assert.equal(requests.length, 1);
        assert.equal(
          requests[0].headers.get("x-ms-blob-access-point-configuration-name"),
          testCase.expectedName,
        );
        assert.equal(
          requests[0].headers.get("x-ms-blob-access-point-configuration-unique-id"),
          testCase.expectedId,
        );
      }
    });

    it("preserves Blob Access Point headers across pipeline retries", async () => {
      let attempt = 0;
      const { httpClient, requests } = createMockHttpClient(() => {
        attempt++;
        return attempt === 1
          ? errorReply(503, "ServerBusy", "The server is busy.")
          : { status: 201 };
      });
      const client = new ContainerClient(CONTAINER_URL, new AnonymousCredential(), {
        httpClient,
        retryOptions: { maxTries: 2, retryDelayInMs: 1 },
      });

      await client.create({
        blobAccessPointConfigurationName: CONFIG_NAME,
        blobAccessPointConfigurationUniqueId: CONFIG_UNIQUE_ID,
      });

      assert.equal(requests.length, 2);
      for (const req of requests) {
        assert.equal(req.headers.get("x-ms-blob-access-point-configuration-name"), CONFIG_NAME);
        assert.equal(
          req.headers.get("x-ms-blob-access-point-configuration-unique-id"),
          CONFIG_UNIQUE_ID,
        );
      }
    });

    it("propagates 409 Blob Access Point errors from create and createIfNotExists", async () => {
      const errorCodes = [
        "BlobAccessPointConfigurationNameNotFound",
        "BlobAccessPointConfigurationUniqueIdMismatch",
        "OperationNotSupportedForBlobAccessPoint",
      ];

      for (const code of errorCodes) {
        const { httpClient } = createMockHttpClient(() =>
          errorReply(409, code, `Simulated ${code}`),
        );
        const client = new ContainerClient(CONTAINER_URL, new AnonymousCredential(), {
          httpClient,
          retryOptions: { maxTries: 1 },
        });

        for (const call of [
          () =>
            client.create({
              blobAccessPointConfigurationName: CONFIG_NAME,
              blobAccessPointConfigurationUniqueId: CONFIG_UNIQUE_ID,
            }),
          () =>
            client.createIfNotExists({
              blobAccessPointConfigurationName: CONFIG_NAME,
              blobAccessPointConfigurationUniqueId: CONFIG_UNIQUE_ID,
            }),
        ]) {
          let caught: unknown;
          try {
            await call();
          } catch (err) {
            caught = err;
          }
          assert.instanceOf(caught, RestError, `expected RestError for ${code}`);
          assert.equal((caught as RestError).statusCode, 409);
          assert.equal((caught as RestError).code, code);
        }
      }
    });
  });

  describe("Container properties", () => {
    it("deserializes Blob Access Point headers on ContainerClient.getProperties", async () => {
      const { httpClient, requests } = createMockHttpClient(() => ({
        status: 200,
        headers: {
          "x-ms-is-blob-access-point-container": "true",
          "x-ms-blob-access-point-configuration-name": CONFIG_NAME,
          "x-ms-blob-access-point-configuration-unique-id": CONFIG_UNIQUE_ID,
        },
      }));
      const client = new ContainerClient(CONTAINER_URL, new AnonymousCredential(), {
        httpClient,
        retryOptions: { maxTries: 1 },
      });

      const props = await client.getProperties();

      assert.equal(requests.length, 1);
      assert.equal(requests[0].headers.get("x-ms-version"), "2027-05-07");
      assert.strictEqual(props.isBlobAccessPointContainer, true);
      assert.equal(props.blobAccessPointConfigurationName, CONFIG_NAME);
      assert.equal(props.blobAccessPointConfigurationUniqueId, CONFIG_UNIQUE_ID);
      assert.strictEqual(props._response.parsedHeaders.isBlobAccessPointContainer, true);
      assert.equal(props._response.parsedHeaders.blobAccessPointConfigurationName, CONFIG_NAME);
      assert.equal(
        props._response.parsedHeaders.blobAccessPointConfigurationUniqueId,
        CONFIG_UNIQUE_ID,
      );
    });

    it("leaves Blob Access Point properties undefined on ordinary containers", async () => {
      const { httpClient } = createMockHttpClient(() => ({ status: 200 }));
      const client = new ContainerClient(CONTAINER_URL, new AnonymousCredential(), {
        httpClient,
        retryOptions: { maxTries: 1 },
      });

      const props = await client.getProperties();

      assert.isUndefined(props.isBlobAccessPointContainer);
      assert.isUndefined(props.blobAccessPointConfigurationName);
      assert.isUndefined(props.blobAccessPointConfigurationUniqueId);
    });

    it("parses boolean header values 'false' and 'TRUE' accurately", async () => {
      for (const [raw, expected] of [
        ["false", false],
        ["TRUE", true],
      ] as const) {
        const { httpClient } = createMockHttpClient(() => ({
          status: 200,
          headers: {
            "x-ms-is-blob-access-point-container": raw,
          },
        }));
        const client = new ContainerClient(CONTAINER_URL, new AnonymousCredential(), {
          httpClient,
          retryOptions: { maxTries: 1 },
        });

        const props = await client.getProperties();
        assert.strictEqual(props.isBlobAccessPointContainer, expected);
        assert.strictEqual(props._response.parsedHeaders.isBlobAccessPointContainer, expected);
      }
    });
  });

  describe("List containers", () => {
    const PAGE_1_XML = `<?xml version="1.0" encoding="utf-8"?>
<EnumerationResults ServiceEndpoint="${SERVICE_URL}/">
  <Containers>
    <Container>
      <Name>bap-container</Name>
      <Properties>
        <Last-Modified>Mon, 05 Oct 2026 00:00:00 GMT</Last-Modified>
        <Etag>"0x8DE00000000001"</Etag>
        <IsBlobAccessPointContainer>true</IsBlobAccessPointContainer>
        <BlobAccessPointConfigurationName>${CONFIG_NAME}</BlobAccessPointConfigurationName>
        <BlobAccessPointConfigurationUniqueId>${CONFIG_UNIQUE_ID}</BlobAccessPointConfigurationUniqueId>
      </Properties>
    </Container>
    <Container>
      <Name>ordinary-container</Name>
      <Properties>
        <Last-Modified>Mon, 05 Oct 2026 00:00:00 GMT</Last-Modified>
        <Etag>"0x8DE00000000002"</Etag>
      </Properties>
    </Container>
  </Containers>
  <NextMarker>page-2</NextMarker>
</EnumerationResults>`;

    const PAGE_2_XML = `<?xml version="1.0" encoding="utf-8"?>
<EnumerationResults ServiceEndpoint="${SERVICE_URL}/">
  <Containers>
    <Container>
      <Name>non-bap-explicit-false</Name>
      <Properties>
        <Last-Modified>Mon, 05 Oct 2026 00:00:00 GMT</Last-Modified>
        <Etag>"0x8DE00000000003"</Etag>
        <IsBlobAccessPointContainer>false</IsBlobAccessPointContainer>
      </Properties>
    </Container>
    <Container>
      <Name>bap-container-page-2</Name>
      <Properties>
        <Last-Modified>Mon, 05 Oct 2026 00:00:00 GMT</Last-Modified>
        <Etag>"0x8DE00000000004"</Etag>
        <IsBlobAccessPointContainer>TRUE</IsBlobAccessPointContainer>
        <BlobAccessPointConfigurationName>${CONFIG_NAME}-2</BlobAccessPointConfigurationName>
        <BlobAccessPointConfigurationUniqueId>${CONFIG_UNIQUE_ID}</BlobAccessPointConfigurationUniqueId>
      </Properties>
    </Container>
  </Containers>
  <NextMarker />
</EnumerationResults>`;

    it("deserializes Blob Access Point XML properties across item iteration and paged continuations", async () => {
      const expectedMarkers: (string | null)[] = [null, "page-2", null, "page-2"];
      let callIndex = 0;
      const { httpClient } = createMockHttpClient((request) => {
        if (callIndex >= expectedMarkers.length) {
          throw new Error(`Unexpected extra list request #${callIndex + 1}: ${request.url}`);
        }
        assert.equal(request.headers.get("x-ms-version"), "2027-05-07");
        const marker = new URL(request.url).searchParams.get("marker");
        assert.strictEqual(marker, expectedMarkers[callIndex]);
        callIndex++;
        return {
          status: 200,
          headers: { "content-type": "application/xml" },
          bodyAsText: marker === "page-2" ? PAGE_2_XML : PAGE_1_XML,
        };
      });
      const serviceClient = new BlobServiceClient(SERVICE_URL, new AnonymousCredential(), {
        httpClient,
        retryOptions: { maxTries: 1 },
      });

      const items = [];
      for await (const item of serviceClient.listContainers()) {
        items.push(item);
      }

      assert.equal(items.length, 4);
      assert.equal(items[0].name, "bap-container");
      assert.strictEqual(items[0].properties.isBlobAccessPointContainer, true);
      assert.equal(items[0].properties.blobAccessPointConfigurationName, CONFIG_NAME);
      assert.equal(items[0].properties.blobAccessPointConfigurationUniqueId, CONFIG_UNIQUE_ID);

      assert.equal(items[1].name, "ordinary-container");
      assert.isUndefined(items[1].properties.isBlobAccessPointContainer);
      assert.isUndefined(items[1].properties.blobAccessPointConfigurationName);
      assert.isUndefined(items[1].properties.blobAccessPointConfigurationUniqueId);

      assert.equal(items[2].name, "non-bap-explicit-false");
      assert.strictEqual(items[2].properties.isBlobAccessPointContainer, false);

      assert.equal(items[3].name, "bap-container-page-2");
      assert.strictEqual(items[3].properties.isBlobAccessPointContainer, true);
      assert.equal(items[3].properties.blobAccessPointConfigurationName, `${CONFIG_NAME}-2`);
      assert.equal(items[3].properties.blobAccessPointConfigurationUniqueId, CONFIG_UNIQUE_ID);

      const firstPage = (await serviceClient.listContainers().byPage().next()).value;
      assert.equal(firstPage.continuationToken, "page-2");
      assert.strictEqual(firstPage.containerItems[0].properties.isBlobAccessPointContainer, true);
      assert.isUndefined(firstPage.containerItems[1].properties.isBlobAccessPointContainer);

      const secondPage = (
        await serviceClient
          .listContainers()
          .byPage({ continuationToken: firstPage.continuationToken })
          .next()
      ).value;
      assert.strictEqual(secondPage.containerItems[0].properties.isBlobAccessPointContainer, false);
      assert.strictEqual(secondPage.containerItems[1].properties.isBlobAccessPointContainer, true);
      assert.equal(
        secondPage.containerItems[1].properties.blobAccessPointConfigurationName,
        `${CONFIG_NAME}-2`,
      );
      assert.equal(
        secondPage.containerItems[1].properties.blobAccessPointConfigurationUniqueId,
        CONFIG_UNIQUE_ID,
      );
      assert.equal(callIndex, expectedMarkers.length);
    });
  });
});
