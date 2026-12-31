// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { KeepAliveOptions } from "./policies/keepAliveOptions.js";
import type { RedirectOptions } from "./policies/redirectOptions.js";
import type { ServiceClientOptions } from "@azure/core-client";

/**
 * Options that shim clients are expected to expose.
 */
export type ExtendedServiceClientOptions = ServiceClientOptions & {
  /**
   * Options to disable keep alive.
   */
  keepAliveOptions?: KeepAliveOptions;
  /**
   * Options to redirect requests.
   */
  redirectOptions?: RedirectOptions;
};
