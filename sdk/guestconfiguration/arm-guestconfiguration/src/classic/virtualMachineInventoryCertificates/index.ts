// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationContext } from "../../api/guestConfigurationContext.js";
import { list, get } from "../../api/virtualMachineInventoryCertificates/operations.js";
import {
  VirtualMachineInventoryCertificatesListOptionalParams,
  VirtualMachineInventoryCertificatesGetOptionalParams,
} from "../../api/virtualMachineInventoryCertificates/options.js";
import { InventoryCertificate } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a VirtualMachineInventoryCertificates operations. */
export interface VirtualMachineInventoryCertificatesOperations {
  /** Lists the certificates of a virtual machine. */
  list: (
    resourceGroupName: string,
    vmName: string,
    options?: VirtualMachineInventoryCertificatesListOptionalParams,
  ) => PagedAsyncIterableIterator<InventoryCertificate>;
  /** Gets a certificate of a virtual machine. */
  get: (
    resourceGroupName: string,
    vmName: string,
    certificateName: string,
    options?: VirtualMachineInventoryCertificatesGetOptionalParams,
  ) => Promise<InventoryCertificate>;
}

function _getVirtualMachineInventoryCertificates(context: GuestConfigurationContext) {
  return {
    list: (
      resourceGroupName: string,
      vmName: string,
      options?: VirtualMachineInventoryCertificatesListOptionalParams,
    ) => list(context, resourceGroupName, vmName, options),
    get: (
      resourceGroupName: string,
      vmName: string,
      certificateName: string,
      options?: VirtualMachineInventoryCertificatesGetOptionalParams,
    ) => get(context, resourceGroupName, vmName, certificateName, options),
  };
}

export function _getVirtualMachineInventoryCertificatesOperations(
  context: GuestConfigurationContext,
): VirtualMachineInventoryCertificatesOperations {
  return {
    ..._getVirtualMachineInventoryCertificates(context),
  };
}
