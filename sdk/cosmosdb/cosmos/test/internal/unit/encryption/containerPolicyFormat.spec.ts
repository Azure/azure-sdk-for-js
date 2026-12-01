// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, expect, it, vi } from "vitest";
import {
  CosmosClient,
  EncryptionAlgorithm,
  EncryptionKeyResolverName,
  EncryptionQueryBuilder,
  EncryptionType,
  KeyEncryptionAlgorithm,
} from "../../../../src/index.js";

describe("container encryption policy format", () => {
  it("uses the target container for writes, query parameters, routing and reads", async () => {
    const client = new CosmosClient({
      endpoint: "https://localhost:8081",
      key: Buffer.alloc(64).toString("base64"),
      connectionPolicy: { enableEndpointDiscovery: false },
      clientEncryptionOptions: {
        keyEncryptionKeyResolver: {
          encryptionKeyResolverName: EncryptionKeyResolverName.AzureKeyVault,
          async wrapKey(_id, _algorithm, key) {
            return key;
          },
          async unwrapKey(_id, _algorithm, key) {
            return key;
          },
        },
      },
    });
    try {
      const database = client.database("db");
      database._rid = "db-rid";
      const manager = client["encryptionManager"];
      const algorithm = EncryptionAlgorithm.AEAD_AES_256_CBC_HMAC_SHA256;
      manager.clientEncryptionKeyPropertiesCache.set(`${database._rid}/key`, {
        id: "key",
        encryptionAlgorithm: algorithm,
        wrappedDataEncryptionKey: new Uint8Array(32).fill(1),
        encryptionKeyWrapMetadata: {
          type: EncryptionKeyResolverName.AzureKeyVault,
          name: "test",
          value: "test",
          algorithm: KeyEncryptionAlgorithm.RSA_OAEP,
        },
        etag: "etag",
      });
      const containers = await Promise.all(
        [1, 2, 3].map(async (policyFormatVersion) => {
          const container = database.container(`container-${policyFormatVersion}`);
          const rid = `rid-${policyFormatVersion}`;
          container.encryptionProcessor.containerRid = rid;
          await manager.encryptionSettingsCache.create(`${database._rid}/${rid}`, rid, ["/pk"], {
            policyFormatVersion,
            includedPaths: (policyFormatVersion === 1 ? ["/value"] : ["/value", "/pk"]).map(
              (path) => ({
                path,
                clientEncryptionKeyId: "key",
                encryptionAlgorithm: algorithm,
                encryptionType: EncryptionType.DETERMINISTIC,
              }),
            ),
          });
          vi.spyOn(container, "checkAndInitializeEncryption").mockResolvedValue(undefined);
          return container;
        }),
      );
      const builder = new EncryptionQueryBuilder("SELECT * FROM c WHERE c.value = @value");
      builder.addParameter("@value", "example", "/value");
      const options = { partitionKey: "partition" };
      const values: string[] = [];
      for (const container of [...containers, containers[1]]) {
        const processor = container.encryptionProcessor;
        const { body } = await processor.encrypt({ id: "id", pk: "partition", value: "example" });
        const query = vi.spyOn(container.items, "query");
        await container.items.getEncryptionQueryIterator(builder, options);
        expect(query).toHaveBeenLastCalledWith(
          {
            query: builder.toEncryptionSqlQuerySpec().query,
            parameters: [{ name: "@value", value: body.value }],
          },
          { partitionKey: body.pk },
        );
        expect(options.partitionKey).toBe("partition");
        values.push(body.value);
        expect((await processor.decrypt(body)).body.value).toBe("example");
      }
      expect(values[0]).toBe(values[1]);
      expect(values[1]).toBe(values[3]);
      expect(values[2]).not.toBe(values[1]);
      for (const [reader, value] of [
        [containers[1], values[2]],
        [containers[2], values[1]],
      ] as const) {
        await expect(reader.encryptionProcessor.decrypt({ id: "id", value })).rejects.toThrow(
          /Invalid cipher text version/,
        );
      }
      await expect(
        manager.encryptionSettingsCache.create("db/next", "next", [], {
          policyFormatVersion: 4,
          includedPaths: [],
        }),
      ).rejects.toThrow(/Unsupported client encryption policy version/);
    } finally {
      client.dispose();
    }
  });
});
