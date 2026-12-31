// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { ClientContext } from "../../../../src/ClientContext.js";
import type { PartitionKeyRange } from "../../../../src/client/Container/PartitionKeyRange.js";
import type { Resource } from "../../../../src/client/Resource.js";
import { ResourceType } from "../../../../src/common/index.js";
import { CosmosDbDiagnosticLevel } from "../../../../src/diagnostics/CosmosDbDiagnosticLevel.js";
import { PipelinedQueryExecutionContext } from "../../../../src/queryExecutionContext/pipelinedQueryExecutionContext.js";
import { QueryIterator } from "../../../../src/queryIterator.js";
import type { QueryInfo } from "../../../../src/request/ErrorResponse.js";
import { getEmptyCosmosDiagnostics } from "../../../../src/utils/diagnostics.js";
import {
  createDummyDiagnosticNode,
  createTestClientContext,
} from "../../../public/common/TestHelpers.js";
import { describe, it, assert, vi } from "vitest";

describe("PipelineQueryExecutionContext", () => {
  describe.skip("fetchMore", () => {
    const collectionLink = "/dbs/testDb/colls/testCollection"; // Sample collection link
    const query = "SELECT * FROM c"; // Example query string or SqlQuerySpec object
    const queryInfo: QueryInfo = {
      distinctType: "None",
      top: null,
      offset: null,
      limit: null,
      orderBy: ["Ascending"],
      rewrittenQuery: "SELECT * FROM c",
      groupByExpressions: [],
      aggregates: [],
      groupByAliasToAggregateType: {},
      hasNonStreamingOrderBy: false,
      hasSelectValue: false,
    };
    const partitionedQueryExecutionInfo = {
      queryRanges: [
        {
          min: "00",
          max: "AA",
          isMinInclusive: true, // Whether the minimum value is inclusive
          isMaxInclusive: false,
        },
        {
          min: "AA",
          max: "BB",
          isMinInclusive: true, // Whether the minimum value is inclusive
          isMaxInclusive: false,
        },
        {
          min: "BB",
          max: "FF",
          isMinInclusive: true, // Whether the minimum value is inclusive
          isMaxInclusive: false,
        },
      ],
      queryInfo: queryInfo,
      partitionedQueryExecutionInfoVersion: 1,
    };
    const correlatedActivityId = "sample-activity-id"; // Example correlated activity ID
    // Mock dependencies for ClientContext
    const cosmosClientOptions = {
      endpoint: "https://your-cosmos-db.documents.azure.com:443/",
      key: "your-cosmos-db-key",
      userAgentSuffix: "MockClient",
    };

    const diagnosticLevel = CosmosDbDiagnosticLevel.info;

    const createMockDocument = (
      id: string,
      name: string,
      value: string,
    ): {
      id: string;
      _rid: string;
      _ts: number;
      _self: string;
      _etag: string;
      name: string;
      value: string;
    } => ({
      id,
      _rid: "sample-rid-2",
      _ts: Date.now(),
      _self: "/dbs/sample-db/colls/sample-collection/docs/sample-id-2",
      _etag: "sample-etag-2",
      name: name,
      value: value,
    });

    it("should fetch more with enableQueryControl false as default", async () => {
      const options = { maxItemCount: 10, maxDegreeOfParallelism: 1 };
      const clientContext = createTestClientContext(cosmosClientOptions, diagnosticLevel);
      const context = new PipelinedQueryExecutionContext(
        clientContext,
        collectionLink,
        query,
        options,
        partitionedQueryExecutionInfo,
        correlatedActivityId,
        false,
      );
      // Mock the endpoint's fetchMore method to return 3 documents in every call
      context["endpoint"] = {
        fetchMore: async () => {
          return {
            result: [
              createMockDocument("1", "doc1", "value1"),
              createMockDocument("2", "doc2", "value2"),
              createMockDocument("3", "doc3", "value3"),
            ],
            headers: {},
            diagnostics: getEmptyCosmosDiagnostics(),
          };
        },
        nextItem: async () => null,
        hasMoreResults: () => false,
      };

      const response = await context.fetchMore(createDummyDiagnosticNode());
      const result = response.result;

      // Verify the result
      assert.strictEqual(result.length, 10);
      assert.strictEqual(result[0].id, "1");
      assert.strictEqual(result[1].id, "2");
      assert.strictEqual(result[2].id, "3");
    });

    it("should fetch more when empty results are returned initially by document producers", async () => {
      const options = { maxItemCount: 10, maxDegreeOfParallelism: 1 };
      const clientContext = createTestClientContext(cosmosClientOptions, diagnosticLevel);
      const context = new PipelinedQueryExecutionContext(
        clientContext,
        collectionLink,
        query,
        options,
        partitionedQueryExecutionInfo,
        correlatedActivityId,
        false,
      );
      let i = 0;
      context["endpoint"] = {
        fetchMore: async () => {
          if (i < 3) {
            i++;
            return {
              result: { buffer: [] },
              headers: {},
              diagnostics: getEmptyCosmosDiagnostics(),
            };
          }
          return {
            result: {
              buffer: [
                createMockDocument("1", "doc1", "value1"),
                createMockDocument("2", "doc2", "value2"),
                createMockDocument("3", "doc3", "value3"),
              ],
            },
            headers: {},
            diagnostics: getEmptyCosmosDiagnostics(),
          };
        },
        nextItem: async () => null,
        hasMoreResults: () => true,
      };

      const response = await context.fetchMore(createDummyDiagnosticNode());

      const result = response.result;
      assert.strictEqual(result.length, 10);
    });

    it("should return result when result size < maxItemCount", async () => {
      const options = { maxItemCount: 10, maxDegreeOfParallelism: 1 };
      const clientContext = createTestClientContext(cosmosClientOptions, diagnosticLevel);
      const context = new PipelinedQueryExecutionContext(
        clientContext,
        collectionLink,
        query,
        options,
        partitionedQueryExecutionInfo,
        correlatedActivityId,
        false,
      );
      let i = 0;
      context["endpoint"] = {
        fetchMore: async () => {
          if (i < 1) {
            i++;
            return {
              result: {
                buffer: [
                  createMockDocument("1", "doc1", "value1"),
                  createMockDocument("2", "doc2", "value2"),
                  createMockDocument("3", "doc3", "value3"),
                ],
              },
              headers: {},
              diagnostics: getEmptyCosmosDiagnostics(),
            };
          }
          return {
            result: undefined,
            headers: {},
            diagnostics: getEmptyCosmosDiagnostics(),
          };
        },
        nextItem: async () => null,
        hasMoreResults: () => true,
      };

      const response = await context.fetchMore(createDummyDiagnosticNode());
      const result = response.result;
      assert.strictEqual(result.length, 3);
    });

    it("should return undefined when backend has no data", async () => {
      const options = { maxItemCount: 10, maxDegreeOfParallelism: 1 };
      const clientContext = createTestClientContext(cosmosClientOptions, diagnosticLevel);
      const context = new PipelinedQueryExecutionContext(
        clientContext,
        collectionLink,
        query,
        options,
        partitionedQueryExecutionInfo,
        correlatedActivityId,
        false,
      );
      context["endpoint"] = {
        fetchMore: async () => {
          return {
            result: undefined,
            headers: {},
            diagnostics: getEmptyCosmosDiagnostics(),
          };
        },
        nextItem: async () => null,
        hasMoreResults: () => false,
      };

      const response = await context.fetchMore(createDummyDiagnosticNode());
      const result = response.result;
      assert.strictEqual(result, undefined);
    });

    it("should stop on empty array when backend returns empty array and enableQueryControl is true", async () => {
      const options = { maxItemCount: 10, maxDegreeOfParallelism: 1, enableQueryControl: true };
      const clientContext = createTestClientContext(cosmosClientOptions, diagnosticLevel);
      const context = new PipelinedQueryExecutionContext(
        clientContext,
        collectionLink,
        query,
        options,
        partitionedQueryExecutionInfo,
        correlatedActivityId,
        true,
      );

      // Mock the continuation token manager to avoid range mapping errors
      Object.defineProperty(context, "continuationTokenManager", {
        value: {
          getUnsupportedQueryType: vi.fn().mockReturnValue(false),
          hasUnprocessedRanges: vi.fn().mockReturnValue(false),
          processRangesForCurrentPage: vi.fn().mockReturnValue({
            endIndex: 0,
            processedRanges: [],
          }),
          setContinuationTokenInHeaders: vi.fn(),
          removePartitionRangeMapping: vi.fn(),
          sliceOrderByItemsArray: vi.fn(),
        } as any,
        writable: false,
        configurable: true,
      });

      let i = 0;
      context["endpoint"] = {
        fetchMore: async () => {
          if (i < 1) {
            i++;
            return {
              result: { buffer: [] },
              headers: {},
              diagnostics: getEmptyCosmosDiagnostics(),
            };
          }
          return {
            result: {
              buffer: [
                createMockDocument("1", "doc1", "value1"),
                createMockDocument("2", "doc2", "value2"),
                createMockDocument("3", "doc3", "value3"),
              ],
            },
            headers: {},
            diagnostics: getEmptyCosmosDiagnostics(),
          };
        },
        nextItem: async () => null,
        hasMoreResults: () => true,
      };

      const response = await context.fetchMore(createDummyDiagnosticNode());
      const result = response.result;
      assert.strictEqual(result.length, 0);

      // Second call should return data
      // Update mocks for second call
      Object.defineProperty(context, "continuationTokenManager", {
        value: {
          getUnsupportedQueryType: vi.fn().mockReturnValue(false),
          hasUnprocessedRanges: vi.fn().mockReturnValue(false),
          processRangesForCurrentPage: vi.fn().mockReturnValue({
            endIndex: 3,
            processedRanges: [],
          }),
          setContinuationTokenInHeaders: vi.fn(),
          removePartitionRangeMapping: vi.fn(),
          sliceOrderByItemsArray: vi.fn(),
        } as any,
        writable: false,
        configurable: true,
      });

      const response2 = await context.fetchMore(createDummyDiagnosticNode());
      const result2 = response2.result;
      assert.strictEqual(result2.length, 3);
    });

    it("enableQueryControl is true and returned data is greater than maxItemCount", async () => {
      const options = { maxItemCount: 2, maxDegreeOfParallelism: 1, enableQueryControl: true };
      const clientContext = createTestClientContext(cosmosClientOptions, diagnosticLevel);
      const context = new PipelinedQueryExecutionContext(
        clientContext,
        collectionLink,
        query,
        options,
        partitionedQueryExecutionInfo,
        correlatedActivityId,
        true,
      );

      // Mock the continuation token manager to avoid range mapping errors
      Object.defineProperty(context, "continuationTokenManager", {
        value: {
          getUnsupportedQueryType: vi.fn().mockReturnValue(false),
          hasUnprocessedRanges: vi.fn().mockReturnValue(false),
          processRangesForCurrentPage: vi.fn().mockReturnValue({
            endIndex: 2, // Return only maxItemCount items
            processedRanges: [],
          }),
          setContinuationTokenInHeaders: vi.fn(),
          removePartitionRangeMapping: vi.fn(),
          sliceOrderByItemsArray: vi.fn(),
        } as any,
        writable: false,
        configurable: true,
      });

      context["endpoint"] = {
        fetchMore: async () => {
          return {
            result: {
              buffer: [
                createMockDocument("1", "doc1", "value1"),
                createMockDocument("2", "doc2", "value2"),
                createMockDocument("3", "doc3", "value3"),
              ],
            },
            headers: {},
            diagnostics: getEmptyCosmosDiagnostics(),
          };
        },
        nextItem: async () => null,
        hasMoreResults: () => true,
      };

      const response = await context.fetchMore(createDummyDiagnosticNode());
      const result = response.result;
      assert.strictEqual(result.length, 2);
    });
  });

  describe("fetchMore with maxItemCount -1", () => {
    const collectionLink = "/dbs/testDb/colls/testCollection";
    const query = "SELECT * FROM c";
    const queryInfo: QueryInfo = {
      distinctType: "None",
      top: null,
      offset: null,
      limit: null,
      orderBy: [],
      rewrittenQuery: "SELECT * FROM c",
      groupByExpressions: [],
      aggregates: [],
      groupByAliasToAggregateType: {},
      hasNonStreamingOrderBy: false,
      hasSelectValue: false,
    };
    const partitionedQueryExecutionInfo = {
      queryRanges: [{ min: "", max: "FF", isMinInclusive: true, isMaxInclusive: false }],
      queryInfo: queryInfo,
      partitionedQueryExecutionInfoVersion: 1,
    };
    const cosmosClientOptions = {
      endpoint: "https://your-cosmos-db.documents.azure.com:443/",
      key: "your-cosmos-db-key",
      userAgentSuffix: "MockClient",
    };

    // An endpoint that serves two pages of documents and is then exhausted.
    const createPagedEndpoint = (): {
      fetchMore: () => Promise<any>;
      nextItem: () => Promise<any>;
      hasMoreResults: () => boolean;
      calls: () => number;
    } => {
      const pages = [
        [{ id: "1" }, { id: "2" }],
        [{ id: "3" }, { id: "4" }, { id: "5" }],
      ];
      let calls = 0;
      return {
        fetchMore: async () => {
          const buffer = pages[calls++] ?? [];
          return { result: { buffer }, headers: {}, diagnostics: getEmptyCosmosDiagnostics() };
        },
        nextItem: async () => null,
        hasMoreResults: () => calls < pages.length,
        calls: () => calls,
      };
    };

    // Serves a single partition key range so that building the pipeline does not call the service.
    const stubPartitionKeyRanges = (clientContext: ClientContext): void => {
      vi.spyOn(clientContext, "queryPartitionKeyRanges").mockReturnValue({
        fetchAllInternal: vi.fn().mockResolvedValue({
          resources: [
            {
              id: "0",
              _rid: "range-rid",
              minInclusive: "",
              maxExclusive: "FF",
              _etag: "sample-etag",
              _self: "/dbs/testDb/colls/testCollection/pkranges/0",
              throughputFraction: 1.0,
              status: "Online",
            },
          ],
          headers: { "x-ms-request-charge": "0" },
          code: 200,
        }),
      } as unknown as QueryIterator<PartitionKeyRange>);
    };

    it("reads every document instead of looping without fetching", async () => {
      const clientContext = createTestClientContext(
        cosmosClientOptions,
        CosmosDbDiagnosticLevel.info,
      );
      stubPartitionKeyRanges(clientContext);
      const context = new PipelinedQueryExecutionContext(
        clientContext,
        collectionLink,
        query,
        { maxItemCount: -1, maxDegreeOfParallelism: 1 },
        partitionedQueryExecutionInfo,
        "sample-activity-id",
        false,
      );
      const endpoint = createPagedEndpoint();
      context["endpoint"] = endpoint;
      context["fetchImplementation"]["endpoint"] = endpoint;

      const ids: string[] = [];
      // Bounded so that a fetcher that never makes progress fails instead of hanging.
      for (let i = 0; i < 10 && context.hasMoreResults(); i++) {
        const response = await context.fetchMore(createDummyDiagnosticNode());
        ids.push(...(response.result ?? []).map((doc: { id: string }) => doc.id));
      }

      assert.deepEqual(ids, ["1", "2", "3", "4", "5"]);
      assert.strictEqual(endpoint.calls(), 2);
      assert.isFalse(context.hasMoreResults());
    });

    it("fetchAll returns every document when the pages add up to a very large response", async () => {
      const clientContext = createTestClientContext(
        cosmosClientOptions,
        CosmosDbDiagnosticLevel.info,
      );
      stubPartitionKeyRanges(clientContext);
      vi.spyOn(clientContext, "getQueryPlan").mockResolvedValue({
        result: partitionedQueryExecutionInfo,
        headers: {},
        code: 200,
      });
      // Many small backend pages. With no page size limit they reach QueryIterator as a single
      // response with more items than can be passed as arguments to one function call.
      const pageCount = 250;
      const itemsPerPage = 1000;
      let pagesServed = 0;
      vi.spyOn(clientContext, "queryFeed").mockImplementation(async () => {
        const firstId = pagesServed * itemsPerPage;
        pagesServed++;
        return {
          result: Array.from({ length: itemsPerPage }, (_, i) => ({
            id: String(firstId + i),
          })) as unknown as Resource,
          headers: pagesServed < pageCount ? { "x-ms-continuation": `token-${pagesServed}` } : {},
          code: 200,
        };
      });

      const iterator = new QueryIterator<{ id: string }>(
        clientContext,
        query,
        { maxItemCount: -1, forceQueryPlan: true },
        async () => ({ result: [] as unknown as Resource, headers: {} }),
        collectionLink,
        ResourceType.item,
      );
      const { resources } = await iterator.fetchAll();

      assert.strictEqual(pagesServed, pageCount);
      assert.strictEqual(resources.length, pageCount * itemsPerPage);
      assert.strictEqual(resources[0].id, "0");
      assert.strictEqual(resources[resources.length - 1].id, String(pageCount * itemsPerPage - 1));
    });
  });
});
