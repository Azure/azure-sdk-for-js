# @azure/arm-guestconfigurationinventory client library samples for JavaScript (Beta)

These sample programs show how to use the JavaScript client libraries for @azure/arm-guestconfigurationinventory in some common scenarios.

| **File Name**                                                       | **Description**                                                                                                                 |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| [arcApplicationsGetSample.js][arcapplicationsgetsample]             | get a specific application inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcApplication.json     |
| [arcApplicationsListSample.js][arcapplicationslistsample]           | list all application inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcApplications.json        |
| [arcCertificatesGetSample.js][arccertificatesgetsample]             | get a specific certificate inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcCertificate.json     |
| [arcCertificatesListSample.js][arccertificateslistsample]           | list all certificate inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcCertificates.json        |
| [arcDeviceInfosGetSample.js][arcdeviceinfosgetsample]               | get a specific device info inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcDeviceInfo.json      |
| [arcDeviceInfosListSample.js][arcdeviceinfoslistsample]             | list all device info inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcDeviceInfos.json         |
| [arcFirmwareResourcesGetSample.js][arcfirmwareresourcesgetsample]   | get a specific firmware inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcFirmwareResource.json   |
| [arcFirmwareResourcesListSample.js][arcfirmwareresourceslistsample] | list all firmware inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcFirmwareResources.json      |
| [arcGroupsGetSample.js][arcgroupsgetsample]                         | get a specific group inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcGroup.json                 |
| [arcGroupsListSample.js][arcgroupslistsample]                       | list all group inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcGroups.json                    |
| [arcServicesGetSample.js][arcservicesgetsample]                     | get a specific service inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcService.json             |
| [arcServicesListSample.js][arcserviceslistsample]                   | list all service inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcServices.json                |
| [arcUsersGetSample.js][arcusersgetsample]                           | get a specific user account inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcUser.json           |
| [arcUsersListSample.js][arcuserslistsample]                         | list all user account inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcUsers.json              |
| [arcWindowsRolesGetSample.js][arcwindowsrolesgetsample]             | get a specific windows role inventory item for an Arc machine. x-ms-original-file: 2026-03-19-preview/getArcWindowsRole.json    |
| [arcWindowsRolesListSample.js][arcwindowsroleslistsample]           | list all windows role inventory items for an Arc machine. x-ms-original-file: 2026-03-19-preview/listArcWindowsRoles.json       |
| [operationsListSample.js][operationslistsample]                     | list the operations for the provider x-ms-original-file: 2026-03-19-preview/listOperations.json                                 |
| [vmApplicationsGetSample.js][vmapplicationsgetsample]               | get a specific application inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmApplication.json   |
| [vmApplicationsListSample.js][vmapplicationslistsample]             | list all application inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmApplications.json      |
| [vmCertificatesGetSample.js][vmcertificatesgetsample]               | get a specific certificate inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmCertificate.json   |
| [vmCertificatesListSample.js][vmcertificateslistsample]             | list all certificate inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmCertificates.json      |
| [vmDeviceInfosGetSample.js][vmdeviceinfosgetsample]                 | get a specific device info inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmDeviceInfo.json    |
| [vmDeviceInfosListSample.js][vmdeviceinfoslistsample]               | list all device info inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmDeviceInfos.json       |
| [vmFirmwareResourcesGetSample.js][vmfirmwareresourcesgetsample]     | get a specific firmware inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmFirmwareResource.json |
| [vmFirmwareResourcesListSample.js][vmfirmwareresourceslistsample]   | list all firmware inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmFirmwareResources.json    |
| [vmGroupsGetSample.js][vmgroupsgetsample]                           | get a specific group inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmGroup.json               |
| [vmGroupsListSample.js][vmgroupslistsample]                         | list all group inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmGroups.json                  |
| [vmServicesGetSample.js][vmservicesgetsample]                       | get a specific service inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmService.json           |
| [vmServicesListSample.js][vmserviceslistsample]                     | list all service inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmServices.json              |
| [vmUsersGetSample.js][vmusersgetsample]                             | get a specific user account inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmUser.json         |
| [vmUsersListSample.js][vmuserslistsample]                           | list all user account inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmUsers.json            |
| [vmWindowsRolesGetSample.js][vmwindowsrolesgetsample]               | get a specific windows role inventory item for a virtual machine. x-ms-original-file: 2026-03-19-preview/getVmWindowsRole.json  |
| [vmWindowsRolesListSample.js][vmwindowsroleslistsample]             | list all windows role inventory items for a virtual machine. x-ms-original-file: 2026-03-19-preview/listVmWindowsRoles.json     |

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
node arcApplicationsGetSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node arcApplicationsGetSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[arcapplicationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcApplicationsGetSample.js
[arcapplicationslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcApplicationsListSample.js
[arccertificatesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcCertificatesGetSample.js
[arccertificateslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcCertificatesListSample.js
[arcdeviceinfosgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcDeviceInfosGetSample.js
[arcdeviceinfoslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcDeviceInfosListSample.js
[arcfirmwareresourcesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcFirmwareResourcesGetSample.js
[arcfirmwareresourceslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcFirmwareResourcesListSample.js
[arcgroupsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcGroupsGetSample.js
[arcgroupslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcGroupsListSample.js
[arcservicesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcServicesGetSample.js
[arcserviceslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcServicesListSample.js
[arcusersgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcUsersGetSample.js
[arcuserslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcUsersListSample.js
[arcwindowsrolesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcWindowsRolesGetSample.js
[arcwindowsroleslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/arcWindowsRolesListSample.js
[operationslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/operationsListSample.js
[vmapplicationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmApplicationsGetSample.js
[vmapplicationslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmApplicationsListSample.js
[vmcertificatesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmCertificatesGetSample.js
[vmcertificateslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmCertificatesListSample.js
[vmdeviceinfosgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmDeviceInfosGetSample.js
[vmdeviceinfoslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmDeviceInfosListSample.js
[vmfirmwareresourcesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmFirmwareResourcesGetSample.js
[vmfirmwareresourceslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmFirmwareResourcesListSample.js
[vmgroupsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmGroupsGetSample.js
[vmgroupslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmGroupsListSample.js
[vmservicesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmServicesGetSample.js
[vmserviceslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmServicesListSample.js
[vmusersgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmUsersGetSample.js
[vmuserslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmUsersListSample.js
[vmwindowsrolesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmWindowsRolesGetSample.js
[vmwindowsroleslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/guestconfiguration/arm-guestconfigurationinventory/samples/v1-beta/javascript/vmWindowsRolesListSample.js
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-guestconfigurationinventory?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/guestconfiguration/arm-guestconfigurationinventory/README.md
