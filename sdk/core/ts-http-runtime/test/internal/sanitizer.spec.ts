// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, it, assert } from "vitest";
import { Sanitizer } from "../../src/util/internal.js";

describe("Sanitizer", function () {
  it("Redacts query parameters in url properties", function () {
    const expected = `{
  "url": "http://example.com/foo?api-version=123&secret=REDACTED"
}`;
    const sanitizer = new Sanitizer();
    const result = sanitizer.sanitize({ url: "http://example.com/foo?api-version=123&secret=42" });
    assert.strictEqual(result, expected);
  });

  it("Ignores url of empty string", function () {
    const expected = `{
  "url": ""
}`;
    const sanitizer = new Sanitizer();
    const result = sanitizer.sanitize({ url: "" });
    assert.strictEqual(result, expected);
  });

  it("Handles recursive data structures", function () {
    const recursive: { a: number; b: unknown } = {
      a: 42,
      b: undefined,
    };
    const expected = `{
  "a": 42,
  "b": "[Circular]"
}`;
    recursive.b = recursive;
    const sanitizer = new Sanitizer();
    const result = sanitizer.sanitize(recursive);
    assert.strictEqual(result, expected);
  });

  it("Sanitizes headers even when value is not an object", function () {
    const sanitizer = new Sanitizer();
    // When "headers" is a non-object (e.g. a string), it should pass through
    const result = sanitizer.sanitize({ headers: "not-an-object" });
    assert.strictEqual(result, `{\n  "headers": "not-an-object"\n}`);
  });

  it("Sanitizes url even when value is not a string", function () {
    const sanitizer = new Sanitizer();
    // When "url" is a non-string (e.g. a number), it should pass through
    const result = sanitizer.sanitize({ url: 12345 });
    assert.strictEqual(result, `{\n  "url": 12345\n}`);
  });

  it("Sanitizes query even when value is not an object", function () {
    const sanitizer = new Sanitizer();
    // When "query" is a non-object (e.g. a string), it should pass through
    const result = sanitizer.sanitize({ query: "not-an-object" });
    assert.strictEqual(result, `{\n  "query": "not-an-object"\n}`);
  });

  it("Redacts password properties at any depth, case-insensitively", function () {
    const sanitizer = new Sanitizer({ additionalAllowedQueryParameters: ["password"] });
    const result = sanitizer.sanitize({
      password: "top",
      nested: { Password: "nested", PASSWORD: "upper", keep: 1 },
      headers: { password: "header" },
      query: { password: "query" },
    });
    assert.deepEqual(JSON.parse(result), {
      password: "REDACTED",
      nested: { Password: "REDACTED", PASSWORD: "REDACTED", keep: 1 },
      headers: { password: "REDACTED" },
      query: { password: "REDACTED" },
    });
  });

  it("Redacts tlsSettings without walking into its children", function () {
    const sanitizer = new Sanitizer();
    const tlsSettings = {
      key: "PRIVATE",
      passphrase: "secret",
      cert: "CERT",
      get pfx(): string {
        throw new Error("tlsSettings children should not be read");
      },
    };
    const result = sanitizer.sanitize({ url: "https://example.com/", tlsSettings });
    assert.deepEqual(JSON.parse(result), { url: "https://example.com/", tlsSettings: "REDACTED" });
  });

  it("Redacts proxy credentials, including those embedded in host", function () {
    const sanitizer = new Sanitizer();
    const result = sanitizer.sanitize({
      proxySettings: {
        host: "http://proxyUser:proxyPass@proxy.example.com",
        port: 8080,
        username: "user",
        password: "pass",
      },
    });
    assert.deepEqual(JSON.parse(result), {
      proxySettings: {
        host: "http://REDACTED:REDACTED@proxy.example.com/",
        port: 8080,
        username: "REDACTED",
        password: "REDACTED",
      },
    });
  });

  it("Leaves proxy host without credentials unchanged", function () {
    const sanitizer = new Sanitizer();
    const result = sanitizer.sanitize({ proxySettings: { host: "localhost", port: 8080 } });
    assert.deepEqual(JSON.parse(result), { proxySettings: { host: "localhost", port: 8080 } });
  });

  it("Redacts credentials in urls with and without a query string", function () {
    const sanitizer = new Sanitizer();
    assert.strictEqual(
      sanitizer.sanitizeUrl("https://user:pass@example.com/foo"),
      "https://REDACTED:REDACTED@example.com/foo",
    );
    assert.strictEqual(
      sanitizer.sanitizeUrl("https://user:pass@example.com/foo?api-version=1&secret=2"),
      "https://REDACTED:REDACTED@example.com/foo?api-version=1&secret=REDACTED",
    );
    assert.strictEqual(
      sanitizer.sanitizeUrl("https://user@example.com/foo"),
      "https://REDACTED@example.com/foo",
    );
    assert.strictEqual(
      sanitizer.sanitizeUrl("https://:pass@example.com/foo"),
      "https://:REDACTED@example.com/foo",
    );
    assert.strictEqual(sanitizer.sanitizeUrl("https://example.com/foo"), "https://example.com/foo");
  });

  it("Summarizes http agents but leaves unrelated agent properties alone", function () {
    const sanitizer = new Sanitizer();
    const agent = {
      maxSockets: 10,
      maxFreeSockets: 5,
      sockets: {},
      requests: {},
      proxy: "http://user:pass@proxy.example.com/",
    };
    assert.deepEqual(JSON.parse(sanitizer.sanitize({ agent })), {
      agent: { maxSockets: 10, maxFreeSockets: 5 },
    });
    assert.deepEqual(JSON.parse(sanitizer.sanitize({ agent: { name: "my-agent" } })), {
      agent: { name: "my-agent" },
    });
    assert.deepEqual(JSON.parse(sanitizer.sanitize({ agent: "my-agent" })), {
      agent: "my-agent",
    });
  });

  it("Redacts URL credentials in string values under arbitrary property names", function () {
    const sanitizer = new Sanitizer();
    const result = sanitizer.sanitize({
      proxy: "http://proxyUser:proxyPass@proxy.example.com:8080",
      agent: { proxy: "http://agentUser:agentPass@proxy.example.com:8080" },
      details: "Using proxy https://textUser:textPass@proxy.example.com:8443 for the request.",
      diagnostic: "Request to https://service.example.com failed; contact support@example.net",
      safeUrl: "https://proxy.example.com:8080",
    });

    assert.deepEqual(JSON.parse(result), {
      proxy: "http://REDACTED:REDACTED@proxy.example.com:8080",
      agent: { proxy: "http://REDACTED:REDACTED@proxy.example.com:8080" },
      details: "Using proxy https://REDACTED:REDACTED@proxy.example.com:8443 for the request.",
      diagnostic: "Request to https://service.example.com failed; contact support@example.net",
      safeUrl: "https://proxy.example.com:8080",
    });
  });

  it("Redacts embedded URL credentials that contain whitespace", function () {
    const sanitizer = new Sanitizer();
    const result = sanitizer.sanitize({
      space: "Using proxy https://user:sec ret@proxy.example.com for the request",
      tab: "Using proxy https://user:sec\tret@proxy.example.com for the request",
      hostAndPort:
        "Request to https://service.example.com:8443 failed; contact support@example.net",
    });

    assert.deepEqual(JSON.parse(result), {
      space: "Using proxy https://REDACTED:REDACTED@proxy.example.com for the request",
      tab: "Using proxy https://REDACTED:REDACTED@proxy.example.com for the request",
      hostAndPort:
        "Request to https://service.example.com:8443 failed; contact support@example.net",
    });
  });

  it("Redacts credentials in malformed standalone URL strings", function () {
    const sanitizer = new Sanitizer();
    const result = sanitizer.sanitize({
      singleSlash: "https:/user:secret@proxy.example.com",
      spaceInPassword: "https://user:sec ret@proxy.example.com",
      tabInPassword: "https://user:sec\tret@proxy.example.com",
      extraSlashes: "https:////user:secret@proxy.example.com",
      alreadyRedacted: "https://REDACTED:REDACTED@proxy.example.com:8080",
    });

    assert.deepEqual(JSON.parse(result), {
      singleSlash: "https://REDACTED:REDACTED@proxy.example.com/",
      spaceInPassword: "https://REDACTED:REDACTED@proxy.example.com",
      tabInPassword: "https://REDACTED:REDACTED@proxy.example.com",
      extraSlashes: "https:////REDACTED:REDACTED@proxy.example.com",
      alreadyRedacted: "https://REDACTED:REDACTED@proxy.example.com:8080",
    });
    assert.notInclude(result, "secret");
    assert.notInclude(result, "sec ret");
  });
});
