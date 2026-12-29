# @azure/arm-maps client library samples for JavaScript

These sample programs show how to use the JavaScript client libraries for @azure/arm-maps in some common scenarios.

| **File Name**                                                                                     | **Description**                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [accountsCreateOrUpdateSample.js][accountscreateorupdatesample]                                   | create or update a Maps Account. A Maps Account holds the keys which allow access to the Maps REST APIs. x-ms-original-file: 2026-12-01/CreateAccountEncryption.json                                                                                                                                                                                                                                                                                                                          |
| [accountsDeleteSample.js][accountsdeletesample]                                                   | delete a Maps Account. x-ms-original-file: 2026-12-01/DeleteAccount.json                                                                                                                                                                                                                                                                                                                                                                                                                      |
| [accountsGetSample.js][accountsgetsample]                                                         | get a Maps Account. x-ms-original-file: 2026-12-01/GetAccount.json                                                                                                                                                                                                                                                                                                                                                                                                                            |
| [accountsListByResourceGroupSample.js][accountslistbyresourcegroupsample]                         | get all Maps Accounts in a Resource Group x-ms-original-file: 2026-12-01/ListAccountsByResourceGroup.json                                                                                                                                                                                                                                                                                                                                                                                     |
| [accountsListBySubscriptionSample.js][accountslistbysubscriptionsample]                           | get all Maps Accounts in a Subscription x-ms-original-file: 2026-12-01/ListAccountsBySubscription.json                                                                                                                                                                                                                                                                                                                                                                                        |
| [accountsListKeysSample.js][accountslistkeyssample]                                               | get the keys to use with the Maps APIs. A key is used to authenticate and authorize access to the Maps REST APIs. Only one key is needed at a time; two are given to provide seamless key regeneration. x-ms-original-file: 2026-12-01/ListKeys.json                                                                                                                                                                                                                                          |
| [accountsListSasSample.js][accountslistsassample]                                                 | create and list an account shared access signature token. Use this SAS token for authentication to Azure Maps REST APIs through various Azure Maps SDKs. As prerequisite to create a SAS Token. Prerequisites: 1. Create or have an existing User Assigned Managed Identity in the same Azure region as the account. 2. Create or update an Azure Maps account with the same Azure region as the User Assigned Managed Identity is placed. x-ms-original-file: 2026-12-01/AccountListSAS.json |
| [accountsRegenerateKeysSample.js][accountsregeneratekeyssample]                                   | regenerate either the primary or secondary key for use with the Maps APIs. The old key will stop working immediately. x-ms-original-file: 2026-12-01/RegenerateKey.json                                                                                                                                                                                                                                                                                                                       |
| [accountsUpdateSample.js][accountsupdatesample]                                                   | updates a Maps Account. Only a subset of the parameters may be updated after creation, such as Sku, Tags, Properties. x-ms-original-file: 2026-12-01/UpdateAccount.json                                                                                                                                                                                                                                                                                                                       |
| [mapsListOperationsSample.js][mapslistoperationssample]                                           | list operations available for the Maps Resource Provider x-ms-original-file: 2026-12-01/GetOperations.json                                                                                                                                                                                                                                                                                                                                                                                    |
| [operationStatusGetSample.js][operationstatusgetsample]                                           | get the status of a long running azure asynchronous operation. x-ms-original-file: 2026-12-01/GetOperationStatus.json                                                                                                                                                                                                                                                                                                                                                                         |
| [privateEndpointConnectionsCreateSample.js][privateendpointconnectionscreatesample]               | create or update the state of specified private endpoint connection associated with the Maps account. x-ms-original-file: 2026-12-01/PrivateEndpointConnections_Update.json                                                                                                                                                                                                                                                                                                                   |
| [privateEndpointConnectionsDeleteSample.js][privateendpointconnectionsdeletesample]               | deletes the specified private endpoint connection associated with the Maps Account. x-ms-original-file: 2026-12-01/PrivateEndpointConnections_Delete.json                                                                                                                                                                                                                                                                                                                                     |
| [privateEndpointConnectionsGetSample.js][privateendpointconnectionsgetsample]                     | gets the specified private endpoint connection associated with the Maps Account. x-ms-original-file: 2026-12-01/PrivateEndpointConnections_Get.json                                                                                                                                                                                                                                                                                                                                           |
| [privateEndpointConnectionsListByAccountSample.js][privateendpointconnectionslistbyaccountsample] | get a private endpoint connections on the Maps Account. x-ms-original-file: 2026-12-01/PrivateEndpointConnections_ListByAccount.json                                                                                                                                                                                                                                                                                                                                                          |
| [privateLinkResourcesGetSample.js][privatelinkresourcesgetsample]                                 | gets a private link resource by name which can be used for the Maps Account. x-ms-original-file: 2026-12-01/PrivateLinkResources_Get.json                                                                                                                                                                                                                                                                                                                                                     |
| [privateLinkResourcesListByAccountSample.js][privatelinkresourceslistbyaccountsample]             | gets the private link resources that are available to be used for the Maps Account. x-ms-original-file: 2026-12-01/PrivateLinkResources_List.json                                                                                                                                                                                                                                                                                                                                             |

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
node accountsCreateOrUpdateSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node accountsCreateOrUpdateSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[accountscreateorupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/accountsCreateOrUpdateSample.js
[accountsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/accountsDeleteSample.js
[accountsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/accountsGetSample.js
[accountslistbyresourcegroupsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/accountsListByResourceGroupSample.js
[accountslistbysubscriptionsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/accountsListBySubscriptionSample.js
[accountslistkeyssample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/accountsListKeysSample.js
[accountslistsassample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/accountsListSasSample.js
[accountsregeneratekeyssample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/accountsRegenerateKeysSample.js
[accountsupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/accountsUpdateSample.js
[mapslistoperationssample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/mapsListOperationsSample.js
[operationstatusgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/operationStatusGetSample.js
[privateendpointconnectionscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/privateEndpointConnectionsCreateSample.js
[privateendpointconnectionsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/privateEndpointConnectionsDeleteSample.js
[privateendpointconnectionsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/privateEndpointConnectionsGetSample.js
[privateendpointconnectionslistbyaccountsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/privateEndpointConnectionsListByAccountSample.js
[privatelinkresourcesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/privateLinkResourcesGetSample.js
[privatelinkresourceslistbyaccountsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/maps/arm-maps/samples/v4/javascript/privateLinkResourcesListByAccountSample.js
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-maps
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/maps/arm-maps/README.md
