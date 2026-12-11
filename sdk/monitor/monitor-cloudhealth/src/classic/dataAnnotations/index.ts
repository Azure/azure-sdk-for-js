// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext } from "../../api/dataPlaneContext.js";
import { list } from "../../api/dataAnnotations/operations.js";
import type { DataAnnotationsListOptionalParams } from "../../api/dataAnnotations/options.js";
import type { DataAnnotation } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a DataAnnotations operations. */
export interface DataAnnotationsOperations {
  /** Return the data annotations recorded for an entity, newest first. */
  list: (
    entityName: string,
    options?: DataAnnotationsListOptionalParams,
  ) => PagedAsyncIterableIterator<DataAnnotation>;
}

function _getDataAnnotations(context: DataPlaneContext) {
  return {
    list: (entityName: string, options?: DataAnnotationsListOptionalParams) =>
      list(context, entityName, options),
  };
}

export function _getDataAnnotationsOperations(
  context: DataPlaneContext,
): DataAnnotationsOperations {
  return {
    ..._getDataAnnotations(context),
  };
}
