# @azure/arm-migratewebappcompoundassessments client library samples for TypeScript (Beta)

These sample programs show how to use the TypeScript client libraries for @azure/arm-migratewebappcompoundassessments in some common scenarios.

| **File Name**                                                                                                     | **Description**                                                                                                                                                                  |
| ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [compoundAssessmentOperationsCreateSample.ts][compoundassessmentoperationscreatesample]                           | create a CompoundAssessment x-ms-original-file: 2024-03-03-preview/CompoundAssessmentOperations_Create_MaximumSet_Gen.json                                                       |
| [compoundAssessmentOperationsDeleteSample.ts][compoundassessmentoperationsdeletesample]                           | delete a CompoundAssessment x-ms-original-file: 2024-03-03-preview/CompoundAssessmentOperations_Delete_MaximumSet_Gen.json                                                       |
| [compoundAssessmentOperationsDownloadUrlSample.ts][compoundassessmentoperationsdownloadurlsample]                 | a long-running resource action. x-ms-original-file: 2024-03-03-preview/CompoundAssessmentOperations_DownloadUrl_MaximumSet_Gen.json                                              |
| [compoundAssessmentOperationsGetSample.ts][compoundassessmentoperationsgetsample]                                 | get a CompoundAssessment x-ms-original-file: 2024-03-03-preview/CompoundAssessmentOperations_Get_MaximumSet_Gen.json                                                             |
| [compoundAssessmentOperationsListByParentSample.ts][compoundassessmentoperationslistbyparentsample]               | list CompoundAssessment resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/CompoundAssessmentOperations_ListByParent_MaximumSet_Gen.json                      |
| [compoundAssessmentSummaryOperationsGetSample.ts][compoundassessmentsummaryoperationsgetsample]                   | get a WebAppCompoundAssessmentSummary x-ms-original-file: 2024-03-03-preview/CompoundAssessmentSummaryOperations_Get_MaximumSet_Gen.json                                         |
| [compoundAssessmentSummaryOperationsListByParentSample.ts][compoundassessmentsummaryoperationslistbyparentsample] | list WebAppCompoundAssessmentSummary resources by CompoundAssessment x-ms-original-file: 2024-03-03-preview/CompoundAssessmentSummaryOperations_ListByParent_MaximumSet_Gen.json |

## Prerequisites

The sample programs are compatible with [LTS versions of Node.js](https://github.com/nodejs/release#release-schedule).

Before running the samples in Node, they must be compiled to JavaScript using the TypeScript compiler. For more information on TypeScript, see the [TypeScript documentation][typescript]. Install the TypeScript compiler using:

```bash
npm install -g typescript
```

You need [an Azure subscription][freesub] to run these sample programs.

Samples retrieve credentials to access the service endpoint from environment variables. Alternatively, edit the source code to include the appropriate credentials. See each individual sample for details on which environment variables/credentials it requires to function.

Adapting the samples to run in the browser may require some additional consideration. For details, please see the [package README][package].

## Setup

To run the samples using the published version of the package:

1. Install the dependencies using `npm`:

```bash
npm install
```

2. Compile the samples:

```bash
npm run build
```

3. Edit the file `sample.env`, adding the correct credentials to access the Azure service and run the samples. Then rename the file from `sample.env` to just `.env`. The sample programs will read this file automatically.

4. Run whichever samples you like (note that some samples may require additional setup, see the table above):

```bash
node dist/compoundAssessmentOperationsCreateSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node dist/compoundAssessmentOperationsCreateSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[compoundassessmentoperationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappcompoundassessments/samples/v1-beta/typescript/src/compoundAssessmentOperationsCreateSample.ts
[compoundassessmentoperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappcompoundassessments/samples/v1-beta/typescript/src/compoundAssessmentOperationsDeleteSample.ts
[compoundassessmentoperationsdownloadurlsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappcompoundassessments/samples/v1-beta/typescript/src/compoundAssessmentOperationsDownloadUrlSample.ts
[compoundassessmentoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappcompoundassessments/samples/v1-beta/typescript/src/compoundAssessmentOperationsGetSample.ts
[compoundassessmentoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappcompoundassessments/samples/v1-beta/typescript/src/compoundAssessmentOperationsListByParentSample.ts
[compoundassessmentsummaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappcompoundassessments/samples/v1-beta/typescript/src/compoundAssessmentSummaryOperationsGetSample.ts
[compoundassessmentsummaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappcompoundassessments/samples/v1-beta/typescript/src/compoundAssessmentSummaryOperationsListByParentSample.ts
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-migratewebappcompoundassessments?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/migrate/arm-migratewebappcompoundassessments/README.md
[typescript]: https://www.typescriptlang.org/docs/home.html
