# @azure/arm-migratewaves client library samples for TypeScript (Beta)

These sample programs show how to use the TypeScript client libraries for @azure/arm-migratewaves in some common scenarios.

| **File Name**                                                                               | **Description**                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [migrateProjectsCreateWavesFromPlanSample.ts][migrateprojectscreatewavesfromplansample]     | create waves from a previously generated wave plan based on assessment data and selected wave names. x-ms-original-file: 2026-08-01-preview/MigrateProjects_CreateWavesFromPlan_MaximumSet_Gen.json                                                     |
| [migrateProjectsFetchSasUriSample.ts][migrateprojectsfetchsasurisample]                     | mint a write-only SAS URI for customer CSV uploads, later consumed by importWavePlan. x-ms-original-file: 2026-08-01-preview/MigrateProjects_FetchSasUri_MaximumSet_Gen.json                                                                            |
| [migrateProjectsGenerateWavePlanSample.ts][migrateprojectsgeneratewaveplansample]           | a long-running resource action. x-ms-original-file: 2026-08-01-preview/MigrateProjects_GenerateWavePlan_MaximumSet_Gen.json                                                                                                                             |
| [migrateProjectsGetWavePlansSample.ts][migrateprojectsgetwaveplanssample]                   | list wave plans previously generated for a given assessment, optionally scoped to a migration path. x-ms-original-file: 2026-08-01-preview/MigrateProjects_GetWavePlans_MaximumSet_Gen.json                                                             |
| [migrateProjectsImportWavePlanSample.ts][migrateprojectsimportwaveplansample]               | ingest a customer-uploaded wave-plan CSV and produce the updated wave-plan artifacts. Long-running operation. x-ms-original-file: 2026-08-01-preview/MigrateProjects_ImportWavePlan_MaximumSet_Gen.json                                                 |
| [migrateProjectsRefreshEntitiesSample.ts][migrateprojectsrefreshentitiessample]             | refresh execution status for migration entities and groups within a migrate project. This operation triggers status updates from partner migration services. x-ms-original-file: 2026-08-01-preview/MigrateProjects_RefreshEntities_MaximumSet_Gen.json |
| [migrationEntitiesCreateSample.ts][migrationentitiescreatesample]                           | create a MigrationEntity x-ms-original-file: 2026-08-01-preview/MigrationEntities_Create_MaximumSet_Gen.json                                                                                                                                            |
| [migrationEntitiesDeleteSample.ts][migrationentitiesdeletesample]                           | delete a MigrationEntity x-ms-original-file: 2026-08-01-preview/MigrationEntities_Delete_MaximumSet_Gen.json                                                                                                                                            |
| [migrationEntitiesGetSample.ts][migrationentitiesgetsample]                                 | get a MigrationEntity x-ms-original-file: 2026-08-01-preview/MigrationEntities_Get_MaximumSet_Gen.json                                                                                                                                                  |
| [migrationEntitiesListByParentSample.ts][migrationentitieslistbyparentsample]               | list MigrationEntity resources by MigrateProject x-ms-original-file: 2026-08-01-preview/MigrationEntities_ListByParent_MaximumSet_Gen.json                                                                                                              |
| [migrationEntitiesUpdateSample.ts][migrationentitiesupdatesample]                           | updates a migration entity. x-ms-original-file: 2026-08-01-preview/MigrationEntities_Update_MaximumSet_Gen.json                                                                                                                                         |
| [migrationEntityGroupsCreateSample.ts][migrationentitygroupscreatesample]                   | create a MigrationEntityGroup x-ms-original-file: 2026-08-01-preview/MigrationEntityGroups_Create_MaximumSet_Gen.json                                                                                                                                   |
| [migrationEntityGroupsDeleteSample.ts][migrationentitygroupsdeletesample]                   | delete a MigrationEntityGroup x-ms-original-file: 2026-08-01-preview/MigrationEntityGroups_Delete_MaximumSet_Gen.json                                                                                                                                   |
| [migrationEntityGroupsGetSample.ts][migrationentitygroupsgetsample]                         | get a MigrationEntityGroup x-ms-original-file: 2026-08-01-preview/MigrationEntityGroups_Get_MaximumSet_Gen.json                                                                                                                                         |
| [migrationEntityGroupsListByParentSample.ts][migrationentitygroupslistbyparentsample]       | list MigrationEntityGroup resources by MigrateProject x-ms-original-file: 2026-08-01-preview/MigrationEntityGroups_ListByParent_MaximumSet_Gen.json                                                                                                     |
| [operationsListSample.ts][operationslistsample]                                             | list the operations for the provider x-ms-original-file: 2026-08-01-preview/Operations_List_MaximumSet_Gen.json                                                                                                                                         |
| [runbookExecutionsGenerateDownloadUrlSample.ts][runbookexecutionsgeneratedownloadurlsample] | generates a download URL for runbook execution artifact content. x-ms-original-file: 2026-08-01-preview/RunbookExecutions_GenerateDownloadUrl_MaximumSet_Gen.json                                                                                       |
| [runbookExecutionsGenerateUploadUrlSample.ts][runbookexecutionsgenerateuploadurlsample]     | generates an upload URL for runbook execution artifact content. x-ms-original-file: 2026-08-01-preview/RunbookExecutions_GenerateUploadUrl_MaximumSet_Gen.json                                                                                          |
| [runbookExecutionsGetSample.ts][runbookexecutionsgetsample]                                 | gets a runbook execution. x-ms-original-file: 2026-08-01-preview/RunbookExecutions_Get_MaximumSet_Gen.json                                                                                                                                              |
| [runbookExecutionsListByParentSample.ts][runbookexecutionslistbyparentsample]               | lists executions of a runbook. x-ms-original-file: 2026-08-01-preview/RunbookExecutions_ListByParent_MaximumSet_Gen.json                                                                                                                                |
| [runbookExecutionsPerformActionSample.ts][runbookexecutionsperformactionsample]             | performs an action on the runbook execution. x-ms-original-file: 2026-08-01-preview/RunbookExecutions_PerformAction_MaximumSet_Gen.json                                                                                                                 |
| [runbookExecutionsProvideApprovalSample.ts][runbookexecutionsprovideapprovalsample]         | provides an approval decision for a step in the runbook execution. x-ms-original-file: 2026-08-01-preview/RunbookExecutions_ProvideApproval_MaximumSet_Gen.json                                                                                         |
| [runbookExecutionsUpdateSample.ts][runbookexecutionsupdatesample]                           | updates a runbook execution. x-ms-original-file: 2026-08-01-preview/RunbookExecutions_Update_MaximumSet_Gen.json                                                                                                                                        |
| [runbookExecutionsUpdateStepStatusSample.ts][runbookexecutionsupdatestepstatussample]       | updates the status of a step in the runbook execution. x-ms-original-file: 2026-08-01-preview/RunbookExecutions_UpdateStepStatus_MaximumSet_Gen.json                                                                                                    |
| [runbooksAddStepSample.ts][runbooksaddstepsample]                                           | adds a step to the runbook. x-ms-original-file: 2026-08-01-preview/Runbooks_AddStep_MaximumSet_Gen.json                                                                                                                                                 |
| [runbooksCreateSample.ts][runbookscreatesample]                                             | creates or updates a runbook. x-ms-original-file: 2026-08-01-preview/Runbooks_Create_MaximumSet_Gen.json                                                                                                                                                |
| [runbooksDeleteSample.ts][runbooksdeletesample]                                             | deletes a runbook. x-ms-original-file: 2026-08-01-preview/Runbooks_Delete_MaximumSet_Gen.json                                                                                                                                                           |
| [runbooksDeleteStepSample.ts][runbooksdeletestepsample]                                     | deletes a step from the runbook. x-ms-original-file: 2026-08-01-preview/Runbooks_DeleteStep_MaximumSet_Gen.json                                                                                                                                         |
| [runbooksExecuteSample.ts][runbooksexecutesample]                                           | starts an execution of the runbook. x-ms-original-file: 2026-08-01-preview/Runbooks_Execute_MaximumSet_Gen.json                                                                                                                                         |
| [runbooksGenerateDownloadUrlSample.ts][runbooksgeneratedownloadurlsample]                   | generates a download URL for runbook artifact content. x-ms-original-file: 2026-08-01-preview/Runbooks_GenerateDownloadUrl_MaximumSet_Gen.json                                                                                                          |
| [runbooksGenerateUploadUrlSample.ts][runbooksgenerateuploadurlsample]                       | generates an upload URL for runbook artifact content. x-ms-original-file: 2026-08-01-preview/Runbooks_GenerateUploadUrl_MaximumSet_Gen.json                                                                                                             |
| [runbooksGetSample.ts][runbooksgetsample]                                                   | gets a runbook. x-ms-original-file: 2026-08-01-preview/Runbooks_Get_MaximumSet_Gen.json                                                                                                                                                                 |
| [runbooksListByParentSample.ts][runbookslistbyparentsample]                                 | lists runbooks in a migrate project. x-ms-original-file: 2026-08-01-preview/Runbooks_ListByParent_MaximumSet_Gen.json                                                                                                                                   |
| [runbooksMergeWorkstreamsSample.ts][runbooksmergeworkstreamssample]                         | merges multiple runbook workstreams into one workstream. x-ms-original-file: 2026-08-01-preview/Runbooks_MergeWorkstreams_MaximumSet_Gen.json                                                                                                           |
| [runbooksRegenerateSample.ts][runbooksregeneratesample]                                     | regenerates the runbook from its current scope and configuration. x-ms-original-file: 2026-08-01-preview/Runbooks_Regenerate_MaximumSet_Gen.json                                                                                                        |
| [runbooksSplitWorkstreamSample.ts][runbookssplitworkstreamsample]                           | splits selected steps into a new runbook workstream. x-ms-original-file: 2026-08-01-preview/Runbooks_SplitWorkstream_MaximumSet_Gen.json                                                                                                                |
| [runbooksUpdateStepSample.ts][runbooksupdatestepsample]                                     | updates a step in the runbook. x-ms-original-file: 2026-08-01-preview/Runbooks_UpdateStep_MaximumSet_Gen.json                                                                                                                                           |
| [runbooksValidateInputSample.ts][runbooksvalidateinputsample]                               | validates the runbook input and returns the validated runbook. x-ms-original-file: 2026-08-01-preview/Runbooks_ValidateInput_MaximumSet_Gen.json                                                                                                        |
| [tasksCreateSample.ts][taskscreatesample]                                                   | create a Task x-ms-original-file: 2026-08-01-preview/Tasks_Create_MaximumSet_Gen.json                                                                                                                                                                   |
| [tasksDeleteSample.ts][tasksdeletesample]                                                   | delete a Task x-ms-original-file: 2026-08-01-preview/Tasks_Delete_MaximumSet_Gen.json                                                                                                                                                                   |
| [tasksGetSample.ts][tasksgetsample]                                                         | get a Task x-ms-original-file: 2026-08-01-preview/Tasks_Get_MaximumSet_Gen.json                                                                                                                                                                         |
| [tasksGetSummarySample.ts][tasksgetsummarysample]                                           | retrieves task summary across all tasks in the project. x-ms-original-file: 2026-08-01-preview/Tasks_GetSummary_MaximumSet_Gen.json                                                                                                                     |
| [tasksListByParentSample.ts][taskslistbyparentsample]                                       | list Task resources by MigrateProject x-ms-original-file: 2026-08-01-preview/Tasks_ListByParent_MaximumSet_Gen.json                                                                                                                                     |
| [wavesCreateSample.ts][wavescreatesample]                                                   | create a Wave x-ms-original-file: 2026-08-01-preview/Waves_Create_MaximumSet_Gen.json                                                                                                                                                                   |
| [wavesDeleteSample.ts][wavesdeletesample]                                                   | delete a Wave x-ms-original-file: 2026-08-01-preview/Waves_Delete_MaximumSet_Gen.json                                                                                                                                                                   |
| [wavesGetSample.ts][wavesgetsample]                                                         | get a Wave x-ms-original-file: 2026-08-01-preview/Waves_Get_MaximumSet_Gen.json                                                                                                                                                                         |
| [wavesListByParentSample.ts][waveslistbyparentsample]                                       | list Wave resources by MigrateProject x-ms-original-file: 2026-08-01-preview/Waves_ListByParent_MaximumSet_Gen.json                                                                                                                                     |
| [wavesRefreshSample.ts][wavesrefreshsample]                                                 | refresh operation to update wave x-ms-original-file: 2026-08-01-preview/Waves_Refresh_MaximumSet_Gen.json                                                                                                                                               |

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
node dist/migrateProjectsCreateWavesFromPlanSample.js
```

Alternatively, run a single sample with the required environment variables set (setting up the `.env` file is not required if you do this), for example (cross-platform):

```bash
node dist/migrateProjectsCreateWavesFromPlanSample.js
```

## Next Steps

Take a look at our [API Documentation][apiref] for more information about the APIs that are available in the clients.

[migrateprojectscreatewavesfromplansample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrateProjectsCreateWavesFromPlanSample.ts
[migrateprojectsfetchsasurisample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrateProjectsFetchSasUriSample.ts
[migrateprojectsgeneratewaveplansample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrateProjectsGenerateWavePlanSample.ts
[migrateprojectsgetwaveplanssample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrateProjectsGetWavePlansSample.ts
[migrateprojectsimportwaveplansample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrateProjectsImportWavePlanSample.ts
[migrateprojectsrefreshentitiessample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrateProjectsRefreshEntitiesSample.ts
[migrationentitiescreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrationEntitiesCreateSample.ts
[migrationentitiesdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrationEntitiesDeleteSample.ts
[migrationentitiesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrationEntitiesGetSample.ts
[migrationentitieslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrationEntitiesListByParentSample.ts
[migrationentitiesupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrationEntitiesUpdateSample.ts
[migrationentitygroupscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrationEntityGroupsCreateSample.ts
[migrationentitygroupsdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrationEntityGroupsDeleteSample.ts
[migrationentitygroupsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrationEntityGroupsGetSample.ts
[migrationentitygroupslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/migrationEntityGroupsListByParentSample.ts
[operationslistsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/operationsListSample.ts
[runbookexecutionsgeneratedownloadurlsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbookExecutionsGenerateDownloadUrlSample.ts
[runbookexecutionsgenerateuploadurlsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbookExecutionsGenerateUploadUrlSample.ts
[runbookexecutionsgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbookExecutionsGetSample.ts
[runbookexecutionslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbookExecutionsListByParentSample.ts
[runbookexecutionsperformactionsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbookExecutionsPerformActionSample.ts
[runbookexecutionsprovideapprovalsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbookExecutionsProvideApprovalSample.ts
[runbookexecutionsupdatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbookExecutionsUpdateSample.ts
[runbookexecutionsupdatestepstatussample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbookExecutionsUpdateStepStatusSample.ts
[runbooksaddstepsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbooksAddStepSample.ts
[runbookscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbooksCreateSample.ts
[runbooksdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbooksDeleteSample.ts
[runbooksdeletestepsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbooksDeleteStepSample.ts
[runbooksexecutesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbooksExecuteSample.ts
[runbooksgeneratedownloadurlsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbooksGenerateDownloadUrlSample.ts
[runbooksgenerateuploadurlsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbooksGenerateUploadUrlSample.ts
[runbooksgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbooksGetSample.ts
[runbookslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbooksListByParentSample.ts
[runbooksmergeworkstreamssample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbooksMergeWorkstreamsSample.ts
[runbooksregeneratesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbooksRegenerateSample.ts
[runbookssplitworkstreamsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbooksSplitWorkstreamSample.ts
[runbooksupdatestepsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbooksUpdateStepSample.ts
[runbooksvalidateinputsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/runbooksValidateInputSample.ts
[taskscreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/tasksCreateSample.ts
[tasksdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/tasksDeleteSample.ts
[tasksgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/tasksGetSample.ts
[tasksgetsummarysample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/tasksGetSummarySample.ts
[taskslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/tasksListByParentSample.ts
[wavescreatesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/wavesCreateSample.ts
[wavesdeletesample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/wavesDeleteSample.ts
[wavesgetsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/wavesGetSample.ts
[waveslistbyparentsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/wavesListByParentSample.ts
[wavesrefreshsample]: https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/migrate/arm-migratewaves/samples/v1-beta/typescript/src/wavesRefreshSample.ts
[apiref]: https://learn.microsoft.com/javascript/api/@azure/arm-migratewaves?view=azure-node-preview
[freesub]: https://azure.microsoft.com/free/
[package]: https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/migrate/arm-migratewaves/README.md
[typescript]: https://www.typescriptlang.org/docs/home.html
