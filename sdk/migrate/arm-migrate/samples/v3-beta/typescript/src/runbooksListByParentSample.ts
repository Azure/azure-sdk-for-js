// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrate";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list Runbook resources by MigrateProject
 *
 * @summary list Runbook resources by MigrateProject
 * x-ms-original-file: 2026-08-01-preview/Runbooks_ListByParent_MaximumSet_Gen.json
 */
async function runbooksListByParentMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.runbooks.listByParent("rgwaves", "myProject")) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await runbooksListByParentMaximumSet();
}

main().catch(console.error);
