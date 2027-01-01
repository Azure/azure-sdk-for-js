// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { EncryptionKeyStoreProvider } from "../EncryptionKeyStoreProvider.js";
import { KeyEncryptionKey } from "../KeyEncryptionKey.js";
import { KeyEncryptionAlgorithm } from "../enums/KeyEncryptionAlgorithm.js";
import type { KeyUnwrapAlgorithm } from "../enums/KeyEncryptionAlgorithm.js";

/**
 * The cache used to store the key encryption keys.
 * see {@link KeyEncryptionKey}
 * @hidden
 */
export class KeyEncryptionKeyCache {
  // key is JSON.stringify([name, path, encryptionAlgorithm])
  public cache: Map<string, KeyEncryptionKey>;

  constructor() {
    this.cache = new Map<string, KeyEncryptionKey>();
  }

  public getOrCreate(
    name: string,
    path: string,
    keyStoreProvider: EncryptionKeyStoreProvider,
    encryptionAlgorithm: KeyUnwrapAlgorithm = KeyEncryptionAlgorithm.RSA_OAEP,
  ): KeyEncryptionKey {
    const key = JSON.stringify([name, path, encryptionAlgorithm]);
    let keyEncryptionKey = this.get(key);
    if (!keyEncryptionKey) {
      keyEncryptionKey = new KeyEncryptionKey(name, path, keyStoreProvider, encryptionAlgorithm);
      this.set(key, keyEncryptionKey);
    }
    return keyEncryptionKey;
  }

  private get(key: string): KeyEncryptionKey | undefined {
    return this.cache.get(key);
  }
  private set(key: string, keyEncryptionKey: KeyEncryptionKey): void {
    this.cache.set(key, keyEncryptionKey);
  }
}
