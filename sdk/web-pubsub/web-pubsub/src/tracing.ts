// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { OperationOptions as LegacyOperationOptions } from "@azure/core-client";
import { createTracingClient } from "@azure/core-tracing";
import {
  type AdaptedOptions,
  type DeserializeBody,
  withLegacyOperationOptions,
} from "./legacyOperationOptions.js";

/** @internal */
const client = createTracingClient({
  namespace: "Microsoft.WebPubSub",
  packageName: "@azure/web-pubsub",
});

/** @internal */
export const tracingClient = {
  withSpan<T extends LegacyOperationOptions, Result>(
    name: string,
    options: T,
    callback: (options: AdaptedOptions<T>) => Result,
    deserializeBody?: DeserializeBody,
  ): Promise<Awaited<Result>> {
    return client.withSpan(name, options, (updatedOptions) =>
      withLegacyOperationOptions(updatedOptions, callback, deserializeBody),
    );
  },
};
