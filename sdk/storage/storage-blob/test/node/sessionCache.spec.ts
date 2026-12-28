// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, it, assert, expect } from "vitest";
import type { WebResourceLike } from "@azure/storage-common/compatibility";
import { AzureLogger, getLogLevel, setLogLevel } from "@azure/logger";
import {
  TokenCredentialSessionCache,
  MAX_CACHED_CONTAINERS,
} from "../../src/session/TokenCredentialSessionCache.js";
import { newPipeline } from "../../src/Pipeline.js";
import type { SessionContext } from "../../src/session/models.js";
import { SESSION_REFRESH_BUFFER_MS } from "../../src/session/models.js";
import type { FakeResponse } from "./sessionTestUtils.js";
import {
  ACCOUNT,
  SESSION_KEY,
  createSessionBody,
  fakeHttpClient,
  fakeTokenCredential,
  sessionIssuer,
} from "./sessionTestUtils.js";

function cacheWith(
  respond: (request: WebResourceLike) => FakeResponse,
  url: string = ACCOUNT,
): { cache: TokenCredentialSessionCache; requests: WebResourceLike[] } {
  const { httpClient, requests } = fakeHttpClient(respond);
  // Without this the 5xx cases are retried with backoff, which makes the suite slow and the
  // request counts depend on retry policy rather than on session behavior.
  const cache = new TokenCredentialSessionCache(
    url,
    newPipeline(fakeTokenCredential, { httpClient, retryOptions: { maxTries: 1 } }),
  );
  return { cache, requests };
}

function context(url: string = `${ACCOUNT}/mycontainer/blob.txt`): SessionContext {
  return { url: new URL(url) };
}

describe("TokenCredentialSessionCache", () => {
  describe("acquires and caches sessions", () => {
    it("returns an active session with the refresh buffer applied", async () => {
      const expiration = new Date(Date.now() + 5 * 60 * 1000);
      expiration.setMilliseconds(0);
      const token = "the-session-token";
      const { cache } = cacheWith(() => ({
        status: 201,
        body: createSessionBody(expiration, token),
      }));

      const session = await cache.getSession(context());

      assert.strictEqual(session.kind, "session");
      assert.strictEqual(session.kind === "session" && session.sessionToken, token);
      assert.strictEqual(session.kind === "session" && session.sessionKey, SESSION_KEY);
      assert.strictEqual(session.expiresOnTimestamp, expiration.getTime());
      assert.strictEqual(
        session.refreshAfterTimestamp,
        expiration.getTime() - SESSION_REFRESH_BUFFER_MS,
      );
    });

    it("creates one session per container and reuses it across blobs", async () => {
      const { cache, requests } = cacheWith(sessionIssuer());

      await cache.getSession(context(`${ACCOUNT}/mycontainer/one.txt`));
      await cache.getSession(context(`${ACCOUNT}/mycontainer/two.txt`));
      await cache.getSession(context(`${ACCOUNT}/mycontainer/nested/three.txt`));

      assert.strictEqual(requests.length, 1);
    });

    it("bounds the cache, evicting the least recently used container", async () => {
      const { cache, requests } = cacheWith(sessionIssuer());
      const touch = (container: string): Promise<unknown> =>
        cache.getSession(context(`${ACCOUNT}/${container}/blob.txt`));

      // Fill the cache exactly, then keep "container0" hot so it is no longer the oldest entry.
      for (let i = 0; i < MAX_CACHED_CONTAINERS; i++) {
        await touch(`container${i}`);
      }
      await touch("container0");
      assert.strictEqual(requests.length, MAX_CACHED_CONTAINERS, "each container minted once");

      // One container past the bound evicts the least recently used, which is now "container1".
      await touch("overflow");
      await touch("container0");
      assert.strictEqual(
        requests.length,
        MAX_CACHED_CONTAINERS + 1,
        "a recently used container must survive eviction",
      );

      await touch("container1");
      assert.strictEqual(
        requests.length,
        MAX_CACHED_CONTAINERS + 2,
        "the least recently used container must have been evicted and re-acquired",
      );
    });

    it("keeps other sessions when two downloads invalidate the same session across eviction", async () => {
      const { cache, requests } = cacheWith(sessionIssuer());
      const first = context(`${ACCOUNT}/first/blob.txt`);
      const session = await cache.getSession(first);

      for (let i = 0; i < MAX_CACHED_CONTAINERS - 1; i++) {
        await cache.getSession(context(`${ACCOUNT}/container${i}/blob.txt`));
      }

      // The first 401 must not make the oldest entry look recently used.
      cache.invalidateSession(first, session);
      await cache.getSession(context(`${ACCOUNT}/overflow/blob.txt`));

      // The second 401 arrives after eviction and must not put the entry back.
      cache.invalidateSession(first, session);
      await cache.getSession(context(`${ACCOUNT}/container0/blob.txt`));

      assert.lengthOf(
        requests,
        MAX_CACHED_CONTAINERS + 1,
        "a late 401 must not evict another container's session",
      );
    });

    it("mints a separate session for each container", async () => {
      const { cache, requests } = cacheWith(sessionIssuer());

      await cache.getSession(context(`${ACCOUNT}/first/blob.txt`));
      await cache.getSession(context(`${ACCOUNT}/second/blob.txt`));

      assert.strictEqual(requests.length, 2);
      assert.isTrue(requests[0].url.includes("/first"));
      assert.isTrue(requests[1].url.includes("/second"));
    });

    it("treats container names case-insensitively", async () => {
      const { cache, requests } = cacheWith(sessionIssuer());

      await cache.getSession(context(`${ACCOUNT}/MyContainer/blob.txt`));
      await cache.getSession(context(`${ACCOUNT}/mycontainer/blob.txt`));

      assert.strictEqual(requests.length, 1);
    });

    it("issues Create Session against the container, never carrying a SAS", async () => {
      const sasUrl = `${ACCOUNT}/mycontainer/blob.txt?sv=2025-01-01&sig=fake`;
      const { cache, requests } = cacheWith(sessionIssuer(), sasUrl);

      await cache.getSession(context(sasUrl));

      const [request] = requests;
      const url = new URL(request.url);
      assert.strictEqual(url.origin, ACCOUNT);
      assert.strictEqual(url.pathname, "/mycontainer");
      assert.deepEqual(Object.fromEntries(url.searchParams), {
        restype: "container",
        comp: "session",
      });
      assert.strictEqual(request.method, "POST");
    });

    it("re-acquires only for the invalidated container", async () => {
      const { cache, requests } = cacheWith(sessionIssuer());

      const firstBlob = context(`${ACCOUNT}/first/blob.txt`);
      const secondBlob = context(`${ACCOUNT}/second/blob.txt`);
      const first = await cache.getSession(firstBlob);
      await cache.getSession(secondBlob);
      assert.strictEqual(requests.length, 2);

      cache.invalidateSession(firstBlob, first);

      await cache.getSession(firstBlob);
      await cache.getSession(secondBlob);

      assert.strictEqual(requests.length, 3, "only the invalidated container re-acquires");
    });
  });

  describe("classifies Create Session failures", () => {
    const fallbackCases: { name: string; response: FakeResponse }[] = [
      {
        name: "400 FeatureNotEnabled",
        response: { status: 400, headers: { "x-ms-error-code": "FeatureNotEnabled" } },
      },
      {
        name: "400 featurenotenabled (case-insensitive)",
        response: { status: 400, headers: { "x-ms-error-code": "featurenotenabled" } },
      },
      {
        name: "403 Forbidden",
        response: { status: 403, headers: { "x-ms-error-code": "AuthorizationFailure" } },
      },
      {
        name: "500 InternalError",
        response: { status: 500, headers: { "x-ms-error-code": "InternalError" } },
      },
      {
        name: "503 ServerBusy",
        response: { status: 503, headers: { "x-ms-error-code": "ServerBusy" } },
      },
    ];

    for (const { name, response } of fallbackCases) {
      it(`falls back to bearer on ${name}`, async () => {
        const { cache } = cacheWith(() => response);

        const session = await cache.getSession(context());

        assert.strictEqual(session.kind, "bearerFallback");
      });
    }

    it("warns when it falls back, so a silently session-less account is diagnosable", async () => {
      const messages: string[] = [];
      const originalLog = AzureLogger.log;
      const originalLevel = getLogLevel();
      setLogLevel("warning");
      AzureLogger.log = (...args: unknown[]) => messages.push(args.join(" "));

      try {
        const { cache } = cacheWith(() => ({
          status: 403,
          headers: { "x-ms-error-code": "AuthorizationFailure" },
        }));

        await cache.getSession(context());
      } finally {
        AzureLogger.log = originalLog;
        setLogLevel(originalLevel);
      }

      assert.isTrue(
        messages.some(
          (message) => message.includes("mycontainer") && message.includes("AuthorizationFailure"),
        ),
        `expected a warning naming the container and the reason, got: ${JSON.stringify(messages)}`,
      );
    });

    const rethrowCases: { name: string; response: FakeResponse }[] = [
      {
        name: "400 with an unrelated error code",
        response: { status: 400, headers: { "x-ms-error-code": "InvalidQueryParameterValue" } },
      },
      {
        name: "404 ContainerNotFound",
        response: { status: 404, headers: { "x-ms-error-code": "ContainerNotFound" } },
      },
      {
        name: "401 NoAuthenticationInformation",
        response: { status: 401, headers: { "x-ms-error-code": "NoAuthenticationInformation" } },
      },
    ];

    for (const { name, response } of rethrowCases) {
      it(`surfaces ${name} to the caller`, async () => {
        const { cache } = cacheWith(() => response);

        await expect(cache.getSession(context())).rejects.toThrow();
      });
    }

    it("caches the fallback so a failing container is only probed once", async () => {
      const { cache, requests } = cacheWith(() => ({
        status: 403,
        headers: { "x-ms-error-code": "AuthorizationFailure" },
      }));

      for (let i = 0; i < 5; i++) {
        const session = await cache.getSession(context(`${ACCOUNT}/mycontainer/blob${i}.txt`));
        assert.strictEqual(session.kind, "bearerFallback");
      }

      assert.strictEqual(requests.length, 1, "the cooldown must suppress repeat attempts");
    });

    it("probes once for the whole account when sessions are turned off", async () => {
      const { cache, requests } = cacheWith(() => ({
        status: 400,
        headers: { "x-ms-error-code": "FeatureNotEnabled" },
      }));

      // Past the cache bound on purpose: eviction must not reopen an account-wide answer.
      for (let i = 0; i < MAX_CACHED_CONTAINERS + 5; i++) {
        const session = await cache.getSession(context(`${ACCOUNT}/container${i}/blob.txt`));
        assert.strictEqual(session.kind, "bearerFallback");
      }

      assert.strictEqual(
        requests.length,
        1,
        "an account-wide opt-out must not be re-probed per container",
      );
    });

    it("does not let one container's permission failure disable the account", async () => {
      const { cache, requests } = cacheWith(() => ({
        status: 403,
        headers: { "x-ms-error-code": "AuthorizationFailure" },
      }));

      await cache.getSession(context(`${ACCOUNT}/first/blob.txt`));
      await cache.getSession(context(`${ACCOUNT}/second/blob.txt`));

      assert.strictEqual(requests.length, 2, "a denial on one container says nothing about others");
    });
  });
});
