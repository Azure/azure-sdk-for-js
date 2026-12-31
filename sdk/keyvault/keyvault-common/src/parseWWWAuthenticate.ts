// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/**
 * Parameters parsed out of the WWW-Authenticate header value by the parseWWWAuthenticate function.
 */
export interface WWWAuthenticate {
  /**
   * The authorization parameter, if present.
   */
  authorization?: string;

  /**
   * The authorization_url parameter, if present.
   */
  authorization_url?: string;

  /**
   * The resource parameter, if present.
   */
  resource?: string;

  /**
   * The scope parameter, if present.
   */
  scope?: string;

  /**
   * The tenantId parameter, if present.
   */
  tenantId?: string;

  /**
   * The claims parameter, if present.
   */
  claims?: string;

  /**
   * The error parameter, if present.
   */
  error?: string;
}

const validWWWAuthenticateProperties: readonly (keyof WWWAuthenticate)[] = [
  "authorization",
  "authorization_url",
  "resource",
  "scope",
  "tenantId",
  "claims",
  "error",
] as const;

/**
 * Parses an WWW-Authenticate response header.
 * This transforms a string value like:
 * `Bearer authorization="https://some.url/tenantId", resource="https://some.url"`
 * into an object like:
 * `{ authorization: "https://some.url/tenantId", resource: "https://some.url" }`
 * @param headerValue - String value in the WWW-Authenticate header
 */
export function parseWWWAuthenticateHeader(headerValue: string): WWWAuthenticate {
  const pairDelimiter = /,? +/;
  const parsed = headerValue.split(pairDelimiter).reduce<WWWAuthenticate>((kvPairs, p) => {
    if (p.match(/\w="/)) {
      // 'sampleKey="sample_value"' -> [sampleKey, "sample_value"] -> { sampleKey: sample_value }
      const [key, ...value] = p.split("=");
      if (validWWWAuthenticateProperties.includes(key as keyof WWWAuthenticate)) {
        // The values will be wrapped in quotes, which need to be stripped out.
        return { ...kvPairs, [key]: value.join("=").slice(1, -1) };
      }
    }
    return kvPairs;
  }, {});

  // Finally, we pull the tenantId from the authorization header to support multi-tenant authentication.
  if (parsed.authorization) {
    try {
      const [firstSegment, secondSegment] = new URL(parsed.authorization).pathname
        .substring(1)
        .split("/");
      // The tenant ID is the first path segment, except for dSTS v2 authorities,
      // which have the form https://<host>/dstsv2/<tenantId>.
      const tenantId =
        firstSegment.toLowerCase() === "dstsv2" && secondSegment ? secondSegment : firstSegment;
      if (tenantId) {
        parsed.tenantId = tenantId;
      }
    } catch (error) {
      throw new Error(`The challenge authorization URI '${parsed.authorization}' is invalid.`, {
        cause: error,
      });
    }
  }

  return parsed;
}
