# @azure/arm-migrateaksassessments client library samples for TypeScript (Beta)

These sample programs show how to use the TypeScript client libraries for @azure/arm-migrateaksassessments in some common scenarios.

| **File Name**                                                                                               | **Description**                                                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [aksAssessmentOperationsCreateSample.ts][aksassessmentoperationscreatesample]                               | create a AKSAssessment x-ms-original-file: 2024-03-03-preview/AksAssessmentOperations_Create_MaximumSet_Gen.json                                                |
| [aksAssessmentOperationsDeleteSample.ts][aksassessmentoperationsdeletesample]                               | delete a AKSAssessment x-ms-original-file: 2024-03-03-preview/AksAssessmentOperations_Delete_MaximumSet_Gen.json                                                |
| [aksAssessmentOperationsDownloadUrlSample.ts][aksassessmentoperationsdownloadurlsample]                     | get URL for downloading AKS Assessment Report. x-ms-original-file: 2024-03-03-preview/AksAssessmentOperations_DownloadUrl_MaximumSet_Gen.json                   |
| [aksAssessmentOperationsGetSample.ts][aksassessmentoperationsgetsample]                                     | get a AKSAssessment x-ms-original-file: 2024-03-03-preview/AksAssessmentOperations_Get_MaximumSet_Gen.json                                                      |
| [aksAssessmentOperationsListByParentSample.ts][aksassessmentoperationslistbyparentsample]                   | list AKSAssessment resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/AksAssessmentOperations_ListByParent_MaximumSet_Gen.json               |
| [aksClusterOperationsGetSample.ts][aksclusteroperationsgetsample]                                           | get a AKSCluster x-ms-original-file: 2024-03-03-preview/AksClusterOperations_Get_MaximumSet_Gen.json                                                            |
| [aksClusterOperationsListByParentSample.ts][aksclusteroperationslistbyparentsample]                         | list AKSCluster resources by AKSAssessment x-ms-original-file: 2024-03-03-preview/AksClusterOperations_ListByParent_MaximumSet_Gen.json                         |
| [aksCostDetailOperationsListByParentSample.ts][akscostdetailoperationslistbyparentsample]                   | list AKSCostDetail resources by AKSAssessment x-ms-original-file: 2024-03-03-preview/AksCostDetailOperations_ListByParent_MaximumSet_Gen.json                   |
| [aksOptionsOperationsGetSample.ts][aksoptionsoperationsgetsample]                                           | get a AKSAssessmentOptions x-ms-original-file: 2024-03-03-preview/AksOptionsOperations_Get_MaximumSet_Gen.json                                                  |
| [aksOptionsOperationsListByParentSample.ts][aksoptionsoperationslistbyparentsample]                         | list AKSAssessmentOptions resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/AksOptionsOperations_ListByParent_MaximumSet_Gen.json           |
| [aksSummaryOperationsGetSample.ts][akssummaryoperationsgetsample]                                           | get a AKSSummary x-ms-original-file: 2024-03-03-preview/AksSummaryOperations_Get_MaximumSet_Gen.json                                                            |
| [aksSummaryOperationsListByParentSample.ts][akssummaryoperationslistbyparentsample]                         | list AKSSummary resources by AKSAssessment x-ms-original-file: 2024-03-03-preview/AksSummaryOperations_ListByParent_MaximumSet_Gen.json                         |
| [assessedWebApplicationOperationsGetSample.ts][assessedwebapplicationoperationsgetsample]                   | get a AssessedWebApplication x-ms-original-file: 2024-03-03-preview/AssessedWebApplicationOperations_Get_MaximumSet_Gen.json                                    |
| [assessedWebApplicationOperationsListByParentSample.ts][assessedwebapplicationoperationslistbyparentsample] | list AssessedWebApplication resources by AKSAssessment x-ms-original-file: 2024-03-03-preview/AssessedWebApplicationOperations_ListByParent_MaximumSet_Gen.json |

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
node dist/aksAssessmentOperationsCreateSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node dist/aksAssessmentOperationsCreateSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[aksassessmentoperationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/typescript/src/aksAssessmentOperationsCreateSample.ts
[aksassessmentoperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/typescript/src/aksAssessmentOperationsDeleteSample.ts
[aksassessmentoperationsdownloadurlsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/typescript/src/aksAssessmentOperationsDownloadUrlSample.ts
[aksassessmentoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/typescript/src/aksAssessmentOperationsGetSample.ts
[aksassessmentoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/typescript/src/aksAssessmentOperationsListByParentSample.ts
[aksclusteroperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/typescript/src/aksClusterOperationsGetSample.ts
[aksclusteroperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/typescript/src/aksClusterOperationsListByParentSample.ts
[akscostdetailoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/typescript/src/aksCostDetailOperationsListByParentSample.ts
[aksoptionsoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/typescript/src/aksOptionsOperationsGetSample.ts
[aksoptionsoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/typescript/src/aksOptionsOperationsListByParentSample.ts
[akssummaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/typescript/src/aksSummaryOperationsGetSample.ts
[akssummaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/typescript/src/aksSummaryOperationsListByParentSample.ts
[assessedwebapplicationoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/typescript/src/assessedWebApplicationOperationsGetSample.ts
[assessedwebapplicationoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/typescript/src/assessedWebApplicationOperationsListByParentSample.ts
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-migrateaksassessments?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/migrate/arm-migrateaksassessments/README.md
[typescript]: https://www.typescriptlang.org/docs/home.html
