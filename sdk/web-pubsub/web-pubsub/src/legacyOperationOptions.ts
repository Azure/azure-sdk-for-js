// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type {
  FullOperationResponse,
  OperationOptions as RestOperationOptions,
  OperationRequestOptions as RestOperationRequestOptions,
} from "@azure-rest/core-client";
import type {
  OperationOptions as LegacyOperationOptions,
  OperationRequestOptions as LegacyOperationRequestOptions,
} from "@azure/core-client";
import { RestError } from "@azure/core-rest-pipeline";

export type AdaptedOptions<T> = Omit<T, "requestOptions" | "onResponse"> & RestOperationOptions;
export type DeserializeBody = (body: object) => unknown;

interface CapturedResponse {
  body: unknown;
  deserialize: boolean;
  error?: unknown;
}

type CompatibleRequestOptions = LegacyOperationRequestOptions &
  RestOperationRequestOptions & {
    customHeaders?: Record<string, string>;
  };

type LegacyFullOperationResponse = Omit<FullOperationResponse, "parsedBody"> & {
  parsedBody?: unknown;
  parsedHeaders?: Record<string, unknown>;
};

/** @internal */
export async function withLegacyOperationOptions<T extends LegacyOperationOptions, Result>(
  options: T,
  operation: (options: AdaptedOptions<T>) => Result,
  deserializeBody?: DeserializeBody,
): Promise<Awaited<Result>> {
  let capturedResponse: CapturedResponse | undefined;
  const adaptedOptions = toRestOperationOptions(options, deserializeBody, (response) => {
    capturedResponse = response;
  });
  try {
    return await operation(adaptedOptions);
  } catch (error) {
    if (
      capturedResponse &&
      capturedResponse.error === undefined &&
      !capturedResponse.deserialize &&
      isGeneratedDeserializationError(error)
    ) {
      return undefined as Awaited<Result>;
    }
    throw error;
  }
}

function toRestOperationOptions<T extends LegacyOperationOptions>(
  options: T,
  deserializeBody: DeserializeBody | undefined,
  captureResponse: (response: CapturedResponse) => void,
): AdaptedOptions<T> {
  const { requestOptions, onResponse, ...rest } = options;
  const shouldDeserialize = requestOptions?.shouldDeserialize;
  const {
    customHeaders,
    shouldDeserialize: _,
    ...restRequestOptions
  } = (requestOptions as CompatibleRequestOptions | undefined) ?? {};
  return {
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
              transportError ??
              (!expected && deserialize
                ? createLegacyRestError(legacyResponse, flatResponse)
                : undefined);
            captureResponse({ body, deserialize, error: transportError });
            onResponse?.(legacyResponse, flatResponse, error);
          }
        : undefined,
  };
}

function createLegacyRestError(response: LegacyFullOperationResponse, details: unknown): RestError {
  const message =
    response.bodyAsText ??
    (typeof details === "object" &&
    details !== null &&
    "message" in details &&
    typeof details.message === "string"
      ? details.message
      : `Unexpected status code: ${response.status}`);
  const error = new RestError(message, {
    statusCode: response.status,
    request: response.request,
    response,
  });
  error.details = details;
  return error;
}

function isGeneratedDeserializationError(error: unknown): boolean {
  return typeof error === "object" && error !== null && "details" in error;
}
