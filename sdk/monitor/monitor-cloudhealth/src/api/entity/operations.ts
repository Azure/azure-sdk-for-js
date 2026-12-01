// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext as Client } from "../index.js";
import type {
  EntityDiagnosticSnapshot,
  _EntityDiagnosisResult,
  EntityDiagnosisFragment,
} from "../../models/models.js";
import {
  entityDiagnosticDefaultErrorDeserializer,
  entityDiagnosticSnapshotDeserializer,
  _entityDiagnosisResultDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type { EntityListDiagnosisOptionalParams, EntityGetOptionalParams } from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listDiagnosisSend(
  context: Client,
  entityName: string,
  options: EntityListDiagnosisOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/api/entities/{entityName}/diagnosis{?api%2Dversion,maxDepth,nextMarker,timestamp}",
    {
      entityName: entityName,
      "api%2Dversion": context.apiVersion ?? "2026-10-01-preview",
      maxDepth: options?.maxDepth,
      nextMarker: options?.nextMarker,
      timestamp: !options?.timestamp ? options?.timestamp : options?.timestamp.toISOString(),
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _listDiagnosisDeserialize(
  result: PathUncheckedResponse,
): Promise<_EntityDiagnosisResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = entityDiagnosticDefaultErrorDeserializer(result.body);
    }

    throw error;
  }

  return _entityDiagnosisResultDeserializer(result.body);
}

/** Return one bounded diagnosis for an entity, paged through nextLink. */
export function listDiagnosis(
  context: Client,
  entityName: string,
  options: EntityListDiagnosisOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<EntityDiagnosisFragment> {
  return buildPagedAsyncIterator(
    context,
    () => _listDiagnosisSend(context, entityName, options),
    _listDiagnosisDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-10-01-preview",
      requestOptions: operationOptionsToRequestParameters(options),
    },
  );
}

export function _getSend(
  context: Client,
  entityName: string,
  options: EntityGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/api/entities/{entityName}{?api%2Dversion,timestamp}",
    {
      entityName: entityName,
      "api%2Dversion": context.apiVersion ?? "2026-10-01-preview",
      timestamp: !options?.timestamp ? options?.timestamp : options?.timestamp.toISOString(),
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _getDeserialize(
  result: PathUncheckedResponse,
): Promise<EntityDiagnosticSnapshot> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = entityDiagnosticDefaultErrorDeserializer(result.body);
    }

    throw error;
  }

  return entityDiagnosticSnapshotDeserializer(result.body);
}

/** Return the current diagnostic snapshot for an entity. */
export async function get(
  context: Client,
  entityName: string,
  options: EntityGetOptionalParams = { requestOptions: {} },
): Promise<EntityDiagnosticSnapshot> {
  const result = await _getSend(context, entityName, options);
  return _getDeserialize(result);
}
