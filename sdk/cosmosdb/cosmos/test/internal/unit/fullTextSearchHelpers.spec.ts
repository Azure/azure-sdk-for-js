// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, it, assert } from "vitest";
import {
  expectedFullTextSearchOrder,
  type RankingInput,
} from "../../public/common/fullTextSearchHelpers.js";

function input(index: number, documentId: bigint, scores: number[]): RankingInput {
  const bytes = Buffer.alloc(16);
  bytes.writeBigUInt64LE(documentId, 8);
  return { index, rid: bytes.toString("base64").replace(/\//g, "-"), scores };
}

describe("full-text search integration expectations", () => {
  const descendingDirections = [-1, -1, -1, -1, -1] as const;

  it("uses runtime RIDs to assign ordinal ranks before fusion", () => {
    const inputs = [
      input(1, 1n, [0, 10, 0, 0, 0]),
      input(2, 2n, [0, 0, 0, 0, 10]),
      input(3, 3n, [0, 0, 0, 0, 0]),
    ];
    assert.deepEqual(
      expectedFullTextSearchOrder(inputs, { components: [1, 4] }, descendingDirections),
      [2, 1, 3],
    );
    const reassigned = [
      input(1, 3n, inputs[0].scores),
      input(2, 2n, inputs[1].scores),
      input(3, 1n, inputs[2].scores),
    ];
    assert.deepEqual(
      expectedFullTextSearchOrder(reassigned, { components: [1, 4] }, descendingDirections),
      [1, 2, 3],
    );
  });

  it("filters candidates before ranking and applies offset and limit after fusion", () => {
    const inputs = [
      input(1, 1n, [0, 10, 0, 0, 0]),
      input(2, 2n, [0, 0, 0, 0, 10]),
      input(3, 3n, [0, 0, 0, 0, 0]),
    ];
    assert.deepEqual(
      expectedFullTextSearchOrder(
        inputs,
        {
          components: [1, 4],
          indexes: [1, 3],
          offset: 1,
          limit: 1,
        },
        descendingDirections,
      ),
      [1],
    );
    assert.deepEqual(
      expectedFullTextSearchOrder(inputs, { components: [1, 4], limit: 0 }, descendingDirections),
      [],
    );
  });

  it("does not collapse tied component scores into dense ranks", () => {
    const inputs = [
      input(1, 1n, [0, 0, 0, 0, 10]),
      input(2, 2n, [0, 0, 0, 0, 5]),
      input(3, 3n, [0, 0, 0, 0, 0]),
    ];
    assert.deepEqual(
      expectedFullTextSearchOrder(inputs, { components: [1, 4] }, descendingDirections),
      [3, 1, 2],
    );
  });

  it("uses ascending vector ranks and exact unsigned RIDs for fused ties", () => {
    const inputs = [
      input(1, 9007199254740992n, [1, 10, 0, 0, 0]),
      input(2, 9007199254740993n, [0, 0, 0, 0, 0]),
    ];
    const directions = [1, -1, 1, 1, -1] as const;
    assert.deepEqual(
      expectedFullTextSearchOrder(inputs, { components: [0, 1] }, directions),
      [2, 1],
    );
    assert.deepEqual(
      expectedFullTextSearchOrder([...inputs].reverse(), { components: [0, 1] }, directions),
      [2, 1],
    );
  });

  it.each([0, 2, 3])("uses the query-plan direction for vector component %s", (component) => {
    const inputs = [
      input(1, 1n, [-0.1, 10, -0.1, -0.1, 0]),
      input(2, 2n, [-0.9, 5, -0.9, -0.9, 0]),
      input(3, 3n, [-0.9, 0, -0.9, -0.9, 0]),
    ];
    assert.deepEqual(
      expectedFullTextSearchOrder(inputs, { components: [component, 1] }, descendingDirections),
      [1, 3, 2],
    );
    const ascendingDirections: (1 | -1)[] = [...descendingDirections];
    ascendingDirections[component] = 1;
    assert.deepEqual(
      expectedFullTextSearchOrder(inputs, { components: [component, 1] }, ascendingDirections),
      [2, 1, 3],
    );
  });
});
