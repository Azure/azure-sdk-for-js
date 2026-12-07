// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrate";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to merge workstreams of a runbook into a single workstream.
 *
 * @summary merge workstreams of a runbook into a single workstream.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_MergeWorkstreams_MaximumSet_Gen.json
 */
async function runbooksMergeWorkstreamsMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.runbooks.mergeWorkstreams("rgwaves", "myProject", "runbook1", {
    workstreamIds: ["workstreamIds-value"],
    displayName: "Display name",
  });
  console.log(result);
}

async function main(): Promise<void> {
  await runbooksMergeWorkstreamsMaximumSet();
}

main().catch(console.error);
