# Migrate an encrypted container

An Azure Cosmos DB for NoSQL container's client encryption policy is immutable. To move from policy version 1 or 2 to version 3, create a **different container**, read the source items through an encryption-enabled JavaScript client, and write their validated application data through the destination container. The SDK selects the format from each container's policy. Do not copy raw encrypted JSON: the destination SDK must encrypt the values again, including encrypted IDs and partition keys.

This guide describes an **offline migration**. It assumes you can pause writers and keep the source stable until verification is complete.

## 1. Prepare the source and destination

- Use a Node.js version of `@azure/cosmos` that supports policy v3. Configure `clientEncryptionOptions.keyEncryptionKeyResolver` with access to the keys required by both policies. The migration identity needs read access to the source and write access to the destination. See the [client-side encryption sample](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/cosmosdb/cosmos/samples/v4/typescript/src/ClientSideEncryption.ts) for client and key setup.
- Inventory the source's partition key paths, unique keys, indexes, TTL, and throughput. Preserve the settings your application depends on. If items expire, plan separately for TTL: writing an item gives it a new `_ts`, so copying its `ttl` unchanged can extend its lifetime.
- Take a recoverable backup, pause source writers (including background jobs), and drain in-flight writes. Do not allow application writes to the destination during the copy. If the source must remain writable, use a separately designed process that reconciles updates **and deletes**; a single paged scan is not a snapshot.

Create a new, empty destination with a distinct ID. Use `containers.create`, not `createIfNotExists`, so a name collision stops the migration rather than reusing a container with an unexpected policy. For example, for orders partitioned by `/tenantId`:

```js snippet:ignore
import { EncryptionAlgorithm, EncryptionType } from "@azure/cosmos";

// database comes from your encryption-enabled client; "orders-key" already exists in it.
const source = database.container("orders");
const { container: destination } = await database.containers.create({
  id: "orders-v3",
  partitionKey: { paths: ["/tenantId"] },
  clientEncryptionPolicy: {
    policyFormatVersion: 3,
    includedPaths: [
      {
        path: "/customerEmail",
        clientEncryptionKeyId: "orders-key",
        encryptionType: EncryptionType.DETERMINISTIC,
        encryptionAlgorithm: EncryptionAlgorithm.AEAD_AES_256_CBC_HMAC_SHA256,
      },
    ],
  },
});
```

Replace the example paths and key ID with your intended policy. Include **every** field that must stay encrypted; a field missing from the destination policy will be written in plaintext. Before copying, read back `destination.read()` and check the returned resource's policy, included paths, and partition key against your configuration.

## 2. Copy validated items in pages

**A successful legacy read does not authenticate the original value type.** Before re-encrypting, reconcile sensitive values with an independently trusted record. A JavaScript type check alone is not enough: two numeric representations can both deserialize to a `number`. If you cannot establish the intended value and type, stop and resolve the item rather than making an uncertain interpretation permanent. Also check that numeric values can be represented faithfully by your JavaScript writer, particularly large integers and integer-valued doubles used in equality queries.

The following loop uses `toVerifiedOrder` as an **application-provided** step, not an SDK method. Implement it for your schema: validate against your trusted data, preserve the logical `id` and partition key, and return a **new object containing all application fields**. Omit service-managed fields such as `_rid`, `_self`, `_etag`, `_attachments`, and `_ts`. Do not log plaintext items.

```js snippet:ignore
const pages = source.items.readAll({ maxItemCount: 100 });
while (pages.hasMoreResults()) {
  const { resources } = await pages.fetchNext();
  for (const sourceItem of resources) {
    const order = await toVerifiedOrder(sourceItem);
    await destination.items.create(order);
  }
}
```

Use `create`, not `upsert`, so a conflicting item is not silently overwritten. Keep a protected migration ledger of verified item identities (logical ID **and** partition key). After an interruption or an ambiguous write result, point-read the destination and compare its decrypted application fields with the trusted record. Mark it complete only if they match. Otherwise stop and investigate. A conflict alone is not evidence that the earlier write succeeded with the right contents.

## 3. Verify and switch over

1. Reconcile source and destination identities and validated application values, not just counts or ciphertext. Exercise point reads with logical IDs and partition keys. Run representative deterministic equality queries through the destination's `getEncryptionQueryIterator` and confirm they return the expected items.
2. With writers still paused, switch application configuration and background consumers to the destination. Update every client that accesses the new container to a version that supports its policy. For change feed consumers, plan new checkpoints for the destination and account for events generated by the import.
3. Resume writes only after the destination passes verification. Keep the source read-only and retain its keys and backup through your rollback window. Before new writes, rollback means pointing clients back to the source. **After** new writes, reconcile destination changes before switching back or those writes will be lost.
