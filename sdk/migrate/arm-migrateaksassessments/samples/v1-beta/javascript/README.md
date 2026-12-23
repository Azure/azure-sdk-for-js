# @azure/arm-migrateaksassessments client library samples for JavaScript (Beta)

These sample programs show how to use the JavaScript client libraries for @azure/arm-migrateaksassessments in some common scenarios.

| **File Name**                                                                                               | **Description**                                                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [aksAssessmentOperationsCreateSample.js][aksassessmentoperationscreatesample]                               | create a AKSAssessment x-ms-original-file: 2024-03-03-preview/AksAssessmentOperations_Create_MaximumSet_Gen.json                                                |
| [aksAssessmentOperationsDeleteSample.js][aksassessmentoperationsdeletesample]                               | delete a AKSAssessment x-ms-original-file: 2024-03-03-preview/AksAssessmentOperations_Delete_MaximumSet_Gen.json                                                |
| [aksAssessmentOperationsDownloadUrlSample.js][aksassessmentoperationsdownloadurlsample]                     | get URL for downloading AKS Assessment Report. x-ms-original-file: 2024-03-03-preview/AksAssessmentOperations_DownloadUrl_MaximumSet_Gen.json                   |
| [aksAssessmentOperationsGetSample.js][aksassessmentoperationsgetsample]                                     | get a AKSAssessment x-ms-original-file: 2024-03-03-preview/AksAssessmentOperations_Get_MaximumSet_Gen.json                                                      |
| [aksAssessmentOperationsListByParentSample.js][aksassessmentoperationslistbyparentsample]                   | list AKSAssessment resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/AksAssessmentOperations_ListByParent_MaximumSet_Gen.json               |
| [aksClusterOperationsGetSample.js][aksclusteroperationsgetsample]                                           | get a AKSCluster x-ms-original-file: 2024-03-03-preview/AksClusterOperations_Get_MaximumSet_Gen.json                                                            |
| [aksClusterOperationsListByParentSample.js][aksclusteroperationslistbyparentsample]                         | list AKSCluster resources by AKSAssessment x-ms-original-file: 2024-03-03-preview/AksClusterOperations_ListByParent_MaximumSet_Gen.json                         |
| [aksCostDetailOperationsListByParentSample.js][akscostdetailoperationslistbyparentsample]                   | list AKSCostDetail resources by AKSAssessment x-ms-original-file: 2024-03-03-preview/AksCostDetailOperations_ListByParent_MaximumSet_Gen.json                   |
| [aksOptionsOperationsGetSample.js][aksoptionsoperationsgetsample]                                           | get a AKSAssessmentOptions x-ms-original-file: 2024-03-03-preview/AksOptionsOperations_Get_MaximumSet_Gen.json                                                  |
| [aksOptionsOperationsListByParentSample.js][aksoptionsoperationslistbyparentsample]                         | list AKSAssessmentOptions resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/AksOptionsOperations_ListByParent_MaximumSet_Gen.json           |
| [aksSummaryOperationsGetSample.js][akssummaryoperationsgetsample]                                           | get a AKSSummary x-ms-original-file: 2024-03-03-preview/AksSummaryOperations_Get_MaximumSet_Gen.json                                                            |
| [aksSummaryOperationsListByParentSample.js][akssummaryoperationslistbyparentsample]                         | list AKSSummary resources by AKSAssessment x-ms-original-file: 2024-03-03-preview/AksSummaryOperations_ListByParent_MaximumSet_Gen.json                         |
| [assessedWebApplicationOperationsGetSample.js][assessedwebapplicationoperationsgetsample]                   | get a AssessedWebApplication x-ms-original-file: 2024-03-03-preview/AssessedWebApplicationOperations_Get_MaximumSet_Gen.json                                    |
| [assessedWebApplicationOperationsListByParentSample.js][assessedwebapplicationoperationslistbyparentsample] | list AssessedWebApplication resources by AKSAssessment x-ms-original-file: 2024-03-03-preview/AssessedWebApplicationOperations_ListByParent_MaximumSet_Gen.json |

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
node aksAssessmentOperationsCreateSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node aksAssessmentOperationsCreateSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[aksassessmentoperationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/javascript/aksAssessmentOperationsCreateSample.js
[aksassessmentoperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/javascript/aksAssessmentOperationsDeleteSample.js
[aksassessmentoperationsdownloadurlsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/javascript/aksAssessmentOperationsDownloadUrlSample.js
[aksassessmentoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/javascript/aksAssessmentOperationsGetSample.js
[aksassessmentoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/javascript/aksAssessmentOperationsListByParentSample.js
[aksclusteroperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/javascript/aksClusterOperationsGetSample.js
[aksclusteroperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/javascript/aksClusterOperationsListByParentSample.js
[akscostdetailoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/javascript/aksCostDetailOperationsListByParentSample.js
[aksoptionsoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/javascript/aksOptionsOperationsGetSample.js
[aksoptionsoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/javascript/aksOptionsOperationsListByParentSample.js
[akssummaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/javascript/aksSummaryOperationsGetSample.js
[akssummaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/javascript/aksSummaryOperationsListByParentSample.js
[assessedwebapplicationoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/javascript/assessedWebApplicationOperationsGetSample.js
[assessedwebapplicationoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migrateaksassessments/samples/v1-beta/javascript/assessedWebApplicationOperationsListByParentSample.js
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-migrateaksassessments?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/migrate/arm-migrateaksassessments/README.md
