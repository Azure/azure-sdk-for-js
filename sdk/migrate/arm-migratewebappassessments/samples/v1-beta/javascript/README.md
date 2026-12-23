# @azure/arm-migratewebappassessments client library samples for JavaScript (Beta)

These sample programs show how to use the JavaScript client libraries for @azure/arm-migratewebappassessments in some common scenarios.

| **File Name**                                                                                                           | **Description**                                                                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [assessedWebAppsV3OperationsGetSample.js][assessedwebappsv3operationsgetsample]                                         | get a AssessedWebAppV3 x-ms-original-file: 2024-03-03-preview/AssessedWebAppsV3Operations_Get_MaximumSet_Gen.json                                                               |
| [assessedWebAppsV3OperationsListByParentSample.js][assessedwebappsv3operationslistbyparentsample]                       | list AssessedWebAppV3 resources by WebAppAssessmentV3 x-ms-original-file: 2024-03-03-preview/AssessedWebAppsV3Operations_ListByParent_MaximumSet_Gen.json                       |
| [webAppAssessmentV3OperationsCreateSample.js][webappassessmentv3operationscreatesample]                                 | create a WebAppAssessmentV3 x-ms-original-file: 2024-03-03-preview/WebAppAssessmentV3Operations_Create_MaximumSet_Gen.json                                                      |
| [webAppAssessmentV3OperationsDeleteSample.js][webappassessmentv3operationsdeletesample]                                 | delete a WebAppAssessmentV3 x-ms-original-file: 2024-03-03-preview/WebAppAssessmentV3Operations_Delete_MaximumSet_Gen.json                                                      |
| [webAppAssessmentV3OperationsDownloadUrlSample.js][webappassessmentv3operationsdownloadurlsample]                       | a long-running resource action. x-ms-original-file: 2024-03-03-preview/WebAppAssessmentV3Operations_DownloadUrl_MaximumSet_Gen.json                                             |
| [webAppAssessmentV3OperationsGetSample.js][webappassessmentv3operationsgetsample]                                       | get a WebAppAssessmentV3 x-ms-original-file: 2024-03-03-preview/WebAppAssessmentV3Operations_Get_MaximumSet_Gen.json                                                            |
| [webAppAssessmentV3OperationsListByParentSample.js][webappassessmentv3operationslistbyparentsample]                     | list WebAppAssessmentV3 resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/WebAppAssessmentV3Operations_ListByParent_MaximumSet_Gen.json                     |
| [webAppAssessmentV3SummaryOperationsGetSample.js][webappassessmentv3summaryoperationsgetsample]                         | get a WebAppAssessmentV3Summary x-ms-original-file: 2024-03-03-preview/WebAppAssessmentV3SummaryOperations_Get_MaximumSet_Gen.json                                              |
| [webAppAssessmentV3SummaryOperationsListByParentSample.js][webappassessmentv3summaryoperationslistbyparentsample]       | list WebAppAssessmentV3Summary resources by WebAppAssessmentV3 x-ms-original-file: 2024-03-03-preview/WebAppAssessmentV3SummaryOperations_ListByParent_MaximumSet_Gen.json      |
| [webAppGraphAssessmentOptionsOperationsGetSample.js][webappgraphassessmentoptionsoperationsgetsample]                   | get a WepAppGraphAssessmentOptions x-ms-original-file: 2024-03-03-preview/WebAppGraphAssessmentOptionsOperations_Get_MaximumSet_Gen.json                                        |
| [webAppGraphAssessmentOptionsOperationsListByParentSample.js][webappgraphassessmentoptionsoperationslistbyparentsample] | list WepAppGraphAssessmentOptions resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/WebAppGraphAssessmentOptionsOperations_ListByParent_MaximumSet_Gen.json |
| [webAppServicePlansOperationsGetSample.js][webappserviceplansoperationsgetsample]                                       | get a WebAppServicePlanV3 x-ms-original-file: 2024-03-03-preview/WebAppServicePlansOperations_Get_MaximumSet_Gen.json                                                           |
| [webAppServicePlansOperationsListByParentSample.js][webappserviceplansoperationslistbyparentsample]                     | list WebAppServicePlanV3 resources by WebAppAssessmentV3 x-ms-original-file: 2024-03-03-preview/WebAppServicePlansOperations_ListByParent_MaximumSet_Gen.json                   |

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
node assessedWebAppsV3OperationsGetSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node assessedWebAppsV3OperationsGetSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[assessedwebappsv3operationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappassessments/samples/v1-beta/javascript/assessedWebAppsV3OperationsGetSample.js
[assessedwebappsv3operationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappassessments/samples/v1-beta/javascript/assessedWebAppsV3OperationsListByParentSample.js
[webappassessmentv3operationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappassessments/samples/v1-beta/javascript/webAppAssessmentV3OperationsCreateSample.js
[webappassessmentv3operationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappassessments/samples/v1-beta/javascript/webAppAssessmentV3OperationsDeleteSample.js
[webappassessmentv3operationsdownloadurlsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappassessments/samples/v1-beta/javascript/webAppAssessmentV3OperationsDownloadUrlSample.js
[webappassessmentv3operationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappassessments/samples/v1-beta/javascript/webAppAssessmentV3OperationsGetSample.js
[webappassessmentv3operationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappassessments/samples/v1-beta/javascript/webAppAssessmentV3OperationsListByParentSample.js
[webappassessmentv3summaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappassessments/samples/v1-beta/javascript/webAppAssessmentV3SummaryOperationsGetSample.js
[webappassessmentv3summaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappassessments/samples/v1-beta/javascript/webAppAssessmentV3SummaryOperationsListByParentSample.js
[webappgraphassessmentoptionsoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappassessments/samples/v1-beta/javascript/webAppGraphAssessmentOptionsOperationsGetSample.js
[webappgraphassessmentoptionsoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappassessments/samples/v1-beta/javascript/webAppGraphAssessmentOptionsOperationsListByParentSample.js
[webappserviceplansoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappassessments/samples/v1-beta/javascript/webAppServicePlansOperationsGetSample.js
[webappserviceplansoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewebappassessments/samples/v1-beta/javascript/webAppServicePlansOperationsListByParentSample.js
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-migratewebappassessments?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/migrate/arm-migratewebappassessments/README.md
