# Release History

## 1.3.4 (Unreleased)

### Bugs Fixed

- Fixed persistent token caches with different names sharing a single macOS Keychain or Linux keyring entry, which caused them to overwrite each other. Each cache name now uses its own entry. The default non-CAE and legacy caches keep their existing entry, so previously cached tokens remain available there; the default CAE cache and caches with a custom `name` start empty and require one new sign-in. [#40902](https://github.com/Azure/azure-sdk-for-js/pull/40902)

## 1.3.3 (2026-10-29)

### Other Changes

- Updated `@azure/msal-node` to `^7.1.0`. [#40532](https://github.com/Azure/azure-sdk-for-js/pull/40532)

## 1.3.2 (2026-09-15)

### Other Changes

- Preserve caught errors as the cause when wrapping them. [#39423](https://github.com/Azure/azure-sdk-for-js/issues/39423)
- Updated `@azure/msal-node` to `^6.0.0`. [#39965](https://github.com/Azure/azure-sdk-for-js/pull/39965)

## 1.3.1 (2026-08-12)

### Other Changes

- Bumped the minimum `@azure/msal-node` dependency to `^5.1.5` so installs no longer resolve older `5.1.x` versions that pull in the vulnerable `uuid@8.3.0` transitive dependency. [#39568](https://github.com/Azure/azure-sdk-for-js/pull/39568)

## 1.3.0 (2026-04-08)

### Other Changes

- Updated `@azure/msal-node` to `^5.1.0` and `@azure/msal-node-extensions` to `^5.1.0`. [#37780](https://github.com/Azure/azure-sdk-for-js/pull/37780)

## 1.2.0 (2025-02-18)

### Other Changes

- Updated `@azure/msal-node` to the version `^3.2.2`

## 1.1.1 (2024-06-10)

### Other Changes

- Updated msal-node to the latest version

## 1.1.0 (2024-03-05)

### Other Changes

- Updated `@azure/msal-node` to version `^1.4.0`.
- Update `engines` to `"node": ">=18.0.0"`

## 1.0.0 (2021-10-15)

Released.

## 1.0.0-beta.2 (2021-09-09)

### Bugs Fixed

- Updated `@azure/msal-node` and `@azure/msal-node-extensions`, which fixed an issue that caused silent authentication to fail on requests with previously cached (and valid) tokens.

### Other Changes

- Changed the name of the "extension" API to the "plugin" API to reduce confusion between this package and VS Code extensions. This package is now a "plugin package."
- Renamed `cachePersistenceExtension` to `cachePersistencePlugin`.
- Renamed the `allowUnencryptedStorage` property of `TokenCachePersistenceOptions` (in the main @azure/identity package) to `unsafeAllowUnencryptedStorage` to make it clear that enabling the unencrypted storage feature is not generally safe for production use.

## 1.0.0-beta.1 (2021-07-07)

### New features

- This release marks the initial beta availability of the `@azure/identity-cache-persistence` package. This package provides an extension to `@azure/identity` that enables persistent token caching in a secure storage defined by the Operating System (caching of token values across sessions), which allows skipping interactive authentication flows if a previously-cached token is still available. This is implemented using the following technologies:
  - On Windows, the cache will use a DPAPI-protected file.
  - On macOS, the cache will use the macOS Keychain.
  - On Linux, the cache will use `libsecret` to store the tokens (this will use a provider backend, e.g. GNOME Keyring).
  - On Linux and macOS, the cache may optionally use an unencrypted file as a last resort, but only if the `allowUnencryptedStorage` property is set to true in the `tokenCachePersistenceOptions` passed to the credential constructor.
