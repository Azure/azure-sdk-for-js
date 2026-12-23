# @azure/arm-migratesqlassessments client library samples for TypeScript (Beta)

These sample programs show how to use the TypeScript client libraries for @azure/arm-migratesqlassessments in some common scenarios.

| **File Name**                                                                                                     | **Description**                                                                                                                                                           |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [assessedSqlDatabaseV3OperationsGetSample.ts][assessedsqldatabasev3operationsgetsample]                           | get a AssessedSqlDatabaseV3 x-ms-original-file: 2024-03-03-preview/AssessedSqlDatabaseV3Operations_Get_MaximumSet_Gen.json                                                |
| [assessedSqlDatabaseV3OperationsListByParentSample.ts][assessedsqldatabasev3operationslistbyparentsample]         | list AssessedSqlDatabaseV3 resources by SqlAssessmentV3 x-ms-original-file: 2024-03-03-preview/AssessedSqlDatabaseV3Operations_ListByParent_MaximumSet_Gen.json           |
| [assessedSqlInstanceV3OperationsGetSample.ts][assessedsqlinstancev3operationsgetsample]                           | get a AssessedSqlInstanceV3 x-ms-original-file: 2024-03-03-preview/AssessedSqlInstanceV3Operations_Get_MaximumSet_Gen.json                                                |
| [assessedSqlInstanceV3OperationsListByParentSample.ts][assessedsqlinstancev3operationslistbyparentsample]         | list AssessedSqlInstanceV3 resources by SqlAssessmentV3 x-ms-original-file: 2024-03-03-preview/AssessedSqlInstanceV3Operations_ListByParent_MaximumSet_Gen.json           |
| [assessedSqlMachinesV3OperationsGetSample.ts][assessedsqlmachinesv3operationsgetsample]                           | get a AssessedSqlMachineV3 x-ms-original-file: 2024-03-03-preview/AssessedSqlMachinesV3Operations_Get_MaximumSet_Gen.json                                                 |
| [assessedSqlMachinesV3OperationsListByParentSample.ts][assessedsqlmachinesv3operationslistbyparentsample]         | list AssessedSqlMachineV3 resources by SqlAssessmentV3 x-ms-original-file: 2024-03-03-preview/AssessedSqlMachinesV3Operations_ListByParent_MaximumSet_Gen.json            |
| [sqlAssessmentV3OperationsCreateSample.ts][sqlassessmentv3operationscreatesample]                                 | create a SqlAssessmentV3 x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3Operations_Create_MaximumSet_Gen.json                                                      |
| [sqlAssessmentV3OperationsDeleteSample.ts][sqlassessmentv3operationsdeletesample]                                 | delete a SqlAssessmentV3 x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3Operations_Delete_MaximumSet_Gen.json                                                      |
| [sqlAssessmentV3OperationsDownloadUrlSample.ts][sqlassessmentv3operationsdownloadurlsample]                       | get the URL for downloading the assessment in a report format. x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3Operations_DownloadUrl_MaximumSet_Gen.json           |
| [sqlAssessmentV3OperationsGetSample.ts][sqlassessmentv3operationsgetsample]                                       | get a SqlAssessmentV3 x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3Operations_Get_MaximumSet_Gen.json                                                            |
| [sqlAssessmentV3OperationsListByParentSample.ts][sqlassessmentv3operationslistbyparentsample]                     | list SqlAssessmentV3 resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3Operations_ListByParent_MaximumSet_Gen.json                     |
| [sqlAssessmentV3SummaryOperationsGetSample.ts][sqlassessmentv3summaryoperationsgetsample]                         | get a SqlAssessmentV3Summary x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3SummaryOperations_Get_MaximumSet_Gen.json                                              |
| [sqlAssessmentV3SummaryOperationsListByParentSample.ts][sqlassessmentv3summaryoperationslistbyparentsample]       | list SqlAssessmentV3Summary resources by SqlAssessmentV3 x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3SummaryOperations_ListByParent_MaximumSet_Gen.json         |
| [sqlGraphAssessmentOptionsOperationsGetSample.ts][sqlgraphassessmentoptionsoperationsgetsample]                   | get a SqlGraphAssessmentOptions x-ms-original-file: 2024-03-03-preview/SqlGraphAssessmentOptionsOperations_Get_MaximumSet_Gen.json                                        |
| [sqlGraphAssessmentOptionsOperationsListByParentSample.ts][sqlgraphassessmentoptionsoperationslistbyparentsample] | list SqlGraphAssessmentOptions resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/SqlGraphAssessmentOptionsOperations_ListByParent_MaximumSet_Gen.json |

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
node dist/assessedSqlDatabaseV3OperationsGetSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node dist/assessedSqlDatabaseV3OperationsGetSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[assessedsqldatabasev3operationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/assessedSqlDatabaseV3OperationsGetSample.ts
[assessedsqldatabasev3operationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/assessedSqlDatabaseV3OperationsListByParentSample.ts
[assessedsqlinstancev3operationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/assessedSqlInstanceV3OperationsGetSample.ts
[assessedsqlinstancev3operationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/assessedSqlInstanceV3OperationsListByParentSample.ts
[assessedsqlmachinesv3operationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/assessedSqlMachinesV3OperationsGetSample.ts
[assessedsqlmachinesv3operationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/assessedSqlMachinesV3OperationsListByParentSample.ts
[sqlassessmentv3operationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/sqlAssessmentV3OperationsCreateSample.ts
[sqlassessmentv3operationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/sqlAssessmentV3OperationsDeleteSample.ts
[sqlassessmentv3operationsdownloadurlsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/sqlAssessmentV3OperationsDownloadUrlSample.ts
[sqlassessmentv3operationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/sqlAssessmentV3OperationsGetSample.ts
[sqlassessmentv3operationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/sqlAssessmentV3OperationsListByParentSample.ts
[sqlassessmentv3summaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/sqlAssessmentV3SummaryOperationsGetSample.ts
[sqlassessmentv3summaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/sqlAssessmentV3SummaryOperationsListByParentSample.ts
[sqlgraphassessmentoptionsoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/sqlGraphAssessmentOptionsOperationsGetSample.ts
[sqlgraphassessmentoptionsoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/typescript/src/sqlGraphAssessmentOptionsOperationsListByParentSample.ts
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-migratesqlassessments?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/migrate/arm-migratesqlassessments/README.md
[typescript]: https://www.typescriptlang.org/docs/home.html
