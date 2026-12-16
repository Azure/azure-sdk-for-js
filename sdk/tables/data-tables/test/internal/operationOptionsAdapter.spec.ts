// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { TableOperationOptions } from "../../src/index.js";
import type { HttpClient } from "@azure/core-rest-pipeline";
import { createHttpHeaders, createPipelineRequest } from "@azure/core-rest-pipeline";
import type { OperationRequestOptions as RestOperationRequestOptions } from "@azure-rest/core-client";
import { TableClient } from "../../src/TableClient.js";
import {
  toFullOperationResponse,
  toRestOperationOptions,
} from "../../src/utils/operationOptionsAdapter.js";
import { describe, it, assert, expect, vi } from "vitest";

type OperationOptionsWithHeaders = TableOperationOptions & {
  requestOptions?: TableOperationOptions["requestOptions"] &
    Pick<RestOperationRequestOptions, "headers">;
};

describe("operation options adapter", () => {
  it("forwards request controls without mutating legacy options", () => {
    const abortSignal = new AbortController().signal;
    const onUploadProgress = vi.fn();
    const onDownloadProgress = vi.fn();
    const options: TableOperationOptions = {
      abortSignal,
      tracingOptions: {},
      requestOptions: {
        customHeaders: { "X-User": "legacy" },
        timeout: 0,
        onUploadProgress,
        onDownloadProgress,
        allowInsecureConnection: false,
        shouldDeserialize: false,
      },
    };

    const result = toRestOperationOptions(options);

    expect(result.abortSignal).toBe(abortSignal);
    expect(result.tracingOptions).toBe(options.tracingOptions);
    expect(result.requestOptions).toEqual({
      customHeaders: { "X-User": "legacy" },
      headers: { "x-user": "legacy" },
      timeout: 0,
      onUploadProgress,
      onDownloadProgress,
      allowInsecureConnection: false,
    });
    expect(options.requestOptions?.shouldDeserialize).toBe(false);
    expect(options.requestOptions?.customHeaders).toEqual({ "X-User": "legacy" });
  });

  it("preserves response callback arguments and HttpHeaders", () => {
    const onResponse = vi.fn<NonNullable<TableOperationOptions["onResponse"]>>();
    const response = {
      request: createPipelineRequest({ url: "https://example.org" }),
      status: 400,
      headers: createHttpHeaders({ "x-ms-request-id": "request-id" }),
      parsedBody: "failure",
    };
    const error = new Error("failure");

    toRestOperationOptions({ onResponse }).onResponse?.(response, error, error);

    expect(onResponse).toHaveBeenCalledExactlyOnceWith(response, error, error);
    expect(onResponse.mock.calls[0][0].headers.get("x-ms-request-id")).toBe("request-id");
    expect(onResponse.mock.calls[0][0].parsedBody).toBe("failure");
  });

  it("converts raw REST responses for legacy callbacks", () => {
    const response = {
      request: createPipelineRequest({ url: "https://example.org" }),
      status: "409",
      headers: { "x-ms-request-id": "request-id" },
      body: { "odata.error": { code: "TableAlreadyExists" } },
    };

    const converted = toFullOperationResponse(response);

    expect(converted.status).toBe(409);
    expect(converted.request).toBe(response.request);
    expect(converted.headers.get("x-ms-request-id")).toBe("request-id");
    expect(converted.parsedBody).toBe(response.body);
    expect(toFullOperationResponse(response, 204).status).toBe(204);
  });

  describe("generated entity operations", () => {
    const entity = { partitionKey: "partition", rowKey: "row", value: "test" };
    const operations: Array<{
      name: string;
      run: (client: TableClient, options: OperationOptionsWithHeaders) => Promise<unknown>;
    }> = [
      {
        name: "createEntity",
        run: (client, options) => client.createEntity(entity, options),
      },
      {
        name: "updateEntity Merge",
        run: (client, options) => client.updateEntity(entity, "Merge", options),
      },
      {
        name: "updateEntity Replace",
        run: (client, options) => client.updateEntity(entity, "Replace", options),
      },
    ];
    const headerCases: Array<{
      name: string;
      requestOptions: NonNullable<OperationOptionsWithHeaders["requestOptions"]>;
      expectedUserHeader: string;
      expectedLegacyOnlyHeader?: string;
    }> = [
      {
        name: "legacy customHeaders only",
        requestOptions: { customHeaders: { "X-User": "legacy" } },
        expectedUserHeader: "legacy",
      },
      {
        name: "canonical headers only",
        requestOptions: { headers: { "X-User": "canonical" } },
        expectedUserHeader: "canonical",
      },
      {
        name: "canonical headers override customHeaders case-insensitively",
        requestOptions: {
          customHeaders: { "X-User": "legacy", "X-Legacy-Only": "legacy-only" },
          headers: { "x-user": "canonical" },
        },
        expectedUserHeader: "canonical",
        expectedLegacyOnlyHeader: "legacy-only",
      },
    ];
    const testCases = operations.flatMap((operation) =>
      headerCases.map((headerCase) => ({
        operation,
        headerCase,
      })),
    );

    it.each(testCases)(
      "$operation.name forwards $headerCase.name",
      async ({ operation, headerCase }) => {
        const sendRequest = vi.fn<HttpClient["sendRequest"]>(async (request) => {
          assert.equal(request.headers.get("x-user"), headerCase.expectedUserHeader);
          if (headerCase.expectedLegacyOnlyHeader !== undefined) {
            assert.equal(request.headers.get("x-legacy-only"), headerCase.expectedLegacyOnlyHeader);
          }
          return {
            status: 204,
            headers: createHttpHeaders({ etag: "etag" }),
            request,
          };
        });
        const client = new TableClient("https://example.org", "TestTable", {
          httpClient: { sendRequest },
        });
        const options = { requestOptions: headerCase.requestOptions };
        const originalOptions = JSON.stringify(options);

        await operation.run(client, options);

        assert.equal(JSON.stringify(options), originalOptions);
        expect(sendRequest).toHaveBeenCalledTimes(1);
      },
    );
  });
});
