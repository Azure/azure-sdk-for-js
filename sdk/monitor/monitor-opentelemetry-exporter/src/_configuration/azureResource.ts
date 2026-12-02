// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { Resource } from "@opentelemetry/resources";
import type { AzureMonitorExporterOptions } from "../config.js";

// Only detector output belongs in Statsbeat, not customer-supplied resource attributes.
export const detectedAzureResources = new WeakMap<AzureMonitorExporterOptions, Resource>();

/**
 * Share the distro's Azure detection (including a pending VM probe) with its exporters.
 * @internal
 */
export function _setDetectedAzureResource(
  options: AzureMonitorExporterOptions,
  resource: Resource,
): void {
  detectedAzureResources.set(options, resource);
}
