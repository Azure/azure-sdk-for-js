// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { ClientEncryptionIncludedPath } from "./ClientEncryptionIncludedPath.js";
import { ErrorResponse } from "../request/ErrorResponse.js";
/**
 * Represents the client encryption policy associated with a container.
 */
export interface ClientEncryptionPolicy {
  /** list of paths that needs to be encrypted along with their encryption settings. */
  includedPaths: ClientEncryptionIncludedPath[];
  /**
   * Version of the client encryption policy definition.
   * Defaults to 1. Version 2 adds encrypted id and partition key paths.
   * Proposed version 3 also authenticates encrypted value types and requires service support.
   */
  policyFormatVersion?: number;
}

/** @internal */
export function usesAuthenticatedTypes(version: number | undefined = 1): boolean {
  switch (version) {
    case 1:
    case 2:
      return false;
    case 3:
      return true;
    default:
      throw new ErrorResponse(`Unsupported client encryption policy version: ${version}.`);
  }
}
