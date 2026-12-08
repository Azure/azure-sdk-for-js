// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import os from "node:os";
import { azureVmDetector } from "@opentelemetry/resource-detector-azure";
import { detectResources } from "@opentelemetry/resources";
import {
  EU_CONNECTION_STRING,
  EU_ENDPOINTS,
  NON_EU_CONNECTION_STRING,
  StatsbeatResourceProvider,
} from "./types.js";

export interface StatsbeatResource {
  resourceProvider: string;
  os: string;
  resourceIdentifier: string;
}

export async function detectStatsbeatResource(): Promise<StatsbeatResource> {
  const hostOS = os.type();
  const aks = process.env.AKS_ARM_NAMESPACE_ID || process.env.KUBERNETES_SERVICE_HOST;
  if (aks) {
    return { resourceProvider: StatsbeatResourceProvider.aks, resourceIdentifier: aks, os: hostOS };
  }
  if (process.env.FUNCTIONS_WORKER_RUNTIME) {
    return {
      resourceProvider: StatsbeatResourceProvider.functions,
      resourceIdentifier: process.env.WEBSITE_HOSTNAME || "",
      os: hostOS,
    };
  }
  const site = process.env.WEBSITE_SITE_NAME;
  if (site) {
    const stamp = process.env.WEBSITE_HOME_STAMPNAME;
    return {
      resourceProvider: StatsbeatResourceProvider.appsvc,
      resourceIdentifier: stamp ? `${site}/${stamp}` : site,
      os: hostOS,
    };
  }

  const vm = detectResources({ detectors: [azureVmDetector] });
  await vm.waitForAsyncAttributes?.();
  const attributes = vm.attributes;
  if (attributes["cloud.platform"] !== "azure.vm") {
    return {
      resourceProvider: StatsbeatResourceProvider.unknown,
      resourceIdentifier: "",
      os: hostOS,
    };
  }
  const osType = attributes["os.type"];
  const vmId = attributes["host.id"];
  const resourceId = attributes["cloud.resource_id"];
  const subscription =
    typeof resourceId === "string" && /^\/subscriptions\/([^/]+)\//i.exec(resourceId)?.[1];
  return {
    resourceProvider: StatsbeatResourceProvider.vm,
    resourceIdentifier:
      typeof vmId === "string" && vmId && subscription ? `${vmId}/${subscription}` : "",
    os: typeof osType === "string" && osType ? osType : hostOS,
  };
}

export function getStatsbeatConnectionString(endpointUrl: string): string {
  let region: string;
  try {
    const stampName = new URL(endpointUrl).hostname.toLowerCase().split(".")[0];
    region = stampName.split("-")[0];
  } catch {
    return NON_EU_CONNECTION_STRING;
  }

  return EU_ENDPOINTS.includes(region) ? EU_CONNECTION_STRING : NON_EU_CONNECTION_STRING;
}
