// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, expect, it } from "vitest";
import type { TokenCredential } from "@azure/core-auth";
import {
  createHttpHeaders,
  type HttpClient,
  type PipelineRequest,
} from "@azure/core-rest-pipeline";
import {
  KnownSearchAudience,
  KnowledgeRetrievalClient,
  SearchClient,
  SearchIndexClient,
  SearchIndexerClient,
} from "../../../src/index.js";

function createCaptureHarness(): {
  scopesRequested: (string | string[])[];
  credential: TokenCredential;
  httpClient: HttpClient;
} {
  const scopesRequested: (string | string[])[] = [];
  const credential: TokenCredential = {
    async getToken(scopes) {
      scopesRequested.push(scopes);
      return { token: "mock-token", expiresOnTimestamp: Date.now() + 60_000 };
    },
  };
  const httpClient: HttpClient = {
    async sendRequest(request: PipelineRequest) {
      return {
        request,
        status: 200,
        headers: createHttpHeaders({ "content-type": "application/json" }),
        bodyAsText: JSON.stringify({ value: [] }),
      };
    },
  };
  return { scopesRequested, credential, httpClient };
}

describe("Generated serviceConfigurations audience resolution", () => {
  it("uses public, government, china, custom, and explicit scope precedence across all 4 clients", async () => {
    const endpoint = "https://example.search.windows.net";

    // Default (public) on SearchClient
    {
      const { scopesRequested, credential, httpClient } = createCaptureHarness();
      const client = new SearchClient(endpoint, "hotels", credential, {
        httpClient,
        retryOptions: { maxRetries: 0 },
      });
      await client.getDocumentsCount();
      expect(scopesRequested).toEqual([["https://search.azure.com/.default"]]);
    }

    // KnownSearchAudience.AzureGovernment on SearchIndexClient
    {
      const { scopesRequested, credential, httpClient } = createCaptureHarness();
      const client = new SearchIndexClient(endpoint, credential, {
        audience: KnownSearchAudience.AzureGovernment,
        httpClient,
        retryOptions: { maxRetries: 0 },
      });
      await client.listSynonymMaps();
      expect(scopesRequested).toEqual([["https://search.azure.us/.default"]]);
    }

    // KnownSearchAudience.AzureChina on SearchIndexerClient
    {
      const { scopesRequested, credential, httpClient } = createCaptureHarness();
      const client = new SearchIndexerClient(endpoint, credential, {
        audience: KnownSearchAudience.AzureChina,
        httpClient,
        retryOptions: { maxRetries: 0 },
      });
      await client.listIndexers();
      expect(scopesRequested).toEqual([["https://search.azure.cn/.default"]]);
    }

    // Audience already ending with /.default on KnowledgeRetrievalClient (no double /.default)
    {
      const { scopesRequested, credential, httpClient } = createCaptureHarness();
      const client = new KnowledgeRetrievalClient(endpoint, "kb", credential, {
        audience: "https://custom.search.example.com/.default",
        httpClient,
        retryOptions: { maxRetries: 0 },
      });
      await client.retrieve({ messages: [] });
      expect(scopesRequested).toEqual([["https://custom.search.example.com/.default"]]);
    }

    // Explicit credentials.scopes overrides audience on SearchClient
    {
      const { scopesRequested, credential, httpClient } = createCaptureHarness();
      const client = new SearchClient(endpoint, "hotels", credential, {
        audience: KnownSearchAudience.AzureGovernment,
        credentials: { scopes: ["https://override.example.com/.default"] },
        httpClient,
        retryOptions: { maxRetries: 0 },
      });
      await client.getDocumentsCount();
      expect(scopesRequested).toEqual([["https://override.example.com/.default"]]);
    }
  });
});
