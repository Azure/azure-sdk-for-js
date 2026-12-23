# @azure/arm-migratecollectors client library samples for TypeScript (Beta)

These sample programs show how to use the TypeScript client libraries for @azure/arm-migratecollectors in some common scenarios.

| **File Name**                                                                                       | **Description**                                                                                                                                             |
| --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [hypervCollectorsOperationsCreateSample.ts][hypervcollectorsoperationscreatesample]                 | create a HypervCollector x-ms-original-file: 2024-03-03-preview/HypervCollectorsOperations_Create_MaximumSet_Gen.json                                       |
| [hypervCollectorsOperationsDeleteSample.ts][hypervcollectorsoperationsdeletesample]                 | delete a HypervCollector x-ms-original-file: 2024-03-03-preview/HypervCollectorsOperations_Delete_MaximumSet_Gen.json                                       |
| [hypervCollectorsOperationsGetSample.ts][hypervcollectorsoperationsgetsample]                       | get a HypervCollector x-ms-original-file: 2024-03-03-preview/HypervCollectorsOperations_Get_MaximumSet_Gen.json                                             |
| [hypervCollectorsOperationsListByParentSample.ts][hypervcollectorsoperationslistbyparentsample]     | list HypervCollector resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/HypervCollectorsOperations_ListByParent_MaximumSet_Gen.json      |
| [importCollectorsOperationsCreateSample.ts][importcollectorsoperationscreatesample]                 | create a ImportCollector x-ms-original-file: 2024-03-03-preview/ImportCollectorsOperations_Create_MaximumSet_Gen.json                                       |
| [importCollectorsOperationsDeleteSample.ts][importcollectorsoperationsdeletesample]                 | delete a ImportCollector x-ms-original-file: 2024-03-03-preview/ImportCollectorsOperations_Delete_MaximumSet_Gen.json                                       |
| [importCollectorsOperationsGetSample.ts][importcollectorsoperationsgetsample]                       | get a ImportCollector x-ms-original-file: 2024-03-03-preview/ImportCollectorsOperations_Get_MaximumSet_Gen.json                                             |
| [importCollectorsOperationsListByParentSample.ts][importcollectorsoperationslistbyparentsample]     | list ImportCollector resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/ImportCollectorsOperations_ListByParent_MaximumSet_Gen.json      |
| [importSqlCollectorOperationsCreateSample.ts][importsqlcollectoroperationscreatesample]             | create a ImportSqlCollector x-ms-original-file: 2024-03-03-preview/ImportSqlCollectorOperations_Create_MaximumSet_Gen.json                                  |
| [importSqlCollectorOperationsDeleteSample.ts][importsqlcollectoroperationsdeletesample]             | delete a ImportSqlCollector x-ms-original-file: 2024-03-03-preview/ImportSqlCollectorOperations_Delete_MaximumSet_Gen.json                                  |
| [importSqlCollectorOperationsGetSample.ts][importsqlcollectoroperationsgetsample]                   | get a ImportSqlCollector x-ms-original-file: 2024-03-03-preview/ImportSqlCollectorOperations_Get_MaximumSet_Gen.json                                        |
| [importSqlCollectorOperationsListByParentSample.ts][importsqlcollectoroperationslistbyparentsample] | list ImportSqlCollector resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/ImportSqlCollectorOperations_ListByParent_MaximumSet_Gen.json |
| [serverCollectorsOperationsCreateSample.ts][servercollectorsoperationscreatesample]                 | create a ServerCollector x-ms-original-file: 2024-03-03-preview/ServerCollectorsOperations_Create_MaximumSet_Gen.json                                       |
| [serverCollectorsOperationsDeleteSample.ts][servercollectorsoperationsdeletesample]                 | delete a ServerCollector x-ms-original-file: 2024-03-03-preview/ServerCollectorsOperations_Delete_MaximumSet_Gen.json                                       |
| [serverCollectorsOperationsGetSample.ts][servercollectorsoperationsgetsample]                       | get a ServerCollector x-ms-original-file: 2024-03-03-preview/ServerCollectorsOperations_Get_MaximumSet_Gen.json                                             |
| [serverCollectorsOperationsListByParentSample.ts][servercollectorsoperationslistbyparentsample]     | list ServerCollector resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/ServerCollectorsOperations_ListByParent_MaximumSet_Gen.json      |
| [sqlCollectorOperationsCreateSample.ts][sqlcollectoroperationscreatesample]                         | create a SqlCollector x-ms-original-file: 2024-03-03-preview/SqlCollectorOperations_Create_MaximumSet_Gen.json                                              |
| [sqlCollectorOperationsDeleteSample.ts][sqlcollectoroperationsdeletesample]                         | delete a SqlCollector x-ms-original-file: 2024-03-03-preview/SqlCollectorOperations_Delete_MaximumSet_Gen.json                                              |
| [sqlCollectorOperationsGetSample.ts][sqlcollectoroperationsgetsample]                               | get a SqlCollector x-ms-original-file: 2024-03-03-preview/SqlCollectorOperations_Get_MaximumSet_Gen.json                                                    |
| [sqlCollectorOperationsListByParentSample.ts][sqlcollectoroperationslistbyparentsample]             | list SqlCollector resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/SqlCollectorOperations_ListByParent_MaximumSet_Gen.json             |
| [vmwareCollectorsOperationsCreateSample.ts][vmwarecollectorsoperationscreatesample]                 | create a VmwareCollector x-ms-original-file: 2024-03-03-preview/VmwareCollectorsOperations_Create_MaximumSet_Gen.json                                       |
| [vmwareCollectorsOperationsDeleteSample.ts][vmwarecollectorsoperationsdeletesample]                 | delete a VmwareCollector x-ms-original-file: 2024-03-03-preview/VmwareCollectorsOperations_Delete_MaximumSet_Gen.json                                       |
| [vmwareCollectorsOperationsGetSample.ts][vmwarecollectorsoperationsgetsample]                       | get a VmwareCollector x-ms-original-file: 2024-03-03-preview/VmwareCollectorsOperations_Get_MaximumSet_Gen.json                                             |
| [vmwareCollectorsOperationsListByParentSample.ts][vmwarecollectorsoperationslistbyparentsample]     | list VmwareCollector resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/VmwareCollectorsOperations_ListByParent_MaximumSet_Gen.json      |
| [webAppCollectorOperationsCreateSample.ts][webappcollectoroperationscreatesample]                   | create a WebAppCollector x-ms-original-file: 2024-03-03-preview/WebAppCollectorOperations_Create_MaximumSet_Gen.json                                        |
| [webAppCollectorOperationsDeleteSample.ts][webappcollectoroperationsdeletesample]                   | delete a WebAppCollector x-ms-original-file: 2024-03-03-preview/WebAppCollectorOperations_Delete_MaximumSet_Gen.json                                        |
| [webAppCollectorOperationsGetSample.ts][webappcollectoroperationsgetsample]                         | get a WebAppCollector x-ms-original-file: 2024-03-03-preview/WebAppCollectorOperations_Get_MaximumSet_Gen.json                                              |
| [webAppCollectorOperationsListByParentSample.ts][webappcollectoroperationslistbyparentsample]       | list WebAppCollector resources by AssessmentProject x-ms-original-file: 2024-03-03-preview/WebAppCollectorOperations_ListByParent_MaximumSet_Gen.json       |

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
node dist/hypervCollectorsOperationsCreateSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node dist/hypervCollectorsOperationsCreateSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[hypervcollectorsoperationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/hypervCollectorsOperationsCreateSample.ts
[hypervcollectorsoperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/hypervCollectorsOperationsDeleteSample.ts
[hypervcollectorsoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/hypervCollectorsOperationsGetSample.ts
[hypervcollectorsoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/hypervCollectorsOperationsListByParentSample.ts
[importcollectorsoperationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/importCollectorsOperationsCreateSample.ts
[importcollectorsoperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/importCollectorsOperationsDeleteSample.ts
[importcollectorsoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/importCollectorsOperationsGetSample.ts
[importcollectorsoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/importCollectorsOperationsListByParentSample.ts
[importsqlcollectoroperationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/importSqlCollectorOperationsCreateSample.ts
[importsqlcollectoroperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/importSqlCollectorOperationsDeleteSample.ts
[importsqlcollectoroperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/importSqlCollectorOperationsGetSample.ts
[importsqlcollectoroperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/importSqlCollectorOperationsListByParentSample.ts
[servercollectorsoperationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/serverCollectorsOperationsCreateSample.ts
[servercollectorsoperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/serverCollectorsOperationsDeleteSample.ts
[servercollectorsoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/serverCollectorsOperationsGetSample.ts
[servercollectorsoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/serverCollectorsOperationsListByParentSample.ts
[sqlcollectoroperationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/sqlCollectorOperationsCreateSample.ts
[sqlcollectoroperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/sqlCollectorOperationsDeleteSample.ts
[sqlcollectoroperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/sqlCollectorOperationsGetSample.ts
[sqlcollectoroperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/sqlCollectorOperationsListByParentSample.ts
[vmwarecollectorsoperationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/vmwareCollectorsOperationsCreateSample.ts
[vmwarecollectorsoperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/vmwareCollectorsOperationsDeleteSample.ts
[vmwarecollectorsoperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/vmwareCollectorsOperationsGetSample.ts
[vmwarecollectorsoperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/vmwareCollectorsOperationsListByParentSample.ts
[webappcollectoroperationscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/webAppCollectorOperationsCreateSample.ts
[webappcollectoroperationsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/webAppCollectorOperationsDeleteSample.ts
[webappcollectoroperationsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/webAppCollectorOperationsGetSample.ts
[webappcollectoroperationslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratecollectors/samples/v1-beta/typescript/src/webAppCollectorOperationsListByParentSample.ts
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-migratecollectors?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/migrate/arm-migratecollectors/README.md
[typescript]: https://www.typescriptlang.org/docs/home.html
