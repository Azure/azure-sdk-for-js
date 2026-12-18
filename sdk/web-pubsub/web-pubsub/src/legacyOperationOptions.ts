// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type {
  OperationOptions as RestOperationOptions,
  OperationRequestOptions as RestOperationRequestOptions,
} from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { OperationOptions as LegacyOperationOptions } from "@azure/core-client";

export type AdaptedOptions<T> = Omit<T, "requestOptions" | "onResponse"> & RestOperationOptions;
export type DeserializeBody = (body: object) => unknown;

interface CapturedResponse {
  body: unknown;
  deserialize: boolean;
}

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
  const result = await operation(adaptedOptions);
  return capturedResponse && !capturedResponse.deserialize
    ? (capturedResponse.body as Awaited<Result>)
    : result;
}

function toRestOperationOptions<T extends LegacyOperationOptions>(
  options: T,
  deserializeBody: DeserializeBody | undefined,
  captureResponse: (response: CapturedResponse) => void,
): AdaptedOptions<T> {
  const { requestOptions, onResponse, ...rest } = options;
  const shouldDeserialize = requestOptions?.shouldDeserialize;
  const restRequestOptions = requestOptions as RestOperationRequestOptions | undefined;
  return {
    ...rest,
    requestOptions: requestOptions && {
      ...requestOptions,
      headers: operationOptionsToRequestParameters({
        requestOptions: restRequestOptions,
      }).headers,
    },
    onResponse:
      onResponse || shouldDeserialize !== undefined
        ? (raw, transportError) => {
            const deserialize =
              typeof shouldDeserialize === "function"
                ? shouldDeserialize(raw)
                : shouldDeserialize !== false;
            const { parsedBody, rawHeaders, ...response } = raw;
            const isHead = raw.request.method === "HEAD";
            const ok = raw.status >= 200 && raw.status < 300;
            const errorCode = raw.headers.get("x-ms-error-code");
            const expected = ok || (isHead && raw.status === 404);
            let body: unknown = parsedBody;
            if (isHead && deserialize) {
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
            captureResponse({ body, deserialize });
            if (!onResponse) {
              return;
            }
            const parsedHeaders = !expected && deserialize && errorCode ? { errorCode } : undefined;
            const flatResponse =
              isHead || typeof body !== "object" || body === null
                ? body === undefined
                  ? { ...parsedHeaders }
                  : { body, ...parsedHeaders }
                : { ...body, ...parsedHeaders };
            const error =
              transportError ??
              (!expected && deserialize
                ? createRestError({
                    request: raw.request,
                    status: String(raw.status),
                    headers: rawHeaders ?? raw.headers.toJSON(),
                    body: parsedBody,
                  })
                : undefined);
            onResponse({ ...response, parsedBody: body, parsedHeaders }, flatResponse, error);
          }
        : undefined,
  };
}
