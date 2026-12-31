# Release History

## 2.1.2 (Unreleased)

### Bugs Fixed

- Fixed the tenant ID parsed from a challenge's authorization URI. A dSTS v2 authority (`https://<host>/dstsv2/<tenantId>`) previously produced `dstsv2/<tenantId>`, and any path after the tenant ID was kept. [#37354](https://github.com/Azure/azure-sdk-for-js/issues/37354)

## 2.1.1 (2026-10-30)

### Bugs Fixed

- Improved authentication challenge validation and cached token handling, including recovery after rejected challenges, sharing of interleaved token acquisitions and equivalent concurrent CAE challenges, and isolation of request cancellation and timeouts. [#40298](https://github.com/Azure/azure-sdk-for-js/pull/40298)
- Bound cached challenge state to the originating vault origin so bearer tokens are not attached when subsequent requests target a different origin, even when challenge resource verification is disabled. [#40440](https://github.com/Azure/azure-sdk-for-js/pull/40440)

### Other Changes

- Update `engines` to `"node": ">=22.0.0"`. Please refer to our [support policy](https://github.com/Azure/azure-sdk-for-js/blob/main/SUPPORT.md) for more information on our supported Node.js versions.

## 2.1.0 (2026-04-09)

### Other Changes

- Added `ExtendedCommonClientOptions`, `CommonClientOptions`, `KeepAliveOptions`, and `RedirectOptions` type exports for use by Key Vault client packages.

## 2.0.0 (2024-10-16)

### Features Added

- Add support for Continuous Access Evaluation (CAE).
  - To take advantage of this support, the newly added `keyVaultAuthenticationPolicy` should be used in place of `bearerTokenAuthenticationPolicy`.

### Breaking Changes

- Removed `createKeyVaultChallengeCallbacks`, which was used to add Key Vault specific handling to Core's `bearerTokenAuthenticationPolicy`. The new `keyVaultAuthenticationPolicy` should be used instead.

### Other Changes

- Native ESM support has been added, and this package will now emit both CommonJS and ESM. [#30772](https://github.com/Azure/azure-sdk-for-js/pull/30772)

## 1.0.0 (2023-03-09)

### Features Added

- Initial release of the keyvault-common package. The package is intended for internal consumption only and only exposes
  helpers and other common code used by the Key Vault SDKs.

## 1.0.0-beta.1 (2022-11-08)

### Features Added

- Initial release of the keyvault-common package. The package is intended for internal consumption only and only exposes
  helpers and other common code used by the Key Vault SDKs.
