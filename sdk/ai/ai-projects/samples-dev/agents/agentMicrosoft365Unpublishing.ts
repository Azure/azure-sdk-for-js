// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/**
 * @summary Unpublish an existing Personal-scope Foundry agent from Microsoft 365 and Microsoft Teams.
 * @azsdk-weight 80
 */

import { AIProjectClient } from "@azure/ai-projects";
import { DefaultAzureCredential } from "@azure/identity";
import "dotenv/config";

export async function main(): Promise<void> {
  const endpoint = process.env["FOUNDRY_PROJECT_ENDPOINT"];
  const agentName = process.env["FOUNDRY_AGENT_NAME"];
  if (!endpoint || !agentName) {
    throw new Error(
      "Set FOUNDRY_PROJECT_ENDPOINT and FOUNDRY_AGENT_NAME before running this sample.",
    );
  }

  const project = new AIProjectClient(endpoint, new DefaultAzureCredential());
  // Tenant-scoped publications cannot be unpublished with this operation.
  console.log(`Unpublishing agent "${agentName}" from Microsoft 365...`);
  await project.agents.unpublishFromMicrosoft365(agentName);
  console.log("Agent unpublished.");
}

main().catch((err) => {
  console.error("The sample encountered an error:", err);
});
