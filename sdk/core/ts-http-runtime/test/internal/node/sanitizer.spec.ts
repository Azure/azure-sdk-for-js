// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Agent as HttpsAgent } from "node:https";
import { describe, it, assert } from "vitest";
import type { Debugger } from "../../../src/logger/logger.js";
import { createHttpHeaders, createPipelineRequest } from "../../../src/index.js";
import { logPolicy } from "../../../src/policies/logPolicy.js";
import { proxyPolicy } from "../../../src/policies/internal.js";

function createTestLogger(): { logger: Debugger; logs: string[] } {
  const logs: string[] = [];
  const logger = ((...args: unknown[]): void => {
    logs.push(args.join(" "));
  }) as unknown as Debugger;
  logger.enabled = true;
  return { logger, logs };
}

describe("Sanitizer (node)", function () {
  it("Summarizes real proxy and HTTPS agents in request logs", async function () {
    for (const protocol of ["http", "https"]) {
      const { logger, logs } = createTestLogger();
      const request = createPipelineRequest({ url: `${protocol}://example.com` });
      const proxy = proxyPolicy(
        {
          host: "http://proxy.example.com",
          port: 8080,
          username: "proxy-user-secret",
          password: "proxy-password-secret",
        },
        { customNoProxyList: [] },
      );
      const logging = logPolicy({ logger });

      await proxy.sendRequest(request, (proxiedRequest) =>
        logging.sendRequest(proxiedRequest, async (loggedRequest) => ({
          request: loggedRequest,
          status: 200,
          headers: createHttpHeaders(),
        })),
      );

      assert.isDefined(request.agent);
      const rawAgent = JSON.stringify(request.agent);
      assert.include(rawAgent, "proxy-password-secret");
      const requestLog = logs.find((log) => log.startsWith("Request:"));
      assert.isDefined(requestLog);
      assert.notInclude(requestLog!, "proxy-user-secret");
      assert.notInclude(requestLog!, "proxy-password-secret");
      assert.include(requestLog!, '"maxSockets"');
      assert.include(requestLog!, '"maxFreeSockets"');
      request.agent!.destroy();
    }

    const { logger, logs } = createTestLogger();
    const httpsAgent = new HttpsAgent({
      key: "private-key-secret",
      passphrase: "private-key-passphrase-secret",
    });
    try {
      const request = createPipelineRequest({ url: "https://example.com" });
      request.agent = httpsAgent;
      const rawAgent = JSON.stringify(httpsAgent);
      assert.include(rawAgent, "private-key-secret");
      assert.include(rawAgent, "private-key-passphrase-secret");

      await logPolicy({ logger }).sendRequest(request, async (loggedRequest) => ({
        request: loggedRequest,
        status: 200,
        headers: createHttpHeaders(),
      }));

      const requestLog = logs.find((log) => log.startsWith("Request:"));
      assert.isDefined(requestLog);
      assert.notInclude(requestLog!, "private-key-secret");
      assert.notInclude(requestLog!, "private-key-passphrase-secret");
      assert.include(requestLog!, '"maxSockets"');
      assert.include(requestLog!, '"maxFreeSockets"');
    } finally {
      httpsAgent.destroy();
    }
  });
});
