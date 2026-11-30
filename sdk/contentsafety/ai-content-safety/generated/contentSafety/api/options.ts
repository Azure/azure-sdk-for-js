// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface UnifiedModerateOptionalParams extends OperationOptions {
  /** Resource ID of the governed Foundry project under the authenticated serving account. Supply it with selectedPolicyId, selectedPolicyRevision and selectedPolicySemanticDigest; omit it when using policyId. */
  targetResourceId?: string;
  /** Policy name or full policy resource ID for evaluation against the serving account. Supply it alone, without any project selectors. */
  policyId?: string;
  /** Full resource ID of the Guardrail selected by the Foundry agent version. Required with targetResourceId for the Foundry-project profile. selectedPolicyRevision and selectedPolicySemanticDigest are required. The exact tuple must match the policy admitted for the agent operation; missing, stale, mismatched or deleted revisions fail closed and never follow mutable policy content. */
  selectedPolicyId?: string;
  /** Exact revision of the selected Guardrail. Preserve the revision verbatim, including quoting when it is an ETag. Required with selectedPolicyId. */
  selectedPolicyRevision?: string;
  /** SHA-256 digest of the admitted selected Guardrail semantic closure. Required exactly when selectedPolicyId is present and verified with selectedPolicyRevision before evaluation. */
  selectedPolicySemanticDigest?: string;
}

/** Optional parameters. */
export interface ShieldPromptOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface DetectTextProtectedMaterialOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface AnalyzeTextOptionalParams extends OperationOptions {}

/** Optional parameters. */
export interface AnalyzeImageOptionalParams extends OperationOptions {}
