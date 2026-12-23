# @azure/arm-migratebusinesscases client library samples for JavaScript (Beta)

These sample programs show how to use the JavaScript client libraries for @azure/arm-migratebusinesscases in some common scenarios.

| **File Name**                                                                                                         | **Description**                                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [businessCaseAvsSummaryOperationsGetSample.js][businesscaseavssummaryoperationsgetsample]                             | get a AvsSummary x-ms-original-file: 2024-03-03-preview/BusinessCaseAvsSummaryOperations_Get_MaximumSet_Gen.json                                                         |
| [businessCaseAvsSummaryOperationsListByParentSample.js][businesscaseavssummaryoperationslistbyparentsample]           | list AvsSummary resources by BusinessCase x-ms-original-file: 2024-03-03-preview/BusinessCaseAvsSummaryOperations_ListByParent_MaximumSet_Gen.json                       |
| [businessCaseIaasSummaryOperationsGetSample.js][businesscaseiaassummaryoperationsgetsample]                           | get a IaasSummary x-ms-original-file: 2024-03-03-preview/BusinessCaseIaasSummaryOperations_Get_MaximumSet_Gen.json                                                       |
| [businessCaseIaasSummaryOperationsListByParentSample.js][businesscaseiaassummaryoperationslistbyparentsample]         | list IaasSummary resources by BusinessCase x-ms-original-file: 2024-03-03-preview/BusinessCaseIaasSummaryOperations_ListByParent_MaximumSet_Gen.json                     |
| [businessCaseOperationsCompareSummarySample.js][businesscaseoperationscomparesummarysample]                           | a long-running resource action. x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_CompareSummary_MaximumSet_Gen.json                                         |
| [businessCaseOperationsCreateSample.js][businesscaseoperationscreatesample]                                           | create a BusinessCase x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_Create_MaximumSet_Gen.json                                                           |
| [businessCaseOperationsDeleteSample.js][businesscaseoperationsdeletesample]                                           | delete a BusinessCase x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_Delete_MaximumSet_Gen.json                                                           |
| [businessCaseOperationsGetReportDownloadUrlSample.js][businesscaseoperationsgetreportdownloadurlsample]               | get the URL for downloading the business case in a report format. x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_GetReportDownloadUrl_MaximumSet_Gen.json |
| [businessCaseOperationsGetSample.js][businesscaseoperationsgetsample]                                                 | get a BusinessCase x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_Get_MaximumSet_Gen.json                                                                 |
| [businessCaseOperationsListByParentSample.js][businesscaseoperationslistbyparentsample]                               | list BusinessCase resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_ListByParent_MaximumSet_Gen.json                          |
| [businessCaseOverviewSummaryOperationsGetSample.js][businesscaseoverviewsummaryoperationsgetsample]                   | get a OverviewSummary x-ms-original-file: 2024-03-03-preview/BusinessCaseOverviewSummaryOperations_Get_MaximumSet_Gen.json                                               |
| [businessCaseOverviewSummaryOperationsListByParentSample.js][businesscaseoverviewsummaryoperationslistbyparentsample] | list OverviewSummary resources by BusinessCase x-ms-original-file: 2024-03-03-preview/BusinessCaseOverviewSummaryOperations_ListByParent_MaximumSet_Gen.json             |
| [businessCasePaasSummaryOperationsGetSample.js][businesscasepaassummaryoperationsgetsample]                           | get a PaasSummary x-ms-original-file: 2024-03-03-preview/BusinessCasePaasSummaryOperations_Get_MaximumSet_Gen.json                                                       |
| [businessCasePaasSummaryOperationsListByParentSample.js][businesscasepaassummaryoperationslistbyparentsample]         | list PaasSummary resources by BusinessCase x-ms-original-file: 2024-03-03-preview/BusinessCasePaasSummaryOperations_ListByParent_MaximumSet_Gen.json                     |
| [evaluatedAvsMachinesOperationsGetSample.js][evaluatedavsmachinesoperationsgetsample]                                 | get a EvaluatedAvsMachine x-ms-original-file: 2024-03-03-preview/EvaluatedAvsMachinesOperations_Get_MaximumSet_Gen.json                                                  |
| [evaluatedAvsMachinesOperationsListByParentSample.js][evaluatedavsmachinesoperationslistbyparentsample]               | list EvaluatedAvsMachine resources by BusinessCase x-ms-original-file: 2024-03-03-preview/EvaluatedAvsMachinesOperations_ListByParent_MaximumSet_Gen.json                |
| [evaluatedMachinesOperationsGetSample.js][evaluatedmachinesoperationsgetsample]                                       | get a EvaluatedMachine x-ms-original-file: 2024-03-03-preview/EvaluatedMachinesOperations_Get_MaximumSet_Gen.json                                                        |
| [evaluatedMachinesOperationsListByParentSample.js][evaluatedmachinesoperationslistbyparentsample]                     | list EvaluatedMachine resources by BusinessCase x-ms-original-file: 2024-03-03-preview/EvaluatedMachinesOperations_ListByParent_MaximumSet_Gen.json                      |
| [evaluatedSqlEntitiesOperationsGetSample.js][evaluatedsqlentitiesoperationsgetsample]                                 | get a EvaluatedSqlEntity x-ms-original-file: 2024-03-03-preview/EvaluatedSqlEntitiesOperations_Get_MaximumSet_Gen.json                                                   |
| [evaluatedSqlEntitiesOperationsListByParentSample.js][evaluatedsqlentitiesoperationslistbyparentsample]               | list EvaluatedSqlEntity resources by BusinessCase x-ms-original-file: 2024-03-03-preview/EvaluatedSqlEntitiesOperations_ListByParent_MaximumSet_Gen.json                 |
| [evaluatedWebAppsOperationsGetSample.js][evaluatedwebappsoperationsgetsample]                                         | get a EvaluatedWebApp x-ms-original-file: 2024-03-03-preview/EvaluatedWebAppsOperations_Get_MaximumSet_Gen.json                                                          |
| [evaluatedWebAppsOperationsListByParentSample.js][evaluatedwebappsoperationslistbyparentsample]                       | list EvaluatedWebApp resources by BusinessCase x-ms-original-file: 2024-03-03-preview/EvaluatedWebAppsOperations_ListByParent_MaximumSet_Gen.json                        |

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
node businessCaseAvsSummaryOperationsGetSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node businessCaseAvsSummaryOperationsGetSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[businesscaseavssummaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/businessCaseAvsSummaryOperationsGetSample.js
[businesscaseavssummaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/businessCaseAvsSummaryOperationsListByParentSample.js
[businesscaseiaassummaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/businessCaseIaasSummaryOperationsGetSample.js
[businesscaseiaassummaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/businessCaseIaasSummaryOperationsListByParentSample.js
[businesscaseoperationscomparesummarysample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/businessCaseOperationsCompareSummarySample.js
[businesscaseoperationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/businessCaseOperationsCreateSample.js
[businesscaseoperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/businessCaseOperationsDeleteSample.js
[businesscaseoperationsgetreportdownloadurlsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/businessCaseOperationsGetReportDownloadUrlSample.js
[businesscaseoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/businessCaseOperationsGetSample.js
[businesscaseoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/businessCaseOperationsListByParentSample.js
[businesscaseoverviewsummaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/businessCaseOverviewSummaryOperationsGetSample.js
[businesscaseoverviewsummaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/businessCaseOverviewSummaryOperationsListByParentSample.js
[businesscasepaassummaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/businessCasePaasSummaryOperationsGetSample.js
[businesscasepaassummaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/businessCasePaasSummaryOperationsListByParentSample.js
[evaluatedavsmachinesoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/evaluatedAvsMachinesOperationsGetSample.js
[evaluatedavsmachinesoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/evaluatedAvsMachinesOperationsListByParentSample.js
[evaluatedmachinesoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/evaluatedMachinesOperationsGetSample.js
[evaluatedmachinesoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/evaluatedMachinesOperationsListByParentSample.js
[evaluatedsqlentitiesoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/evaluatedSqlEntitiesOperationsGetSample.js
[evaluatedsqlentitiesoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/evaluatedSqlEntitiesOperationsListByParentSample.js
[evaluatedwebappsoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/evaluatedWebAppsOperationsGetSample.js
[evaluatedwebappsoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratebusinesscases/samples/v1-beta/javascript/evaluatedWebAppsOperationsListByParentSample.js
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-migratebusinesscases?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/migrate/arm-migratebusinesscases/README.md
