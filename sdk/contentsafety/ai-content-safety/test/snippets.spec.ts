// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  BlocklistClient,
  ContentProvenanceClient,
  ContentSafetyClient,
  restorePoller,
} from "../src/index.js";
import { DefaultAzureCredential, InteractiveBrowserCredential } from "@azure/identity";
import { setLogLevel } from "@azure/logger";
import { createHash } from "node:crypto";
import { describe, it } from "vitest";

describe("snippets", () => {
  it("ReadmeSampleCreateClients_Node", async () => {
    const credential = new DefaultAzureCredential();
    const contentSafetyClient = new ContentSafetyClient("<endpoint>", credential);
    const contentProvenanceClient = new ContentProvenanceClient("<endpoint>", credential);
    const blocklistClient = new BlocklistClient("<endpoint>", credential);
  });

  it("ReadmeSampleCreateContentSafetyClient_Browser", async () => {
    const credential = new InteractiveBrowserCredential({
      tenantId: "<YOUR_TENANT_ID>",
      clientId: "<YOUR_CLIENT_ID>",
    });
    const client = new ContentSafetyClient("<endpoint>", credential);
  });

  it("ReadmeSampleUnifiedModerate", async () => {
    const client = new ContentSafetyClient("<endpoint>", new DefaultAzureCredential());

    async function moderateInput(): Promise<void> {
      const input = { content: "Text to evaluate", role: "user" as const };
      const result = await client.unifiedModerate(
        {
          spec: "agent-hooks/0.1",
          interceptionPoint: "input",
          createdAt: new Date(),
          sequence: 1,
          agent: { id: "<agent-id>", framework: "custom" },
          session: { id: "<session-id>" },
          input,
          target: input,
        },
        { policyId: "<policy-id>" },
      );
      console.log(result.verdict.decision, result.extensions.aacs.receipt.profile);
    }

    void moderateInput;
  });

  it("ReadmeSampleVerifyRequestBinding", async () => {
    const client = new ContentSafetyClient("<endpoint>", new DefaultAzureCredential());
    const loneSurrogate = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/;

    function canonicalizeJcs(value: unknown): string {
      if (value === null || typeof value === "boolean") {
        return JSON.stringify(value);
      }
      if (typeof value === "number") {
        if (!Number.isFinite(value)) {
          throw new TypeError("RFC 8785 JSON cannot serialize non-finite numbers.");
        }
        return JSON.stringify(value);
      }
      if (typeof value === "string") {
        if (loneSurrogate.test(value)) {
          throw new TypeError("RFC 8785 JSON cannot serialize lone UTF-16 surrogates.");
        }
        return JSON.stringify(value);
      }
      if (Array.isArray(value)) {
        return `[${value.map((item) => canonicalizeJcs(item)).join(",")}]`;
      }
      const record = value as Record<string, unknown>;
      const keys = Object.keys(record)
        .filter((key) => record[key] !== undefined)
        .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
      return `{${keys.map((key) => `${canonicalizeJcs(key)}:${canonicalizeJcs(record[key])}`).join(",")}}`;
    }

    async function moderateAndVerifyBinding(): Promise<void> {
      const input = { content: "Text to evaluate", role: "user" as const };
      let wireUrl = "";
      let wireBody = "";
      const result = await client.unifiedModerate(
        {
          spec: "agent-hooks/0.1",
          interceptionPoint: "input",
          createdAt: new Date(),
          sequence: 1,
          agent: { id: "<agent-id>", framework: "custom" },
          session: { id: "<session-id>" },
          input,
          target: input,
        },
        {
          policyId: "<policy-id>",
          onResponse: (rawResponse) => {
            if (rawResponse.status === 200 && typeof rawResponse.request.body === "string") {
              wireUrl = rawResponse.request.url;
              wireBody = rawResponse.request.body;
            }
          },
        },
      );

      if (!wireUrl || !wireBody) {
        throw new Error("Missing serialized wire request from onResponse.");
      }

      const searchParams = new URL(wireUrl).searchParams;
      const selectors = searchParams.has("policyId")
        ? { policyId: searchParams.get("policyId") ?? undefined }
        : {
            targetResourceId: searchParams.get("targetResourceId") ?? undefined,
            selectedPolicyId: searchParams.get("selectedPolicyId") ?? undefined,
            selectedPolicyRevision: searchParams.get("selectedPolicyRevision") ?? undefined,
            selectedPolicySemanticDigest:
              searchParams.get("selectedPolicySemanticDigest") ?? undefined,
          };
      const bindingInput = {
        apiVersion: searchParams.get("api-version"),
        context: JSON.parse(wireBody) as unknown,
        selectors,
      };
      const expectedDigest = `sha256:${createHash("sha256")
        .update(canonicalizeJcs(bindingInput), "utf8")
        .digest("hex")}`;
      const { requestBinding } = result.extensions.aacs.receipt;
      if (
        requestBinding.algorithm !== "sha256" ||
        requestBinding.canonicalization !== "rfc8785" ||
        requestBinding.digest !== expectedDigest
      ) {
        throw new Error("Receipt requestBinding does not match the serialized wire request.");
      }
    }

    void moderateAndVerifyBinding;
  });

  it("ReadmeSampleDetectProvenance", async () => {
    const client = new ContentProvenanceClient("<endpoint>", new DefaultAzureCredential());

    async function detectProvenance(): Promise<void> {
      const poller = client.detect({ content: { uri: "<media-blob-uri>" } });
      const result = await poller.pollUntilDone();
      console.log(result.outcome);
    }

    void detectProvenance;
  });

  it("ReadmeSampleRestoreProvenancePoller", async () => {
    const client = new ContentProvenanceClient("<endpoint>", new DefaultAzureCredential());

    async function resumeDetection(serializedState: string): Promise<void> {
      const poller = restorePoller(client, serializedState, client.detect.bind(client));
      const result = await poller.pollUntilDone();
      console.log(result.outcome);
    }

    void resumeDetection;
  });

  it("ReadmeSampleUpdateBlocklist", async () => {
    const client = new BlocklistClient("<endpoint>", new DefaultAzureCredential());

    async function updateBlocklist(): Promise<void> {
      const result = await client.createOrUpdateTextBlocklist("<blocklist-name>", {
        description: "Blocklist description",
      });
      console.log(result.blocklistName);
    }

    void updateBlocklist;
  });

  it("ReadmeSampleListBlocklistItemPages", async () => {
    const client = new BlocklistClient("<endpoint>", new DefaultAzureCredential());

    async function listBlocklistItemPages(): Promise<void> {
      const pages = client.listTextBlocklistItems("<blocklist-name>").byPage({ maxPageSize: 20 });
      for await (const page of pages) {
        for (const item of page) {
          console.log(item.blocklistItemId, item.text);
        }
      }
    }

    void listBlocklistItemPages;
  });

  it("SetLogLevel", async () => {
    setLogLevel("info");
  });
});
