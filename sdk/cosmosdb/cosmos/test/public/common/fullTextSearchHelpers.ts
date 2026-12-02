// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

export interface RankingInput {
  index: number;
  rid: string;
  scores: number[];
}

export interface RankingExpectation {
  components: number[];
  indexes?: number[];
  offset?: number;
  limit?: number;
}

// The probe query orders its vector components ascending and full-text components descending.
const componentDirections = [1, -1, 1, 1, -1];

export function expectedFullTextSearchOrder(
  inputs: RankingInput[],
  { components, indexes, offset = 0, limit }: RankingExpectation,
): number[] {
  const candidates = inputs.filter(({ index }) => indexes === undefined || indexes.includes(index));
  const documentIds = new Map(
    candidates.map(({ index, rid }) => [
      index,
      Buffer.from(rid.replace(/-/g, "/"), "base64").readBigUInt64LE(8),
    ]),
  );
  const ranks = components.map((component) => {
    const ordered = [...candidates].sort((a, b) => {
      const scoreDifference = a.scores[component] - b.scores[component];
      const aId = documentIds.get(a.index)!;
      const bId = documentIds.get(b.index)!;
      return (
        componentDirections[component] * (scoreDifference || (aId < bId ? -1 : aId > bId ? 1 : 0))
      );
    });
    return new Map(ordered.map(({ index }, position) => [index, position + 1]));
  });
  const scores = new Map(
    candidates.map(({ index }) => [
      index,
      ranks.reduce((sum, componentRanks) => sum + 1 / (60 + componentRanks.get(index)!), 0),
    ]),
  );
  return candidates
    .sort((a, b) => {
      const scoreDifference = scores.get(b.index)! - scores.get(a.index)!;
      const aId = documentIds.get(a.index)!;
      const bId = documentIds.get(b.index)!;
      return scoreDifference || (aId < bId ? 1 : aId > bId ? -1 : 0);
    })
    .slice(offset, limit === undefined ? undefined : offset + limit)
    .map(({ index }) => index);
}
