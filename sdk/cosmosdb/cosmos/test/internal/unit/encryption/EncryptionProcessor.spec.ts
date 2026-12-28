// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { Container, OperationInput, PatchRequestBody } from "../../../../src/index.js";
import {
  CosmosClient,
  EncryptionAlgorithm,
  EncryptionKeyResolverName,
  EncryptionType,
  KeyEncryptionAlgorithm,
  PartitionKeyDefinitionVersion,
  PartitionKeyKind,
  StatusCodes,
} from "../../../../src/index.js";
import type { EncryptionProcessor } from "../../../../src/encryption/EncryptionProcessor.js";
import { InMemoryCollectionRoutingMap } from "../../../../src/routing/inMemoryCollectionRoutingMap.js";
import { BulkOperationType, encryptOperationInput } from "../../../../src/utils/batch.js";
import { masterKey } from "../../../public/common/_fakeTestSecrets.js";
import { MockKeyVaultEncryptionKeyResolver } from "../../../public/common/encryptionTestHelpers.js";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("EncryptionProcessor", () => {
  let client: CosmosClient;
  let container: Container;
  let processor: EncryptionProcessor;
  let resolver: MockKeyVaultEncryptionKeyResolver;

  beforeEach(async () => {
    resolver = new MockKeyVaultEncryptionKeyResolver();
    client = new CosmosClient({
      endpoint: "https://localhost:8081",
      key: masterKey,
      clientEncryptionOptions: {
        keyEncryptionKeyResolver: resolver,
      },
    });
    const database = client.database("database");
    database._rid = "databaseRid";
    container = database.container("container");
    container._rid = "containerRid";
    processor = container.encryptionProcessor;
    processor.containerRid = container._rid;
    const manager = client["encryptionManager"];
    await manager.encryptionSettingsCache.create(
      `${database._rid}/${container._rid}`,
      container._rid,
      ["/PK"],
      {
        policyFormatVersion: 2,
        includedPaths: ["/sensitive", "/sensitive~field", "/sensitive~1field", "/other~0field"].map(
          (path) => ({
            path,
            clientEncryptionKeyId: "key1",
            encryptionType: EncryptionType.DETERMINISTIC,
            encryptionAlgorithm: EncryptionAlgorithm.AEAD_AES_256_CBC_HMAC_SHA256,
          }),
        ),
      },
    );
    manager.clientEncryptionKeyPropertiesCache.set(`${database._rid}/key1`, {
      id: "key1",
      encryptionAlgorithm: EncryptionAlgorithm.AEAD_AES_256_CBC_HMAC_SHA256,
      wrappedDataEncryptionKey: Buffer.alloc(32, 1),
      encryptionKeyWrapMetadata: {
        type: EncryptionKeyResolverName.AzureKeyVault,
        name: "key1",
        value: "cmkpath1",
        algorithm: KeyEncryptionAlgorithm.RSA_OAEP,
      },
      etag: "etag",
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    client.dispose();
  });

  describe("reading items after an external key rewrap", () => {
    const item = { id: "item", sensitive: "protected value" };
    const wrappedKey = Buffer.alloc(40, 2);
    let encryptedItem: typeof item;

    beforeEach(async () => {
      ({ body: encryptedItem } = await processor.encrypt({ ...item }));
    });

    function mockPersistedKey(algorithm?: string | null): void {
      vi.spyOn(
        client["encryptionManager"].clientEncryptionKeyPropertiesCache,
        "get",
      ).mockReturnValueOnce(undefined);
      const result = {
        id: "key1",
        _rid: "keyRid",
        _ts: 0,
        _self: "dbs/databaseRid/clientencryptionkeys/keyRid",
        _etag: "rewrappedEtag",
        encryptionAlgorithm: EncryptionAlgorithm.AEAD_AES_256_CBC_HMAC_SHA256,
        wrappedDataEncryptionKey: wrappedKey.toString("base64"),
        keyWrapMetadata: {
          type: EncryptionKeyResolverName.AzureKeyVault,
          name: "key1",
          value: "cmkpath1",
          ...(algorithm === undefined ? {} : { algorithm }),
        },
      };
      vi.spyOn(client["clientContext"], "read").mockResolvedValueOnce({
        result,
        headers: {},
        code: StatusCodes.Ok,
      });
    }

    it.each([
      ["RSA-OAEP-256", "RSA-OAEP-256"],
      ["A256KW", "A256KW"],
      ["RSA-OAEP", "RSA-OAEP"],
      [undefined, "RSA-OAEP"],
      [null, "RSA-OAEP"],
      ["", "RSA-OAEP"],
    ])("decrypts using stored algorithm %j as %s", async (stored, expected) => {
      mockPersistedKey(stored);
      const unwrap = vi.spyOn(resolver, "unwrapKey").mockResolvedValueOnce(Buffer.alloc(32));

      await expect(processor.decrypt(encryptedItem)).resolves.toEqual({
        body: item,
        propertiesDecryptedCount: 1,
      });
      expect(unwrap).toHaveBeenCalledExactlyOnceWith(
        "cmkpath1",
        expected,
        new Uint8Array(wrappedKey),
      );
    });

    it("rejects an unsupported persisted algorithm before calling the resolver", async () => {
      mockPersistedKey("RSA1_5");
      const unwrap = vi.spyOn(resolver, "unwrapKey");

      await expect(processor.decrypt(encryptedItem)).rejects.toThrow(
        "Invalid key wrap algorithm 'RSA1_5'",
      );
      expect(unwrap).not.toHaveBeenCalled();
    });

    it("does not fall back to another algorithm after an unwrap failure", async () => {
      mockPersistedKey("RSA-OAEP-256");
      const failure = new Error("Unwrap failed");
      const unwrap = vi.spyOn(resolver, "unwrapKey").mockRejectedValueOnce(failure);

      await expect(processor.decrypt(encryptedItem)).rejects.toBe(failure);
      expect(unwrap).toHaveBeenCalledExactlyOnceWith(
        "cmkpath1",
        "RSA-OAEP-256",
        new Uint8Array(wrappedKey),
      );
    });
  });

  it.each([
    ["/sensitive", "sensitive"],
    ["/sensitive~0field", "sensitive~field"],
    ["/sensitive~0field/child~1name", "sensitive~field"],
    ["/sensitive~0field/0", "sensitive~field"],
    ["/sensitive~01field", "sensitive~1field"],
    ["/other~00field", "other~0field"],
  ])("encrypts %s using the same policy as a document write", async (path, property) => {
    const value = "updated value";
    const { body } = await processor.encrypt({ [property]: value });

    expect(await processor.isPathEncrypted(path)).toBe(true);
    const encryptedValue = await processor.encryptProperty(path, value);
    expect(encryptedValue).not.toBe(value);
    expect(encryptedValue).toBe(body[property]);
  });

  it.each(["/public~0field", "/sensitive~1field", "/sensitive%7Efield"])(
    "leaves an unprotected property at %s unchanged",
    async (path) => {
      expect(await processor.isPathEncrypted(path)).toBe(false);
      expect(await processor.encryptProperty(path, "public value")).toBe("public value");
    },
  );

  it.each(["", "sensitive", "/sensitive~", "/sensitive~2field", "/sensitive/child~2"])(
    "rejects the malformed patch path %s before policy lookup",
    async (path) => {
      const settings = vi.spyOn(processor, "getEncryptionSetting");

      await expect(processor.isPathEncrypted(path)).rejects.toThrow("Invalid patch path");
      await expect(processor.encryptProperty(path, "value")).rejects.toThrow("Invalid patch path");
      expect(settings).not.toHaveBeenCalled();
    },
  );

  it.each([false, true])(
    "encrypts the outgoing item patch without changing the caller's body (operations bag: %s)",
    async (useOperationsBag) => {
      vi.spyOn(container, "checkAndInitializeEncryption").mockResolvedValue(undefined);
      const patch = vi.spyOn(client["clientContext"], "patch").mockResolvedValue({
        result: undefined,
        headers: {},
        code: StatusCodes.Ok,
      });
      const operations = [
        { op: "replace" as const, path: "/sensitive~0field", value: "updated value" },
        { op: "set" as const, path: "/public~0field", value: "public value" },
      ];
      const body: PatchRequestBody = useOperationsBag ? { operations } : operations;
      const originalBody = structuredClone(body);

      await container.item("item", "pk").patch(body);

      expect(patch).toHaveBeenCalledOnce();
      const sentBody = patch.mock.calls[0][0].body;
      const sentOperations = Array.isArray(sentBody) ? sentBody : sentBody.operations;
      expect(sentOperations[0].path).toBe("/sensitive~0field");
      expect(sentOperations[0].value).toBe(
        await processor.encryptProperty("/sensitive~0field", "updated value"),
      );
      expect(sentOperations[0].value).not.toBe("updated value");
      expect(sentOperations[1]).toEqual(operations[1]);
      expect(body).toEqual(originalBody);
    },
  );

  it("rejects incrementing an escaped encrypted path before sending a request", async () => {
    vi.spyOn(container, "checkAndInitializeEncryption").mockResolvedValue(undefined);
    const patch = vi.spyOn(client["clientContext"], "patch").mockResolvedValue({
      result: undefined,
      headers: {},
      code: StatusCodes.Ok,
    });

    await expect(
      container.item("item", "pk").patch([{ op: "incr", path: "/sensitive~0field", value: 1 }]),
    ).rejects.toThrow("Increment patch operation is not allowed for encrypted path");
    expect(patch).not.toHaveBeenCalled();
  });

  it.each([false, true])(
    "encrypts batch and bulk patch values (operations bag: %s)",
    async (useOperationsBag) => {
      const operations = [
        { op: "set" as const, path: "/sensitive~0field/child~1name", value: "updated value" },
        { op: "set" as const, path: "/public~0field", value: "public value" },
      ];
      const { operation, totalPropertiesEncryptedCount } = await encryptOperationInput(
        processor,
        {
          operationType: BulkOperationType.Patch,
          id: "item",
          resourceBody: useOperationsBag ? { operations } : operations,
        },
        0,
      );

      expect(totalPropertiesEncryptedCount).toBe(1);
      expect(operations[0].path).toBe("/sensitive~0field/child~1name");
      expect(operations[0].value).not.toBe("updated value");
      expect(operations[0].value).toBe(
        await processor.encryptProperty("/sensitive~0field/child~1name", "updated value"),
      );
      expect(operations[1].value).toBe("public value");
      expect(operation).toMatchObject({ id: "item" });
    },
  );

  describe("patch validation at public API boundaries", () => {
    beforeEach(() => {
      vi.spyOn(container, "checkAndInitializeEncryption").mockResolvedValue(undefined);
      const context = client["clientContext"];
      context.partitionKeyDefinitionCache[container.url] = {
        paths: ["/PK"],
        kind: PartitionKeyKind.Hash,
        version: PartitionKeyDefinitionVersion.V2,
      };
      vi.spyOn(context.partitionKeyRangeCache, "onCollectionRoutingMap").mockResolvedValue(
        new InMemoryCollectionRoutingMap(
          [
            {
              id: "0",
              minInclusive: "",
              maxExclusive: "FF",
              ridPrefix: 0,
              throughputFraction: 1,
              status: "online",
              parents: [],
            },
          ],
          undefined,
        ),
      );
    });

    it.each(["item", "batch", "legacy bulk"] as const)(
      "rejects a malformed %s patch without sending a write request",
      async (mode) => {
        const context = client["clientContext"];
        const unexpectedWrite = new Error("Unexpected write request.");
        const patch = vi.spyOn(context, "patch").mockRejectedValue(unexpectedWrite);
        const batch = vi.spyOn(context, "batch").mockRejectedValue(unexpectedWrite);
        const bulk = vi.spyOn(context, "bulk").mockRejectedValue(unexpectedWrite);
        const operations = [{ op: "set" as const, path: "/sensitive~2field", value: "value" }];
        const operation: OperationInput = {
          operationType: BulkOperationType.Patch,
          id: "item",
          ...(mode === "batch" ? {} : { partitionKey: "pk" }),
          resourceBody: operations,
        };
        const originalOperation = structuredClone(operation);
        const request =
          mode === "item"
            ? container.item("item", "pk").patch(operations)
            : mode === "batch"
              ? container.items.batch([operation], "pk")
              : container.items.bulk([operation]);

        await expect(request).rejects.toThrow("Invalid patch path");
        expect(patch).not.toHaveBeenCalled();
        expect(batch).not.toHaveBeenCalled();
        expect(bulk).not.toHaveBeenCalled();
        expect(operation).toEqual(originalOperation);
      },
    );

    it.each([false, true])(
      "returns a malformed bulk patch as an operation error (mixed with valid operations: %s)",
      async (includeValidOperations) => {
        const bulk = vi
          .spyOn(client["clientContext"], "bulk")
          .mockImplementation(async ({ body }) => {
            if (!Array.isArray(body)) {
              throw new Error("Expected an array of bulk operations.");
            }
            return {
              code: StatusCodes.Ok,
              headers: {},
              result: body.map(() => ({ statusCode: StatusCodes.Ok, requestCharge: 1 })),
            };
          });
        const invalidOperation: OperationInput = {
          operationType: BulkOperationType.Patch,
          id: "invalid",
          partitionKey: "pk",
          resourceBody: [
            { op: "set", path: "/sensitive~0field", value: "first value" },
            { op: "set", path: "/sensitive~2field", value: "invalid value" },
          ],
        };
        const validOperations: OperationInput[] = ["before", "after"].map((id) => ({
          operationType: BulkOperationType.Patch,
          id,
          partitionKey: "pk",
          resourceBody: [{ op: "set", path: "/sensitive~0field", value: "updated value" }],
        }));
        const operations = includeValidOperations
          ? [validOperations[0], invalidOperation, validOperations[1]]
          : [invalidOperation];
        const originalOperations = structuredClone(operations);

        const results = await container.items.executeBulkOperations(operations);

        expect(results).toHaveLength(operations.length);
        expect(results.map((result) => result.operationInput)).toEqual(originalOperations);
        const failure = results[includeValidOperations ? 1 : 0];
        expect(failure.error?.message).toContain("Invalid patch path");
        expect(failure.error?.diagnostics).toBeDefined();
        expect(failure.response).toBeUndefined();
        expect(operations).toEqual(originalOperations);
        if (includeValidOperations) {
          for (const index of [0, 2]) {
            expect(results[index].error).toBeUndefined();
            expect(results[index].response?.statusCode).toBe(StatusCodes.Ok);
          }
          expect(bulk).toHaveBeenCalledOnce();
          const encryptedValue = await processor.encryptProperty(
            "/sensitive~0field",
            "updated value",
          );
          expect(encryptedValue).not.toBe("updated value");
          expect(bulk.mock.calls[0][0].body).toMatchObject(
            ["before", "after"].map((id) => ({
              id,
              resourceBody: [
                {
                  path: "/sensitive~0field",
                  value: encryptedValue,
                },
              ],
            })),
          );
        } else {
          expect(bulk).not.toHaveBeenCalled();
        }
      },
    );
  });

  it("preserves literal policy paths for query parameters and partition keys", async () => {
    const settings = await processor.getEncryptionSetting();
    settings.partitionKeyPaths = ["/sensitive~1field"];
    const expectedValue = (await processor.encrypt({ "sensitive~1field": "value" })).body[
      "sensitive~1field"
    ];

    expect(await processor.encryptQueryParameter("/sensitive~1field", "value", false)).toBe(
      expectedValue,
    );
    expect((await processor.getEncryptedPartitionKeyValue(["value"])).partitionKeyList).toEqual([
      expectedValue,
    ]);
  });
});
