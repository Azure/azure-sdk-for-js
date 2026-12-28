// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, expect, it, vi } from "vitest";
import { EncryptionKeyStoreProvider } from "../../../../src/encryption/EncryptionKeyStoreProvider.js";
import { KeyEncryptionAlgorithm } from "../../../../src/index.js";
import { MockKeyVaultEncryptionKeyResolver } from "../../../public/common/encryptionTestHelpers.js";

describe("EncryptionKeyStoreProvider", () => {
  it("caches unwraps by key path, algorithm, and wrapped key bytes", async () => {
    const resolver = new MockKeyVaultEncryptionKeyResolver();
    const unwrap = vi.spyOn(resolver, "unwrapKey");
    const provider = new EncryptionKeyStoreProvider(resolver, 5000);
    const legacy = KeyEncryptionAlgorithm.RSA_OAEP;
    const wrappedKey = Buffer.alloc(32, 3);

    try {
      await provider.unwrapKey("cmkpath1", legacy, wrappedKey);
      await provider.unwrapKey("cmkpath1", legacy, Buffer.from(wrappedKey));
      expect(unwrap).toHaveBeenCalledTimes(1);

      await provider.unwrapKey("cmkpath2", legacy, wrappedKey);
      await provider.unwrapKey("cmkpath1", "RSA-OAEP-256", wrappedKey);
      await provider.unwrapKey("cmkpath1", legacy, Buffer.alloc(32, 4));
      expect(unwrap).toHaveBeenCalledTimes(4);
    } finally {
      clearTimeout(provider.cacheRefresher);
    }
  });
});
