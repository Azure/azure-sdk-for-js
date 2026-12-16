// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext } from "../../api/dataPlaneContext.js";
import { listDiagnosis, get } from "../../api/entity/operations.js";
import type {
  EntityListDiagnosisOptionalParams,
  EntityGetOptionalParams,
} from "../../api/entity/options.js";
import type { EntityDiagnosticSnapshot, EntityDiagnosisFragment } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a Entity operations. */
export interface EntityOperations {
  /** Return one bounded diagnosis for an entity, paged through nextLink. */
  listDiagnosis: (
    entityName: string,
    options?: EntityListDiagnosisOptionalParams,
  ) => PagedAsyncIterableIterator<EntityDiagnosisFragment>;
  /** Return the current diagnostic snapshot for an entity. */
  get: (entityName: string, options?: EntityGetOptionalParams) => Promise<EntityDiagnosticSnapshot>;
}

function _getEntity(context: DataPlaneContext) {
  return {
    listDiagnosis: (entityName: string, options?: EntityListDiagnosisOptionalParams) =>
      listDiagnosis(context, entityName, options),
    get: (entityName: string, options?: EntityGetOptionalParams) =>
      get(context, entityName, options),
  };
}

export function _getEntityOperations(context: DataPlaneContext): EntityOperations {
  return {
    ..._getEntity(context),
  };
}
