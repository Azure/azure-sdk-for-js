// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import os from "node:os";
import {
  azureAksDetector,
  azureAppServiceDetector,
  azureContainerAppsDetector,
  azureFunctionsDetector,
  azureVmDetector,
} from "@opentelemetry/resource-detector-azure";
import { detectResources, type Resource } from "@opentelemetry/resources";
import { ATTR_SERVICE_NAME } from "@opentelemetry/semantic-conventions";
import {
  EU_CONNECTION_STRING,
  EU_ENDPOINTS,
  NON_EU_CONNECTION_STRING,
  StatsbeatResourceProvider,
} from "./types.js";

export function detectStatsbeatResource(): Resource {
  const aks = detectResources({ detectors: [azureAksDetector] });
  if (
    aks.attributes["cloud.platform"] ||
    process.env.AKS_ARM_NAMESPACE_ID ||
    process.env.KUBERNETES_SERVICE_HOST
  ) {
    return aks;
  }
  const service = detectResources({
    detectors: [azureAppServiceDetector, azureContainerAppsDetector, azureFunctionsDetector],
  });
  if (
    service.attributes["cloud.platform"] ||
    process.env.FUNCTIONS_WORKER_RUNTIME ||
    process.env.WEBSITE_SITE_NAME
  ) {
    return service;
  }
  return detectResources({ detectors: [azureVmDetector] });
}

export class StatsbeatMetrics {
  protected resourceProvider: string = StatsbeatResourceProvider.unknown;
  protected os: string = os.type();
  protected resourceIdentifier = "";

  protected async getResourceProvider(resource = detectStatsbeatResource()): Promise<void> {
    if (resource.asyncAttributesPending) {
      await resource.waitForAsyncAttributes?.();
    }
    const attributes = resource.attributes;
    const platform = attributes["cloud.platform"];
    const resourceId = attributes["cloud.resource_id"];
    const aksId = process.env.AKS_ARM_NAMESPACE_ID || process.env.KUBERNETES_SERVICE_HOST;
    this.resourceProvider = StatsbeatResourceProvider.unknown;
    this.resourceIdentifier = "";
    if (aksId || platform === "azure.aks") {
      this.resourceProvider = StatsbeatResourceProvider.aks;
      this.resourceIdentifier = aksId || (typeof resourceId === "string" ? resourceId : "");
    } else if (process.env.FUNCTIONS_WORKER_RUNTIME || platform === "azure.functions") {
      this.resourceProvider = StatsbeatResourceProvider.functions;
      this.resourceIdentifier = process.env.WEBSITE_HOSTNAME || "";
    } else if (platform === "azure.app_service" || process.env.WEBSITE_SITE_NAME) {
      this.resourceProvider = StatsbeatResourceProvider.appsvc;
      const site = process.env.WEBSITE_SITE_NAME || attributes[ATTR_SERVICE_NAME];
      const stamp = attributes["azure.app.service.stamp"] ?? process.env.WEBSITE_HOME_STAMPNAME;
      if (typeof site === "string") {
        this.resourceIdentifier = stamp ? `${site}/${stamp}` : site;
      }
    } else if (platform === "azure.vm") {
      this.resourceProvider = StatsbeatResourceProvider.vm;
      const osType = attributes["os.type"];
      if (typeof osType === "string" && osType) {
        this.os = osType;
      }
      const vmId = attributes["host.id"];
      const subscription =
        typeof resourceId === "string" && /^\/subscriptions\/([^/]+)\//i.exec(resourceId)?.[1];
      if (typeof vmId === "string" && vmId && subscription) {
        this.resourceIdentifier = `${vmId}/${subscription}`;
      }
    }
  }

  protected getConnectionString(endpointUrl: string): string {
    let region: string;
    try {
      const stampName = new URL(endpointUrl).hostname.toLowerCase().split(".")[0];
      region = stampName.split("-")[0];
    } catch {
      return NON_EU_CONNECTION_STRING;
    }

    return EU_ENDPOINTS.includes(region) ? EU_CONNECTION_STRING : NON_EU_CONNECTION_STRING;
  }
}
