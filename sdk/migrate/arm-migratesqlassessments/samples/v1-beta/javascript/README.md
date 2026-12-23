# @azure/arm-migratesqlassessments client library samples for JavaScript (Beta)

These sample programs show how to use the JavaScript client libraries for @azure/arm-migratesqlassessments in some common scenarios.

| **File Name**                                                                                                     | **Description**                                                                                                                                                           |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [assessedSqlDatabaseV3OperationsGetSample.js][assessedsqldatabasev3operationsgetsample]                           | get a AssessedSqlDatabaseV3 x-ms-original-file: 2024-03-03-preview/AssessedSqlDatabaseV3Operations_Get_MaximumSet_Gen.json                                                |
| [assessedSqlDatabaseV3OperationsListByParentSample.js][assessedsqldatabasev3operationslistbyparentsample]         | list AssessedSqlDatabaseV3 resources by SqlAssessmentV3 x-ms-original-file: 2024-03-03-preview/AssessedSqlDatabaseV3Operations_ListByParent_MaximumSet_Gen.json           |
| [assessedSqlInstanceV3OperationsGetSample.js][assessedsqlinstancev3operationsgetsample]                           | get a AssessedSqlInstanceV3 x-ms-original-file: 2024-03-03-preview/AssessedSqlInstanceV3Operations_Get_MaximumSet_Gen.json                                                |
| [assessedSqlInstanceV3OperationsListByParentSample.js][assessedsqlinstancev3operationslistbyparentsample]         | list AssessedSqlInstanceV3 resources by SqlAssessmentV3 x-ms-original-file: 2024-03-03-preview/AssessedSqlInstanceV3Operations_ListByParent_MaximumSet_Gen.json           |
| [assessedSqlMachinesV3OperationsGetSample.js][assessedsqlmachinesv3operationsgetsample]                           | get a AssessedSqlMachineV3 x-ms-original-file: 2024-03-03-preview/AssessedSqlMachinesV3Operations_Get_MaximumSet_Gen.json                                                 |
| [assessedSqlMachinesV3OperationsListByParentSample.js][assessedsqlmachinesv3operationslistbyparentsample]         | list AssessedSqlMachineV3 resources by SqlAssessmentV3 x-ms-original-file: 2024-03-03-preview/AssessedSqlMachinesV3Operations_ListByParent_MaximumSet_Gen.json            |
| [sqlAssessmentV3OperationsCreateSample.js][sqlassessmentv3operationscreatesample]                                 | create a SqlAssessmentV3 x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3Operations_Create_MaximumSet_Gen.json                                                      |
| [sqlAssessmentV3OperationsDeleteSample.js][sqlassessmentv3operationsdeletesample]                                 | delete a SqlAssessmentV3 x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3Operations_Delete_MaximumSet_Gen.json                                                      |
| [sqlAssessmentV3OperationsDownloadUrlSample.js][sqlassessmentv3operationsdownloadurlsample]                       | get the URL for downloading the assessment in a report format. x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3Operations_DownloadUrl_MaximumSet_Gen.json           |
| [sqlAssessmentV3OperationsGetSample.js][sqlassessmentv3operationsgetsample]                                       | get a SqlAssessmentV3 x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3Operations_Get_MaximumSet_Gen.json                                                            |
| [sqlAssessmentV3OperationsListByParentSample.js][sqlassessmentv3operationslistbyparentsample]                     | list SqlAssessmentV3 resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3Operations_ListByParent_MaximumSet_Gen.json                     |
| [sqlAssessmentV3SummaryOperationsGetSample.js][sqlassessmentv3summaryoperationsgetsample]                         | get a SqlAssessmentV3Summary x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3SummaryOperations_Get_MaximumSet_Gen.json                                              |
| [sqlAssessmentV3SummaryOperationsListByParentSample.js][sqlassessmentv3summaryoperationslistbyparentsample]       | list SqlAssessmentV3Summary resources by SqlAssessmentV3 x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3SummaryOperations_ListByParent_MaximumSet_Gen.json         |
| [sqlGraphAssessmentOptionsOperationsGetSample.js][sqlgraphassessmentoptionsoperationsgetsample]                   | get a SqlGraphAssessmentOptions x-ms-original-file: 2024-03-03-preview/SqlGraphAssessmentOptionsOperations_Get_MaximumSet_Gen.json                                        |
| [sqlGraphAssessmentOptionsOperationsListByParentSample.js][sqlgraphassessmentoptionsoperationslistbyparentsample] | list SqlGraphAssessmentOptions resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/SqlGraphAssessmentOptionsOperations_ListByParent_MaximumSet_Gen.json |

## Prerequisites

The sample programs are compatible with [LTS versions of Node.js](https://github.com/nodejs/release#release-schedule).

You need [an Azure subscription][freesub] to run these sample programs.

Samples retrieve credentials to access the service endpoint from environment variables. Alternatively, edit the source code to include the appropriate credentials. See each individual sample for details on which environment variables/credentials it requires to function.

Adapting the samples to run in the browser may require some additional consideration. For details, please see the [package README][package].

## Setup

To run the samples using the published version of the package:

1. Install the dependencies using `npm`:

```bash
npm install
```

2. Edit the file `sample.env`, adding the correct credentials to access the Azure service and run the samples. Then rename the file from `sample.env` to just `.env`. The sample programs will read this file automatically.

3. Run whichever samples you like (note that some samples may require additional setup, see the table above):

```bash
node assessedSqlDatabaseV3OperationsGetSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node assessedSqlDatabaseV3OperationsGetSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[assessedsqldatabasev3operationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/assessedSqlDatabaseV3OperationsGetSample.js
[assessedsqldatabasev3operationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/assessedSqlDatabaseV3OperationsListByParentSample.js
[assessedsqlinstancev3operationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/assessedSqlInstanceV3OperationsGetSample.js
[assessedsqlinstancev3operationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/assessedSqlInstanceV3OperationsListByParentSample.js
[assessedsqlmachinesv3operationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/assessedSqlMachinesV3OperationsGetSample.js
[assessedsqlmachinesv3operationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/assessedSqlMachinesV3OperationsListByParentSample.js
[sqlassessmentv3operationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/sqlAssessmentV3OperationsCreateSample.js
[sqlassessmentv3operationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/sqlAssessmentV3OperationsDeleteSample.js
[sqlassessmentv3operationsdownloadurlsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/sqlAssessmentV3OperationsDownloadUrlSample.js
[sqlassessmentv3operationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/sqlAssessmentV3OperationsGetSample.js
[sqlassessmentv3operationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/sqlAssessmentV3OperationsListByParentSample.js
[sqlassessmentv3summaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/sqlAssessmentV3SummaryOperationsGetSample.js
[sqlassessmentv3summaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/sqlAssessmentV3SummaryOperationsListByParentSample.js
[sqlgraphassessmentoptionsoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/sqlGraphAssessmentOptionsOperationsGetSample.js
[sqlgraphassessmentoptionsoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratesqlassessments/samples/v1-beta/javascript/sqlGraphAssessmentOptionsOperationsListByParentSample.js
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-migratesqlassessments?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/migrate/arm-migratesqlassessments/README.md
