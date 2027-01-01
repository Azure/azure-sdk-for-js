// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { ClientEncryptionIncludedPath } from "./ClientEncryptionIncludedPath.js";
import type { ClientEncryptionKeyProperties } from "./ClientEncryptionKey/index.js";
import { ErrorResponse } from "../request/index.js";
import type { EncryptionAlgorithm, EncryptionType } from "./enums/index.js";
import { KeyEncryptionAlgorithm } from "./enums/index.js";
import { AeadAes256CbcHmacSha256Algorithm } from "./AeadAes256CbcHmacSha256Algorithm/index.js";
import type { ProtectedDataEncryptionKey } from "./EncryptionKey/index.js";
import type { EncryptionManager } from "./EncryptionManager.js";

/**
 * Represents the encryption setting for a specific property in an item.
 * @hidden
 */
export class EncryptionSettingForProperty {
  // client encryption key id.
  encryptionKeyId: string;
  // encryption type - Deterministic/Randomized.
  encryptionType: EncryptionType;
  // encryption algorithm - AEAD_AES_256_CBC_HMAC_SHA256
  encryptionAlgorithm: EncryptionAlgorithm;

  constructor(clientEncryptionIncludedPath: ClientEncryptionIncludedPath) {
    this.encryptionKeyId = clientEncryptionIncludedPath.clientEncryptionKeyId;
    this.encryptionType = clientEncryptionIncludedPath.encryptionType;
    this.encryptionAlgorithm = clientEncryptionIncludedPath.encryptionAlgorithm;
  }

  public async buildEncryptionAlgorithm(
    clientEncryptionKeyProperties: ClientEncryptionKeyProperties,
    encryptionManager: EncryptionManager,
    forceRefresh?: boolean,
  ): Promise<AeadAes256CbcHmacSha256Algorithm> {
    const protectedDataEncryptionKey = await this.buildProtectedDataEncryptionKey(
      clientEncryptionKeyProperties,
      encryptionManager,
      forceRefresh,
    );
    const encryptionAlgorithm = new AeadAes256CbcHmacSha256Algorithm(
      protectedDataEncryptionKey,
      this.encryptionType,
    );

    return encryptionAlgorithm;
  }

  private async buildProtectedDataEncryptionKey(
    clientEncryptionKeyProperties: ClientEncryptionKeyProperties,
    encryptionManager: EncryptionManager,
    forceRefresh?: boolean,
  ): Promise<ProtectedDataEncryptionKey> {
    const metadata = clientEncryptionKeyProperties.encryptionKeyWrapMetadata;
    const persistedAlgorithm: string = metadata.algorithm ?? "";
    const algorithm =
      persistedAlgorithm === "" ? KeyEncryptionAlgorithm.RSA_OAEP : persistedAlgorithm;
    if (
      algorithm !== KeyEncryptionAlgorithm.RSA_OAEP &&
      algorithm !== "RSA-OAEP-256" &&
      algorithm !== "A256KW"
    ) {
      throw new ErrorResponse(
        `Invalid key wrap algorithm '${algorithm}' in client encryption key.`,
      );
    }

    const keyEncryptionKey = encryptionManager.keyEncryptionKeyCache.getOrCreate(
      metadata.name,
      metadata.value,
      encryptionManager.encryptionKeyStoreProvider,
      algorithm,
    );
    const protectedDataEncryptionKey =
      await encryptionManager.protectedDataEncryptionKeyCache.getOrCreate(
        this.encryptionKeyId,
        keyEncryptionKey,
        clientEncryptionKeyProperties.wrappedDataEncryptionKey,
        forceRefresh,
      );

    return protectedDataEncryptionKey;
  }
}
