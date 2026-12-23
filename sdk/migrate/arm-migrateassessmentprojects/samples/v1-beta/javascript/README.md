# @azure/arm-migrateassessmentprojects client library samples for JavaScript (Beta)

These sample programs show how to use the JavaScript client libraries for @azure/arm-migrateassessmentprojects in some common scenarios.

| **File Name**                                                                                                     | **Description**                                                                                                                                                           |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [assessmentProjectSummaryOperationsGetSample.js][assessmentprojectsummaryoperationsgetsample]                     | get a AssessmentProjectSummary x-ms-original-file: 2024-03-03-preview/AssessmentProjectSummaryOperations_Get_MaximumSet_Gen.json                                          |
| [assessmentProjectSummaryOperationsListByParentSample.js][assessmentprojectsummaryoperationslistbyparentsample]   | list AssessmentProjectSummary resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/AssessmentProjectSummaryOperations_ListByParent_MaximumSet_Gen.json   |
| [assessmentProjectsOperationsCreateSample.js][assessmentprojectsoperationscreatesample]                           | create a AssessmentProject x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_Create_MaximumSet_Gen.json                                                 |
| [assessmentProjectsOperationsDeleteSample.js][assessmentprojectsoperationsdeletesample]                           | delete a AssessmentProject x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_Delete_MaximumSet_Gen.json                                                 |
| [assessmentProjectsOperationsGetSample.js][assessmentprojectsoperationsgetsample]                                 | get a AssessmentProject x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_Get_MaximumSet_Gen.json                                                       |
| [assessmentProjectsOperationsListByParentSample.js][assessmentprojectsoperationslistbyparentsample]               | list AssessmentProject resources by resource group x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_ListByParent_MaximumSet_Gen.json                   |
| [assessmentProjectsOperationsListBySubscriptionSample.js][assessmentprojectsoperationslistbysubscriptionsample]   | list AssessmentProject resources by subscription ID x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_ListBySubscription_MaximumSet_Gen.json            |
| [assessmentProjectsOperationsUpdateSample.js][assessmentprojectsoperationsupdatesample]                           | update a AssessmentProject x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_Update_MaximumSet_Gen.json                                                 |
| [operationsListSample.js][operationslistsample]                                                                   | list the operations for the provider x-ms-original-file: 2024-03-03-preview/Operations_List_MaximumSet_Gen.json                                                           |
| [privateEndpointConnectionOperationsDeleteSample.js][privateendpointconnectionoperationsdeletesample]             | delete a PrivateEndpointConnection x-ms-original-file: 2024-03-03-preview/PrivateEndpointConnectionOperations_Delete_MaximumSet_Gen.json                                  |
| [privateEndpointConnectionOperationsGetSample.js][privateendpointconnectionoperationsgetsample]                   | get a PrivateEndpointConnection x-ms-original-file: 2024-03-03-preview/PrivateEndpointConnectionOperations_Get_MaximumSet_Gen.json                                        |
| [privateEndpointConnectionOperationsListByParentSample.js][privateendpointconnectionoperationslistbyparentsample] | list PrivateEndpointConnection resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/PrivateEndpointConnectionOperations_ListByParent_MaximumSet_Gen.json |
| [privateEndpointConnectionOperationsUpdateSample.js][privateendpointconnectionoperationsupdatesample]             | create a PrivateEndpointConnection x-ms-original-file: 2024-03-03-preview/PrivateEndpointConnectionOperations_Update_MaximumSet_Gen.json                                  |
| [privateLinkResourceOperationsGetSample.js][privatelinkresourceoperationsgetsample]                               | get a PrivateLinkResource x-ms-original-file: 2024-03-03-preview/PrivateLinkResourceOperations_Get_MaximumSet_Gen.json                                                    |
| [privateLinkResourceOperationsListByParentSample.js][privatelinkresourceoperationslistbyparentsample]             | list PrivateLinkResource resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/PrivateLinkResourceOperations_ListByParent_MaximumSet_Gen.json             |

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
node assessmentProjectSummaryOperationsGetSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node assessmentProjectSummaryOperationsGetSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[assessmentprojectsummaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/assessmentProjectSummaryOperationsGetSample.js
[assessmentprojectsummaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/assessmentProjectSummaryOperationsListByParentSample.js
[assessmentprojectsoperationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/assessmentProjectsOperationsCreateSample.js
[assessmentprojectsoperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/assessmentProjectsOperationsDeleteSample.js
[assessmentprojectsoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/assessmentProjectsOperationsGetSample.js
[assessmentprojectsoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/assessmentProjectsOperationsListByParentSample.js
[assessmentprojectsoperationslistbysubscriptionsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/assessmentProjectsOperationsListBySubscriptionSample.js
[assessmentprojectsoperationsupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/assessmentProjectsOperationsUpdateSample.js
[operationslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/operationsListSample.js
[privateendpointconnectionoperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/privateEndpointConnectionOperationsDeleteSample.js
[privateendpointconnectionoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/privateEndpointConnectionOperationsGetSample.js
[privateendpointconnectionoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/privateEndpointConnectionOperationsListByParentSample.js
[privateendpointconnectionoperationsupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/privateEndpointConnectionOperationsUpdateSample.js
[privatelinkresourceoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/privateLinkResourceOperationsGetSample.js
[privatelinkresourceoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/javascript/privateLinkResourceOperationsListByParentSample.js
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-migrateassessmentprojects?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/migrate/arm-migrateassessmentprojects/README.md
