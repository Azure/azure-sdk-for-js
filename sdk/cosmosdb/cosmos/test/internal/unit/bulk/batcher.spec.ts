// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { afterEach, assert, beforeEach, describe, expect, it, vi } from "vitest";
import { Batcher } from "../../../../src/bulk/Batcher.js";
import { BulkResponse } from "../../../../src/bulk/BulkResponse.js";
import type { ItemOperation } from "../../../../src/bulk/ItemOperation.js";
import { ItemOperationContext } from "../../../../src/bulk/ItemOperationContext.js";
import { LimiterQueue } from "../../../../src/bulk/Limiter.js";
import { PartitionMetric } from "../../../../src/bulk/PartitionMetric.js";
import { EncryptionManager } from "../../../../src/encryption/EncryptionManager.js";
import { EncryptionProcessor } from "../../../../src/encryption/EncryptionProcessor.js";
import type { ClientConfigDiagnostic, CosmosClientOptions } from "../../../../src/index.js";
import {
  ClientContext,
  Constants,
  CosmosClient,
  CosmosDbDiagnosticLevel,
  EncryptionAlgorithm,
  EncryptionKeyResolverName,
  EncryptionType,
  ErrorResponse,
  GlobalEndpointManager,
  KeyEncryptionAlgorithm,
  StatusCodes,
} from "../../../../src/index.js";
import {
  DiagnosticNodeInternal,
  DiagnosticNodeType,
} from "../../../../src/diagnostics/DiagnosticNodeInternal.js";
import type {
  ExecuteCallback,
  ExtendedOperationResponse,
  OperationInput,
  RetryCallback,
} from "../../../../src/utils/batch.js";
import { getEmptyCosmosDiagnostics } from "../../../../src/utils/diagnostics.js";

describe("Batcher response decryption", () => {
  const diagnosticLevel = CosmosDbDiagnosticLevel.info;
  const clientConfig: ClientConfigDiagnostic = {
    endpoint: "https://localhost",
    resourceTokensConfigured: false,
    tokenProviderConfigured: false,
    aadCredentialsConfigured: false,
    connectionPolicyConfigured: true,
    agentConfigured: false,
    userAgentSuffix: "",
    pluginsConfigured: false,
    sDKVersion: Constants.SDKVersion,
  };
  let client: CosmosClient;
  let processor: EncryptionProcessor;
  let partitionMetric: PartitionMetric;
  let retrier: ReturnType<typeof vi.fn<RetryCallback>>;
  let processedOperationCount: { count: number };

  beforeEach(async () => {
    const options: CosmosClientOptions = {
      endpoint: clientConfig.endpoint,
      connectionPolicy: { enableEndpointDiscovery: false },
    };
    client = new CosmosClient(options);
    const clientContext = new ClientContext(
      options,
      new GlobalEndpointManager(options, vi.fn()),
      clientConfig,
      diagnosticLevel,
    );
    const manager = new EncryptionManager({
      encryptionKeyResolverName: EncryptionKeyResolverName.AzureKeyVault,
      wrapKey: vi.fn(),
      unwrapKey: vi.fn().mockResolvedValue(Buffer.alloc(32, 1)),
    });
    const database = client.database("database");
    database._rid = "databaseRid";
    await manager.encryptionSettingsCache.create(
      "databaseRid/containerRid",
      "containerRid",
      ["/pk"],
      {
        policyFormatVersion: 2,
        includedPaths: ["/protectedFirst", "/protectedSecond"].map((path) => ({
          path,
          clientEncryptionKeyId: "key",
          encryptionType: EncryptionType.RANDOMIZED,
          encryptionAlgorithm: EncryptionAlgorithm.AEAD_AES_256_CBC_HMAC_SHA256,
        })),
      },
    );
    manager.clientEncryptionKeyPropertiesCache.set("databaseRid/key", {
      id: "key",
      encryptionAlgorithm: EncryptionAlgorithm.AEAD_AES_256_CBC_HMAC_SHA256,
      wrappedDataEncryptionKey: Buffer.alloc(32),
      encryptionKeyWrapMetadata: {
        type: EncryptionKeyResolverName.AzureKeyVault,
        name: "testKey",
        value: "testKey",
        algorithm: KeyEncryptionAlgorithm.RSA_OAEP,
      },
      etag: "etag",
    });
    processor = new EncryptionProcessor(
      "container",
      "containerRid",
      database,
      clientContext,
      manager,
    );
    partitionMetric = new PartitionMetric();
    retrier = vi.fn<RetryCallback>();
    processedOperationCount = { count: 0 };
  });

  afterEach(() => {
    vi.restoreAllMocks();
    client.dispose();
  });

  function createOperation(id: string, operationType: "Read" | "Replace" = "Read"): ItemOperation {
    const operationInput: OperationInput =
      operationType === "Read"
        ? { operationType, id, partitionKey: "pk" }
        : { operationType, id, partitionKey: "pk", resourceBody: { id } };
    return {
      operationInput,
      unencryptedOperationInput: operationInput,
      operationContext: new ItemOperationContext(
        "0",
        { retryAfterInMs: 0, shouldRetry: vi.fn().mockResolvedValue(false) },
        new DiagnosticNodeInternal(diagnosticLevel, DiagnosticNodeType.CLIENT_REQUEST_NODE, null),
      ),
    };
  }

  function createBatcher(
    operations: ItemOperation[],
    results: ExtendedOperationResponse[],
    encryptionEnabled = true,
  ): Batcher {
    const executor: ExecuteCallback = async (batchOperations) => {
      const response = new BulkResponse(StatusCodes.Ok, 0, {}, batchOperations);
      response.results = results;
      return response;
    };
    const batcher = new Batcher(
      new LimiterQueue(1, partitionMetric, retrier, vi.fn()),
      executor,
      retrier,
      diagnosticLevel,
      encryptionEnabled,
      clientConfig,
      processor,
      processedOperationCount,
    );
    for (const operation of operations) {
      assert.isTrue(batcher.tryAdd(operation));
    }
    return batcher;
  }

  function createResponse(
    resourceBody?: ExtendedOperationResponse["resourceBody"],
  ): ExtendedOperationResponse {
    return {
      statusCode: StatusCodes.Ok,
      requestCharge: 1,
      resourceBody,
      diagnostics: getEmptyCosmosDiagnostics(),
    };
  }

  it.each(["protectedFirst", "protectedSecond"] as const)(
    "returns an error instead of plaintext substituted at %s",
    async (property) => {
      const { body } = await processor.encrypt({
        id: "item",
        protectedFirst: "first value",
        protectedSecond: "second value",
      });
      body[property] = "plaintext";
      const operation = createOperation("item");
      const batcher = createBatcher([operation], [createResponse(body)]);

      await batcher.dispatch(partitionMetric);
      const result = await operation.operationContext.operationPromise;

      assert.isUndefined(result.response);
      assert.instanceOf(result.error, ErrorResponse);
      assert.strictEqual(result.error.code, StatusCodes.InternalServerError);
      assert.strictEqual(result.error.message, "Invalid cipher text length");
      assert.instanceOf(result.error.cause, Error);
      assert.strictEqual(result.error.cause.message, result.error.message);
      assert.isDefined(result.error.diagnostics);
      assert.strictEqual(result.operationInput, operation.unencryptedOperationInput);
      assert.strictEqual(processedOperationCount.count, 1);
      assert.isTrue(batcher.isEmpty());
      assert.equal(retrier.mock.calls.length, 0);
    },
  );

  it.each([0, 1, 2])(
    "isolates a decryption failure at batch index %i without failing other operations",
    async (failedIndex) => {
      const operations = [0, 1, 2].map((index) => createOperation(`item${index}`));
      const responses = await Promise.all(
        operations.map(async (_, index) => {
          const { body } = await processor.encrypt({
            id: `item${index}`,
            protectedFirst: "first value",
            protectedSecond: "second value",
            unprotected: "visible",
          });
          if (index === failedIndex) {
            body.protectedSecond = "plaintext";
          }
          return createResponse(body);
        }),
      );
      const completions = operations.map((operation) =>
        vi.spyOn(operation.operationContext, "complete"),
      );
      const batcher = createBatcher(operations, responses);

      await batcher.dispatch(partitionMetric);
      const results = await Promise.all(
        operations.map((operation) => operation.operationContext.operationPromise),
      );

      for (let index = 0; index < results.length; index++) {
        assert.strictEqual(completions[index].mock.calls.length, 1);
        if (index === failedIndex) {
          assert.isUndefined(results[index].response);
          assert.instanceOf(results[index].error, ErrorResponse);
        } else {
          assert.isUndefined(results[index].error);
          assert.strictEqual(results[index].response.statusCode, StatusCodes.Ok);
          assert.deepEqual(results[index].response.resourceBody, {
            id: `item${index}`,
            protectedFirst: "first value",
            protectedSecond: "second value",
            unprotected: "visible",
          });
        }
      }
      assert.strictEqual(processedOperationCount.count, operations.length);
      assert.equal(retrier.mock.calls.length, 0);
    },
  );

  it("returns an error when encrypted response authentication fails", async () => {
    const { body } = await processor.encrypt({
      id: "item",
      protectedFirst: "first value",
      protectedSecond: "second value",
    });
    const ciphertext = Buffer.from(body.protectedSecond, "base64");
    ciphertext[ciphertext.length - 1] ^= 1;
    body.protectedSecond = ciphertext.toString("base64");
    const operation = createOperation("item");
    const batcher = createBatcher([operation], [createResponse(body)]);

    await batcher.dispatch(partitionMetric);
    const result = await operation.operationContext.operationPromise;

    assert.isUndefined(result.response);
    assert.instanceOf(result.error, ErrorResponse);
    assert.strictEqual(result.error.code, StatusCodes.InternalServerError);
    assert.instanceOf(result.error.cause, Error);
    assert.match(result.error.message, /authentication/i);
    assert.strictEqual(processedOperationCount.count, 1);
    assert.equal(retrier.mock.calls.length, 0);
  });

  it("preserves the original decryption ErrorResponse and its metadata", async () => {
    const error = Object.assign(new ErrorResponse("Key unavailable"), {
      code: StatusCodes.Forbidden,
      substatus: 123,
      activityId: "activity",
    });
    vi.spyOn(processor, "decrypt").mockRejectedValue(error);
    const operation = createOperation("item");
    operation.operationInput = {
      operationType: "Read",
      id: "encryptedId",
      partitionKey: ["encryptedPartitionKey"],
    };
    const batcher = createBatcher([operation], [createResponse({ id: "item" })]);

    await batcher.dispatch(partitionMetric);
    const result = await operation.operationContext.operationPromise;

    assert.strictEqual(result.error, error);
    assert.strictEqual(result.error.code, StatusCodes.Forbidden);
    assert.strictEqual(result.error.substatus, 123);
    assert.strictEqual(result.error.activityId, "activity");
    assert.isDefined(result.error.diagnostics);
    assert.isUndefined(result.response);
    assert.strictEqual(result.operationInput, operation.unencryptedOperationInput);
  });

  it("keeps distinct decryption errors associated with their operations", async () => {
    const keyError = Object.assign(new ErrorResponse("Key unavailable"), {
      code: StatusCodes.Forbidden,
      activityId: "key-error",
    });
    const authenticationError = new Error("Invalid authentication tag");
    vi.spyOn(processor, "decrypt")
      .mockRejectedValueOnce(keyError)
      .mockResolvedValueOnce({ body: { id: "healthy" }, propertiesDecryptedCount: 0 })
      .mockRejectedValueOnce(authenticationError);
    const operations = ["key-failure", "healthy", "authentication-failure"].map((id) =>
      createOperation(id),
    );
    const batcher = createBatcher(
      operations,
      operations.map((_, index) => createResponse({ id: `item${index}` })),
    );

    await batcher.dispatch(partitionMetric);
    const results = await Promise.all(
      operations.map((operation) => operation.operationContext.operationPromise),
    );

    results.forEach((result, index) => {
      assert.strictEqual(result.operationInput, operations[index].unencryptedOperationInput);
    });
    assert.strictEqual(results[0].error, keyError);
    assert.strictEqual(results[0].error.code, StatusCodes.Forbidden);
    assert.strictEqual(results[0].error.activityId, "key-error");
    assert.isUndefined(results[0].response);
    assert.isUndefined(results[1].error);
    assert.deepEqual(results[1].response.resourceBody, { id: "healthy" });
    assert.strictEqual(results[2].error.cause, authenticationError);
    assert.strictEqual(results[2].error.message, authenticationError.message);
    assert.strictEqual(results[2].error.code, StatusCodes.InternalServerError);
    assert.isUndefined(results[2].response);
    assert.notStrictEqual(results[0].error, results[2].error);
    assert.strictEqual(processedOperationCount.count, operations.length);
    assert.equal(retrier.mock.calls.length, 0);
  });

  it("does not decrypt a bodyless response", async () => {
    const decrypt = vi.spyOn(processor, "decrypt");
    const operation = createOperation("item");
    const batcher = createBatcher([operation], [createResponse()]);

    await batcher.dispatch(partitionMetric);
    const result = await operation.operationContext.operationPromise;

    assert.isUndefined(result.error);
    assert.strictEqual(result.response.statusCode, StatusCodes.Ok);
    assert.equal(decrypt.mock.calls.length, 0);
  });

  it("does not decrypt responses when encryption is disabled", async () => {
    const decrypt = vi.spyOn(processor, "decrypt");
    const body = { id: "item", protectedFirst: "plaintext" };
    const operation = createOperation("item");
    const batcher = createBatcher([operation], [createResponse(body)], false);

    await batcher.dispatch(partitionMetric);
    const result = await operation.operationContext.operationPromise;

    assert.isUndefined(result.error);
    assert.strictEqual(result.response.resourceBody, body);
    assert.equal(decrypt.mock.calls.length, 0);
  });

  it("preserves the existing write response decryption failure behavior", async () => {
    vi.spyOn(processor, "decrypt").mockRejectedValue(new Error("Decryption failed"));
    const operation = createOperation("item", "Replace");
    const batcher = createBatcher([operation], [createResponse({ id: "item" })]);
    const failure = expect(operation.operationContext.operationPromise).rejects.toThrow(
      /Item Replace operation was successful but response decryption failed/,
    );

    await batcher.dispatch(partitionMetric);
    await failure;

    assert.strictEqual(processedOperationCount.count, 1);
    assert.equal(retrier.mock.calls.length, 0);
  });
});
