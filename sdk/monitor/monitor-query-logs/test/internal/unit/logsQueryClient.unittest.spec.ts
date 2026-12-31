// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { LogsQueryOptions } from "../../../src/index.js";
import { Durations, KnownMonitorLogsQueryAudience, LogsQueryClient } from "../../../src/index.js";
import type { AccessToken, GetTokenOptions, TokenCredential } from "@azure/core-auth";
import type { LogsQueryClientOptions } from "../../../src/index.js";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import { describe, it, assert, expect } from "vitest";
import { toSupportTracing } from "@azure-tools/test-utils-vitest";

expect.extend({ toSupportTracing });

describe("LogsQueryClient unit tests", () => {
  /**
   * Custom scopes and endpoints are needed if you're connecting to
   * a government cloud, for instance.
   */
  const scopesPassed: string[] = [];

  const tokenCredential: TokenCredential = {
    async getToken(
      scopes: string | string[],
      _options?: GetTokenOptions,
    ): Promise<AccessToken | null> {
      if (Array.isArray(scopes)) {
        scopesPassed.push(...scopes);
      } else {
        scopesPassed.push(scopes);
      }

      throw new Error("Shortcircuit auth exception");
    },
  };

  it("using custom scopes and endpoints", async () => {
    const client = new LogsQueryClient(tokenCredential, {
      endpoint: "https://customEndpoint1",
    });

    try {
      await client.queryWorkspace("workspaceId", "query", { duration: Durations.fiveMinutes });
      assert.fail("Should have thrown");
    } catch (err: any) {
      assert.deepNestedInclude(err, {
        message: "Shortcircuit auth exception",
      });
    }
  });

  describe("token scope", () => {
    async function getRequestedScopes(options: LogsQueryClientOptions): Promise<string[]> {
      const requested: string[] = [];
      const client = new LogsQueryClient(
        {
          async getToken(scopes: string | string[]): Promise<AccessToken | null> {
            requested.push(...(Array.isArray(scopes) ? scopes : [scopes]));
            throw new Error("Shortcircuit auth exception");
          },
        },
        options,
      );
      await expect(
        client.queryWorkspace("workspaceId", "query", { duration: Durations.fiveMinutes }),
      ).rejects.toThrow("Shortcircuit auth exception");
      return requested;
    }

    it("uses the public cloud scope by default", async () => {
      assert.deepEqual(await getRequestedScopes({}), ["https://api.loganalytics.io/.default"]);
    });

    it("uses the audience to build the scope", async () => {
      assert.deepEqual(
        await getRequestedScopes({
          endpoint: "https://api.loganalytics.us/v1",
          audience: KnownMonitorLogsQueryAudience.AzureGovernment,
        }),
        ["https://api.loganalytics.us/.default"],
      );
    });

    it("accepts an audience that already ends with /.default", async () => {
      assert.deepEqual(
        await getRequestedScopes({
          endpoint: "https://api.loganalytics.azure.cn/v1",
          audience: "https://api.loganalytics.azure.cn/.default",
        }),
        ["https://api.loganalytics.azure.cn/.default"],
      );
    });

    it("accepts an audience with a trailing slash", async () => {
      assert.deepEqual(await getRequestedScopes({ audience: "https://api.loganalytics.us/" }), [
        "https://api.loganalytics.us/.default",
      ]);
    });

    it("prefers explicitly configured credential scopes over the audience", async () => {
      assert.deepEqual(
        await getRequestedScopes({
          audience: KnownMonitorLogsQueryAudience.AzureGovernment,
          credentials: { scopes: ["https://custom/.default"] },
        }),
        ["https://custom/.default"],
      );
    });
  });

  it("keeps custom request options in queryWorkspace", async () => {
    const client = new LogsQueryClient(
      {
        getToken: async () => Promise.resolve({ token: "token", expiresOnTimestamp: 1234567890 }),
      },
      {
        endpoint: "https://customEndpoint1",
      },
    );
    const testPipelinePolicy = {
      name: "testPipelinePolicy",
      sendRequest: async (request: any) => {
        assert.equal(request.headers.get("randomHeader"), "4321");
        assert.equal(request.timeout, "3333");
        return {
          request,
          status: 200,
          headers: createHttpHeaders(),
          bodyAsText: `{ "tables": [] }`,
        };
      },
    };
    const testOptions: LogsQueryOptions = {
      requestOptions: {
        timeout: 3333,
        headers: {
          randomHeader: "4321",
        },
      },
    };
    client.pipeline.addPolicy(testPipelinePolicy, { afterPhase: "Sign" });

    await client.queryWorkspace(
      "workspaceId",
      "query",
      {
        duration: Durations.fiveMinutes,
      },
      testOptions,
    );
  });

  it("keeps custom request options in queryResource", async () => {
    const client = new LogsQueryClient(
      {
        getToken: async () => Promise.resolve({ token: "token", expiresOnTimestamp: 1234567890 }),
      },
      {
        endpoint: "https://customEndpoint1",
      },
    );
    const testPipelinePolicy = {
      name: "testPipelinePolicy",
      sendRequest: async (request: any) => {
        assert.equal(request.headers.get("randomHeader"), "4321");
        assert.equal(request.timeout, "3333");
        return {
          request,
          status: 200,
          headers: createHttpHeaders(),
          bodyAsText: `{ "tables": [] }`,
        };
      },
    };
    const testOptions: LogsQueryOptions = {
      requestOptions: {
        timeout: 3333,
        headers: {
          randomHeader: "4321",
        },
      },
    };
    client.pipeline.addPolicy(testPipelinePolicy, { afterPhase: "Sign" });

    await client.queryResource(
      "workspaceId",
      "query",
      {
        duration: Durations.fiveMinutes,
      },
      testOptions,
    );
  });
});
