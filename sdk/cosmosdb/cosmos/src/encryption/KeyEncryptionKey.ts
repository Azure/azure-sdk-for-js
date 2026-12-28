// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { KeyEncryptionAlgorithm } from "./enums/KeyEncryptionAlgorithm.js";
import type { KeyUnwrapAlgorithm } from "./enums/KeyEncryptionAlgorithm.js";
import type { EncryptionKeyStoreProvider } from "./EncryptionKeyStoreProvider.js";
/**
 * A wrapper class containing the info about the key-protecting key stored in an external key provider
 * and provides interface to wrap and unwrap the key.
 */
export class KeyEncryptionKey {
  public name: string;

  public path: string;

  public keyStoreProvider: EncryptionKeyStoreProvider;

  constructor(
    name: string,
    path: string,
    keyStoreProvider: EncryptionKeyStoreProvider,
    public readonly encryptionAlgorithm: KeyUnwrapAlgorithm = KeyEncryptionAlgorithm.RSA_OAEP,
  ) {
    this.name = name;
    this.path = path;
    this.keyStoreProvider = keyStoreProvider;
  }

  public async wrapEncryptionKey(plainTextEncryptionKey: Buffer): Promise<Buffer> {
    return this.keyStoreProvider.wrapKey(
      this.path,
      KeyEncryptionAlgorithm.RSA_OAEP,
      plainTextEncryptionKey,
    );
  }

  public async unwrapEncryptionKey(wrappedEncryptionKey: Buffer): Promise<Buffer> {
    return this.keyStoreProvider.unwrapKey(
      this.path,
      this.encryptionAlgorithm,
      wrappedEncryptionKey,
    );
  }
}
