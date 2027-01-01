# Release History

## 1.4.0-beta.2 (Unreleased)

### Features Added

### Breaking Changes

### Bugs Fixed

- Forward nested request options, including custom headers, timeouts, and tracing, in Schema Registry operations. [#40035](https://github.com/Azure/azure-sdk-for-js/issues/40035)
- Wrap response callbacks in Schema Registry operations to supply classic raw and flattened response arguments on success and error responses. [#40850](https://github.com/Azure/azure-sdk-for-js/issues/40850)

### Other Changes

- Removed the direct dependency on `@azure/core-client`, preserving the existing client and operation option types. [#40689](https://github.com/Azure/azure-sdk-for-js/pull/40689)

## 1.4.0-beta.1 (2025-08-21)

## 1.3.0 (2024-09-10)

### Other Changes

- This is the general availability release of the schema registry package with `Json` and `Custom` schema formats supported. The API version defaults to 2022-10.

### Bugs Fixed

- Return content type string in the format field for `Schema` when calling `getSchema` with unsupported schema format.

## 1.3.0-beta.1 (2023-01-12)

### Features Added

- Adds support for custom schema format. A schema of the custom format can be in a format that is not currently supported.
- Adds support for JSON schemas. At the time of this release, only Draft 3 of JSON schemas is currently supported by the service.
- Adds `KnownSchemaFormats` enum that has `Avro`, `Json`, and `Custom` values.

## 1.2.0 (2022-10-11)

### Features Added

- An overload of `getSchema` is added that queries schemas by their version.
- `version` property is added to `SchemaProperties`.

## 1.1.0 (2022-05-10)

### Features Added

- Added support for distributed tracing using OpenTelemetry - please refer to the [@azure/opentelemetry-instrumentation-azure-sdk](https://www.npmjs.com/package/@azure/opentelemetry-instrumentation-azure-sdk) package for instructions.

### Other Changes

- `SchemaProperties` now includes `name` and `groupName` for the schema name and its group respectively.

## 1.0.1 (2021-11-17)

### Bugs Fixed

- Disable client-side validation of schema names and leave that to the service.

## 1.0.0 (2021-11-10)

### Features Added

- an option to customize the API version has been added to `SchemaRegistryClientOptions`.

### Breaking Changes

- The type `Schema` no longer extends `SchemaProperties`, instead, it now has two properties, one for the schema definition and one for its properties.
- `Schema.schemaDefinition` has been renamed to `Schema.definition`.
- `SchemaDescription.schemaDefinition` has been renamed to `SchemaDescription.definition`.
- `getSchema` and `getSchemaProperties` no longer return `undefined`. If a schema is not found, an error will be thrown.
- `SchemaProperties` no longer includes the `version`.

### Other Changes

- This is the initial general availability release of the schema registry package and the API version defaults to 2021-10.

## 1.0.0-beta.3 (2021-10-05)

### Breaking Changes

- renames `SchemaDescription`'s `group` to `groupName`
- renames `SchemaId` to `SchemaProperties`
- renames `getSchemaById` to `getSchema`
- renames `GetSchemaByIdOptions` to `GetSchemaOptions`
- renames `content` to `schemaDefinition`, `serializationType` to `format`, and `KnownSerializationType` to `KnownSchemaFormat`

### Other Changes

- remove caching from the client. The customer can rely on the one in the serializer package such as `@azure/schema-registry-avro` or write their own that makes most sense in their application.

## 1.0.0-beta.2 (2021-08-17)

### Features Added

- Support caching of registered schemas and send requests to the service only if the cache does not have the looked-up schema/schema ID.

### Breaking Changes

- Change SchemaRegistryClient.getSchemaId and SchemaRegistryClient.getSchemaById to return `undefined` instead of throwing when schema is not found ([Issue #15130](https://github.com/Azure/azure-sdk-for-js/issues/15130))
- Move generated client to use @azure/core-rest-pipeline. For more information about Core V2, please refer to [the documentation](https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/core#core-v1-and-core-v2).

  - With this change, the response types no longer contain the raw response `_response`. To access the raw response, an `onResponse` callback has to be passed in the request options bag.

    ```typescript
    let createResult: FullOperationResponse | undefined;
    await client.getSchemaById(id, { onResponse: (response) => (createResult = response) });
    ```

### Bug Fixes

- Fix issue with newlines and certain other characters in schema. ([Issue 15131](https://github.com/Azure/azure-sdk-for-js/issues/15131))

## 1.0.0-beta.1 (2020-09-08)

- Initial preview release
