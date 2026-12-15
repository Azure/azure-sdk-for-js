// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { PipelineRequest } from "../interfaces.js";
import { updateRequestHeaders } from "./requestHeaders.js";

export { getHeaderPairs } from "./requestHeaders.js";

function removeContinueToken(value: unknown): unknown {
  if (typeof value === "string") {
    const tokens = value.split(",");
    const remaining = tokens.filter((token) => token.trim().toLowerCase() !== "100-continue");
    if (remaining.length === tokens.length) {
      return value;
    }
    return (
      remaining
        .map((token) => token.trim())
        .filter(Boolean)
        .join(", ") || undefined
    );
  }
  if (Array.isArray(value)) {
    const remaining = value.map(removeContinueToken).filter((entry) => entry !== undefined);
    return remaining.length > 0 ? remaining : undefined;
  }
  return value;
}

function stripRequestBodyHeaders(request: PipelineRequest, removeFraming: boolean): void {
  const stripHeaderValue = (name: string, value: unknown): unknown => {
    const lowerName = name.toLowerCase();
    if (
      removeFraming &&
      (lowerName === "content-length" ||
        lowerName === "transfer-encoding" ||
        lowerName === "trailer")
    ) {
      return undefined;
    }
    return lowerName === "expect" ? removeContinueToken(value) : value;
  };
  updateRequestHeaders(request, stripHeaderValue);
}

/**
 * Removes only the 100-continue expectation from pipeline and replacement headers.
 * Raw header arrays retain their shape, and caller-supplied override headers are not mutated.
 * Iterable override collections are materialized as reusable name/value pairs.
 *
 * @param request - The request whose body is known to be empty.
 */
export function removeExpectContinueHeader(request: PipelineRequest): void {
  stripRequestBodyHeaders(request, false);
}

/**
 * Removes obsolete body framing, trailer declarations, and the 100-continue expectation
 * after discarding a body.
 *
 * @param request - The request whose body has been discarded.
 */
export function removeRequestBodyHeaders(request: PipelineRequest): void {
  stripRequestBodyHeaders(request, true);
}
