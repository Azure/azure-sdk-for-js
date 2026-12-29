# @azure/arm-windows365serviceconnector client library samples for TypeScript (Beta)

These sample programs show how to use the TypeScript client libraries for @azure/arm-windows365serviceconnector in some common scenarios.

| **File Name**                                                                             | **Description**                                                                                                                                                |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [operationsListSample.ts][operationslistsample]                                           | list the operations for the provider x-ms-original-file: 2026-11-01-preview/Operations_List.json                                                               |
| [serviceConnectorCreateOrUpdateSample.ts][serviceconnectorcreateorupdatesample]           | create or replace a service connector resource. x-ms-original-file: 2026-11-01-preview/ServiceConnectors_CreateOrUpdateWithTargetResourceIdentityMappings.json |
| [serviceConnectorDeleteSample.ts][serviceconnectordeletesample]                           | delete a service connector resource. x-ms-original-file: 2026-11-01-preview/ServiceConnectors_Delete.json                                                      |
| [serviceConnectorGetSample.ts][serviceconnectorgetsample]                                 | get a service connector resource. x-ms-original-file: 2026-11-01-preview/ServiceConnectors_Get.json                                                            |
| [serviceConnectorListByResourceGroupSample.ts][serviceconnectorlistbyresourcegroupsample] | list service connector resources by resource group. x-ms-original-file: 2026-11-01-preview/ServiceConnectors_ListByResourceGroup.json                          |
| [serviceConnectorListBySubscriptionSample.ts][serviceconnectorlistbysubscriptionsample]   | list service connector resources by subscription. x-ms-original-file: 2026-11-01-preview/ServiceConnectors_ListBySubscription.json                             |
| [serviceConnectorUpdateSample.ts][serviceconnectorupdatesample]                           | update a service connector resource. x-ms-original-file: 2026-11-01-preview/ServiceConnectors_ClearTargetResourceIdentityMappings.json                         |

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
node dist/operationsListSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node dist/operationsListSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[operationslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/windows365/arm-windows365serviceconnector/samples/v1-beta/typescript/src/operationsListSample.ts
[serviceconnectorcreateorupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/windows365/arm-windows365serviceconnector/samples/v1-beta/typescript/src/serviceConnectorCreateOrUpdateSample.ts
[serviceconnectordeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/windows365/arm-windows365serviceconnector/samples/v1-beta/typescript/src/serviceConnectorDeleteSample.ts
[serviceconnectorgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/windows365/arm-windows365serviceconnector/samples/v1-beta/typescript/src/serviceConnectorGetSample.ts
[serviceconnectorlistbyresourcegroupsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/windows365/arm-windows365serviceconnector/samples/v1-beta/typescript/src/serviceConnectorListByResourceGroupSample.ts
[serviceconnectorlistbysubscriptionsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/windows365/arm-windows365serviceconnector/samples/v1-beta/typescript/src/serviceConnectorListBySubscriptionSample.ts
[serviceconnectorupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/windows365/arm-windows365serviceconnector/samples/v1-beta/typescript/src/serviceConnectorUpdateSample.ts
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-windows365serviceconnector?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/windows365/arm-windows365serviceconnector/README.md
[typescript]: https://www.typescriptlang.org/docs/home.html
