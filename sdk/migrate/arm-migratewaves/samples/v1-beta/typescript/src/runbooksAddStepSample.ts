// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateWavesManagementClient } from "@azure/arm-migratewaves";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to adds a step to the runbook.
 *
 * @summary adds a step to the runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_AddStep_MaximumSet_Gen.json
 */
async function runbooksAddStepMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.addStep("rgwaves", "project1", "runbook1", {
    stepRef: "common.approval",
    workstreamId: "workstream1",
    displayName: "Approve production migration",
    description: "Requires approval before production migration starts.",
    dependsOn: [
      {
        waitFor: "MappedEntities",
        stepId: "replicate-step",
        entityPairs: [{ dependentEntity: "entity1", waitsFor: "entity2" }],
      },
    ],
    entities: ["entity1"],
  });
  console.log(result);
}

/**
 * This sample demonstrates how to adds a step to the runbook.
 *
 * @summary adds a step to the runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_AddStep_ScriptAzureVM_Gen.json
 */
async function runbooksAddStepScriptAzureVM(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.addStep("rgwaves", "project1", "runbook1", {
    stepRef: "common.script",
    workstreamId: "workstream1",
    displayName: "Run post-migration checks",
    description: "Executes the post-migration validation script on each migrated Azure VM.",
    scriptName: "post-migration-checks",
    executionLocation: "AzureVM",
    executionScope: "PerEntity",
    entities: ["entity1"],
  });
  console.log(result);
}

/**
 * This sample demonstrates how to adds a step to the runbook.
 *
 * @summary adds a step to the runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_AddStep_ScriptHost_Gen.json
 */
async function runbooksAddStepScriptHost(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.addStep("rgwaves", "project1", "runbook1", {
    stepRef: "common.script",
    workstreamId: "workstream1",
    displayName: "Run orchestration script on host",
    description: "Executes a one-time orchestration script for the runbook on the host.",
    scriptName: "orchestrate-wave",
    executionLocation: "Host",
    executionScope: "Once",
  });
  console.log(result);
}

/**
 * This sample demonstrates how to adds a step to the runbook.
 *
 * @summary adds a step to the runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_AddStep_Script_Gen.json
 */
async function runbooksAddStepScript(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.addStep("rgwaves", "project1", "runbook1", {
    stepRef: "common.script",
    workstreamId: "workstream1",
    displayName: "Run pre-migration checks",
    description: "Executes the pre-migration validation script on each target server.",
    scriptName: "pre-migration-checks",
    executionLocation: "SourceVM",
    executionScope: "PerEntity",
    entities: ["entity1"],
    dependsOn: [
      {
        waitFor: "MappedEntities",
        stepId: "replicate-step",
        entityPairs: [
          {
            dependentEntity:
              "/subscriptions/F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD/resourceGroups/rgwaves/providers/Microsoft.Migrate/migrateProjects/project1/migrationEntities/entity1",
            waitsFor:
              "/subscriptions/F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD/resourceGroups/rgwaves/providers/Microsoft.Migrate/migrateProjects/project1/migrationEntities/entity2",
          },
        ],
      },
    ],
  });
  console.log(result);
}

async function main(): Promise<void> {
  await runbooksAddStepMaximumSet();
  await runbooksAddStepScriptAzureVM();
  await runbooksAddStepScriptHost();
  await runbooksAddStepScript();
}

main().catch(console.error);
