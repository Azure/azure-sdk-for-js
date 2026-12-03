// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import type { ClientContext } from "../ClientContext.js";
import { Constants } from "../common/constants.js";
import type { DiagnosticNodeInternal } from "../diagnostics/DiagnosticNodeInternal.js";
import type { PartitionKeyRangeCache } from "./partitionKeyRangeCache.js";
import { QueryRange } from "./QueryRange.js";

/** @hidden */
export const PARITIONKEYRANGE = Constants.PartitionKeyRange;

/** @hidden */
export class SmartRoutingMapProvider {
  private partitionKeyRangeCache: PartitionKeyRangeCache;

  constructor(clientContext: ClientContext) {
    // Reuse the client-wide partition key range cache so routing map lookups are served from
    // cache across queries instead of re-fetching pkranges on every query.
    this.partitionKeyRangeCache = clientContext.partitionKeyRangeCache;
  }
  private static _secondRangeIsAfterFirstRange(range1: QueryRange, range2: QueryRange): boolean {
    if (typeof range1.max === "undefined") {
      throw new Error("range1 must have max");
    }

    if (typeof range2.min === "undefined") {
      throw new Error("range2 must have min");
    }

    if (range1.max > range2.min) {
      // r.min < #previous_r.max
      return false;
    } else {
      if (range1.max === range2.min && range1.isMaxInclusive && range2.isMinInclusive) {
        // the inclusive ending endpoint of previous_r is the same as the inclusive beginning endpoint of r
        // they share a point
        return false;
      }
      return true;
    }
  }

  private static _isSortedAndNonOverlapping(ranges: QueryRange[]): boolean {
    for (let idx = 1; idx < ranges.length; idx++) {
      const previousR = ranges[idx - 1];
      const r = ranges[idx];
      if (!this._secondRangeIsAfterFirstRange(previousR, r)) {
        return false;
      }
    }
    return true;
  }

  private static _stringMax(a: string, b: string): string {
    return a >= b ? a : b;
  }

  private static _stringCompare(a: string, b: string): 1 | 0 | -1 {
    return a === b ? 0 : a > b ? 1 : -1;
  }

  private static _subtractRange(r: QueryRange, partitionKeyRange: any): QueryRange {
    const left = this._stringMax(partitionKeyRange[PARITIONKEYRANGE.MaxExclusive], r.min);
    // The previous partition excludes its maximum, so the remaining range includes it.
    const leftInclusive = this._stringCompare(left, r.min) === 0 ? r.isMinInclusive : true;
    return new QueryRange(left, r.max, leftInclusive, r.isMaxInclusive);
  }

  /**
   * Given the sorted ranges and a collection, invokes the callback on the list of overlapping partition key ranges
   * @param callback - Function execute on the overlapping partition key ranges result,
   *                   takes two parameters error, partition key ranges
   * @hidden
   */
  public async getOverlappingRanges(
    collectionLink: string,
    sortedRanges: QueryRange[],
    diagnosticNode: DiagnosticNodeInternal,
    forceRefresh: boolean = false,
  ): Promise<any[]> {
    // validate if the list is non- overlapping and sorted                             TODO: any PartitionKeyRanges
    if (!SmartRoutingMapProvider._isSortedAndNonOverlapping(sortedRanges)) {
      throw new Error("the list of ranges is not a non-overlapping sorted ranges");
    }

    let partitionKeyRanges: any[] = []; // TODO: any ParitionKeyRanges

    if (sortedRanges.length === 0) {
      return partitionKeyRanges;
    }

    const collectionRoutingMap = await this.partitionKeyRangeCache.onCollectionRoutingMap(
      collectionLink,
      diagnosticNode,
      forceRefresh,
    );

    let index = 0;
    let currentProvidedRange = sortedRanges[index];
    for (;;) {
      if (currentProvidedRange.isEmpty()) {
        // skip and go to the next item
        if (++index >= sortedRanges.length) {
          return partitionKeyRanges;
        }
        currentProvidedRange = sortedRanges[index];
        continue;
      }

      let queryRange;
      if (partitionKeyRanges.length > 0) {
        queryRange = SmartRoutingMapProvider._subtractRange(
          currentProvidedRange,
          partitionKeyRanges[partitionKeyRanges.length - 1],
        );
      } else {
        queryRange = currentProvidedRange;
      }

      const overlappingRanges = collectionRoutingMap.getOverlappingRanges(queryRange);
      if (overlappingRanges.length <= 0) {
        throw new Error(`error: returned overlapping ranges for queryRange ${queryRange} is empty`);
      }
      partitionKeyRanges = partitionKeyRanges.concat(overlappingRanges);

      const lastKnownTargetRange = QueryRange.parsePartitionKeyRange(
        partitionKeyRanges[partitionKeyRanges.length - 1],
      );
      if (!lastKnownTargetRange) {
        throw new Error("expected lastKnowTargetRange to be truthy");
      }
      // the overlapping ranges must contain the requested range

      if (
        SmartRoutingMapProvider._stringCompare(currentProvidedRange.max, lastKnownTargetRange.max) >
        0
      ) {
        throw new Error(`error: returned overlapping ranges ${overlappingRanges} \
        does not contain the requested range ${queryRange}`);
      }

      // the current range is contained in partitionKeyRanges just move forward
      if (++index >= sortedRanges.length) {
        return partitionKeyRanges;
      }
      currentProvidedRange = sortedRanges[index];

      while (
        SmartRoutingMapProvider._stringCompare(currentProvidedRange.max, lastKnownTargetRange.max) <
          0 ||
        (currentProvidedRange.max === lastKnownTargetRange.max &&
          !currentProvidedRange.isMaxInclusive)
      ) {
        // the current range is covered too.just move forward
        if (++index >= sortedRanges.length) {
          return partitionKeyRanges;
        }
        currentProvidedRange = sortedRanges[index];
      }
    }
  }
}
