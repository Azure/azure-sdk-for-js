// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { EncryptionKeyResolver } from "../../../../src/encryption/index.js";
import {
  EncryptionKeyResolverName,
  EncryptionKeyStoreProvider,
  KeyEncryptionAlgorithm,
  KeyEncryptionKey,
} from "../../../../src/encryption/index.js";
import { describe, it, assert, afterEach } from "vitest";

// Wraps by XOR-ing with a per-key-encryption-key byte, and counts unwrap calls.
class CountingResolver implements EncryptionKeyResolver {
  encryptionKeyResolverName = EncryptionKeyResolverName.AzureKeyVault;
  unwrapCalls = 0;
  private xor = (id: string, key: Uint8Array): Buffer =>
    Buffer.from(key.map((b) => b ^ (id === "newKekPath" ? 0x33 : 0x5a)));

  async wrapKey(encryptionKeyId: string, _algorithm: string, key: Uint8Array): Promise<Uint8Array> {
    return this.xor(encryptionKeyId, key);
  }

  async unwrapKey(
    encryptionKeyId: string,
    _algorithm: string,
    wrappedKey: Uint8Array,
  ): Promise<Uint8Array> {
    this.unwrapCalls++;
    return this.xor(encryptionKeyId, wrappedKey);
  }
}

describe("EncryptionKeyStoreProvider", () => {
  const providers: EncryptionKeyStoreProvider[] = [];
  const createProvider = (
    resolver: EncryptionKeyResolver,
    ttl: number,
  ): EncryptionKeyStoreProvider => {
    const provider = new EncryptionKeyStoreProvider(resolver, ttl);
    providers.push(provider);
    return provider;
  };
  const dekA = Buffer.alloc(32, 1);
  const dekB = Buffer.alloc(32, 2);

  afterEach(() => {
    providers.forEach((p) => clearInterval(p.cacheRefresher));
    providers.length = 0;
  });

  it("returns the matching key for each wrapped key under the same key-encryption key", async () => {
    const resolver = new CountingResolver();
    const provider = createProvider(resolver, 7200 * 1000);
    const alg = KeyEncryptionAlgorithm.RSA_OAEP;
    const wrappedA = Buffer.from(await resolver.wrapKey("kekPath", alg, dekA));
    const wrappedB = Buffer.from(await resolver.wrapKey("kekPath", alg, dekB));

    assert.deepEqual(await provider.unwrapKey("kekPath", alg, wrappedA), dekA);
    assert.deepEqual(await provider.unwrapKey("kekPath", alg, wrappedB), dekB);
    assert.deepEqual(await provider.unwrapKey("kekPath", alg, wrappedA), dekA);
    assert.equal(resolver.unwrapCalls, 2, "repeat unwrap of the same wrapped key should be cached");
  });

  it("preserves each key when rewrapping several keys under the same key-encryption key", async () => {
    const resolver = new CountingResolver();
    const provider = createProvider(resolver, 7200 * 1000);
    const oldKek = new KeyEncryptionKey("oldKek", "kekPath", provider);
    const newKek = new KeyEncryptionKey("newKek", "newKekPath", provider);
    const wrappedA = await oldKek.wrapEncryptionKey(dekA);
    const wrappedB = await oldKek.wrapEncryptionKey(dekB);

    // Same unwrap-then-wrap sequence as Database.rewrapClientEncryptionKey.
    const rewrappedA = await newKek.wrapEncryptionKey(await oldKek.unwrapEncryptionKey(wrappedA));
    const rewrappedB = await newKek.wrapEncryptionKey(await oldKek.unwrapEncryptionKey(wrappedB));

    const uncached = new KeyEncryptionKey("newKek", "newKekPath", createProvider(resolver, 0));
    assert.deepEqual(await uncached.unwrapEncryptionKey(rewrappedA), dekA);
    assert.deepEqual(await uncached.unwrapEncryptionKey(rewrappedB), dekB);
  });
});
