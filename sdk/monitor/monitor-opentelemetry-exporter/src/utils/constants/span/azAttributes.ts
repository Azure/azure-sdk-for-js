// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// Historical keys with no export in OTel semconv. Only used to exclude old custom dimensions.
export const legacyNonOtelAttributes = [
  "http.status_text",
  "message_bus.destination",
  "peer.address",
] as const;
/**
 * Azure SDK Eventhub.
 * @internal
 */
export const MicrosoftEventHub = "Microsoft.EventHub";
