// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// Copyright (c) Microsoft Corporation. All rights reserved.
// Licensed under the MIT License.

import { describe, it } from "vitest";
import { assert, expect } from "./util/chai.js";
import { BlobCheckpointStore } from "../src/index.js";
import { RestError } from "@azure/core-rest-pipeline";
import type { PartitionOwnership } from "@azure/event-hubs";
import type { ContainerClientLike } from "../src/storageBlobInterfaces.js";

function createMockContainerClient(setMetadataError: unknown): ContainerClientLike {
  const blockBlobClient = {
    setMetadata: async () => {
      throw setMetadataError;
    },
    upload: async () => {
      throw setMetadataError;
    },
  };
  return {
    getBlobClient: () => ({
      getBlockBlobClient: () => blockBlobClient,
    }),
    listBlobsFlat: (() => {}) as ContainerClientLike["listBlobsFlat"],
  } as unknown as ContainerClientLike;
}

function createOwnership(): PartitionOwnership {
  return {
    partitionId: "0",
    consumerGroup: "$Default",
    fullyQualifiedNamespace: "fqdn",
    eventHubName: "ehname",
    ownerId: "me",
    etag: "etag-from-list",
  };
}

describe("BlobCheckpointStore claimOwnership error classification", () => {
  it("surfaces a 412 LeaseIdMissing error instead of treating it as a lost ownership race", async () => {
    const leaseError = new RestError("The lease ID specified is not correct.", {
      statusCode: 412,
      code: "LeaseIdMissing",
    });
    const checkpointStore = new BlobCheckpointStore(createMockContainerClient(leaseError));

    await expect(checkpointStore.claimOwnership([createOwnership()])).to.be.rejectedWith(
      leaseError,
    );
  });

  it("skips the partition for a 412 ConditionNotMet (etag) error", async () => {
    const etagError = new RestError("The condition specified is not met.", {
      statusCode: 412,
      code: "ConditionNotMet",
    });
    const checkpointStore = new BlobCheckpointStore(createMockContainerClient(etagError));

    const claimed = await checkpointStore.claimOwnership([createOwnership()]);
    assert.deepEqual(claimed, []);
  });
});
