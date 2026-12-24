// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// Copyright (c) Microsoft Corporation. All rights reserved.
// Licensed under the MIT License.

import { describe, it } from "vitest";
import type { SasTokenProvider } from "@azure/core-amqp";
import { assert } from "../utils/chai.js";
import { getSharedKeyBasedToken } from "../../src/withAuth.js";

describe("withAuth", () => {
  it("renews shared access key tokens every 30 minutes", async () => {
    const provider: SasTokenProvider = {
      isSasTokenProvider: true,
      getToken: async (audience: string) => ({ token: `sas-token-for-${audience}` }),
    };
    const audience = "amqps://fqdn.servicebus.windows.net/ehname";
    const info = await getSharedKeyBasedToken(provider, audience);
    assert.equal(info.token.token, `sas-token-for-${audience}`);
    assert.equal(info.timeToLiveInMs, 30 * 60 * 1000);
  });
});
