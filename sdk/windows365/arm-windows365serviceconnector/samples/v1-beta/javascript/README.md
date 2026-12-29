# @azure/arm-windows365serviceconnector client library samples for JavaScript (Beta)

These sample programs show how to use the JavaScript client libraries for @azure/arm-windows365serviceconnector in some common scenarios.

| **File Name**                                                                             | **Description**                                                                                                                                                |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [operationsListSample.js][operationslistsample]                                           | list the operations for the provider x-ms-original-file: 2026-11-01-preview/Operations_List.json                                                               |
| [serviceConnectorCreateOrUpdateSample.js][serviceconnectorcreateorupdatesample]           | create or replace a service connector resource. x-ms-original-file: 2026-11-01-preview/ServiceConnectors_CreateOrUpdateWithTargetResourceIdentityMappings.json |
| [serviceConnectorDeleteSample.js][serviceconnectordeletesample]                           | delete a service connector resource. x-ms-original-file: 2026-11-01-preview/ServiceConnectors_Delete.json                                                      |
| [serviceConnectorGetSample.js][serviceconnectorgetsample]                                 | get a service connector resource. x-ms-original-file: 2026-11-01-preview/ServiceConnectors_Get.json                                                            |
| [serviceConnectorListByResourceGroupSample.js][serviceconnectorlistbyresourcegroupsample] | list service connector resources by resource group. x-ms-original-file: 2026-11-01-preview/ServiceConnectors_ListByResourceGroup.json                          |
| [serviceConnectorListBySubscriptionSample.js][serviceconnectorlistbysubscriptionsample]   | list service connector resources by subscription. x-ms-original-file: 2026-11-01-preview/ServiceConnectors_ListBySubscription.json                             |
| [serviceConnectorUpdateSample.js][serviceconnectorupdatesample]                           | update a service connector resource. x-ms-original-file: 2026-11-01-preview/ServiceConnectors_ClearTargetResourceIdentityMappings.json                         |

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
node operationsListSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node operationsListSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[operationslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/windows365/arm-windows365serviceconnector/samples/v1-beta/javascript/operationsListSample.js
[serviceconnectorcreateorupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/windows365/arm-windows365serviceconnector/samples/v1-beta/javascript/serviceConnectorCreateOrUpdateSample.js
[serviceconnectordeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/windows365/arm-windows365serviceconnector/samples/v1-beta/javascript/serviceConnectorDeleteSample.js
[serviceconnectorgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/windows365/arm-windows365serviceconnector/samples/v1-beta/javascript/serviceConnectorGetSample.js
[serviceconnectorlistbyresourcegroupsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/windows365/arm-windows365serviceconnector/samples/v1-beta/javascript/serviceConnectorListByResourceGroupSample.js
[serviceconnectorlistbysubscriptionsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/windows365/arm-windows365serviceconnector/samples/v1-beta/javascript/serviceConnectorListBySubscriptionSample.js
[serviceconnectorupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/windows365/arm-windows365serviceconnector/samples/v1-beta/javascript/serviceConnectorUpdateSample.js
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-windows365serviceconnector?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/windows365/arm-windows365serviceconnector/README.md
