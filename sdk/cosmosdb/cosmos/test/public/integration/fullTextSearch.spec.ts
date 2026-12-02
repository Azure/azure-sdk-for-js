// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { ContainerDefinition, Container, SqlQuerySpec } from "../../../src/index.js";
import { getTestContainer, readAndParseJSONFile } from "../common/TestHelpers.js";
import {
  expectedFullTextSearchOrder,
  type RankingExpectation,
  type RankingInput,
} from "../common/fullTextSearchHelpers.js";
import { HybridSearchQueryResult } from "../../../src/request/hybridSearchQueryResult.js";
import { HybridQueryExecutionContext } from "../../../src/queryExecutionContext/hybridQueryExecutionContext.js";
import { describe, it, assert, beforeAll, afterAll, vi } from "vitest";

describe("FTSQuery", { timeout: 20000 }, () => {
  const partitionKey = "index";
  let container: Container;
  let rankingInputs: RankingInput[];
  let componentDirections: (1 | -1)[];
  const johnOrUnitedStatesIndexes = [2, 22, 24, 49, 51, 54, 57, 61, 75, 76, 77, 80, 85];
  const containerDefinition: ContainerDefinition = {
    id: "sample container",
    indexingPolicy: {
      includedPaths: [
        {
          path: "/*",
        },
      ],
      compositeIndexes: [
        [
          { path: "/index", order: "ascending" },
          { path: "/mixedTypefield", order: "ascending" },
        ],
      ],
    },
    partitionKey: {
      paths: ["/" + partitionKey],
    },
  };

  const sampleVector = [
    0.02, 0, -0.02, 0, -0.04, -0.01, -0.04, -0.01, 0.06, 0.08, -0.05, -0.04, -0.03, 0.05, -0.03, 0,
    -0.03, 0, 0.05, 0, 0.03, 0.02, 0, 0.04, 0.05, 0.03, 0, 0, 0, -0.03, -0.01, 0.01, 0, -0.01,
    -0.03, -0.02, -0.05, 0.01, 0, 0.01, 0, 0.01, -0.03, -0.02, 0.02, 0.02, 0.04, 0.01, 0.04, 0.02,
    -0.01, -0.01, 0.02, 0.01, 0.02, -0.04, -0.01, 0.06, -0.01, -0.03, -0.04, -0.01, -0.01, 0, 0.03,
    -0.02, 0.03, 0.05, 0.01, 0.04, 0.05, -0.05, -0.01, 0.03, 0.02, -0.02, 0, -0.02, -0.02, -0.04,
    0.01, -0.05, 0.01, 0.05, 0, -0.02, 0.03, -0.07, 0.05, 0.02, 0.03, 0.05, 0.05, -0.01, 0.03,
    -0.08, -0.01, -0.03, 0.04, -0.01, -0.02, -0.01, -0.02, -0.03, 0.03, 0.03, -0.04, 0.04, 0.02, 0,
    0.03, -0.02, -0.04, 0.02, 0.01, 0.02, -0.01, 0.03, 0.02, 0.01, -0.02, 0, 0.02, 0, -0.01, 0.02,
    -0.05, 0.03, 0.03, 0.04, -0.02, 0.04, -0.04, 0.03, 0.03, -0.03, 0, 0.02, 0.06, 0.02, 0.02,
    -0.01, 0.03, 0, -0.03, -0.06, 0.02, 0, 0.02, -0.04, -0.05, 0.01, 0.02, 0.02, 0.07, 0.05, -0.01,
    0.03, -0.03, -0.06, 0.04, 0.01, -0.01, 0.04, 0.02, 0.03, -0.03, 0.03, -0.01, 0.03, -0.04, -0.02,
    0.02, -0.02, -0.03, -0.02, 0.02, -0.01, -0.05, -0.07, 0.02, -0.01, 0, -0.01, -0.02, -0.02,
    -0.03, -0.03, 0, -0.08, -0.01, 0, -0.01, -0.03, 0.01, 0, -0.02, -0.03, -0.04, -0.01, 0.02, 0, 0,
    -0.04, 0.04, -0.01, 0.04, 0, -0.06, 0.02, 0.03, 0.01, 0.06, -0.02, 0, 0.01, 0.01, 0.01, 0,
    -0.02, 0.03, 0.02, 0.01, -0.01, -0.05, 0.03, -0.04, 0, 0.01, -0.02, -0.04, 0.02, 0, 0.09, -0.04,
    -0.01, 0.02, 0.01, -0.03, 0.04, 0.02, -0.02, -0.02, -0.01, 0.01, -0.04, -0.01, 0.02, 0, 0, 0.07,
    0.02, 0, 0, -0.01, 0.01, 0.03, -0.02, 0, 0.03, -0.02, -0.07, -0.04, -0.03, 0, -0.03, -0.02, 0,
    -0.02, -0.02, -0.05, -0.02, 0, 0.05, 0.01, -0.01, -0.04, 0.02, 0, 0, 0.03, 0.02, -0.03, -0.01,
    -0.02, 0.06, -0.02, 0.01, 0.01, 0.04, -0.04, 0.06, -0.02, 0.01, 0.03, 0.01, 0.02, -0.02, 0.01,
    -0.04, 0.05, -0.03, 0.01, -0.01, 0, -0.03, -0.03, 0.04, 0.02, -0.03, -0.03, -0.02, 0.06, 0.04,
    -0.01, 0.01, 0.01, -0.01, -0.02, -0.02, 0.04, 0.01, -0.01, 0.01, -0.01, 0, 0.01, -0.04, 0.01, 0,
    -0.04, 0.05, 0.01, 0.01, 0.09, -0.04, -0.02, 0.04, 0, 0.04, -0.04, -0.04, 0, 0, -0.01, 0.05,
    -0.01, 0.02, 0.01, -0.03, 0, -0.06, 0.02, 0.04, 0.01, 0.03, 0.01, -0.04, 0, 0.01, 0.05, 0.02,
    -0.02, 0.02, 0, -0.02, -0.04, -0.07, -0.02, -0.05, 0.06, 0.01, 0.02, -0.03, 0.06, -0.01, -0.02,
    -0.02, -0.01, 0, -0.05, 0.06, -0.05, 0, -0.02, -0.02, 0, -0.01, 0.01, 0, -0.01, 0.05, 0.02, 0,
    0.02, -0.02, 0.02, 0, 0.08, -0.02, 0.01, -0.03, 0.02, -0.03, 0, -0.01, -0.02, -0.04, 0.06, 0.01,
    -0.03, -0.03, 0.01, -0.01, 0.01, -0.01, 0.02, -0.03, 0.03, 0.04, 0.02, -0.02, 0.04, 0.01, 0.01,
    0.02, 0.01, 0, -0.03, 0.03, -0.02, -0.03, -0.02, 0.02, 0, -0.01, -0.02, -0.02, 0, -0.01, -0.03,
    0.02, -0.01, 0.01, -0.08, 0.01, -0.04, -0.05, 0.02, -0.01, -0.03, 0.02, 0.01, -0.03, 0.01, 0.02,
    0.03, 0.04, -0.04, 0.02, 0, 0.02, 0.02, 0.04, -0.04, -0.1, 0, 0.05, -0.01, 0.03, 0.05, 0.03,
    -0.02, 0.01, 0.02, -0.05, 0.01, 0, 0.05, -0.01, 0.03, -0.01, 0, 0.04, 0, 0, 0.08, 0.01, 0,
    -0.04, -0.03, 0, -0.02, -0.01, 0.02, 0.03, 0, -0.01, 0, 0, 0, 0.06, 0, 0, 0.01, -0.01, 0.01,
    0.04, 0.07, -0.01, 0.01, 0, -0.01, -0.02, 0.01, 0.01, 0, 0.02, 0.01, 0, -0.02, 0.03, 0.02, 0.06,
    0.02, -0.01, 0.03, 0.02, -0.02, 0.01, -0.01, 0.03, 0.05, 0.02, 0.01, 0, 0, 0.01, 0.03, -0.03,
    -0.01, -0.04, 0.03, -0.02, 0.02, -0.02, -0.01, -0.02, 0.01, -0.04, 0.01, -0.04, 0.03, -0.02,
    -0.02, -0.01, -0.01, 0.07, 0.04, -0.01, 0.08, -0.04, -0.04, 0, 0, -0.01, -0.01, 0.03, -0.04,
    0.02, -0.01, -0.04, 0.02, -0.07, -0.02, 0.02, -0.01, 0.02, 0.01, 0, 0.07, -0.01, 0.03, 0.01,
    -0.05, 0.02, 0.02, -0.01, 0.02, 0.02, -0.03, -0.02, 0.03, -0.01, 0.02, 0, 0, 0.02, -0.01, -0.02,
    0.05, 0.02, 0.01, 0.01, -0.03, -0.05, -0.03, 0.01, 0.03, -0.02, -0.01, -0.01, -0.01, 0.03,
    -0.01, -0.03, 0.02, -0.02, -0.03, -0.02, -0.01, -0.01, -0.01, 0, -0.01, -0.04, -0.02, -0.02,
    -0.03, 0.04, 0.03, 0, -0.02, -0.01, -0.03, -0.01, -0.04, -0.04, 0.02, 0.01, -0.05, 0.04, -0.03,
    0.01, -0.01, -0.03, 0.01, 0.01, 0.01, 0.02, -0.01, -0.02, -0.03, -0.01, -0.01, -0.01, -0.01,
    -0.03, 0, 0.01, -0.02, -0.01, -0.01, 0.01, 0, -0.04, 0.01, -0.01, 0.02, 0, 0, -0.01, 0, 0, 0.03,
    -0.01, -0.06, -0.04, -0.01, 0, 0.02, -0.05, -0.02, 0.02, -0.01, 0.01, 0.01, -0.01, -0.02, 0,
    0.02, -0.01, -0.02, 0.04, -0.01, 0, -0.02, -0.04, -0.03, -0.03, 0, 0.03, -0.01, -0.02, 0, 0.01,
    -0.01, -0.04, 0.01, -0.03, 0.01, 0.03, 0, -0.02, 0, -0.04, -0.02, -0.02, 0.03, -0.02, 0.05,
    0.02, 0.03, -0.02, -0.05, -0.01, 0.02, -0.04, 0.02, 0.01, -0.03, 0.01, 0.02, 0, 0.04, 0, -0.01,
    0.02, 0.01, 0.02, 0.02, -0.02, 0.04, -0.01, 0, -0.01, 0, 0.01, -0.02, -0.04, 0.06, 0.01, 0,
    0.01, -0.02, 0.02, 0.05, 0, 0.03, -0.02, 0.02, -0.03, -0.02, 0.01, 0, 0.06, -0.01, 0, -0.02,
    -0.02, 0.01, -0.01, 0, -0.03, 0.02, 0, -0.01, -0.02, -0.01, 0.03, -0.03, 0, 0, 0, -0.03, -0.06,
    0.04, 0.02, -0.03, -0.06, -0.03, -0.01, -0.03, -0.02, -0.04, 0.01, 0, -0.01, 0.02, -0.01, 0.03,
    0.02, -0.02, -0.01, -0.02, -0.03, -0.01, 0.01, -0.04, 0.04, 0.03, 0.02, 0, -0.07, -0.02, -0.01,
    0, 0.03, -0.01, -0.03, 0, 0.03, 0, -0.01, 0.02, 0.01, 0.02, -0.03, 0, 0.01, -0.02, 0.04, -0.04,
    0, -0.05, 0, -0.02, -0.01, 0.03, 0.01, 0, -0.02, 0, -0.05, 0.01, -0.01, 0, -0.08, -0.01, -0.02,
    0.02, 0.01, -0.01, -0.01, -0.01, 0, 0, -0.01, -0.03, 0, 0, -0.02, 0.05, -0.03, 0.02, 0.01,
    -0.02, 0.01, 0.01, 0, 0.01, -0.01, 0, -0.04, -0.06, 0.03, -0.02, 0, -0.02, 0.01, 0.03, 0.03,
    -0.03, -0.01, 0, 0, 0.01, -0.02, -0.01, -0.01, -0.03, -0.02, 0.03, -0.02, 0.03, 0.01, 0.04,
    -0.04, 0.02, 0.02, 0.02, 0.03, 0, 0.06, -0.01, 0.02, -0.01, 0.01, -0.01, -0.01, -0.03, -0.01,
    0.02, 0.01, 0.01, 0, -0.02, 0.03, 0.02, -0.01, -0.02, 0.01, 0.01, 0.04, -0.01, -0.05, 0, -0.01,
    0, 0.03, -0.01, 0.02, 0.02, -0.04, 0.01, -0.03, -0.02, 0, 0.02, 0, -0.01, 0.02, 0.01, 0.04,
    -0.04, 0, -0.01, -0.02, 0, -0.02, 0.01, -0.02, 0, 0, 0.03, 0.04, -0.01, 0, 0, 0.03, -0.02, 0.01,
    -0.02, 0, -0.03, 0.04, 0, 0.01, 0.04, 0, 0.03, -0.02, 0.01, 0.01, -0.02, 0.02, -0.05, 0.03,
    -0.02, -0.01, 0.01, -0.01, 0.02, 0.04, 0.02, 0, -0.02, 0.02, -0.01, -0.03, -0.06, -0.01, -0.01,
    -0.04, 0.01, -0.01, -0.01, -0.01, -0.02, 0.03, -0.03, 0.05, 0, -0.01, -0.03, 0.03, 0.01, -0.01,
    -0.01, 0, 0.01, 0.01, 0.02, -0.01, 0.02, -0.02, -0.03, 0.03, -0.02, 0.01, 0, -0.03, 0.02, 0.02,
    -0.02, 0.01, 0.02, -0.01, 0.02, 0, 0.02, 0.01, 0, 0.05, -0.03, 0.01, 0.03, 0.04, 0.01, 0.01,
    -0.01, 0.02, -0.03, 0.02, 0.01, 0, -0.01, -0.03, -0.01, 0.02, 0.03, 0, 0.03, 0.02, 0, 0.01,
    0.01, 0.02, 0.01, 0.02, 0.03, 0.01, -0.03, 0.02, 0.01, 0.02, 0.03, -0.01, 0.01, -0.03, -0.01,
    -0.02, 0.01, 0, 0, -0.01, -0.02, -0.01, -0.01, 0.01, 0.06, 0.01, 0, -0.01, 0.01, 0, 0, -0.01,
    -0.01, 0, -0.02, -0.02, -0.01, -0.02, -0.01, -0.05, -0.02, 0.03, 0.02, 0, 0.03, -0.03, -0.03,
    0.03, 0, 0.02, -0.03, 0.04, -0.04, 0, -0.04, 0.04, 0.01, -0.03, 0.01, -0.02, -0.01, -0.04, 0.02,
    -0.01, 0.01, 0.01, 0.02, -0.02, 0.03, -0.01, 0, 0.01, 0, 0.02, 0.01, 0.01, 0.03, -0.06, 0.02, 0,
    -0.02, 0, 0.04, -0.03, 0, 0, -0.02, 0.06, 0.01, -0.03, -0.02, -0.01, -0.03, -0.04, 0.04, 0.03,
    -0.02, 0, 0.03, -0.04, -0.01, -0.02, -0.02, -0.01, 0.02, 0.02, 0.01, 0.01, 0.01, -0.02, -0.02,
    -0.03, -0.01, 0.01, 0, 0, 0, 0.02, -0.04, -0.01, -0.01, 0.04, -0.01, 0.01, -0.01, 0.01, -0.03,
    0.01, -0.01, 0, -0.01, 0.01, 0, 0.01, -0.04, 0.01, 0, 0, 0, 0, 0.02, 0.04, 0.01, 0.01, -0.01,
    -0.02, 0, 0, 0.01, -0.01, 0.01, -0.01, 0, 0.04, -0.01, -0.02, -0.01, -0.01, -0.01, 0, 0, 0.01,
    0.01, 0.04, -0.01, -0.01, 0, -0.03, -0.01, 0.01, -0.01, -0.02, 0.01, -0.02, 0.01, -0.03, 0.02,
    0, 0.03, 0.01, -0.03, -0.01, -0.01, 0.02, 0.01, 0, -0.01, 0.03, -0.04, 0.01, -0.01, -0.03,
    -0.02, 0.02, -0.01, 0, -0.01, 0.02, 0.02, 0.01, 0.03, 0, -0.03, 0, 0.02, -0.03, -0.01, 0.01,
    0.06, -0.01, -0.02, 0.01, 0, 0.04, -0.04, 0.01, -0.02, 0, -0.04, 0, 0.02, 0.02, -0.02, 0.04,
    -0.01, 0.01, 0, 0.03, -0.03, 0.04, -0.01, -0.02, -0.02, 0.01, -0.02, -0.01, 0, -0.03, -0.01,
    0.02, -0.01, -0.05, 0.02, 0.01, 0, -0.02, -0.03, 0, 0, 0, -0.01, 0.02, 0, 0.02, 0.03, -0.02,
    0.02, -0.02, 0.02, -0.01, 0.02, 0, -0.07, -0.01, 0.01, 0.01, -0.01, 0.02, 0, -0.01, 0, 0.01,
    0.01, -0.06, 0.04, 0, -0.04, -0.01, -0.03, -0.04, -0.01, -0.01, 0.03, -0.02, -0.01, 0.02, 0,
    -0.04, 0.01, 0.01, -0.01, 0.02, 0.01, 0.03, -0.01, 0, -0.02, -0.02, -0.01, 0.04, -0.02, 0.06, 0,
    0, -0.02, 0, 0.01, 0, -0.02, 0.02, 0.02, -0.06, -0.02, 0, 0.02, 0.01, -0.01, 0, 0, -0.01, 0.01,
    -0.04, -0.01, -0.01, 0.01, -0.02, -0.03, 0.01, 0.03, -0.01, -0.01, 0, -0.01, 0, -0.01, 0.05,
    0.02, 0, 0, 0.02, -0.01, 0.02, -0.03, -0.01, -0.02, 0.02, 0, 0.01, -0.06, -0.01, 0.01, 0.01,
    0.02, 0.02, -0.02, 0.03, 0.01, -0.01, -0.01, 0, 0, 0.03, 0.05, 0.05, -0.01, 0.01, -0.03, 0,
    -0.01, -0.01, 0, -0.02, 0.02, 0, 0.02, -0.01, 0.01, -0.02, 0.01, 0, -0.02, 0.02, 0.01, -0.03,
    0.03, -0.04, -0.02, -0.01, 0.01, -0.04, -0.03, -0.02, -0.03, 0.01, 0, 0, -0.02, -0.01, 0.02,
    0.01, -0.01, 0.01, 0.03, -0.01, -0.02, -0.01, 0, 0, -0.03, 0, 0.02, 0.03, 0.01, -0.01, 0.02,
    0.04, -0.04, 0.02, 0.01, -0.02, -0.01, 0.03, -0.04, -0.01, 0, 0.01, 0.01, 0, 0.03, 0.05, 0, 0,
    0.05, 0.01, -0.01, 0, -0.01, 0, -0.01, -0.01, 0.03, -0.01, 0.02, 0, 0, -0.01, 0, -0.02, -0.02,
    0.05, -0.02, -0.01, -0.01, -0.01, 0.02, 0, -0.01, 0, 0, 0, -0.02, -0.04, 0.01, 0.01, -0.01,
    0.01, 0, -0.06, -0.01, -0.04, -0.03, 0.01, 0, -0.01, 0.03, -0.04, -0.01, 0, 0.04, 0.03,
  ];

  const queriesMap: Array<[string | SqlQuerySpec, RankingExpectation | number[][]]> = [
    [
      `SELECT c.index AS Index, c.title AS Title, c.text AS Text
        FROM c
        WHERE FullTextContains(c.title, 'John') OR FullTextContains(c.text, 'John')
        ORDER BY RANK FullTextScore(c.title, 'John')`,
      [
        [2, 57, 85],
        [2, 85, 57],
      ],
    ],
    [
      `SELECT TOP 10 c.index AS Index, c.title AS Title, c.text AS Text
        FROM c
        WHERE FullTextContains(c.title, 'John') OR FullTextContains(c.text, 'John')
        ORDER BY RANK FullTextScore(c.title, 'John')`,
      [
        [2, 57, 85],
        [2, 85, 57],
      ],
    ],
    [
      `SELECT c.index AS Index, c.title AS Title, c.text AS Text
        FROM c
        WHERE FullTextContains(c.title, 'John') OR FullTextContains(c.text, 'John')
        ORDER BY RANK FullTextScore(c.title, 'John')
        OFFSET 1 LIMIT 5`,
      [
        [57, 85],
        [85, 57],
      ],
    ],
    [
      `SELECT c.index AS Index, c.title AS Title, c.text AS Text
        FROM c
        WHERE FullTextContains(c.title, 'John') OR FullTextContains(c.text, 'John') OR FullTextContains(c.text, 'United States')
        ORDER BY RANK RRF(FullTextScore(c.title, 'John'), FullTextScore(c.text, 'United States'))`,
      {
        components: [1, 4],
        indexes: johnOrUnitedStatesIndexes,
      },
    ],
    [
      `SELECT TOP 10 c.index AS Index, c.title AS Title, c.text AS Text
        FROM c
        WHERE FullTextContains(c.title, 'John') OR FullTextContains(c.text, 'John') OR FullTextContains(c.text, 'United States')
        ORDER BY RANK RRF(FullTextScore(c.title, 'John'), FullTextScore(c.text, 'United States'))`,
      {
        components: [1, 4],
        indexes: johnOrUnitedStatesIndexes,
        limit: 10,
      },
    ],
    [
      `SELECT c.index AS Index, c.title AS Title, c.text AS Text
        FROM c
        WHERE FullTextContains(c.title, 'John') OR FullTextContains(c.text, 'John') OR FullTextContains(c.text, 'United States')
        ORDER BY RANK RRF(FullTextScore(c.title, 'John'), FullTextScore(c.text, 'United States'))
        OFFSET 5 LIMIT 10`,
      {
        components: [1, 4],
        indexes: johnOrUnitedStatesIndexes,
        offset: 5,
        limit: 10,
      },
    ],
    [
      `SELECT TOP 10 c.index AS Index, c.title AS Title, c.text AS Text
        FROM c
        ORDER BY RANK RRF(FullTextScore(c.title, 'John'), FullTextScore(c.text, 'United States'))`,
      {
        components: [1, 4],
        limit: 10,
      },
    ],
    [
      `SELECT c.index AS Index, c.title AS Title, c.text AS Text
        FROM c
        ORDER BY RANK RRF(FullTextScore(c.title, 'John'), FullTextScore(c.text, 'United States'))
        OFFSET 0 LIMIT 11`,
      {
        components: [1, 4],
        limit: 11,
      },
    ],
    [
      {
        query: `SELECT TOP 10 c.index AS Index, c.title AS Title, c.text AS Text
        FROM c
        ORDER BY RANK RRF(VectorDistance(c.vector, @inputVector), FullTextScore(c.title, 'John'), FullTextScore(c.text, 'United States'))`,
        parameters: [{ name: "@inputVector", value: sampleVector }],
      },
      {
        components: [0, 1, 4],
        limit: 10,
      },
    ],
    [
      {
        query: `SELECT TOP 10 c.index AS Index, c.title AS Title, c.text AS Text
        FROM c
        ORDER BY RANK
            RRF(
                VectorDistance(c.vector, @inputVector), 
                FullTextScore(c.title, @inputTitle), 
                VectorDistance(c.image, @inputImage), 
                VectorDistance(c.backup_image, @inputBackupImage), 
                FullTextScore(c.text, @inputText)
            )`,
        parameters: [
          { name: "@inputVector", value: sampleVector },
          { name: "@inputTitle", value: "John" },
          { name: "@inputImage", value: sampleVector },
          { name: "@inputBackupImage", value: sampleVector },
          { name: "@inputText", value: "United States" },
        ],
      },
      {
        components: [0, 1, 2, 3, 4],
        limit: 10,
      },
    ],
    [
      {
        query: `SELECT TOP 10 c.index AS Index, c.title AS Title, c.text AS Text
        FROM c
        WHERE FullTextContains(c.title, @searchTitle) OR FullTextContains(c.text, @searchTitle) OR FullTextContains(c.text, @searchText)
        ORDER BY RANK RRF(FullTextScore(c.title, @searchTitle), FullTextScore(c.text, @searchText))`,
        parameters: [
          { name: "@searchTitle", value: "John" },
          { name: "@searchText", value: "United States" },
        ],
      },
      {
        components: [1, 4],
        indexes: johnOrUnitedStatesIndexes,
        limit: 10,
      },
    ],
    [
      {
        query: `SELECT c.index AS Index, c.title AS Title, c.text AS Text
        FROM c
        WHERE FullTextContains(c.title, @titleParam) OR FullTextContains(c.text, @textParam)
        ORDER BY RANK FullTextScore(c.title, @titleParam)`,
        parameters: [
          { name: "@titleParam", value: "John" },
          { name: "@textParam", value: "John" },
        ],
      },
      [
        [2, 57, 85],
        [2, 85, 57],
      ],
    ],
    [
      {
        query: `SELECT TOP 10 c[@Prop1] AS Index, c[@prop2] AS Title, c[@PROP3] AS Text
        FROM c
        WHERE FullTextContains(c[@prop2], @searchTitle) OR FullTextContains(c[@PROP3], @searchTitle) OR FullTextContains(c[@PROP3], @searchText)
        ORDER BY RANK RRF(FullTextScore(c[@prop2], @searchTitle), FullTextScore(c[@PROP3], @searchText))`,
        parameters: [
          { name: "@Prop1", value: "index" },
          { name: "@prop2", value: "title" },
          { name: "@PROP3", value: "text" },
          { name: "@searchTitle", value: "John" },
          { name: "@searchText", value: "United States" },
        ],
      },
      {
        components: [1, 4],
        indexes: johnOrUnitedStatesIndexes,
        limit: 10,
      },
    ],
    // TODO: Add test case of just RRF with vector search no FullTextScore
  ];

  const weightedRRFQueriesMap: Array<
    [string | SqlQuerySpec, { expected1: number[]; expected2: number[] }]
  > = [
    [
      `SELECT c.index AS Index, c.title AS Title, c.text AS Text
        FROM c
        WHERE FullTextContains(c.title, 'John') OR FullTextContains(c.text, 'John') OR FullTextContains(c.text, 'United States')
        ORDER BY RANK RRF(FullTextScore(c.title, ['John']), FullTextScore(c.text, ['United States']), [1, 1])`,
      {
        expected1: [61, 51, 49, 54, 75, 24, 77, 76, 80, 25, 22, 2, 66, 57, 85],
        expected2: [61, 51, 49, 54, 75, 24, 77, 76, 80, 25, 22, 2, 66, 85, 57],
      },
    ],
    [
      `
        SELECT c.index AS Index, c.title AS Title, c.text AS Text
        FROM c
        WHERE FullTextContains(c.title, 'John') OR FullTextContains(c.text, 'John') OR FullTextContains(c.text, 'United States')
        ORDER BY RANK RRF(FullTextScore(c.title, ['John']), FullTextScore(c.text, ['United States']), [0.1, 0.1])`,
      {
        expected1: [61, 51, 49, 54, 75, 24, 77, 76, 80, 25, 22, 2, 66, 57, 85],
        expected2: [61, 51, 49, 54, 75, 24, 77, 76, 80, 25, 22, 2, 66, 85, 57],
      },
    ],
    [
      `SELECT c.index AS Index, c.title AS Title, c.text AS Text  FROM c WHERE FullTextContains(c.title, 'John') OR FullTextContains(c.text, 'John') OR FullTextContains(c.text, 'United States')
       ORDER BY RANK RRF(FullTextScore(c.title, ['John']), FullTextScore(c.text, ['United States']), [10, 10])`,
      {
        expected1: [61, 51, 49, 54, 75, 24, 77, 76, 80, 25, 22, 2, 66, 57, 85],
        expected2: [61, 51, 49, 54, 75, 24, 77, 76, 80, 25, 22, 2, 66, 85, 57],
      },
    ],
    [
      `SELECT c.index AS Index, c.title AS Title, c.text AS Text
                    FROM c
                    WHERE FullTextContains(c.title, 'John') OR FullTextContains(c.text, 'John') OR FullTextContains(c.text, 'United States')
                    ORDER BY RANK RRF(FullTextScore(c.title, ['John']), FullTextScore(c.text, ['United States']), [-1, -1])`,
      {
        expected1: [85, 57, 2, 66, 22, 25, 80, 76, 77, 24, 75, 54, 49, 51, 61],
        expected2: [85, 57, 2, 66, 22, 25, 77, 76, 80, 75, 24, 49, 54, 51, 61],
      },
    ],
  ];

  const containerOptions = { offerThroughput: 25000 };

  beforeAll(async () => {
    container = await getTestContainer(
      "Validate FTS Query",
      undefined,
      containerDefinition,
      containerOptions,
    );

    // Read and Parse JSON file
    const fileName = "text-3properties-1536dimensions-100documents.json";
    const items = readAndParseJSONFile(fileName);

    for (const item of items) {
      await container.items.create(item);
    }

    // Capture scores and service-assigned RIDs, never the probe's sorted output.
    // RIDs break component ties before fusion, so a fixed partition key is not enough.
    const inputs = new Map<number, RankingInput>();
    const createResult = HybridSearchQueryResult.create;
    const capture = vi.spyOn(HybridSearchQueryResult, "create").mockImplementation((document) => {
      const result = createResult(document);
      inputs.set(result.data.Index, {
        index: result.data.Index,
        rid: result.rid,
        scores: result.componentScores,
      });
      return result;
    });
    // The service can normalize vector distances into descending scores.
    // Use the query plan, not the original expression, to determine rank direction.
    const fetchMore = HybridQueryExecutionContext.prototype.fetchMore;
    const capturePlan = vi
      .spyOn(HybridQueryExecutionContext.prototype, "fetchMore")
      .mockImplementation(function (this: HybridQueryExecutionContext, diagnosticNode) {
        componentDirections = this[
          "partitionedQueryExecutionInfo"
        ].hybridSearchQueryInfo.componentQueryInfos.map((info) =>
          info.orderBy?.[0]?.includes("Ascending") ? 1 : -1,
        );
        return fetchMore.call(this, diagnosticNode);
      });
    try {
      await container.items
        .query(
          {
            query: `SELECT c.index AS Index FROM c
              ORDER BY RANK RRF(
                VectorDistance(c.vector, @vector),
                FullTextScore(c.title, 'John'),
                VectorDistance(c.image, @vector),
                VectorDistance(c.backup_image, @vector),
                FullTextScore(c.text, 'United States')
              )`,
            parameters: [{ name: "@vector", value: sampleVector }],
          },
          {
            allowUnboundedNonStreamingQueries: true,
            disableHybridSearchQueryPlanOptimization: true,
          },
        )
        .fetchAll();
    } finally {
      capturePlan.mockRestore();
      capture.mockRestore();
    }
    rankingInputs = [...inputs.values()];
    assert.sameMembers(
      rankingInputs.map(({ index }) => index),
      items.map((item: { index: number }) => item.index),
      "The ranking probe must capture every fixture document",
    );
    assert.ok(
      rankingInputs.every(({ scores }) => scores.length === 5),
      "The ranking probe must capture all five component scores",
    );
    assert.lengthOf(componentDirections, 5, "The ranking probe must capture all five directions");
  });

  afterAll(async () => {
    await container.database.delete();
  });

  function assertQueryResult(
    indexes: number[],
    query: string | SqlQuerySpec,
    expectation: RankingExpectation | number[][],
  ): void {
    const expectedOrders = Array.isArray(expectation)
      ? expectation
      : [expectedFullTextSearchOrder(rankingInputs, expectation, componentDirections)];
    assert.ok(
      expectedOrders.some((expected) => JSON.stringify(indexes) === JSON.stringify(expected)),
      `Query failed.\nActual: ${JSON.stringify(indexes)}\nExpected: ${JSON.stringify(expectedOrders)}\nQuery:\n${typeof query === "string" ? query : query.query}`,
    );
  }

  it("FetchNext: should return correct expected values for all the queries", async () => {
    for (const [query, expectation] of queriesMap) {
      const queryOptions = { allowUnboundedNonStreamingQueries: true, forceQueryPlan: true };
      const queryIterator = container.items.query(query, queryOptions);

      const results: any[] = [];
      while (queryIterator.hasMoreResults()) {
        const { resources: result } = await queryIterator.fetchNext();
        if (result !== undefined) {
          results.push(...result);
        }
      }

      const indexes = results.map((result) => result.Index);
      assertQueryResult(indexes, query, expectation);
    }
  });
  it("FetchNext: should return correct expected values for all the queries with enableQueryControl", async () => {
    for (const [query, expectation] of queriesMap) {
      const queryOptions = {
        allowUnboundedNonStreamingQueries: true,
        forceQueryPlan: true,
        enableQueryControl: true,
      };
      const queryIterator = container.items.query(query, queryOptions);

      const results: any[] = [];
      while (queryIterator.hasMoreResults()) {
        const { resources: result } = await queryIterator.fetchNext();
        if (result !== undefined) {
          results.push(...result);
        }
      }

      const indexes = results.map((result) => result.Index);
      assertQueryResult(indexes, query, expectation);
    }
  });

  it("FetchNext: should return correct expected values for all the queries with enableQueryControl and hybrid query plan optimization disabled", async () => {
    for (const [query, expectation] of queriesMap) {
      const queryOptions = {
        allowUnboundedNonStreamingQueries: true,
        forceQueryPlan: true,
        enableQueryControl: true,
        disableHybridSearchQueryPlanOptimization: true,
      };
      const queryIterator = container.items.query(query, queryOptions);

      const results: any[] = [];
      while (queryIterator.hasMoreResults()) {
        const { resources: result } = await queryIterator.fetchNext();
        if (result !== undefined) {
          results.push(...result);
        }
      }

      const indexes = results.map((result) => result.Index);
      assertQueryResult(indexes, query, expectation);
    }
  });

  it("FetchAll: should return correct expected values for all the queries", async () => {
    for (const [query, expectation] of queriesMap) {
      const queryOptions = { allowUnboundedNonStreamingQueries: true };
      const queryIterator = container.items.query(query, queryOptions);

      const { resources: results } = await queryIterator.fetchAll();

      const indexes = results.map((result) => result.Index);
      assertQueryResult(indexes, query, expectation);
    }
  });

  it("FetchAll: should return correct expected values for all the queries with hybrid query plan optimization disabled", async () => {
    for (const [query, expectation] of queriesMap) {
      const queryOptions = {
        allowUnboundedNonStreamingQueries: true,
        disableHybridSearchQueryPlanOptimization: true,
      };
      const queryIterator = container.items.query(query, queryOptions);

      const { resources: results } = await queryIterator.fetchAll();

      const indexes = results.map((result) => result.Index);
      assertQueryResult(indexes, query, expectation);
    }
  });

  describe.skip("Weighted RRF queries (needs emulator refresh)", () => {
    it("FetchAll: should return correct expected values for weighted RRF queries", async () => {
      for (const [query, { expected1, expected2 }] of weightedRRFQueriesMap) {
        const queryOptions = { allowUnboundedNonStreamingQueries: true };
        const queryIterator = container.items.query(query, queryOptions);

        const { resources: results } = await queryIterator.fetchAll();

        const indexes = results.map((result) => result.Index);
        const isMatch =
          JSON.stringify(indexes) === JSON.stringify(expected1) ||
          JSON.stringify(indexes) === JSON.stringify(expected2);

        assert.ok(
          isMatch,
          `Query failed.\nActual: ${JSON.stringify(indexes)}\nExpected1: ${JSON.stringify(expected1)}\nExpected2: ${JSON.stringify(expected2)}\nQuery:\n${typeof query === "string" ? query : query.query}`,
        );
      }
    });
  });
});
