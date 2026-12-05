// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/**
 * @summary Read the last 24 hours of signal observations one service page at a time.
 * @azsdk-weight 1
 */

import { DefaultAzureCredential } from "@azure/identity";
import { DataPlaneClient } from "@azure/monitor-cloudhealth";
import "dotenv/config";

export async function main(): Promise<void> {
  const endpoint = process.env.CLOUD_HEALTH_ENDPOINT;
  const entityName = process.env.CLOUD_HEALTH_ENTITY_NAME;
  const signalName = process.env.CLOUD_HEALTH_SIGNAL_NAME;

  if (!endpoint?.trim()) {
    throw new Error(
      "Set CLOUD_HEALTH_ENDPOINT to your provisioned resource's data-plane endpoint.",
    );
  }
  if (!entityName?.trim()) {
    throw new Error("Set CLOUD_HEALTH_ENTITY_NAME to an existing entity in your health model.");
  }
  if (!signalName?.trim()) {
    throw new Error("Set CLOUD_HEALTH_SIGNAL_NAME to the signal whose recorded history you want.");
  }

  const client = new DataPlaneClient(endpoint, new DefaultAzureCredential());
  const endAt = new Date();
  const startAt = new Date(endAt.getTime() - 24 * 60 * 60 * 1000);
  const history = client.signalHistory.list(entityName, signalName, {
    startAt,
    endAt,
    maxPageSize: 100,
    abortSignal: AbortSignal.timeout(30_000),
  });

  console.log(
    `Signal history from ${startAt.toISOString()} to ${endAt.toISOString()} (newest first)`,
  );
  let pageNumber = 0;
  let pointCount = 0;
  for await (const page of history.byPage()) {
    console.log(`Page ${++pageNumber}: ${page.length} data points`);
    for (const point of page) {
      console.log({
        occurredAt: point.occurredAt.toISOString(),
        healthState: point.healthState,
        value: point.value,
        additionalContext: point.additionalContext,
      });
      pointCount++;
    }
  }
  if (pointCount === 0) {
    console.log(
      "No recorded observations in this window. A newly accepted report may be processing.",
    );
  }
}

main().catch((error) => {
  console.error("The sample encountered an error:", error);
  process.exitCode = 1;
});
