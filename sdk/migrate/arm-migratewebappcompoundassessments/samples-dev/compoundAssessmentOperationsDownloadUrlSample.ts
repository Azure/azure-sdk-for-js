// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratewebappcompoundassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to a long-running resource action.
 *
 * @summary a long-running resource action.
 * x-ms-original-file: 2024-03-03-preview/CompoundAssessmentOperations_DownloadUrl_MaximumSet_Gen.json
 */
async function compoundAssessmentOperationsDownloadUrl(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6898488D-BBF0-40FC-A5E3-3DF2C00C5F21";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.compoundAssessmentOperations.downloadUrl(
    "rgwebAppCompoundAssessments",
    "contosoProject",
    "assessmentName",
    {},
  );
  console.log(result);
}

async function main(): Promise<void> {
  await compoundAssessmentOperationsDownloadUrl();
}

main().catch(console.error);
