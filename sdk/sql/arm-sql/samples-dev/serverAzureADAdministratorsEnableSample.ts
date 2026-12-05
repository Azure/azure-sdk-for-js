// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to enables the Azure Active Directory administrator on the server.
 *
 * @summary enables the Azure Active Directory administrator on the server.
 * x-ms-original-file: 2026-11-01-preview/AdministratorEnable.json
 */
async function enablesTheAzureActiveDirectoryAdministratorOnTheServer(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.serverAzureADAdministrators.enable(
    "sqlcrudtest-4799",
    "sqlcrudtest-6440",
    "ActiveDirectory",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await enablesTheAzureActiveDirectoryAdministratorOnTheServer();
}

main().catch(console.error);
