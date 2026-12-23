# @azure/arm-migratemachineassessments client library samples for JavaScript (Beta)

These sample programs show how to use the JavaScript client libraries for @azure/arm-migratemachineassessments in some common scenarios.

| **File Name**                                                                                                             | **Description**                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [assessedMachinesV2OperationsGetSample.js][assessedmachinesv2operationsgetsample]                                         | get a AssessedMachineV2 x-ms-original-file: 2024-03-03-preview/AssessedMachinesV2Operations_Get_MaximumSet_Gen.json                                                               |
| [assessedMachinesV2OperationsListByParentSample.js][assessedmachinesv2operationslistbyparentsample]                       | list AssessedMachineV2 resources by MachineAssessmentV2 x-ms-original-file: 2024-03-03-preview/AssessedMachinesV2Operations_ListByParent_MaximumSet_Gen.json                      |
| [machineAssessmentV2SummaryOperationsGetSample.js][machineassessmentv2summaryoperationsgetsample]                         | get a MachineAssessmentV2Summary x-ms-original-file: 2024-03-03-preview/MachineAssessmentV2SummaryOperations_Get_MaximumSet_Gen.json                                              |
| [machineAssessmentV2SummaryOperationsListByParentSample.js][machineassessmentv2summaryoperationslistbyparentsample]       | list MachineAssessmentV2Summary resources by MachineAssessmentV2 x-ms-original-file: 2024-03-03-preview/MachineAssessmentV2SummaryOperations_ListByParent_MaximumSet_Gen.json     |
| [machineAssessmentsV2OperationsCreateSample.js][machineassessmentsv2operationscreatesample]                               | create a MachineAssessmentV2 x-ms-original-file: 2024-03-03-preview/MachineAssessmentsV2Operations_Create_MaximumSet_Gen.json                                                     |
| [machineAssessmentsV2OperationsDeleteSample.js][machineassessmentsv2operationsdeletesample]                               | delete a MachineAssessmentV2 x-ms-original-file: 2024-03-03-preview/MachineAssessmentsV2Operations_Delete_MaximumSet_Gen.json                                                     |
| [machineAssessmentsV2OperationsDownloadUrlSample.js][machineassessmentsv2operationsdownloadurlsample]                     | get the URL for downloading the assessment in a report format. x-ms-original-file: 2024-03-03-preview/MachineAssessmentsV2Operations_DownloadUrl_MaximumSet_Gen.json              |
| [machineAssessmentsV2OperationsGetSample.js][machineassessmentsv2operationsgetsample]                                     | get a MachineAssessmentV2 x-ms-original-file: 2024-03-03-preview/MachineAssessmentsV2Operations_Get_MaximumSet_Gen.json                                                           |
| [machineAssessmentsV2OperationsListByParentSample.js][machineassessmentsv2operationslistbyparentsample]                   | list MachineAssessmentV2 resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/MachineAssessmentsV2Operations_ListByParent_MaximumSet_Gen.json                    |
| [machineGraphAssessmentOptionsOperationsGetSample.js][machinegraphassessmentoptionsoperationsgetsample]                   | get a MachineGraphAssessmentOptions x-ms-original-file: 2024-03-03-preview/MachineGraphAssessmentOptionsOperations_Get_MaximumSet_Gen.json                                        |
| [machineGraphAssessmentOptionsOperationsListByParentSample.js][machinegraphassessmentoptionsoperationslistbyparentsample] | list MachineGraphAssessmentOptions resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/MachineGraphAssessmentOptionsOperations_ListByParent_MaximumSet_Gen.json |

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
node assessedMachinesV2OperationsGetSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node assessedMachinesV2OperationsGetSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[assessedmachinesv2operationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratemachineassessments/samples/v1-beta/javascript/assessedMachinesV2OperationsGetSample.js
[assessedmachinesv2operationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratemachineassessments/samples/v1-beta/javascript/assessedMachinesV2OperationsListByParentSample.js
[machineassessmentv2summaryoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratemachineassessments/samples/v1-beta/javascript/machineAssessmentV2SummaryOperationsGetSample.js
[machineassessmentv2summaryoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratemachineassessments/samples/v1-beta/javascript/machineAssessmentV2SummaryOperationsListByParentSample.js
[machineassessmentsv2operationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratemachineassessments/samples/v1-beta/javascript/machineAssessmentsV2OperationsCreateSample.js
[machineassessmentsv2operationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratemachineassessments/samples/v1-beta/javascript/machineAssessmentsV2OperationsDeleteSample.js
[machineassessmentsv2operationsdownloadurlsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratemachineassessments/samples/v1-beta/javascript/machineAssessmentsV2OperationsDownloadUrlSample.js
[machineassessmentsv2operationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratemachineassessments/samples/v1-beta/javascript/machineAssessmentsV2OperationsGetSample.js
[machineassessmentsv2operationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratemachineassessments/samples/v1-beta/javascript/machineAssessmentsV2OperationsListByParentSample.js
[machinegraphassessmentoptionsoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratemachineassessments/samples/v1-beta/javascript/machineGraphAssessmentOptionsOperationsGetSample.js
[machinegraphassessmentoptionsoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratemachineassessments/samples/v1-beta/javascript/machineGraphAssessmentOptionsOperationsListByParentSample.js
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-migratemachineassessments?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/migrate/arm-migratemachineassessments/README.md
