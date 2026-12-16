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

function hasOnlyRedactedCredentials(url: URL): boolean {
  return (
    (url.username === "" || url.username === RedactedString) &&
    (url.password === "" || url.password === RedactedString)
  );
}

function redactUserInfo(userInfo: string): string {
  const separator = userInfo.indexOf(":");
  const username = separator === -1 ? userInfo : userInfo.slice(0, separator);
  const password = separator === -1 ? "" : userInfo.slice(separator + 1);
  return `${username ? RedactedString : ""}${password ? `:${RedactedString}` : ""}`;
}

function withRedactedCredentials(url: URL): URL {
  if (!url.username && !url.password) {
    return url;
  }
  // Rebuild rather than assigning url.username/url.password, which are read-only in React Native
  const userInfo = redactUserInfo(`${url.username}${url.password ? `:${url.password}` : ""}`);
  return new URL(`${url.protocol}//${userInfo}@${url.host}${url.pathname}${url.search}${url.hash}`);
}

function redactUrlCredentials(value: string): string {
  try {
    const url = new URL(value);
    if (hasOnlyRedactedCredentials(url)) {
      return value;
    }
    return withRedactedCredentials(url).toString();
  } catch {
    // Not a parseable URL (e.g. a bare host name); it cannot carry credentials in URL form
    return value;
  }
}

function isAuthorityDelimiter(char: string): boolean {
  return char === "/" || char === "?" || char === "#" || char === "@";
}

function isWhitespace(char: string): boolean {
  return /\s/.test(char);
}

/**
 * Finds the index of the at sign that ends URL userinfo starting at `start`, or -1 when there is none.
 * Credentials containing whitespace are ambiguous in free text, so whitespace is only crossed
 * when the text before it looks like "user:password" rather than a host or "host:port".
 */
function findUserInfoEnd(value: string, start: number): number {
  let i = start;
  while (i < value.length && !isAuthorityDelimiter(value[i]) && !isWhitespace(value[i])) {
    i++;
  }
  if (value[i] === "@") {
    return i;
  }
  if (i >= value.length || !isWhitespace(value[i])) {
    return -1;
  }

  const token = value.slice(start, i);
  const colon = token.indexOf(":");
  if (colon === -1 || /^\d*$/.test(token.slice(colon + 1))) {
    return -1;
  }

  while (i < value.length && !isAuthorityDelimiter(value[i])) {
    i++;
  }
  return value[i] === "@" ? i : -1;
}

function redactUrlCredentialsInString(value: string): string {
  if (!value.includes("://")) {
    return /^[a-z][a-z\d+.-]*:/i.test(value) ? redactUrlCredentials(value) : value;
  }

  let result = "";
  let copied = 0;
  let delimiter = value.indexOf("://");
  while (delimiter !== -1) {
    let start = delimiter + 3;
    while (value[start] === "/") {
      start++;
    }
    const end = findUserInfoEnd(value, start);
    if (end !== -1) {
      result += `${value.slice(copied, start)}${redactUserInfo(value.slice(start, end))}`;
      copied = end;
    }
    delimiter = value.indexOf("://", Math.max(start, end));
  }
  return redactUrlCredentials(result + value.slice(copied));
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
          return value === undefined ? value : RedactedString;
        } else if (key.toLowerCase() === "proxysettings" && isObject(value)) {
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

        return typeof value === "string" ? redactUrlCredentialsInString(value) : value;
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

    const parsed = new URL(value);

    if (!parsed.search && !parsed.username && !parsed.password) {
      return value;
    }

    const url = withRedactedCredentials(parsed);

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
