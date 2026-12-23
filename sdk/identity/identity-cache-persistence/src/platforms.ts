// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/* eslint-disable tsdoc/syntax */

import path from "node:path";
import type { IPersistence as Persistence } from "@azure/msal-node-extensions";
import {
  DataProtectionScope,
  FilePersistence,
  FilePersistenceWithDataProtection,
  KeychainPersistence,
  LibSecretPersistence,
} from "@azure/msal-node-extensions";
import type { TokenCachePersistenceOptions } from "@azure/identity";

const DEFAULT_TOKEN_CACHE_NAME = "msal.cache";
const CACHE_NON_CAE_SUFFIX = "nocae";
const DEFAULT_NON_CAE_CACHE_NAME = `${DEFAULT_TOKEN_CACHE_NAME}.${CACHE_NON_CAE_SUFFIX}`;

/**
 * Local application data folder
 * Expected values:
 * - Darwin: '/Users/user/'
 * - Windows 8+: 'C:\Users\user\AppData\Local'
 * - Linux: '/home/user/.local/share'
 */
const localApplicationDataFolder =
  process.env.APPDATA?.replace?.(/(.Roaming)*$/, "\\Local") ?? process.env.HOME!;

/**
 * Dictionary of values that we use as default as we discover, pick and enable the persistence layer.
 * @internal
 */
export const defaultMsalValues = {
  tokenCache: {
    name: DEFAULT_TOKEN_CACHE_NAME,
    // Expected values:
    // - Darwin: '/Users/user/.IdentityService'
    // - Windows 8+: 'C:\Users\user\AppData\Local\.IdentityService'
    // - Linux: '/home/user/.IdentityService'
    directory: path.join(localApplicationDataFolder, ".IdentityService"),
  },
  keyRing: {
    label: "MSALCache",
    schema: "msal.cache",
    collection: "default",
    attributes: {
      MsalClientID: "Microsoft.Developer.IdentityService",
      "Microsoft.Developer.IdentityService": "1.0.0.0",
    },
    service: "Microsoft.Developer.IdentityService",
    account: "MSALCache",
  },
  keyChain: {
    service: "Microsoft.Developer.IdentityService",
    account: "MSALCache",
  },
};

/**
 * Options that are used by the underlying MSAL cache provider.
 * @internal
 */
export type MsalPersistenceOptions = Omit<TokenCachePersistenceOptions, "enabled">;

/**
 * A function that returns a persistent token cache instance.
 */
type MsalPersistenceFactory = (options?: MsalPersistenceOptions) => Promise<Persistence>;

/**
 * Expected responses:
 * - Darwin: '/Users/user/.IdentityService/<name>'
 * - Windows 8+: 'C:\Users\user\AppData\Local\.IdentityService\<name>'
 * - Linux: '/home/user/.IdentityService/<name>'
 */
function getPersistencePath(name: string): string {
  return path.join(defaultMsalValues.tokenCache.directory, name);
}

function getSecretStoreAccount(name: string, defaultAccount: string): string {
  // Preserve the legacy account for both forms of the default cache name.
  return name === DEFAULT_TOKEN_CACHE_NAME || name === DEFAULT_NON_CAE_CACHE_NAME
    ? defaultAccount
    : name;
}

/**
 * Set of the platforms we attempt to deliver persistence on.
 *
 * - On Windows we use DPAPI.
 * - On OSX (Darwin), we try to use the system's Keychain, otherwise if the property `unsafeAllowUnencryptedStorage` is set to true, we use an unencrypted file.
 * - On Linux, we try to use the system's Keyring, otherwise if the property `unsafeAllowUnencryptedStorage` is set to true, we use an unencrypted file.
 *
 * Other platforms _are not supported_ at this time.
 *
 * @internal
 */
export const msalPersistencePlatforms: Partial<Record<NodeJS.Platform, MsalPersistenceFactory>> = {
  win32: ({ name = defaultMsalValues.tokenCache.name } = {}): Promise<Persistence> =>
    FilePersistenceWithDataProtection.create(
      getPersistencePath(name),
      DataProtectionScope.CurrentUser,
    ),

  darwin: async (options: MsalPersistenceOptions = {}): Promise<Persistence> => {
    const { name, unsafeAllowUnencryptedStorage } = options;
    const { service, account } = defaultMsalValues.keyChain;
    const cacheName = name || defaultMsalValues.tokenCache.name;
    const persistencePath = getPersistencePath(cacheName);

    try {
      const persistence = await KeychainPersistence.create(
        persistencePath,
        service,
        getSecretStoreAccount(cacheName, account),
      );
      // If we don't encounter an error when trying to read from the keychain, then we should be good to go.
      await persistence.load();
      return persistence;
    } catch (e: any) {
      // If we got an error while trying to read from the keyring,
      // we will proceed only if the user has specified that unencrypted storage is allowed.
      if (!unsafeAllowUnencryptedStorage) {
        throw new Error("Unable to read from the macOS Keychain.", { cause: e });
      }
      return FilePersistence.create(persistencePath);
    }
  },

  linux: async (options: MsalPersistenceOptions = {}): Promise<Persistence> => {
    const { name, unsafeAllowUnencryptedStorage } = options;
    const { service, account } = defaultMsalValues.keyRing;
    const cacheName = name || defaultMsalValues.tokenCache.name;
    const persistencePath = getPersistencePath(cacheName);

    try {
      const persistence = await LibSecretPersistence.create(
        persistencePath,
        service,
        getSecretStoreAccount(cacheName, account),
      );
      // If we don't encounter an error when trying to read from the keyring, then we should be good to go.
      await persistence.load();
      return persistence;
    } catch (e: any) {
      // If we got an error while trying to read from the keyring,
      // we will proceed only if the user has specified that unencrypted storage is allowed.
      if (!unsafeAllowUnencryptedStorage) {
        throw new Error("Unable to read from the system keyring (libsecret).", { cause: e });
      }
      return FilePersistence.create(persistencePath);
    }
  },
};
