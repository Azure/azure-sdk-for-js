# @azure/arm-foundrylocal client library samples for TypeScript (Beta)

These sample programs show how to use the TypeScript client libraries for @azure/arm-foundrylocal in some common scenarios.

| **File Name**                                                                             | **Description**                                                                                                                  |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| [modelDeploymentsCreateOrUpdateSample.ts][modeldeploymentscreateorupdatesample]           | create a ModelDeployment x-ms-original-file: 2026-12-01-preview/ModelDeployments_CreateOrUpdate.json                             |
| [modelDeploymentsDeleteSample.ts][modeldeploymentsdeletesample]                           | delete a ModelDeployment x-ms-original-file: 2026-12-01-preview/ModelDeployments_Delete.json                                     |
| [modelDeploymentsGetSample.ts][modeldeploymentsgetsample]                                 | get a ModelDeployment x-ms-original-file: 2026-12-01-preview/ModelDeployments_Get.json                                           |
| [modelDeploymentsListByModelsServiceSample.ts][modeldeploymentslistbymodelsservicesample] | list ModelDeployment resources by ModelsService x-ms-original-file: 2026-12-01-preview/ModelDeployments_ListByModelsService.json |
| [modelDeploymentsUpdateSample.ts][modeldeploymentsupdatesample]                           | update a ModelDeployment x-ms-original-file: 2026-12-01-preview/ModelDeployments_Update.json                                     |
| [modelsServicesCreateOrUpdateSample.ts][modelsservicescreateorupdatesample]               | create a ModelsService x-ms-original-file: 2026-12-01-preview/ModelsServices_CreateOrUpdate.json                                 |
| [modelsServicesDeleteSample.ts][modelsservicesdeletesample]                               | delete a ModelsService x-ms-original-file: 2026-12-01-preview/ModelsServices_Delete.json                                         |
| [modelsServicesGetSample.ts][modelsservicesgetsample]                                     | get a ModelsService x-ms-original-file: 2026-12-01-preview/ModelsServices_Get.json                                               |
| [modelsServicesListByResourceGroupSample.ts][modelsserviceslistbyresourcegroupsample]     | list ModelsService resources by resource group x-ms-original-file: 2026-12-01-preview/ModelsServices_ListByResourceGroup.json    |
| [modelsServicesListBySubscriptionSample.ts][modelsserviceslistbysubscriptionsample]       | list ModelsService resources by subscription ID x-ms-original-file: 2026-12-01-preview/ModelsServices_ListBySubscription.json    |
| [modelsServicesUpdateSample.ts][modelsservicesupdatesample]                               | update a ModelsService x-ms-original-file: 2026-12-01-preview/ModelsServices_Update.json                                         |
| [operationsListSample.ts][operationslistsample]                                           | list the operations for the provider x-ms-original-file: 2026-12-01-preview/Operations_List.json                                 |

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
node dist/modelDeploymentsCreateOrUpdateSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node dist/modelDeploymentsCreateOrUpdateSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[modeldeploymentscreateorupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/typescript/src/modelDeploymentsCreateOrUpdateSample.ts
[modeldeploymentsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/typescript/src/modelDeploymentsDeleteSample.ts
[modeldeploymentsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/typescript/src/modelDeploymentsGetSample.ts
[modeldeploymentslistbymodelsservicesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/typescript/src/modelDeploymentsListByModelsServiceSample.ts
[modeldeploymentsupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/typescript/src/modelDeploymentsUpdateSample.ts
[modelsservicescreateorupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/typescript/src/modelsServicesCreateOrUpdateSample.ts
[modelsservicesdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/typescript/src/modelsServicesDeleteSample.ts
[modelsservicesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/typescript/src/modelsServicesGetSample.ts
[modelsserviceslistbyresourcegroupsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/typescript/src/modelsServicesListByResourceGroupSample.ts
[modelsserviceslistbysubscriptionsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/typescript/src/modelsServicesListBySubscriptionSample.ts
[modelsservicesupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/typescript/src/modelsServicesUpdateSample.ts
[operationslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/foundrylocal/arm-foundrylocal/samples/v1-beta/typescript/src/operationsListSample.ts
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-foundrylocal?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/foundrylocal/arm-foundrylocal/README.md
[typescript]: https://www.typescriptlang.org/docs/home.html
