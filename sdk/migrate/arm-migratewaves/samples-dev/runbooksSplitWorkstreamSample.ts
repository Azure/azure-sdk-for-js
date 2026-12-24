// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateWavesManagementClient } from "@azure/arm-migratewaves";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to splits selected steps into a new runbook workstream.
 *
 * @summary splits selected steps into a new runbook workstream.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_SplitWorkstream_MaximumSet_Gen.json
 */
async function runbooksSplitWorkstreamMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.splitWorkstream("rgwaves", "project1", "runbook1", {
    sourceWorkstreamId: "workstream1",
    stepIds: ["replicate-step", "migrate-step"],
    displayName: "Database migration",
  });
  console.log(result);
}

async function main(): Promise<void> {
  await runbooksSplitWorkstreamMaximumSet();
}

main().catch(console.error);
