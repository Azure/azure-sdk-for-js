// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrate";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to split steps of a workstream into a new workstream.
 *
 * @summary split steps of a workstream into a new workstream.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_SplitWorkstream_MaximumSet_Gen.json
 */
async function runbooksSplitWorkstreamMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.runbooks.splitWorkstream("rgwaves", "myProject", "runbook1", {
    sourceWorkstreamId: "sourceWorkstreamId-value",
    stepIds: ["stepIds-value"],
    displayName: "Display name",
  });
  console.log(result);
}

async function main(): Promise<void> {
  await runbooksSplitWorkstreamMaximumSet();
}

main().catch(console.error);
