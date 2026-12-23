# @azure/arm-migrateassessmentprojects client library samples for TypeScript (Beta)

These sample programs show how to use the TypeScript client libraries for @azure/arm-migrateassessmentprojects in some common scenarios.

| **File Name**                                                                                                     | **Description**                                                                                                                                                           |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [assessmentProjectSummaryOperationsGetSample.ts][assessmentprojectsummaryoperationsgetsample]                     | get a AssessmentProjectSummary x-ms-original-file: 2024-03-03-preview/AssessmentProjectSummaryOperations_Get_MaximumSet_Gen.json                                          |
| [assessmentProjectSummaryOperationsListByParentSample.ts][assessmentprojectsummaryoperationslistbyparentsample]   | list AssessmentProjectSummary resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/AssessmentProjectSummaryOperations_ListByParent_MaximumSet_Gen.json   |
| [assessmentProjectsOperationsCreateSample.ts][assessmentprojectsoperationscreatesample]                           | create a AssessmentProject x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_Create_MaximumSet_Gen.json                                                 |
| [assessmentProjectsOperationsDeleteSample.ts][assessmentprojectsoperationsdeletesample]                           | delete a AssessmentProject x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_Delete_MaximumSet_Gen.json                                                 |
| [assessmentProjectsOperationsGetSample.ts][assessmentprojectsoperationsgetsample]                                 | get a AssessmentProject x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_Get_MaximumSet_Gen.json                                                       |
| [assessmentProjectsOperationsListByParentSample.ts][assessmentprojectsoperationslistbyparentsample]               | list AssessmentProject resources by resource group x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_ListByParent_MaximumSet_Gen.json                   |
| [assessmentProjectsOperationsListBySubscriptionSample.ts][assessmentprojectsoperationslistbysubscriptionsample]   | list AssessmentProject resources by subscription ID x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_ListBySubscription_MaximumSet_Gen.json            |
| [assessmentProjectsOperationsUpdateSample.ts][assessmentprojectsoperationsupdatesample]                           | update a AssessmentProject x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_Update_MaximumSet_Gen.json                                                 |
| [operationsListSample.ts][operationslistsample]                                                                   | list the operations for the provider x-ms-original-file: 2024-03-03-preview/Operations_List_MaximumSet_Gen.json                                                           |
| [privateEndpointConnectionOperationsDeleteSample.ts][privateendpointconnectionoperationsdeletesample]             | delete a PrivateEndpointConnection x-ms-original-file: 2024-03-03-preview/PrivateEndpointConnectionOperations_Delete_MaximumSet_Gen.json                                  |
| [privateEndpointConnectionOperationsGetSample.ts][privateendpointconnectionoperationsgetsample]                   | get a PrivateEndpointConnection x-ms-original-file: 2024-03-03-preview/PrivateEndpointConnectionOperations_Get_MaximumSet_Gen.json                                        |
| [privateEndpointConnectionOperationsListByParentSample.ts][privateendpointconnectionoperationslistbyparentsample] | list PrivateEndpointConnection resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/PrivateEndpointConnectionOperations_ListByParent_MaximumSet_Gen.json |
| [privateEndpointConnectionOperationsUpdateSample.ts][privateendpointconnectionoperationsupdatesample]             | create a PrivateEndpointConnection x-ms-original-file: 2024-03-03-preview/PrivateEndpointConnectionOperations_Update_MaximumSet_Gen.json                                  |
| [privateLinkResourceOperationsGetSample.ts][privatelinkresourceoperationsgetsample]                               | get a PrivateLinkResource x-ms-original-file: 2024-03-03-preview/PrivateLinkResourceOperations_Get_MaximumSet_Gen.json                                                    |
| [privateLinkResourceOperationsListByParentSample.ts][privatelinkresourceoperationslistbyparentsample]             | list PrivateLinkResource resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/PrivateLinkResourceOperations_ListByParent_MaximumSet_Gen.json             |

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
node dist/assessmentProjectSummaryOperationsGetSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node dist/assessmentProjectSummaryOperationsGetSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[assessmentprojectsummaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/assessmentProjectSummaryOperationsGetSample.ts
[assessmentprojectsummaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/assessmentProjectSummaryOperationsListByParentSample.ts
[assessmentprojectsoperationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/assessmentProjectsOperationsCreateSample.ts
[assessmentprojectsoperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/assessmentProjectsOperationsDeleteSample.ts
[assessmentprojectsoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/assessmentProjectsOperationsGetSample.ts
[assessmentprojectsoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/assessmentProjectsOperationsListByParentSample.ts
[assessmentprojectsoperationslistbysubscriptionsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/assessmentProjectsOperationsListBySubscriptionSample.ts
[assessmentprojectsoperationsupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/assessmentProjectsOperationsUpdateSample.ts
[operationslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/operationsListSample.ts
[privateendpointconnectionoperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/privateEndpointConnectionOperationsDeleteSample.ts
[privateendpointconnectionoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/privateEndpointConnectionOperationsGetSample.ts
[privateendpointconnectionoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/privateEndpointConnectionOperationsListByParentSample.ts
[privateendpointconnectionoperationsupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/privateEndpointConnectionOperationsUpdateSample.ts
[privatelinkresourceoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/privateLinkResourceOperationsGetSample.ts
[privatelinkresourceoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateassessmentprojects/samples/v1-beta/typescript/src/privateLinkResourceOperationsListByParentSample.ts
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-migrateassessmentprojects?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/migrate/arm-migrateassessmentprojects/README.md
[typescript]: https://www.typescriptlang.org/docs/home.html
