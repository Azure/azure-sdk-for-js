// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/**
 * @summary Inspect entity health, contributing signals, and bounded diagnosis evidence.
 * @azsdk-weight 2
 */

import { DefaultAzureCredential } from "@azure/identity";
import { DataPlaneClient } from "@azure/monitor-cloudhealth";
import "dotenv/config";

export async function main(): Promise<void> {
  const endpoint = process.env.CLOUD_HEALTH_ENDPOINT;
  const entityName = process.env.CLOUD_HEALTH_ENTITY_NAME;

  if (!endpoint?.trim()) {
    throw new Error(
      "Set CLOUD_HEALTH_ENDPOINT to your provisioned resource's data-plane endpoint.",
    );
  }
  if (!entityName?.trim()) {
    throw new Error("Set CLOUD_HEALTH_ENTITY_NAME to an existing entity in your health model.");
  }

  const client = new DataPlaneClient(endpoint, new DefaultAzureCredential());
  const snapshot = await client.entity.get(entityName);
  console.log(`Entity: ${snapshot.entityName}`);
  console.log(`Health: ${snapshot.healthState}; impact: ${snapshot.impact}`);
  if (snapshot.lastHealthTransitionAt) {
    console.log(`Last health transition: ${snapshot.lastHealthTransitionAt.toISOString()}`);
  }
  for (const signal of snapshot.signalInputs) {
    console.log(`Signal ${signal.name}: ${signal.effectiveHealthState}`);
  }
  for (const dependency of snapshot.dependencyInputs) {
    console.log(`Dependency ${dependency.name}: ${dependency.effectiveHealthState}`);
  }

  // Limit diagnosis to the root and its immediate dependencies, across all response pages.
  for await (const fragment of client.entity.listDiagnosis(entityName, { maxDepth: 1 })) {
    console.log(
      `Diagnosis for ${fragment.entityName}: ${fragment.evidence.healthState} (${fragment.evidence.outcome})`,
    );
    console.log("Determining input categories:", fragment.evidence.determiningInputCategories);
  }
  console.log("A recently accepted report might still be processing; rerun later if necessary.");
}

main().catch((error) => {
  console.error("The sample encountered an error:", error);
  process.exitCode = 1;
});
