// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  createRestError,
  type PathUncheckedResponse,
  type FullOperationResponse,
  type OperationOptions as RestOperationOptions,
  type OperationRequestOptions as RestOperationRequestOptions,
} from "@azure-rest/core-client";
import type {
  OperationOptions as LegacyOperationOptions,
  OperationRequestOptions as LegacyOperationRequestOptions,
} from "@azure/core-client";
import { RestError, type PipelineRequest } from "@azure/core-rest-pipeline";

export type AdaptedOptions<T> = Omit<T, "requestOptions" | "onResponse"> & RestOperationOptions;
export type DeserializeBody = (body: object) => unknown;

interface CapturedResponse {
  deserialize: boolean;
  error?: RestError;
}

// REST invokes onResponse before deserialization, including for continuation requests.
const legacyResponses = new WeakMap<PipelineRequest, CapturedResponse>();

type CompatibleRequestOptions = LegacyOperationRequestOptions &
  RestOperationRequestOptions & {
    customHeaders?: Record<string, string>;
  };

type LegacyFullOperationResponse = Omit<FullOperationResponse, "parsedBody"> & {
  parsedBody?: unknown;
  parsedHeaders?: Record<string, unknown>;
};

/** @internal */
export function withLegacyOperationOptions<T extends LegacyOperationOptions, Result>(
  options: T,
  operation: (options: AdaptedOptions<T>) => Result,
  deserializeBody?: DeserializeBody,
): Result {
  const { requestOptions, onResponse, ...rest } = options;
  const shouldDeserialize = requestOptions?.shouldDeserialize;
  const {
    customHeaders,
    shouldDeserialize: _,
    ...restRequestOptions
  } = (requestOptions as CompatibleRequestOptions | undefined) ?? {};
  return operation({
    ...rest,
    requestOptions: {
      ...restRequestOptions,
      headers: {
        ...customHeaders,
        ...restRequestOptions.headers,
      },
    },
    onResponse:
      onResponse || shouldDeserialize !== undefined
        ? (raw, transportError) => {
            const deserialize =
              typeof shouldDeserialize === "function"
                ? shouldDeserialize(raw)
                : shouldDeserialize !== false;
            const { parsedBody, ...response } = raw;
            const isHead = raw.request.method === "HEAD";
            const ok = raw.status >= 200 && raw.status < 300;
            const errorCode = raw.headers.get("x-ms-error-code");
            const expected = ok || (isHead && raw.status === 404);
            let body: unknown = parsedBody;
            if (isHead && expected && deserialize) {
              body = ok;
            } else if (
              deserialize &&
              expected &&
              options.serializerOptions?.ignoreUnknownProperties &&
              parsedBody &&
              typeof parsedBody === "object" &&
              deserializeBody
            ) {
              body = deserializeBody(parsedBody);
            }
            const parsedHeaders = !expected && deserialize && errorCode ? { errorCode } : undefined;
            const flatResponse =
              (isHead && expected) || typeof body !== "object" || body === null
                ? body === undefined
                  ? { ...parsedHeaders }
                  : { body, ...parsedHeaders }
                : { ...body, ...parsedHeaders };
            const legacyResponse = { ...response, parsedBody: body, parsedHeaders };
            const error =
              !transportError && !expected && deserialize
                ? createLegacyRestError(legacyResponse, flatResponse)
                : undefined;
            legacyResponses.set(raw.request, { deserialize, error });
            onResponse?.(legacyResponse, flatResponse, transportError ?? error);
          }
        : undefined,
  });
}

export function shouldDeserializeResponse(response: PathUncheckedResponse): boolean {
  return legacyResponses.get(response.request)?.deserialize !== false;
}

export function validateResponseStatus(
  response: PathUncheckedResponse,
  expectedStatuses: readonly string[],
  deserializeErrorBody?: DeserializeBody,
): void {
  if (expectedStatuses.includes(response.status) || !shouldDeserializeResponse(response)) {
    return;
  }
  const legacyError = legacyResponses.get(response.request)?.error;
  if (legacyError) {
    throw legacyError;
  }
  const error = createRestError(response);
  if (response.body && deserializeErrorBody) {
    error.details = deserializeErrorBody(response.body);
  }
  throw error;
}

function createLegacyRestError(response: LegacyFullOperationResponse, details: unknown): RestError {
  const body = response.parsedBody;
  const serviceError =
    typeof body === "object" && body !== null && "error" in body ? (body.error ?? body) : body;
  const errorBody = typeof serviceError === "object" && serviceError !== null ? serviceError : {};
  const message =
    "message" in errorBody && typeof errorBody.message === "string" && errorBody.message
      ? errorBody.message
      : (response.bodyAsText ?? `Unexpected status code: ${response.status}`);
  const error = new RestError(message, {
    code: "code" in errorBody && typeof errorBody.code === "string" ? errorBody.code : undefined,
    statusCode: response.status,
    request: response.request,
    response,
  });
  error.details = details;
  return error;
}
