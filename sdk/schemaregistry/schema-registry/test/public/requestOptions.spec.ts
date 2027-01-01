// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type {
  FullOperationResponse,
  GetSchemaOptions,
  SchemaDescription,
} from "../../src/index.js";
import { SchemaRegistryClient } from "../../src/index.js";
import type { HttpClient, PipelineRequest, PipelineResponse } from "@azure/core-rest-pipeline";
import { RestError, createHttpHeaders } from "@azure/core-rest-pipeline";
import { describe, it, assert } from "vitest";

const schema: SchemaDescription = {
  groupName: "group",
  name: "schema",
  definition: '{"type":"string"}',
  format: "Avro",
};

const operations: [
  string,
  (client: SchemaRegistryClient, options?: GetSchemaOptions) => Promise<unknown>,
][] = [
  ["registerSchema", (client, options) => client.registerSchema(schema, options)],
  ["getSchemaProperties", (client, options) => client.getSchemaProperties(schema, options)],
  ["getSchemaById", (client, options) => client.getSchema("schema-id", options)],
  [
    "getSchemaByVersion",
    (client, options) => client.getSchema(schema.name, schema.groupName, 1, options),
  ],
];

function createClient(capture: (request: PipelineRequest) => void): SchemaRegistryClient {
  const httpClient: HttpClient = {
    async sendRequest(request) {
      capture(request);
      return {
        request,
        status: request.method === "GET" ? 200 : 204,
        headers: createHttpHeaders({
          location:
            "https://example.servicebus.windows.net/$schemaGroups/group/schemas/schema/versions/1",
          "schema-id": "schema-id",
          "schema-id-location":
            "https://example.servicebus.windows.net/$schemaGroups/$schemas/schema-id",
          "schema-group-name": "group",
          "schema-name": "schema",
          "schema-version": "1",
          "content-type": "application/json; serialization=Avro",
        }),
        bodyAsText: schema.definition,
      };
    },
  };
  return new SchemaRegistryClient(
    "https://example.servicebus.windows.net",
    { getToken: async () => ({ token: "test-token", expiresOnTimestamp: Date.now() + 3600000 }) },
    { httpClient },
  );
}

function createCustomResponseClient(
  sendRequest: (request: PipelineRequest) => Promise<PipelineResponse>,
): SchemaRegistryClient {
  return new SchemaRegistryClient(
    "https://example.servicebus.windows.net",
    { getToken: async () => ({ token: "test-token", expiresOnTimestamp: Date.now() + 3600000 }) },
    { httpClient: { sendRequest } },
  );
}

describe("operation request options", () => {
  for (const [name, operation] of operations) {
    describe(name, () => {
      it("forwards nested transport options and preserves tracing, abort and response callbacks", async () => {
        const abortSignal = new AbortController().signal;
        const onUploadProgress = (): void => {};
        const onDownloadProgress = (): void => {};
        let captured: PipelineRequest | undefined;
        let responseStatus: number | undefined;
        const client = createClient((request) => {
          captured = request;
        });
        await operation(client, {
          abortSignal,
          requestOptions: {
            customHeaders: { "x-custom-header": "custom-value" },
            timeout: 1234,
            onUploadProgress,
            onDownloadProgress,
            allowInsecureConnection: true,
          },
          onResponse: (response) => {
            responseStatus = response.status;
          },
        });
        assert.isDefined(captured);
        assert.equal(captured!.headers.get("x-custom-header"), "custom-value");
        assert.equal(captured!.timeout, 1234);
        assert.strictEqual(captured!.abortSignal, abortSignal);
        assert.isDefined(captured!.tracingOptions?.tracingContext);
        assert.strictEqual(captured!.onUploadProgress, onUploadProgress);
        assert.strictEqual(captured!.onDownloadProgress, onDownloadProgress);
        assert.isTrue(captured!.allowInsecureConnection);
        assert.equal(responseStatus, captured!.method === "GET" ? 200 : 204);
      });

      it("gives canonical headers precedence over legacy aliases ignoring case", async () => {
        let captured: PipelineRequest | undefined;
        const client = createClient((request) => {
          captured = request;
        });
        const requestOptions = {
          customHeaders: { "X-Custom-Header": "legacy", "x-legacy-only": "retained" },
          headers: { "x-custom-header": "canonical" },
          timeout: 0,
        };
        await operation(client, { requestOptions });
        assert.equal(captured!.headers.get("x-custom-header"), "canonical");
        assert.equal(captured!.headers.get("x-legacy-only"), "retained");
        assert.equal(captured!.timeout, 0);
      });

      it("accepts omitted options and preserves operation bodies", async () => {
        let captured: PipelineRequest | undefined;
        const client = createClient((request) => {
          captured = request;
        });
        await operation(client);
        assert.isDefined(captured);
        assert.equal(captured!.timeout, 0);
        if (captured!.method !== "GET") {
          const body = captured!.body;
          assert.equal(
            body instanceof Uint8Array ? new TextDecoder().decode(body) : body,
            captured!.method === "POST" ? JSON.stringify(schema.definition) : schema.definition,
          );
          assert.equal(
            captured!.headers.get("content-type"),
            "application/json; serialization=Avro",
          );
        }
      });

      it("supplies classic rawResponse and flatResponse arguments to onResponse on success", async () => {
        const client = createClient(() => {});
        let rawArg: FullOperationResponse | undefined;
        let flatArg: unknown;
        let errorArg: unknown = Symbol("sentinel");

        await operation(client, {
          onResponse: (rawResponse, flatResponse, error) => {
            rawArg = rawResponse;
            flatArg = flatResponse;
            errorArg = error;
          },
        });

        assert.isDefined(rawArg);
        assert.isUndefined(errorArg);

        const expectedHeaders: Record<string, unknown> = {
          location:
            "https://example.servicebus.windows.net/$schemaGroups/group/schemas/schema/versions/1",
          schemaId: "schema-id",
          schemaIdLocation:
            "https://example.servicebus.windows.net/$schemaGroups/$schemas/schema-id",
          schemaGroupName: "group",
          schemaName: "schema",
          schemaVersion: 1,
        };
        if (name === "getSchemaById" || name === "getSchemaByVersion") {
          expectedHeaders.contentType = "application/json; serialization=Avro";
        }

        assert.deepEqual(rawArg!.parsedHeaders, expectedHeaders);
        assert.deepEqual(
          flatArg,
          name === "getSchemaById" || name === "getSchemaByVersion"
            ? { ...expectedHeaders, blobBody: undefined, readableStreamBody: undefined }
            : expectedHeaders,
        );
      });

      it("passes flattened error details as flatResponse and RestError as error on unexpected responses", async () => {
        const errorBody = { error: { code: "ItemNotFound", message: "Schema not found" } };
        const client = createCustomResponseClient(async (request) => ({
          request,
          status: 404,
          headers: createHttpHeaders({
            "content-type": "application/json",
            "x-ms-error-code": "ItemNotFound",
          }),
          bodyAsText: JSON.stringify(errorBody),
        }));

        let rawArg: FullOperationResponse | undefined;
        let flatArg: unknown;
        let errorArg: unknown;
        let caughtError: unknown;

        try {
          await operation(client, {
            onResponse: (rawResponse, flatResponse, error) => {
              rawArg = rawResponse;
              flatArg = flatResponse;
              errorArg = error;
            },
          });
          assert.fail("Expected operation to reject with RestError");
        } catch (err) {
          caughtError = err;
        }

        assert.isDefined(rawArg);
        assert.equal(rawArg!.status, 404);
        assert.deepEqual(rawArg!.parsedHeaders, { xMsErrorCode: "ItemNotFound" });
        assert.deepEqual(rawArg!.parsedBody, errorBody);
        assert.deepEqual(flatArg, {
          xMsErrorCode: "ItemNotFound",
          ...errorBody,
        });
        assert.notInstanceOf(flatArg, RestError);
        assert.instanceOf(errorArg, RestError);
        assert.strictEqual(errorArg, caughtError);
        assert.deepEqual((caughtError as RestError).details, flatArg);
      });
    });
  }

  it("moves pipeline RestError out of flatResponse into the error argument", async () => {
    const errorBody = { error: { code: "PolicyFailure", message: "Rejected by policy" } };
    const client = new SchemaRegistryClient(
      "https://example.servicebus.windows.net",
      { getToken: async () => ({ token: "test-token", expiresOnTimestamp: Date.now() + 3600000 }) },
      {
        httpClient: {
          async sendRequest(request) {
            const response: PipelineResponse = {
              request,
              status: 500,
              headers: createHttpHeaders({ "x-ms-error-code": "PolicyFailure" }),
              bodyAsText: JSON.stringify(errorBody),
            };
            throw new RestError("Rejected by policy", {
              statusCode: 500,
              code: "PolicyFailure",
              request,
              response,
            });
          },
        },
      },
    );

    let rawArg: FullOperationResponse | undefined;
    let flatArg: unknown;
    let errorArg: unknown;
    let caughtError: unknown;

    try {
      await client.registerSchema(schema, {
        onResponse: (rawResponse, flatResponse, error) => {
          rawArg = rawResponse;
          flatArg = flatResponse;
          errorArg = error;
        },
      });
      assert.fail("Expected operation to reject with RestError");
    } catch (err) {
      caughtError = err;
    }

    assert.isDefined(rawArg);
    assert.deepEqual(rawArg!.parsedHeaders, { xMsErrorCode: "PolicyFailure" });
    assert.deepEqual(rawArg!.parsedBody, errorBody);
    assert.deepEqual(flatArg, { xMsErrorCode: "PolicyFailure", ...errorBody });
    assert.notInstanceOf(flatArg, RestError);
    assert.strictEqual(errorArg, caughtError);
  });

  it("does not invoke onResponse when transport fails without an HTTP response", async () => {
    const client = createCustomResponseClient(async () => {
      throw new Error("network down");
    });

    let called = false;
    try {
      await client.getSchema("schema-id", {
        onResponse: () => {
          called = true;
        },
      });
      assert.fail("Expected operation to reject");
    } catch (err) {
      assert.equal((err as Error).message, "network down");
    }
    assert.isFalse(called);
  });
});
