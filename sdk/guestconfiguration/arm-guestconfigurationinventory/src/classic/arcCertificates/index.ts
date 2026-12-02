// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/arcCertificates/operations.js";
import type {
  ArcCertificatesListOptionalParams,
  ArcCertificatesGetOptionalParams,
} from "../../api/arcCertificates/options.js";
import type { Certificate } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcCertificates operations. */
export interface ArcCertificatesOperations {
  /** List all certificate inventory items for an Arc machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcCertificatesListOptionalParams,
  ) => PagedAsyncIterableIterator<Certificate>;
  /** Get a specific certificate inventory item for an Arc machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    certificateName: string,
    options?: ArcCertificatesGetOptionalParams,
  ) => Promise<Certificate>;
}

function _getArcCertificates(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (
      resourceGroupName: string,
      machineName: string,
      options?: ArcCertificatesListOptionalParams,
    ) => list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      certificateName: string,
      options?: ArcCertificatesGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, certificateName, options),
  };
}

export function _getArcCertificatesOperations(
  context: GuestConfigurationInventoryManagementContext,
): ArcCertificatesOperations {
  return {
    ..._getArcCertificates(context),
  };
}
