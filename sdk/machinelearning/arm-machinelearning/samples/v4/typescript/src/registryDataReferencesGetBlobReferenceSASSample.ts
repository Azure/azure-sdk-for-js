// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureMachineLearningServicesManagementClient } from "@azure/arm-machinelearning";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get blob reference SAS Uri.
 *
 * @summary get blob reference SAS Uri.
 * x-ms-original-file: 2026-11-01/DataReference/getBlobReferenceSAS.json
 */
async function getBlobReferenceSASDataReference(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new AzureMachineLearningServicesManagementClient(credential, subscriptionId);
  const result = await client.registryDataReferences.getBlobReferenceSAS(
    "test-rg",
    "registryName",
    "sample-data-reference",
    "1",
    {
      assetId: "azureml://registries/registryName/data/sample-data/versions/1",
      blobUri: "https://examplestorage.blob.core.windows.net/datasets/sample.csv",
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getBlobReferenceSASDataReference();
}

main().catch(console.error);
