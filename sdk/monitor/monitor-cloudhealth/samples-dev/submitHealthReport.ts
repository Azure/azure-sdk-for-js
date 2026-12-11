// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/**
 * @summary Submit a measured application latency as a typed health report.
 * @azsdk-weight 3
 */

import { DefaultAzureCredential } from "@azure/identity";
import {
  DataPlaneClient,
  KnownHealthState,
  KnownSignalOperator,
  type HealthReportPayload,
} from "@azure/monitor-cloudhealth";
import "dotenv/config";

export async function main(): Promise<void> {
  const endpoint = process.env.CLOUD_HEALTH_ENDPOINT;
  const entityName = process.env.CLOUD_HEALTH_ENTITY_NAME;
  const signalName = process.env.CLOUD_HEALTH_SIGNAL_NAME;
  const latencyText = process.env.CLOUD_HEALTH_LATENCY_MS;

  if (!endpoint?.trim()) {
    throw new Error(
      "Set CLOUD_HEALTH_ENDPOINT to your provisioned resource's data-plane endpoint.",
    );
  }
  if (!entityName?.trim()) {
    throw new Error("Set CLOUD_HEALTH_ENTITY_NAME to an existing entity in your health model.");
  }
  if (!signalName?.trim()) {
    throw new Error("Set CLOUD_HEALTH_SIGNAL_NAME to the external latency signal to report.");
  }
  if (!latencyText?.trim()) {
    throw new Error("Set CLOUD_HEALTH_LATENCY_MS to a measured response latency in milliseconds.");
  }

  const latencyMs = Number(latencyText);
  if (!Number.isFinite(latencyMs) || latencyMs < 0) {
    throw new Error("CLOUD_HEALTH_LATENCY_MS must be a finite, non-negative number.");
  }

  const degradedThresholdMs = 500;
  const unhealthyThresholdMs = 1000;
  let healthState = KnownHealthState.Healthy;
  if (latencyMs >= unhealthyThresholdMs) {
    healthState = KnownHealthState.Unhealthy;
  } else if (latencyMs >= degradedThresholdMs) {
    healthState = KnownHealthState.Degraded;
  }

  // The sender classifies the observation; evaluationRules only record that decision's provenance.
  const report: HealthReportPayload = {
    signalName,
    displayName: "Application response latency",
    healthState,
    value: latencyMs,
    evaluationRules: {
      degradedRule: {
        operator: KnownSignalOperator.GreaterThanOrEqual,
        threshold: degradedThresholdMs,
      },
      unhealthyRule: {
        operator: KnownSignalOperator.GreaterThanOrEqual,
        threshold: unhealthyThresholdMs,
      },
    },
    expiresInMinutes: 5,
    additionalContext: "Application response latency measured by an external health check (ms).",
  };

  const client = new DataPlaneClient(endpoint, new DefaultAzureCredential());
  const result = await client.healthReportIngestion.ingestHealthReport(entityName, report);
  if (!result.accepted) {
    throw new Error("The service did not accept the health report.");
  }
  console.log(
    `Accepted ${healthState} observation for ${entityName}/${signalName}: ${latencyMs} ms.`,
  );
  console.log("Processing is asynchronous. Diagnostics and history might not reflect it yet.");
}

main().catch((error) => {
  console.error("The sample encountered an error:", error);
  process.exitCode = 1;
});
