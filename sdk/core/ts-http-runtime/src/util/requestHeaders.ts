// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { PipelineRequest } from "../interfaces.js";

/**
 * Converts a flat `[name, value, ...]` raw header array to `[name, value]` pairs,
 * or returns an existing pair array unchanged, preserving order and duplicates.
 *
 * @param headers - Header names and values in either array format.
 * @returns The header pairs in their original order.
 * @see https://nodejs.org/api/http.html#messagerawheaders
 */
export function getHeaderPairs(headers: unknown[]): unknown[][] {
  return Array.isArray(headers[0])
    ? (headers as unknown[][])
    : Array.from({ length: Math.ceil(headers.length / 2) }, (_, index) => [
        headers[index * 2],
        headers[index * 2 + 1],
      ]);
}

function isIterable(value: object): value is Iterable<unknown> {
  return Symbol.iterator in value && typeof value[Symbol.iterator] === "function";
}

/**
 * Updates `request.headers` in place and copies overrides without mutating caller-owned collections.
 * Plain-object overrides are replaced only when values change; arrays and iterables are copied even
 * when unchanged, and iterables are materialized as pairs so one-shot inputs remain usable.
 * @param request - The request whose headers and overrides are updated.
 * @param update - Returns a replacement value, or `undefined` to delete the header.
 */
export function updateRequestHeaders(
  request: PipelineRequest,
  update: (name: string, value: unknown) => unknown,
): void {
  const updatePairs = (pairs: unknown[][]): unknown[][] =>
    pairs.flatMap(([name, value]) => {
      const updated = typeof name === "string" ? update(name, value) : value;
      return updated === undefined ? [] : [[name, updated]];
    });
  for (const [name, value] of request.headers) {
    const updated = update(name, value);
    if (updated === undefined) {
      request.headers.delete(name);
    } else if (typeof updated === "string" && updated !== value) {
      request.headers.set(name, updated);
    }
  }

  const overrides = request.requestOverrides;
  if (!overrides || !("headers" in overrides)) {
    return;
  }
  const headers = overrides.headers;
  if (Array.isArray(headers)) {
    const updatedPairs = updatePairs(getHeaderPairs(headers));
    request.requestOverrides = {
      ...overrides,
      headers: Array.isArray(headers[0]) ? updatedPairs : updatedPairs.flat(),
    };
  } else if (headers && typeof headers === "object" && isIterable(headers)) {
    const pairs = Array.from(headers, (entry) => {
      if (!Array.isArray(entry) || entry.length !== 2) {
        throw new TypeError("Header entry must be a name/value pair");
      }
      return entry;
    });
    request.requestOverrides = { ...overrides, headers: updatePairs(pairs) };
  } else if (headers && typeof headers === "object") {
    const updatedHeaders: Record<string, unknown> = {};
    let changed = false;
    for (const [name, value] of Object.entries(headers)) {
      const updated = update(name, value);
      changed ||= updated !== value;
      if (updated !== undefined) {
        Object.defineProperty(updatedHeaders, name, {
          value: updated,
          enumerable: true,
          configurable: true,
          writable: true,
        });
      }
    }
    if (changed) {
      request.requestOverrides = { ...overrides, headers: updatedHeaders };
    }
  }
}
