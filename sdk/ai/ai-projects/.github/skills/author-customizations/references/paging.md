# List operations and paging

Signals: `list-cursor`, `list-next-link`, `list-unknown`, `paging-changed`.

## What the signal means

- **Cursor** (`AgentsPagedResult<T>`: `data`, `last_id`, `has_more`). The emitter only names the item array, so its pager stops after the first page. The customized helper in `src/static-helpers/pagingHelpers.ts` requests the next page with `after=<last_id>` while `has_more` is true, but only when the operation passes `cursorFieldName` and `hasMoreFieldName`.
- **Next link** (`Azure.Core.Page<T>`, `PagedResultWithNextLink<T>`). The emitted pager follows the link, but the continuation request carries neither the operation's options nor its headers. A preview operation then loses its `foundry-features` header on page two.
- **Unknown**. The operation is marked `@list`, but the detector did not recognize its page model.

## Who writes it

The resolver, for every newly emitted pager: it adds `nextPageRequestOptions` with the operation options and the request headers, and adds the two cursor fields when the page model has `last_id` and `has_more`. It never overwrites continuation options a customization already has.

You write `list-unknown`, `paging-changed` on an operation that is already customized, and any page whose item array is not the one the emitter chose.

## Check

Look at the pager of each operation the signal names:

```powershell
Select-String -Path src/api/<group>/operations.ts -Pattern 'export function <method>\(' -Context 0, 28
```

A cursor operation must pass all of the following, as `listVersions` in `src/api/agents/operations.ts` does:

```ts
{
  itemName: "data",
  apiVersion: context.apiVersion,
  cursorFieldName: "last_id",
  hasMoreFieldName: "has_more",
  nextPageRequestOptions: { ...requestParameters, headers: { /* same opt-in as the first request */ } },
}
```

A next-link operation that sends a preview or other fixed header must pass `nextPageRequestOptions` with that header. `node scripts/customize.mjs --check` enforces the continuation fields on operations the resolver knows; it cannot tell you that a cursor is missing from a page model it did not recognize.

## If the check fails

- **Cursor fields missing.** Add them by hand as above. Use the page model's real property names: confirm `last_id` and `has_more` in `generated/models/`, and set `itemName` to the array property the response actually uses (`data` for `AgentsPagedResult`, `value` for `Azure.Core.Page`).
- **Headers on continuation.** A required opt-in is the operation's constant. A conditional opt-in is forwarded from `options?.foundryFeatures` only when set. Never add a preview flag to a GA continuation. Always spread the caller's `requestParameters.headers` last.
- **`paging-changed`.** The page contract changed under an existing customization. Replace the continuation fields to match the new model (for example cursor fields out, `nextLinkName` in), and remove a hand-written list deserializer the emitter now generates correctly.
- **`list-unknown`.** Read the response model in the spec. If it is neither cursor nor next-link, check how the service continues the listing before choosing; mark the result **needs review**.
- **Tests.** For a new pager, add or extend a test that reads past the first page and asserts the continuation request carries the expected query and headers. `test/public/agentsPagination.spec.ts` is the model.

Preserve `RestError.details` when a page request fails; the paging helper already attaches the response body.

## Precedents

- #40043 from Azure/azure-rest-api-specs#46314: cursor paging for `listOptimizationJobs` and the new `listOptimizationCandidates`.
- #39782 from Azure/azure-rest-api-specs#45444: Agent Insights `list`, `listRuns`, and `listInsights` with the preview header on every page.
- #39653 from Azure/azure-rest-api-specs#45040: Routines moved from cursor to next-link pages; the hand-written list deserializer was removed.
