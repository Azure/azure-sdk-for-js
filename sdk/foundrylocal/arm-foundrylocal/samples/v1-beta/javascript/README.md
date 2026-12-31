# @azure/arm-foundrylocal client library samples for JavaScript (Beta)

These sample programs show how to use the JavaScript client libraries for @azure/arm-foundrylocal in some common scenarios.

| **File Name**                                                                             | **Description**                                                                                                                  |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| [modelDeploymentsCreateOrUpdateSample.js][modeldeploymentscreateorupdatesample]           | create a ModelDeployment x-ms-original-file: 2026-12-01-preview/ModelDeployments_CreateOrUpdate.json                             |
| [modelDeploymentsDeleteSample.js][modeldeploymentsdeletesample]                           | delete a ModelDeployment x-ms-original-file: 2026-12-01-preview/ModelDeployments_Delete.json                                     |
| [modelDeploymentsGetSample.js][modeldeploymentsgetsample]                                 | get a ModelDeployment x-ms-original-file: 2026-12-01-preview/ModelDeployments_Get.json                                           |
| [modelDeploymentsListByModelsServiceSample.js][modeldeploymentslistbymodelsservicesample] | list ModelDeployment resources by ModelsService x-ms-original-file: 2026-12-01-preview/ModelDeployments_ListByModelsService.json |
| [modelDeploymentsUpdateSample.js][modeldeploymentsupdatesample]                           | update a ModelDeployment x-ms-original-file: 2026-12-01-preview/ModelDeployments_Update.json                                     |
| [modelsServicesCreateOrUpdateSample.js][modelsservicescreateorupdatesample]               | create a ModelsService x-ms-original-file: 2026-12-01-preview/ModelsServices_CreateOrUpdate.json                                 |
| [modelsServicesDeleteSample.js][modelsservicesdeletesample]                               | delete a ModelsService x-ms-original-file: 2026-12-01-preview/ModelsServices_Delete.json                                         |
| [modelsServicesGetSample.js][modelsservicesgetsample]                                     | get a ModelsService x-ms-original-file: 2026-12-01-preview/ModelsServices_Get.json                                               |
| [modelsServicesListByResourceGroupSample.js][modelsserviceslistbyresourcegroupsample]     | list ModelsService resources by resource group x-ms-original-file: 2026-12-01-preview/ModelsServices_ListByResourceGroup.json    |
| [modelsServicesListBySubscriptionSample.js][modelsserviceslistbysubscriptionsample]       | list ModelsService resources by subscription ID x-ms-original-file: 2026-12-01-preview/ModelsServices_ListBySubscription.json    |
| [modelsServicesUpdateSample.js][modelsservicesupdatesample]                               | update a ModelsService x-ms-original-file: 2026-12-01-preview/ModelsServices_Update.json                                         |
| [operationsListSample.js][operationslistsample]                                           | list the operations for the provider x-ms-original-file: 2026-12-01-preview/Operations_List.json                                 |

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
node modelDeploymentsCreateOrUpdateSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node modelDeploymentsCreateOrUpdateSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[modeldeploymentscreateorupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/javascript/modelDeploymentsCreateOrUpdateSample.js
[modeldeploymentsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/javascript/modelDeploymentsDeleteSample.js
[modeldeploymentsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/javascript/modelDeploymentsGetSample.js
[modeldeploymentslistbymodelsservicesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/javascript/modelDeploymentsListByModelsServiceSample.js
[modeldeploymentsupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/javascript/modelDeploymentsUpdateSample.js
[modelsservicescreateorupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/javascript/modelsServicesCreateOrUpdateSample.js
[modelsservicesdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/javascript/modelsServicesDeleteSample.js
[modelsservicesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/javascript/modelsServicesGetSample.js
[modelsserviceslistbyresourcegroupsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/javascript/modelsServicesListByResourceGroupSample.js
[modelsserviceslistbysubscriptionsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/javascript/modelsServicesListBySubscriptionSample.js
[modelsservicesupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/javascript/modelsServicesUpdateSample.js
[operationslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/javascript/operationsListSample.js
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-foundrylocal?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/foundrylocal/arm-foundrylocal/README.md
