# @azure/arm-guestconfigurationinventory client library samples for TypeScript (Beta)

These sample programs show how to use the TypeScript client libraries for @azure/arm-guestconfigurationinventory in some common scenarios.

| **File Name**                                                       | **Description**                                                                                                                 |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| [arcApplicationsGetSample.ts][arcapplicationsgetsample]             | get a specific application inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcApplication.json     |
| [arcApplicationsListSample.ts][arcapplicationslistsample]           | list all application inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcApplications.json        |
| [arcCertificatesGetSample.ts][arccertificatesgetsample]             | get a specific certificate inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcCertificate.json     |
| [arcCertificatesListSample.ts][arccertificateslistsample]           | list all certificate inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcCertificates.json        |
| [arcDeviceInfosGetSample.ts][arcdeviceinfosgetsample]               | get a specific device info inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcDeviceInfo.json      |
| [arcDeviceInfosListSample.ts][arcdeviceinfoslistsample]             | list all device info inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcDeviceInfos.json         |
| [arcFirmwareResourcesGetSample.ts][arcfirmwareresourcesgetsample]   | get a specific firmware inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcFirmwareResource.json   |
| [arcFirmwareResourcesListSample.ts][arcfirmwareresourceslistsample] | list all firmware inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcFirmwareResources.json      |
| [arcGroupsGetSample.ts][arcgroupsgetsample]                         | get a specific group inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcGroup.json                 |
| [arcGroupsListSample.ts][arcgroupslistsample]                       | list all group inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcGroups.json                    |
| [arcServicesGetSample.ts][arcservicesgetsample]                     | get a specific service inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcService.json             |
| [arcServicesListSample.ts][arcserviceslistsample]                   | list all service inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcServices.json                |
| [arcUsersGetSample.ts][arcusersgetsample]                           | get a specific user account inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcUser.json           |
| [arcUsersListSample.ts][arcuserslistsample]                         | list all user account inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcUsers.json              |
| [arcWindowsRolesGetSample.ts][arcwindowsrolesgetsample]             | get a specific windows role inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcWindowsRole.json    |
| [arcWindowsRolesListSample.ts][arcwindowsroleslistsample]           | list all windows role inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcWindowsRoles.json       |
| [operationsListSample.ts][operationslistsample]                     | list the operations for the provider x-ms-original-file: 2026-03-19-preview/listOperations.json                                 |
| [vmApplicationsGetSample.ts][vmapplicationsgetsample]               | get a specific application inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmApplication.json   |
| [vmApplicationsListSample.ts][vmapplicationslistsample]             | list all application inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmApplications.json      |
| [vmCertificatesGetSample.ts][vmcertificatesgetsample]               | get a specific certificate inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmCertificate.json   |
| [vmCertificatesListSample.ts][vmcertificateslistsample]             | list all certificate inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmCertificates.json      |
| [vmDeviceInfosGetSample.ts][vmdeviceinfosgetsample]                 | get a specific device info inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmDeviceInfo.json    |
| [vmDeviceInfosListSample.ts][vmdeviceinfoslistsample]               | list all device info inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmDeviceInfos.json       |
| [vmFirmwareResourcesGetSample.ts][vmfirmwareresourcesgetsample]     | get a specific firmware inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmFirmwareResource.json |
| [vmFirmwareResourcesListSample.ts][vmfirmwareresourceslistsample]   | list all firmware inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmFirmwareResources.json    |
| [vmGroupsGetSample.ts][vmgroupsgetsample]                           | get a specific group inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmGroup.json               |
| [vmGroupsListSample.ts][vmgroupslistsample]                         | list all group inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmGroups.json                  |
| [vmServicesGetSample.ts][vmservicesgetsample]                       | get a specific service inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmService.json           |
| [vmServicesListSample.ts][vmserviceslistsample]                     | list all service inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmServices.json              |
| [vmUsersGetSample.ts][vmusersgetsample]                             | get a specific user account inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmUser.json         |
| [vmUsersListSample.ts][vmuserslistsample]                           | list all user account inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmUsers.json            |
| [vmWindowsRolesGetSample.ts][vmwindowsrolesgetsample]               | get a specific windows role inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmWindowsRole.json  |
| [vmWindowsRolesListSample.ts][vmwindowsroleslistsample]             | list all windows role inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmWindowsRoles.json     |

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
node dist/arcApplicationsGetSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node dist/arcApplicationsGetSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[arcapplicationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcApplicationsGetSample.ts
[arcapplicationslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcApplicationsListSample.ts
[arccertificatesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcCertificatesGetSample.ts
[arccertificateslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcCertificatesListSample.ts
[arcdeviceinfosgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcDeviceInfosGetSample.ts
[arcdeviceinfoslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcDeviceInfosListSample.ts
[arcfirmwareresourcesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcFirmwareResourcesGetSample.ts
[arcfirmwareresourceslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcFirmwareResourcesListSample.ts
[arcgroupsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcGroupsGetSample.ts
[arcgroupslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcGroupsListSample.ts
[arcservicesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcServicesGetSample.ts
[arcserviceslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcServicesListSample.ts
[arcusersgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcUsersGetSample.ts
[arcuserslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcUsersListSample.ts
[arcwindowsrolesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcWindowsRolesGetSample.ts
[arcwindowsroleslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/arcWindowsRolesListSample.ts
[operationslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/operationsListSample.ts
[vmapplicationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmApplicationsGetSample.ts
[vmapplicationslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmApplicationsListSample.ts
[vmcertificatesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmCertificatesGetSample.ts
[vmcertificateslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmCertificatesListSample.ts
[vmdeviceinfosgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmDeviceInfosGetSample.ts
[vmdeviceinfoslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmDeviceInfosListSample.ts
[vmfirmwareresourcesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmFirmwareResourcesGetSample.ts
[vmfirmwareresourceslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmFirmwareResourcesListSample.ts
[vmgroupsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmGroupsGetSample.ts
[vmgroupslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmGroupsListSample.ts
[vmservicesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmServicesGetSample.ts
[vmserviceslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmServicesListSample.ts
[vmusersgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmUsersGetSample.ts
[vmuserslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmUsersListSample.ts
[vmwindowsrolesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmWindowsRolesGetSample.ts
[vmwindowsroleslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/typescript/src/vmWindowsRolesListSample.ts
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-guestconfigurationinventory?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/guestconfiguration/arm-guestconfigurationinventory/README.md
[typescript]: https://www.typescriptlang.org/docs/home.html
