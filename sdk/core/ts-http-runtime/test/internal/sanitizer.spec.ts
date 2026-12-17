// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, it, assert, vi } from "vitest";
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
    assert.deepEqual(JSON.parse(sanitizer.sanitize({ tlsSettings: null })), { tlsSettings: null });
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
        host: "http://REDACTED:REDACTED@proxy.example.com",
        port: 8080,
        username: "REDACTED",
        password: "REDACTED",
      },
    });
  });

  it("Handles circular proxySettings", function () {
    const sanitizer = new Sanitizer();
    const settings: Record<string, unknown> = { host: "localhost", port: 8080 };
    settings.proxySettings = settings;
    const result = sanitizer.sanitize({ proxySettings: settings });
    assert.deepEqual(JSON.parse(result), {
      proxySettings: { host: "localhost", port: 8080, proxySettings: "[Circular]" },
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

  it("Redacts credentials in malformed urls", function () {
    const sanitizer = new Sanitizer();
    for (const [value, expected] of [
      ["https:/user:secret@proxy.example.com", "https:/REDACTED:REDACTED@proxy.example.com"],
      ["https:user:secret@proxy.example.com", "https:REDACTED:REDACTED@proxy.example.com"],
      ["https://user:sec ret@proxy.example.com", "https://REDACTED:REDACTED@proxy.example.com"],
      ["https://user:sec\tret@proxy.example.com", "https://REDACTED:REDACTED@proxy.example.com"],
      ["https:////user:secret@proxy.example.com", "https:////REDACTED:REDACTED@proxy.example.com"],
      ["https:\\\\user:secret@proxy.example.com", "https:\\\\REDACTED:REDACTED@proxy.example.com"],
      [" https://user:secret@proxy.example.com", " https://REDACTED:REDACTED@proxy.example.com"],
      ["https://user:p@ss@proxy.example.com", "https://REDACTED:REDACTED@proxy.example.com"],
    ]) {
      assert.strictEqual(sanitizer.sanitizeUrl(value), expected);
    }
  });

  it("Redacts credentials without relying on URL credential getters", function () {
    // React Native's URL getters return empty credentials for many valid or
    // leniently-parsed URLs, so redaction must not depend on them.
    class ReactNativeURL extends globalThis.URL {
      public override get username(): string {
        return "";
      }

      public override get password(): string {
        return "";
      }
    }

    vi.stubGlobal("URL", ReactNativeURL);
    try {
      const sanitizer = new Sanitizer();
      for (const [value, expected] of [
        ["HTTPS://user:secret@example.com/foo", "HTTPS://REDACTED:REDACTED@example.com/foo"],
        ["https:/user:secret@example.com/foo", "https:/REDACTED:REDACTED@example.com/foo"],
      ]) {
        assert.strictEqual(sanitizer.sanitizeUrl(value), expected);
        assert.deepEqual(JSON.parse(sanitizer.sanitize({ proxySettings: { host: value } })), {
          proxySettings: { host: expected },
        });
      }
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
