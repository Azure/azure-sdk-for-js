// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/arcMachineInventoryCertificates/operations.js";
import {
  ArcMachineInventoryCertificatesListOptionalParams,
  ArcMachineInventoryCertificatesGetOptionalParams,
} from "../../api/arcMachineInventoryCertificates/options.js";
import { InventoryCertificate } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ArcMachineInventoryCertificates operations. */
export interface ArcMachineInventoryCertificatesOperations {
  /** Lists the certificates of an Arc-enabled machine. */
  list: (
    resourceGroupName: string,
    machineName: string,
    options?: ArcMachineInventoryCertificatesListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryCertificate>;
  /** Gets a certificate of an Arc-enabled machine. */
  get: (
    resourceGroupName: string,
    machineName: string,
    certificateName: string,
    options?: ArcMachineInventoryCertificatesGetOptionalParams,
  ) => Promise<InventoryCertificate>;
}

function _getArcMachineInventoryCertificates(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      machineName: string,
      options?: ArcMachineInventoryCertificatesListOptionalParams,
    ) => list(context, resourceGroupName, machineName, options),
    get: (
      resourceGroupName: string,
      machineName: string,
      certificateName: string,
      options?: ArcMachineInventoryCertificatesGetOptionalParams,
    ) => get(context, resourceGroupName, machineName, certificateName, options),
  };
}

export function _getArcMachineInventoryCertificatesOperations(
  context: GuestConfigurationContext,
): ArcMachineInventoryCertificatesOperations {
  return {
    ..._getArcMachineInventoryCertificates(context),
  };
}
