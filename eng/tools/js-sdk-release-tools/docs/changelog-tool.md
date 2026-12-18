# Overview - How Changelog Tool Works

In order to compute this changelog, we do the following steps:

1. Input the package path.
2. Get the package name and download the latest release from NPM.
3. If not found it in NPM, it's first release and generate changelog for first release. If found it, check whether package in npm is track2 whem releasing mgmt sdk.
4. If the npm package is mgmt track1, generated changelog for migrating track1 to track2. If not, generate change log by compare api.md extracted by API Extractor.
5. Changelog Tool parses the typescript blocks in the api.md to ASTs, and extracts useful information from the ASTs.
6. Changelog Tool compares extracted information and generates the changelog.

For management-plane packages (`sdk-type: mgmt`), generated release entries include the service API versions from the current `metadata.json` at the start of their Features Added section, without comparing previous metadata. The tool accepts a nonempty `apiVersions` service-to-version map, or a legacy `apiVersion` with `crossLanguageDefinitions.CrossLanguagePackageId`. If the metadata is missing, unreadable, or invalid, the tool logs a warning and continues without the API version note. Version-only and report-only modes do not read metadata for changelog notes; data-plane packages are skipped.

For matching signatures, the tool reports a breaking change when positional parameters with retained names change relative order, even if their types are identical. A parameter rename alone is not considered breaking. The order check skips overloads (including multiple `Routes` signatures for one path); existing type and signature comparisons still apply.

## Convert the TypeScript Block in api.md to AST And Extract Useful information from the AST

The data structure of the extracted information:

```typescript
export class TSExportedMetaData {
  public typeAlias = {};
  public operationInterface = {};
  public modelInterface = {};
  public enums = {};
  public classes = {};
}
```

This is an example of the extracted information:

```json
{
  "typeAlias": {
    "AttachedDatabaseConfiguration": {
      "type": {
        "inherits": ["ProxyResource"],
        "typeLiteralDeclarations": [
          {
            "properties": [
              {
                "name": "location",
                "visibility": 2,
                "type": "string",
                "isOptional": true,
                "isStatic": false,
                "start": 290,
                "end": 308
              }
            ],
            "methods": [],
            "intersectionDeclarations": [],
            "typeLiteralDeclarations": [],
            "name": "",
            "start": 284,
            "end": 606
          }
        ],
        "name": "",
        "start": 268,
        "end": 606
      },
      "methods": [],
      "name": "AttachedDatabaseConfiguration",
      "isExported": true,
      "start": 224,
      "end": 607
    }
  }
}
```

## Compare Extracted Information And Generate the Changelog

Type comparisons use strict null checks. Removing `null` from an input or adding
it to an output is breaking; the reverse changes are compatible. Mutable model
properties and type aliases are compared conservatively because their input and
output uses are not always known. Generic declaration detection has additional
limitations and should be reviewed manually.

we have a set of rules that we apply for each entry in the diff. Currently template rules are:

```
## Features

Added operation group {}
Added operation {}.{}
Added Interface {}
Added Class {}
Added Type Alias {}
Interface {} has a new optional parameter {}
Class {} has a new optional parameter {}
Add parameters of {} to TypeAlias {}
Type Alias {} has a new parameter {}
Added Enum {}
Enum {} has a new value {}

## Breaking Changes

Removed operation group {}
Removed operation {}.{}
Operation {}.{} has a new signature
Class {} has a new signature
Interface {} no longer has parameter {}
Interface {} has a new required parameter {}
Parameter {} of interface {} is now required
Class {} no longer has parameter {}
Class {} has a new required parameter {}
Parameter {} of class {} is now required
Delete parameters of {} in TypeAlias {}
Type Alias {} no longer has parameter {}
Type Alias {} has a new parameter {}
Parameter {} of Type Alias {} is now required
Removed Enum {}
Enum {} no longer has value None
```
