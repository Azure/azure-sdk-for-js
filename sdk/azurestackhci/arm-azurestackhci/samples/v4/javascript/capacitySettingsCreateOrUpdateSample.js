// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { AzureStackHCIClient } = require("@azure/arm-azurestackhci");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to create or update the Capacity Settings singleton for a cluster. Only
 * `appliedPolicy` fields are client-settable; reported capacity and provisioning
 * state remain service-owned.
 *
 * @summary create or update the Capacity Settings singleton for a cluster. Only
 * `appliedPolicy` fields are client-settable; reported capacity and provisioning
 * state remain service-owned.
 * x-ms-original-file: 2027-01-01/CreateOrUpdateCapacitySettings.json
 */
async function createOrUpdateCapacitySettings() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "fd3c3665-1729-4b7b-9a38-238e83b0f98b";
  const client = new AzureStackHCIClient(credential, subscriptionId);
  const result = await client.capacitySettings.createOrUpdate("test-rg", "myCluster", "default", {
    properties: {
      appliedPolicy: {
        cpuOvercommitRatio: 1.5,
        failureDomainReservationCount: 1,
        reservedNodes: ["machine-2"],
        systemReservationRatio: 0.1,
      },
    },
  });
  console.log(result);
}

async function main() {
  await createOrUpdateCapacitySettings();
}

main().catch(console.error);
