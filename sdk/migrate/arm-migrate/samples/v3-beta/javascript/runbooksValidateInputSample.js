// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migrate");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to validate the input of a runbook.
 *
 * @summary validate the input of a runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_ValidateInput_MaximumSet_Gen.json
 */
async function runbooksValidateInputMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.runbooks.validateInput("rgwaves", "myProject", "runbook1");
  console.log(result);
}

async function main() {
  await runbooksValidateInputMaximumSet();
}

main().catch(console.error);
