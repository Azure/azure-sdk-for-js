// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { spawnSync } from "node:child_process";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { describe, it, assert, vi, afterEach } from "vitest";
import type { Agent, PipelineRequest } from "../../../src/index.js";
import { type ProxySettings, type SendRequest, createPipelineRequest } from "../../../src/index.js";
import { getDefaultProxySettings, proxyPolicy } from "../../../src/policies/internal.js";
import { globalNoProxyList, loadNoProxy } from "../../../src/policies/proxyPolicy.js";

interface ProxyAgent extends Agent {
  proxy: URL;
}

function getProxyUrlForRequest(request: PipelineRequest): URL {
  const proxyAgent = request.agent as ProxyAgent;
  if (!proxyAgent) {
    throw new Error(`Expected request for ${request.url} to have agent set`);
  }
  if (proxyAgent.proxy) {
    return proxyAgent.proxy;
  }
  throw new Error(`Expected agent ${proxyAgent} to have a proxy property`);
}

describe("proxyPolicy (node)", function () {
  it("Sets proxy settings on the request", async function () {
    const proxySettings: ProxySettings = {
      host: "https://proxy.example.com",
      port: 8080,
    };
    const policy = proxyPolicy(proxySettings);

    const request = createPipelineRequest({
      url: "https://bing.com",
    });

    const next = vi.fn<SendRequest>();

    await policy.sendRequest(request, next);

    assert.deepStrictEqual(next.mock.calls, [[request]], "next called with request");
    assert.strictEqual(
      getProxyUrlForRequest(request).toString(),
      "https://proxy.example.com:8080/",
    );
  });

  it("Sets HTTP proxy settings on the request", async function () {
    const proxySettings: ProxySettings = {
      host: "http://proxy.example.com",
      port: 8080,
    };
    const policy = proxyPolicy(proxySettings);

    const request = createPipelineRequest({
      url: "http://bing.com",
    });

    const next = vi.fn<SendRequest>();

    await policy.sendRequest(request, next);

    assert.deepStrictEqual(next.mock.calls, [[request]], "next called with request");
    assert.strictEqual(getProxyUrlForRequest(request).toString(), "http://proxy.example.com:8080/");
  });

  it("Reuses the HTTP proxy agent for concurrent requests", async function () {
    const policy = proxyPolicy({
      host: "http://proxy.example.com",
      port: 8080,
    });
    const firstRequest = createPipelineRequest({ url: "http://first.example.com" });
    const secondRequest = createPipelineRequest({ url: "http://second.example.com" });
    const next = vi.fn<SendRequest>();

    await Promise.all([
      policy.sendRequest(firstRequest, next),
      policy.sendRequest(secondRequest, next),
    ]);

    assert.strictEqual(firstRequest.agent, secondRequest.agent);
  });

  it("Loads the built CommonJS policies with an HTTP proxy when ESM require is disabled", function () {
    const result = spawnSync(
      process.execPath,
      [
        "--no-experimental-require-module",
        "-e",
        `
          const assert = require("node:assert/strict");
          const { proxyPolicy } = require("./dist/commonjs/policies/internal.js");
          const policy = proxyPolicy({ host: "http://proxy.example.com", port: 8080 });
          const request = { url: "http://target.example.com" };
          policy.sendRequest(request, async () => ({})).then(() => {
            assert.strictEqual(request.agent.constructor.name, "HttpProxyAgent");
            assert.strictEqual(request.agent.proxy.href, "http://proxy.example.com:8080/");
          }).catch((error) => {
            console.error(error);
            process.exitCode = 1;
          });
        `,
      ],
      {
        cwd: fileURLToPath(new URL("../../../", import.meta.url)),
        encoding: "utf8",
      },
    );

    assert.strictEqual(result.status, 0, result.stderr);
  });

  it("Doesn't override existing request proxy settings", async function () {
    const proxySettings: ProxySettings = {
      host: "https://proxy.example.com",
      port: 8080,
    };
    const policy = proxyPolicy(proxySettings);

    const requestProxySettings: ProxySettings = {
      host: "https://proxy2.example.com",
      port: 8080,
    };

    const request = createPipelineRequest({
      url: "https://bing.com",
      proxySettings: requestProxySettings,
    });

    const next = vi.fn<SendRequest>();

    await policy.sendRequest(request, next);

    assert.deepStrictEqual(next.mock.calls, [[request]], "next called with request");
    assert.strictEqual(
      getProxyUrlForRequest(request).toString(),
      "https://proxy2.example.com:8080/",
    );
  });

  it("Doesn't assign proxy settings to request when NO_PROXY contains a match of host name", async function () {
    const saved = process.env["NO_PROXY"];
    try {
      process.env["NO_PROXY"] = ".proxytest.com, test.com";
      globalNoProxyList.splice(0, globalNoProxyList.length);
      globalNoProxyList.push(...loadNoProxy());

      const proxySettings: ProxySettings = {
        host: "https://proxy.example.com",
        port: 8080,
      };
      const policy = proxyPolicy(proxySettings);

      const request = createPipelineRequest({
        url: "https://proxytest.com",
      });

      const next = vi.fn<SendRequest>();

      await policy.sendRequest(request, next);

      assert.deepStrictEqual(next.mock.calls, [[request]], "next called with request");
      assert.isUndefined(request.proxySettings);
      assert.isUndefined(request.agent);

      request.url = "https://www.proxytest.com";
      await policy.sendRequest(request, next);
      assert.isUndefined(request.proxySettings);
      assert.isUndefined(request.agent);

      request.url = "http://test.proxytest.com";
      await policy.sendRequest(request, next);
      assert.isUndefined(request.proxySettings);
      assert.isUndefined(request.agent);

      request.url = "http://test.proxytest.com/path1";
      await policy.sendRequest(request, next);
      assert.isUndefined(request.proxySettings);
      assert.isUndefined(request.agent);

      request.url = "http://test.proxytest.com/path2";
      await policy.sendRequest(request, next);
      assert.isUndefined(request.proxySettings);
      assert.isUndefined(request.agent);

      request.url = "http://abcproxytest.com";
      await policy.sendRequest(request, next);
      assert.strictEqual(
        getProxyUrlForRequest(request).toString(),
        "https://proxy.example.com:8080/",
      );

      request.proxySettings = undefined;
      request.agent = undefined;
      request.url = "http://test.com";
      await policy.sendRequest(request, next);
      assert.isUndefined(request.proxySettings);
      assert.isUndefined(request.agent);

      request.url = "http://www.test.com";
      await policy.sendRequest(request, next);
      assert.strictEqual(
        getProxyUrlForRequest(request).toString(),
        "https://proxy.example.com:8080/",
      );
    } finally {
      process.env["NO_PROXY"] = saved;
      globalNoProxyList.splice(0, globalNoProxyList.length);
      globalNoProxyList.push(...loadNoProxy());
    }
  });

  it("should prefer custom no-proxy-list over cached global no-proxy-list", async function () {
    const saved = process.env["NO_PROXY"];
    try {
      process.env["NO_PROXY"] = "proxytest.com, test.com";
      globalNoProxyList.splice(0, globalNoProxyList.length);
      globalNoProxyList.push(...loadNoProxy());

      const proxySettings: ProxySettings = {
        host: "https://proxy.example.com",
        port: 8080,
      };

      const policy1 = proxyPolicy(proxySettings, { customNoProxyList: ["test.com"] });
      const next = vi.fn<SendRequest>();

      const request = createPipelineRequest({
        url: "https://proxytest.om",
      });
      await policy1.sendRequest(request, next);
      assert.deepStrictEqual(next.mock.calls, [[request]], "next called with request");
      assert.strictEqual(
        getProxyUrlForRequest(request).toString(),
        "https://proxy.example.com:8080/",
      );

      request.url = "https://test.com";
      request.proxySettings = undefined;
      request.agent = undefined;
      await policy1.sendRequest(request, next);
      assert.isUndefined(request.proxySettings);
      assert.isUndefined(request.agent);

      request.url = "http://another.com";
      request.proxySettings = undefined;
      await policy1.sendRequest(request, next);
      assert.strictEqual(
        getProxyUrlForRequest(request).toString(),
        "https://proxy.example.com:8080/",
      );

      const policy2 = proxyPolicy(proxySettings, { customNoProxyList: ["proxytest.com"] });
      request.url = "http://test.com";
      request.proxySettings = undefined;
      request.agent = undefined;
      await policy2.sendRequest(request, next);
      assert.strictEqual(
        getProxyUrlForRequest(request).toString(),
        "https://proxy.example.com:8080/",
      );

      request.url = "http://proxytest.com";
      request.proxySettings = undefined;
      request.agent = undefined;
      await policy2.sendRequest(request, next);
      assert.isUndefined(request.proxySettings);
      assert.isUndefined(request.agent);

      request.url = "http://fourth.com";
      request.proxySettings = undefined;
      request.agent = undefined;
      await policy2.sendRequest(request, next);
      assert.strictEqual(
        getProxyUrlForRequest(request).toString(),
        "https://proxy.example.com:8080/",
      );
    } finally {
      process.env["NO_PROXY"] = saved;
      globalNoProxyList.splice(0, globalNoProxyList.length);
      globalNoProxyList.push(...loadNoProxy());
    }
  });

  describe("getDefaultProxySettings", function () {
    it("Parses a url without a port", function () {
      const proxyUrl = "https://proxy.example.com";
      const settings = getDefaultProxySettings(proxyUrl);
      assert.strictEqual(settings?.host, proxyUrl);
      assert.strictEqual(settings?.port, 80);
    });

    it("Parses a url with a port", function () {
      const proxyUrl = "https://proxy.example.com";
      const port = 8080;
      const proxyUrlWithPort = `${proxyUrl}:${port}`;
      const settings = getDefaultProxySettings(proxyUrlWithPort);
      assert.strictEqual(settings?.host, proxyUrl);
      assert.strictEqual(settings?.port, port);
    });

    it("Parses urls with authentication", function () {
      const settings = getDefaultProxySettings("https://user:password@proxy.example.com:8080");
      assert.strictEqual(settings?.host, "https://proxy.example.com");
      assert.strictEqual(settings?.port, 8080);
      assert.strictEqual(settings?.username, "user");
      assert.strictEqual(settings?.password, "password");
    });

    describe("loading from the environment", function () {
      const proxyVars = ["HTTP_PROXY", "HTTPS_PROXY", "http_proxy", "https_proxy"];

      afterEach(function () {
        for (const variable of proxyVars) {
          delete process.env[variable];
        }
      });

      it("Prefers HTTPS", function () {
        const httpProxy = "http://proxy.example.com";
        const httpsProxy = "https://proxy.example.com";
        process.env["HTTPS_PROXY"] = httpsProxy;
        process.env["HTTP_PROXY"] = httpProxy;
        const settings = getDefaultProxySettings();
        assert.strictEqual(settings?.host, httpsProxy);
      });

      it("Loads from each variable correctly", function () {
        const proxyUrl = "https://proxy.example.com";
        for (const variable of proxyVars) {
          process.env[variable] = proxyUrl;
          const settings = getDefaultProxySettings();
          assert.strictEqual(settings?.host, proxyUrl);
          delete process.env[variable];
        }
      });
    });
  });
});
