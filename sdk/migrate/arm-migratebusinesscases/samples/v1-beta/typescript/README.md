# @azure/arm-migratebusinesscases client library samples for TypeScript (Beta)

These sample programs show how to use the TypeScript client libraries for @azure/arm-migratebusinesscases in some common scenarios.

| **File Name**                                                                                                         | **Description**                                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [businessCaseAvsSummaryOperationsGetSample.ts][businesscaseavssummaryoperationsgetsample]                             | get a AvsSummary x-ms-original-file: 2024-03-03-preview/BusinessCaseAvsSummaryOperations_Get_MaximumSet_Gen.json                                                         |
| [businessCaseAvsSummaryOperationsListByParentSample.ts][businesscaseavssummaryoperationslistbyparentsample]           | list AvsSummary resources by BusinessCase x-ms-original-file: 2024-03-03-preview/BusinessCaseAvsSummaryOperations_ListByParent_MaximumSet_Gen.json                       |
| [businessCaseIaasSummaryOperationsGetSample.ts][businesscaseiaassummaryoperationsgetsample]                           | get a IaasSummary x-ms-original-file: 2024-03-03-preview/BusinessCaseIaasSummaryOperations_Get_MaximumSet_Gen.json                                                       |
| [businessCaseIaasSummaryOperationsListByParentSample.ts][businesscaseiaassummaryoperationslistbyparentsample]         | list IaasSummary resources by BusinessCase x-ms-original-file: 2024-03-03-preview/BusinessCaseIaasSummaryOperations_ListByParent_MaximumSet_Gen.json                     |
| [businessCaseOperationsCompareSummarySample.ts][businesscaseoperationscomparesummarysample]                           | a long-running resource action. x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_CompareSummary_MaximumSet_Gen.json                                         |
| [businessCaseOperationsCreateSample.ts][businesscaseoperationscreatesample]                                           | create a BusinessCase x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_Create_MaximumSet_Gen.json                                                           |
| [businessCaseOperationsDeleteSample.ts][businesscaseoperationsdeletesample]                                           | delete a BusinessCase x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_Delete_MaximumSet_Gen.json                                                           |
| [businessCaseOperationsGetReportDownloadUrlSample.ts][businesscaseoperationsgetreportdownloadurlsample]               | get the URL for downloading the business case in a report format. x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_GetReportDownloadUrl_MaximumSet_Gen.json |
| [businessCaseOperationsGetSample.ts][businesscaseoperationsgetsample]                                                 | get a BusinessCase x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_Get_MaximumSet_Gen.json                                                                 |
| [businessCaseOperationsListByParentSample.ts][businesscaseoperationslistbyparentsample]                               | list BusinessCase resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_ListByParent_MaximumSet_Gen.json                          |
| [businessCaseOverviewSummaryOperationsGetSample.ts][businesscaseoverviewsummaryoperationsgetsample]                   | get a OverviewSummary x-ms-original-file: 2024-03-03-preview/BusinessCaseOverviewSummaryOperations_Get_MaximumSet_Gen.json                                               |
| [businessCaseOverviewSummaryOperationsListByParentSample.ts][businesscaseoverviewsummaryoperationslistbyparentsample] | list OverviewSummary resources by BusinessCase x-ms-original-file: 2024-03-03-preview/BusinessCaseOverviewSummaryOperations_ListByParent_MaximumSet_Gen.json             |
| [businessCasePaasSummaryOperationsGetSample.ts][businesscasepaassummaryoperationsgetsample]                           | get a PaasSummary x-ms-original-file: 2024-03-03-preview/BusinessCasePaasSummaryOperations_Get_MaximumSet_Gen.json                                                       |
| [businessCasePaasSummaryOperationsListByParentSample.ts][businesscasepaassummaryoperationslistbyparentsample]         | list PaasSummary resources by BusinessCase x-ms-original-file: 2024-03-03-preview/BusinessCasePaasSummaryOperations_ListByParent_MaximumSet_Gen.json                     |
| [evaluatedAvsMachinesOperationsGetSample.ts][evaluatedavsmachinesoperationsgetsample]                                 | get a EvaluatedAvsMachine x-ms-original-file: 2024-03-03-preview/EvaluatedAvsMachinesOperations_Get_MaximumSet_Gen.json                                                  |
| [evaluatedAvsMachinesOperationsListByParentSample.ts][evaluatedavsmachinesoperationslistbyparentsample]               | list EvaluatedAvsMachine resources by BusinessCase x-ms-original-file: 2024-03-03-preview/EvaluatedAvsMachinesOperations_ListByParent_MaximumSet_Gen.json                |
| [evaluatedMachinesOperationsGetSample.ts][evaluatedmachinesoperationsgetsample]                                       | get a EvaluatedMachine x-ms-original-file: 2024-03-03-preview/EvaluatedMachinesOperations_Get_MaximumSet_Gen.json                                                        |
| [evaluatedMachinesOperationsListByParentSample.ts][evaluatedmachinesoperationslistbyparentsample]                     | list EvaluatedMachine resources by BusinessCase x-ms-original-file: 2024-03-03-preview/EvaluatedMachinesOperations_ListByParent_MaximumSet_Gen.json                      |
| [evaluatedSqlEntitiesOperationsGetSample.ts][evaluatedsqlentitiesoperationsgetsample]                                 | get a EvaluatedSqlEntity x-ms-original-file: 2024-03-03-preview/EvaluatedSqlEntitiesOperations_Get_MaximumSet_Gen.json                                                   |
| [evaluatedSqlEntitiesOperationsListByParentSample.ts][evaluatedsqlentitiesoperationslistbyparentsample]               | list EvaluatedSqlEntity resources by BusinessCase x-ms-original-file: 2024-03-03-preview/EvaluatedSqlEntitiesOperations_ListByParent_MaximumSet_Gen.json                 |
| [evaluatedWebAppsOperationsGetSample.ts][evaluatedwebappsoperationsgetsample]                                         | get a EvaluatedWebApp x-ms-original-file: 2024-03-03-preview/EvaluatedWebAppsOperations_Get_MaximumSet_Gen.json                                                          |
| [evaluatedWebAppsOperationsListByParentSample.ts][evaluatedwebappsoperationslistbyparentsample]                       | list EvaluatedWebApp resources by BusinessCase x-ms-original-file: 2024-03-03-preview/EvaluatedWebAppsOperations_ListByParent_MaximumSet_Gen.json                        |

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
node dist/businessCaseAvsSummaryOperationsGetSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node dist/businessCaseAvsSummaryOperationsGetSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[businesscaseavssummaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/businessCaseAvsSummaryOperationsGetSample.ts
[businesscaseavssummaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/businessCaseAvsSummaryOperationsListByParentSample.ts
[businesscaseiaassummaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/businessCaseIaasSummaryOperationsGetSample.ts
[businesscaseiaassummaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/businessCaseIaasSummaryOperationsListByParentSample.ts
[businesscaseoperationscomparesummarysample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/businessCaseOperationsCompareSummarySample.ts
[businesscaseoperationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/businessCaseOperationsCreateSample.ts
[businesscaseoperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/businessCaseOperationsDeleteSample.ts
[businesscaseoperationsgetreportdownloadurlsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/businessCaseOperationsGetReportDownloadUrlSample.ts
[businesscaseoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/businessCaseOperationsGetSample.ts
[businesscaseoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/businessCaseOperationsListByParentSample.ts
[businesscaseoverviewsummaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/businessCaseOverviewSummaryOperationsGetSample.ts
[businesscaseoverviewsummaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/businessCaseOverviewSummaryOperationsListByParentSample.ts
[businesscasepaassummaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/businessCasePaasSummaryOperationsGetSample.ts
[businesscasepaassummaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/businessCasePaasSummaryOperationsListByParentSample.ts
[evaluatedavsmachinesoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/evaluatedAvsMachinesOperationsGetSample.ts
[evaluatedavsmachinesoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/evaluatedAvsMachinesOperationsListByParentSample.ts
[evaluatedmachinesoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/evaluatedMachinesOperationsGetSample.ts
[evaluatedmachinesoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/evaluatedMachinesOperationsListByParentSample.ts
[evaluatedsqlentitiesoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/evaluatedSqlEntitiesOperationsGetSample.ts
[evaluatedsqlentitiesoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/evaluatedSqlEntitiesOperationsListByParentSample.ts
[evaluatedwebappsoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/evaluatedWebAppsOperationsGetSample.ts
[evaluatedwebappsoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/typescript/src/evaluatedWebAppsOperationsListByParentSample.ts
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-migratebusinesscases?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/migrate/arm-migratebusinesscases/README.md
[typescript]: https://www.typescriptlang.org/docs/home.html
