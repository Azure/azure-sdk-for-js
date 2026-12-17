// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { type UnknownObject, isObject } from "./object.js";

/**
 * Sanitizer options
 */
export interface SanitizerOptions {
  /**
   * Header names whose values will be logged when logging is enabled.
   * Defaults include a list of well-known safe headers. Any headers
   * specified in this field will be added to that list.  Any other values will
   * be written to logs as "REDACTED".
   */
  additionalAllowedHeaderNames?: string[];

  /**
   * Query string names whose values will be logged when logging is enabled. By default no
   * query string values are logged.
   */
  additionalAllowedQueryParameters?: string[];
}

const RedactedString = "REDACTED";

// Make sure this list is up-to-date with the one under core/logger/Readme#Keyconcepts
const defaultAllowedHeaderNames = [
  "x-ms-client-request-id",
  "x-ms-return-client-request-id",
  "x-ms-useragent",
  "x-ms-correlation-request-id",
  "x-ms-request-id",
  "client-request-id",
  "ms-cv",
  "return-client-request-id",
  "traceparent",
  "azure-deprecating",

  "Access-Control-Allow-Credentials",
  "Access-Control-Allow-Headers",
  "Access-Control-Allow-Methods",
  "Access-Control-Allow-Origin",
  "Access-Control-Expose-Headers",
  "Access-Control-Max-Age",
  "Access-Control-Request-Headers",
  "Access-Control-Request-Method",
  "Origin",

  "Accept",
  "Accept-Encoding",
  "Cache-Control",
  "Connection",
  "Content-Length",
  "Content-Type",
  "Date",
  "ETag",
  "Expires",
  "If-Match",
  "If-Modified-Since",
  "If-None-Match",
  "If-Unmodified-Since",
  "Last-Modified",
  "Pragma",
  "Request-Id",
  "Retry-After",
  "Server",
  "Transfer-Encoding",
  "User-Agent",
  "WWW-Authenticate",
];

const defaultAllowedQueryParameters: string[] = ["api-version"];

function isHttpAgentLike(value: unknown): value is UnknownObject {
  return (
    isObject(value) &&
    typeof value.maxSockets === "number" &&
    typeof value.maxFreeSockets === "number" &&
    isObject(value.sockets) &&
    isObject(value.requests)
  );
}

// A scheme, any slashes or backslashes, then everything up to
// the last "@" before the first "/", "?" or "#". Matching the string directly (rather than
// reading URL#username/password) keeps redaction independent of each runtime's URL
// implementation, e.g. React Native's, whose credential getters only handle well-formed URLs.
// Treating "\" as part of the userinfo can over-redact, but never misses credentials.
const urlUserInfoPattern = /^([a-z][a-z\d+.-]*:[\\/]*)([^/?#]*)@/i;

function redactUrlCredentials(value: string): string {
  // WHATWG URL parsers strip tabs and newlines anywhere, and leading C0 controls and spaces
  const normalized = value.replace(/[\t\n\r]/g, "");
  let start = 0;
  while (start < normalized.length && normalized.charCodeAt(start) <= 0x20) {
    start++;
  }
  const match = urlUserInfoPattern.exec(normalized.slice(start));
  if (!match) {
    return value;
  }
  const userInfo = match[2];
  const separator = userInfo.indexOf(":");
  const username = separator === -1 ? userInfo : userInfo.slice(0, separator);
  const redactedUserInfo = `${username ? RedactedString : ""}${separator === -1 ? "" : `:${RedactedString}`}`;
  if (redactedUserInfo === userInfo) {
    return value;
  }
  return `${normalized.slice(0, start)}${match[1]}${redactedUserInfo}@${normalized.slice(start + match[0].length)}`;
}

/**
 * A utility class to sanitize objects for logging.
 */
export class Sanitizer {
  private allowedHeaderNames: Set<string>;
  private allowedQueryParameters: Set<string>;

  constructor({
    additionalAllowedHeaderNames: allowedHeaderNames = [],
    additionalAllowedQueryParameters: allowedQueryParameters = [],
  }: SanitizerOptions = {}) {
    allowedHeaderNames = defaultAllowedHeaderNames.concat(allowedHeaderNames);
    allowedQueryParameters = defaultAllowedQueryParameters.concat(allowedQueryParameters);

    this.allowedHeaderNames = new Set(allowedHeaderNames.map((n) => n.toLowerCase()));
    this.allowedQueryParameters = new Set(allowedQueryParameters.map((p) => p.toLowerCase()));
  }

  /**
   * Sanitizes an object for logging.
   * @param obj - The object to sanitize
   * @returns - The sanitized object as a string
   */
  public sanitize(obj: unknown): string {
    const seen = new Set<unknown>();
    return JSON.stringify(
      obj,
      (key: string, value: unknown) => {
        // Ensure Errors include their interesting non-enumerable members
        if (value instanceof Error) {
          return {
            ...value,
            name: value.name,
            message: value.message,
          };
        }

        if (key.toLowerCase() === "password") {
          // Never log passwords, regardless of where they appear
          return value === undefined || value === null ? value : RedactedString;
        } else if (key.toLowerCase() === "tlssettings") {
          // TLS settings may contain private keys, passphrases, and certificates.
          // Returning a string keeps JSON.stringify from walking into its children.
          return value === undefined || value === null ? value : RedactedString;
        } else if (key.toLowerCase() === "proxysettings" && isObject(value)) {
          if (seen.has(value)) {
            return "[Circular]";
          }
          // Register the original before cloning, since the clone is a new object to seen
          seen.add(value);
          return this.sanitizeProxySettings(value);
        } else if (key === "agent" && isHttpAgentLike(value)) {
          // Agents (e.g. proxy agents) may hold proxy credentials or TLS material.
          // The replacer only sees the property name, so match on the agent's shape
          // rather than on the key alone to avoid rewriting unrelated "agent" values.
          return {
            maxFreeSockets: value.maxFreeSockets,
            maxSockets: value.maxSockets,
          };
        } else if (key === "headers" && isObject(value)) {
          return this.sanitizeHeaders(value);
        } else if (key === "url" && typeof value === "string") {
          return this.sanitizeUrl(value);
        } else if (key === "query" && isObject(value)) {
          return this.sanitizeQuery(value);
        } else if (key === "body") {
          // Don't log the request body
          return undefined;
        } else if (key === "response") {
          // Don't log response again
          return undefined;
        } else if (key === "operationSpec") {
          // When using sendOperationRequest, the request carries a massive
          // field with the autorest spec. No need to log it.
          return undefined;
        } else if (Array.isArray(value) || isObject(value)) {
          if (seen.has(value)) {
            return "[Circular]";
          }
          seen.add(value);
        }

        return value;
      },
      2,
    );
  }

  /**
   * Sanitizes a URL for logging.
   * @param value - The URL to sanitize
   * @returns - The sanitized URL as a string
   */
  public sanitizeUrl(value: string): string {
    if (typeof value !== "string" || value === null || value === "") {
      return value;
    }

    const redacted = redactUrlCredentials(value);
    const url = new URL(redacted);

    if (!url.search) {
      return redacted;
    }

    for (const [key] of url.searchParams) {
      if (!this.allowedQueryParameters.has(key.toLowerCase())) {
        url.searchParams.set(key, RedactedString);
      }
    }

    return url.toString();
  }

  private sanitizeProxySettings(value: UnknownObject): UnknownObject {
    const sanitized: UnknownObject = { ...value };
    for (const credential of ["username", "password"]) {
      if (sanitized[credential] !== undefined && sanitized[credential] !== null) {
        sanitized[credential] = RedactedString;
      }
    }
    if (typeof sanitized.host === "string") {
      sanitized.host = redactUrlCredentials(sanitized.host);
    }
    return sanitized;
  }

  private sanitizeHeaders(obj: UnknownObject): UnknownObject {
    const sanitized: UnknownObject = {};
    for (const key of Object.keys(obj)) {
      if (this.allowedHeaderNames.has(key.toLowerCase())) {
        sanitized[key] = obj[key];
      } else {
        sanitized[key] = RedactedString;
      }
    }
    return sanitized;
  }

  private sanitizeQuery(value: UnknownObject): UnknownObject {
    if (typeof value !== "object" || value === null) {
      return value;
    }

    const sanitized: UnknownObject = {};

    for (const k of Object.keys(value)) {
      if (this.allowedQueryParameters.has(k.toLowerCase())) {
        sanitized[k] = value[k];
      } else {
        sanitized[k] = RedactedString;
      }
    }

    return sanitized;
  }
}
