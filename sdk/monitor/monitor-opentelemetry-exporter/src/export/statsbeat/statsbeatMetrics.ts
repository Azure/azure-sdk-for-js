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

export class StatsbeatMetrics {
  protected resourceProvider: string = StatsbeatResourceProvider.unknown;
  protected os: string = os.type();
  protected resourceIdentifier = "";

  protected async getResourceProvider(): Promise<void> {
    // Check resource provider
    this.resourceProvider = StatsbeatResourceProvider.unknown;
    if (process.env.AKS_ARM_NAMESPACE_ID || process.env.KUBERNETES_SERVICE_HOST) {
      // AKS
      this.resourceProvider = StatsbeatResourceProvider.aks;
      this.resourceIdentifier =
        process.env.AKS_ARM_NAMESPACE_ID || process.env.KUBERNETES_SERVICE_HOST || "";
    } else if (process.env.WEBSITE_SITE_NAME && !process.env.FUNCTIONS_WORKER_RUNTIME) {
      // Web apps
      this.resourceProvider = StatsbeatResourceProvider.appsvc;
      this.resourceIdentifier = process.env.WEBSITE_SITE_NAME;
      if (process.env.WEBSITE_HOME_STAMPNAME) {
        this.resourceIdentifier += "/" + process.env.WEBSITE_HOME_STAMPNAME;
      }
    } else if (process.env.FUNCTIONS_WORKER_RUNTIME) {
      // Function apps
      this.resourceProvider = StatsbeatResourceProvider.functions;
      if (process.env.WEBSITE_HOSTNAME) {
        this.resourceIdentifier = process.env.WEBSITE_HOSTNAME;
      }
    } else {
      const vm = detectResources({ detectors: [azureVmDetector] });
      await vm.waitForAsyncAttributes?.();
      const attributes = vm.attributes;
      if (attributes["cloud.platform"] !== "azure.vm") {
        return;
      }
      this.resourceProvider = StatsbeatResourceProvider.vm;
      const osType = attributes["os.type"];
      if (typeof osType === "string" && osType) {
        this.os = osType;
      }
      const vmId = attributes["host.id"];
      const resourceId = attributes["cloud.resource_id"];
      const subscription =
        typeof resourceId === "string" && /^\/subscriptions\/([^/]+)\//i.exec(resourceId)?.[1];
      this.resourceIdentifier =
        typeof vmId === "string" && vmId && subscription ? `${vmId}/${subscription}` : "";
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
