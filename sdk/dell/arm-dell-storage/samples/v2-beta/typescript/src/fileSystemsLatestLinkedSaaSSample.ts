// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StorageClient } from "@azure/arm-dell-storage";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to returns the latest SaaS linked to the Dell Storage Resource.
 *
 * @summary returns the latest SaaS linked to the Dell Storage Resource.
 * x-ms-original-file: 2026-03-01-preview/FileSystems_LatestLinkedSaaS_MaximumSet_Gen.json
 */
async function fileSystemsLatestLinkedSaaS(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4B6E265D-57CF-4A9D-8B35-3CC68ED9D208";
  const client = new StorageClient(credential, subscriptionId);
  const result = await client.fileSystems.latestLinkedSaaS("rgDell", "abcd");
  console.log(result);
}

/**
 * This sample demonstrates how to returns the latest SaaS linked to the Dell Storage Resource.
 *
 * @summary returns the latest SaaS linked to the Dell Storage Resource.
 * x-ms-original-file: 2026-03-01-preview/FileSystems_LatestLinkedSaaS_MinimumSet_Gen.json
 */
async function fileSystemsLatestLinkedSaaSMinimumSetGen(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4B6E265D-57CF-4A9D-8B35-3CC68ED9D208";
  const client = new StorageClient(credential, subscriptionId);
  const result = await client.fileSystems.latestLinkedSaaS("rgDell", "abcd");
  console.log(result);
}

async function main(): Promise<void> {
  await fileSystemsLatestLinkedSaaS();
  await fileSystemsLatestLinkedSaaSMinimumSetGen();
}

main().catch(console.error);
