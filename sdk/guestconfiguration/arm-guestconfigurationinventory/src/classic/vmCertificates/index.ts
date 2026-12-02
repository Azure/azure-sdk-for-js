// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { GuestConfigurationInventoryManagementContext } from "../../api/guestConfigurationInventoryManagementContext.js";
import { list, get } from "../../api/vmCertificates/operations.js";
import type {
  VmCertificatesListOptionalParams,
  VmCertificatesGetOptionalParams,
} from "../../api/vmCertificates/options.js";
import type { Certificate } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VmCertificates operations. */
export interface VmCertificatesOperations {
  /** List all certificate inventory items for a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VmCertificatesListOptionalParams,
  ) => PagedAsyncIterableIterator<Certificate>;
  /** Get a specific certificate inventory item for a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    certificateName: string,
    options?: VmCertificatesGetOptionalParams,
  ) => Promise<Certificate>;
}

function _getVmCertificates(context: GuestConfigurationInventoryManagementContext) {
  return {
    list: (resourceGroupName: string, vmName: string, options?: VmCertificatesListOptionalParams) =>
      list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      certificateName: string,
      options?: VmCertificatesGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, certificateName, options),
  };
}

export function _getVmCertificatesOperations(
  context: GuestConfigurationInventoryManagementContext,
): VmCertificatesOperations {
  return {
    ..._getVmCertificates(context),
  };
}
