// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { isUnexpected } from "./isUnexpected.js";
import type {
  FullOperationResponse,
  GetSchemaOptions,
  GetSchemaPropertiesOptions,
  OperationOptions,
  RawResponseCallback,
  RegisterSchemaOptions,
  Schema,
  SchemaDescription,
  SchemaProperties,
} from "./models.js";
import { buildContentType, convertSchemaIdResponse, convertSchemaResponse } from "./conversions.js";
import type { SchemaRegistryClient } from "./clientDefinitions.js";
import type {
  GetSchemaById200Response,
  GetSchemaByIdDefaultResponse,
  GetSchemaByVersion200Response,
  GetSchemaByVersionDefaultResponse,
  GetSchemaPropertiesByContent204Response,
  GetSchemaPropertiesByContentDefaultResponse,
  RegisterSchema204Response,
  RegisterSchemaDefaultResponse,
} from "./responses.js";
import type { HttpResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { HttpHeaders, PipelineResponse } from "@azure/core-rest-pipeline";
import { createHttpHeaders } from "@azure/core-rest-pipeline";

interface HeaderMapping {
  headerName: string;
  propertyName: string;
  type: "string" | "number";
}

interface CallbackResponseMapping {
  successHeaders: HeaderMapping[];
  isStreamResponse: boolean;
}

const schemaIdHeaderMappings: HeaderMapping[] = [
  { headerName: "location", propertyName: "location", type: "string" },
  { headerName: "schema-id", propertyName: "schemaId", type: "string" },
  { headerName: "schema-id-location", propertyName: "schemaIdLocation", type: "string" },
  { headerName: "schema-group-name", propertyName: "schemaGroupName", type: "string" },
  { headerName: "schema-name", propertyName: "schemaName", type: "string" },
  { headerName: "schema-version", propertyName: "schemaVersion", type: "number" },
];

const schemaContentHeaderMappings: HeaderMapping[] = [
  ...schemaIdHeaderMappings,
  { headerName: "content-type", propertyName: "contentType", type: "string" },
];

const errorHeaderMappings: HeaderMapping[] = [
  { headerName: "x-ms-error-code", propertyName: "xMsErrorCode", type: "string" },
];

const schemaPropertiesCallbackMapping: CallbackResponseMapping = {
  successHeaders: schemaIdHeaderMappings,
  isStreamResponse: false,
};

const schemaContentCallbackMapping: CallbackResponseMapping = {
  successHeaders: schemaContentHeaderMappings,
  isStreamResponse: true,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasPipelineResponse(error: unknown): error is { response: PipelineResponse } {
  return isRecord(error) && isRecord(error.response);
}

function parseMappedHeaders(
  headers: HttpHeaders,
  mappings: HeaderMapping[],
): { [key: string]: unknown } {
  const parsedHeaders: { [key: string]: unknown } = {};
  for (const { headerName, propertyName, type } of mappings) {
    const rawValue = headers.get(headerName);
    if (rawValue === undefined) {
      continue;
    }
    if (type === "number") {
      const numericValue = Number(rawValue);
      if (!Number.isNaN(numericValue)) {
        parsedHeaders[propertyName] = numericValue;
      }
    } else {
      parsedHeaders[propertyName] = rawValue;
    }
  }
  return parsedHeaders;
}

function toFullOperationResponse(response: HttpResponse): FullOperationResponse {
  return {
    request: response.request,
    status: Number(response.status),
    headers: createHttpHeaders(response.headers),
    ...(typeof response.body === "string"
      ? { bodyAsText: response.body }
      : response.body !== undefined
        ? { parsedBody: response.body }
        : {}),
  };
}

function parseErrorBody(rawResponse: FullOperationResponse, fallbackBody?: unknown): unknown {
  if (rawResponse.parsedBody !== undefined) {
    return rawResponse.parsedBody;
  }
  if (fallbackBody !== undefined) {
    return fallbackBody;
  }
  if (typeof rawResponse.bodyAsText === "string" && rawResponse.bodyAsText.length > 0) {
    try {
      return JSON.parse(rawResponse.bodyAsText);
    } catch {
      return undefined;
    }
  }
  return undefined;
}

function enrichErrorRawResponse(
  rawSource: FullOperationResponse,
  fallbackBody?: unknown,
): FullOperationResponse {
  const parsedBody = parseErrorBody(rawSource, fallbackBody);
  return {
    ...rawSource,
    parsedHeaders: parseMappedHeaders(rawSource.headers, errorHeaderMappings),
    ...(parsedBody !== undefined ? { parsedBody } : {}),
  };
}

function buildErrorFlatResponse(rawResponse: FullOperationResponse): { [key: string]: unknown } {
  return {
    ...rawResponse.parsedHeaders,
    ...(isRecord(rawResponse.parsedBody) ? rawResponse.parsedBody : {}),
  };
}

function attachErrorDetails(error: unknown, details: unknown): void {
  if (isRecord(error) && error.details === undefined) {
    error.details = details;
  }
}

function buildSuccessFlatResponse(
  rawResponse: FullOperationResponse,
  mapping: CallbackResponseMapping,
): { [key: string]: unknown } {
  if (mapping.isStreamResponse) {
    return {
      ...rawResponse.parsedHeaders,
      blobBody: rawResponse.blobBody,
      readableStreamBody: rawResponse.readableStreamBody,
    };
  }
  return { ...rawResponse.parsedHeaders };
}

async function executeWithResponseCallback<
  TOptions extends OperationOptions,
  TSuccess extends HttpResponse,
  TUnexpected extends HttpResponse,
>(
  options: TOptions,
  callbackMapping: CallbackResponseMapping,
  isUnexpectedResponse: (response: TSuccess | TUnexpected) => response is TUnexpected,
  send: (forwardedOptions: TOptions) => PromiseLike<TSuccess | TUnexpected>,
): Promise<TSuccess> {
  const userOnResponse: RawResponseCallback | undefined = options.onResponse;
  if (!userOnResponse) {
    const response = await send(options);
    if (isUnexpectedResponse(response)) {
      throw createRestError(response);
    }
    return response;
  }

  let capturedRaw: FullOperationResponse | undefined;
  let capturedPipelineError: unknown;

  const forwardedOptions = {
    ...options,
    onResponse: (rawResponse: FullOperationResponse, maybeError?: unknown) => {
      capturedRaw = rawResponse;
      if (maybeError !== undefined) {
        capturedPipelineError = maybeError;
      }
    },
  } as TOptions;

  let response: TSuccess | TUnexpected;
  try {
    response = await send(forwardedOptions);
  } catch (error) {
    const rawSource = capturedRaw ?? (hasPipelineResponse(error) ? error.response : undefined);
    if (rawSource) {
      const rawResponse = enrichErrorRawResponse(rawSource);
      const flatResponse = buildErrorFlatResponse(rawResponse);
      const callbackError = capturedPipelineError ?? error;
      attachErrorDetails(callbackError, flatResponse);
      userOnResponse(rawResponse, flatResponse, callbackError);
    }
    throw error;
  }

  if (isUnexpectedResponse(response)) {
    const error = createRestError(response);
    const rawResponse = enrichErrorRawResponse(
      capturedRaw ?? toFullOperationResponse(response),
      response.body,
    );
    const flatResponse = buildErrorFlatResponse(rawResponse);
    attachErrorDetails(error, flatResponse);
    userOnResponse(rawResponse, flatResponse, error);
    throw error;
  }

  const rawSource = capturedRaw ?? toFullOperationResponse(response);
  const rawResponse: FullOperationResponse = {
    ...rawSource,
    parsedHeaders: parseMappedHeaders(rawSource.headers, callbackMapping.successHeaders),
  };
  const flatResponse = buildSuccessFlatResponse(rawResponse, callbackMapping);
  userOnResponse(rawResponse, flatResponse);

  return response;
}

export async function registerSchema(
  context: SchemaRegistryClient,
  schema: SchemaDescription,
  options: RegisterSchemaOptions = {},
): Promise<SchemaProperties> {
  const { groupName, name: schemaName, definition: schemaContent, format } = schema;
  const response = await executeWithResponseCallback<
    RegisterSchemaOptions,
    RegisterSchema204Response,
    RegisterSchemaDefaultResponse
  >(options, schemaPropertiesCallbackMapping, isUnexpected, (forwardedOptions) =>
    context.path("/$schemaGroups/{groupName}/schemas/{schemaName}", groupName, schemaName).put({
      ...operationOptionsToRequestParameters(forwardedOptions ?? {}),
      contentType: buildContentType(format),
      body: prepareSchemaContent(schemaContent),
    }),
  );

  return convertSchemaIdResponse(response, format);
}

export function prepareSchemaContent(schemaContent: string): Uint8Array {
  return new TextEncoder().encode(schemaContent);
}

export async function getSchemaProperties(
  context: SchemaRegistryClient,
  schema: SchemaDescription,
  options: GetSchemaPropertiesOptions = {},
): Promise<SchemaProperties> {
  const { groupName, name: schemaName, definition: schemaContent, format } = schema;
  const response = await executeWithResponseCallback<
    GetSchemaPropertiesOptions,
    GetSchemaPropertiesByContent204Response,
    GetSchemaPropertiesByContentDefaultResponse
  >(options, schemaPropertiesCallbackMapping, isUnexpected, (forwardedOptions) =>
    context
      .path("/$schemaGroups/{groupName}/schemas/{schemaName}:get-id", groupName, schemaName)
      .post({
        ...operationOptionsToRequestParameters(forwardedOptions ?? {}),
        contentType: buildContentType(format),
        body: schemaContent,
      }),
  );

  return convertSchemaIdResponse(response, format);
}

export async function getSchemaById(
  context: SchemaRegistryClient,
  schemaId: string,
  options: GetSchemaOptions = {},
): Promise<Schema> {
  const response = await executeWithResponseCallback<
    GetSchemaOptions,
    GetSchemaById200Response,
    GetSchemaByIdDefaultResponse
  >(options, schemaContentCallbackMapping, isUnexpected, (forwardedOptions) =>
    context
      .path("/$schemaGroups/$schemas/{id}", schemaId)
      .get(operationOptionsToRequestParameters(forwardedOptions ?? {})),
  );

  return convertSchemaResponse(response);
}

export async function getSchemaByVersion(
  context: SchemaRegistryClient,
  groupName: string,
  name: string,
  version: number,
  options: GetSchemaOptions = {},
): Promise<Schema> {
  const response = await executeWithResponseCallback<
    GetSchemaOptions,
    GetSchemaByVersion200Response,
    GetSchemaByVersionDefaultResponse
  >(options, schemaContentCallbackMapping, isUnexpected, (forwardedOptions) =>
    context
      .path(
        "/$schemaGroups/{groupName}/schemas/{schemaName}/versions/{schemaVersion}",
        groupName,
        name,
        version,
      )
      .get(operationOptionsToRequestParameters(forwardedOptions ?? {})),
  );

  return convertSchemaResponse(response);
}
