// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type {
  BearerTokenAuthenticationPolicyOptions,
  PipelinePolicy,
} from "@azure/core-rest-pipeline";
import { bearerTokenAuthenticationPolicy } from "@azure/core-rest-pipeline";
import type { KeyCredential, TokenCredential } from "@azure/core-auth";
import { isTokenCredential } from "@azure/core-auth";
import { createCallAutomationAccessKeyCredentialPolicy } from "./callAutomationAccessKeyCredentialPolicy.js";
import type { CallAutomationApiClientOptionalParams } from "./../generated/src/index.js"; // added for custom endpoint
import { CallAutomationApiClient } from "./../generated/src/index.js"; // added for custom endpoint
import { createCommunicationAuthPolicy } from "@azure/communication-common"; // added for custom endpoint
/**
 * Creates a pipeline policy to authenticate request based
 * on the credential passed in.
 * @hidden
 *
 * @param credential - The KeyCredential or TokenCredential.
 */
export function createCallAutomationAuthPolicy(
  credential: KeyCredential | TokenCredential,
  acsUrl: string,
): PipelinePolicy {
  if (isTokenCredential(credential)) {
    const policyOptions: BearerTokenAuthenticationPolicyOptions = {
      credential: credential,
      scopes: ["https://communication.azure.com//.default"],
    };
    return bearerTokenAuthenticationPolicy(policyOptions);
  } else {
    return createCallAutomationAccessKeyCredentialPolicy(credential, acsUrl);
  }
}

// Added for custom endpoint
/**
 * Creates CallAutomationApiClient for custom endpoint
 * @hidden
 *
 * @param credential - The KeyCredential or TokenCredential.
 * @param internalPipelineOptions - CallAutomationApiClientOptionalParams if provided.
 * @param url - ACS url.
 */
export function createCustomCallAutomationApiClient(
    credential: KeyCredential | TokenCredential,
    internalPipelineOptions: CallAutomationApiClientOptionalParams | undefined,
    url: string,
): CallAutomationApiClient {
    // read environment variable for callAutomation auth
    const customEnabled = process.env.COMMUNICATION_CUSTOM_ENDPOINT_ENABLED;
    const customUrl = process.env.COMMUNICATION_CUSTOM_URL;
    let callAutomationApiClient: CallAutomationApiClient;

    if (customEnabled?.toLowerCase() === "true" && customUrl) {
        // add custom header for Call Automation auth when flag is true
        callAutomationApiClient = new CallAutomationApiClient(customUrl, internalPipelineOptions);
        const callAutomationAuthPolicy = createCallAutomationAuthPolicy(credential, url);
        callAutomationApiClient.pipeline.addPolicy(callAutomationAuthPolicy);
    } else {
        callAutomationApiClient = new CallAutomationApiClient(url, internalPipelineOptions);
        const authPolicy = createCommunicationAuthPolicy(credential);
        callAutomationApiClient.pipeline.addPolicy(authPolicy);
    }
    return callAutomationApiClient;
}
