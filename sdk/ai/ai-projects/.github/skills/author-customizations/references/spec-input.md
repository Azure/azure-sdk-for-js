# TypeSpec inputs

Signals: `directory-not-listed`, `import-not-available`.

## What the signal means

`tsp-client` compiles only the directories named in `tsp-location.saved.yaml` (`directory` plus `additionalDirectories`). The Copilot setup steps stage exactly the same list for a cloud agent session. When the client's `client.tsp` starts importing a directory outside that list, emission fails with an unresolved import.

- `directory-not-listed`: the directory exists in the spec, and the client imports it, but `tsp-location.saved.yaml` does not list it.
- `import-not-available`: the imported file is not among the TypeSpec sources at all. In a cloud session this is the same problem seen from the staged input, which holds only listed directories.

## What to do

Resolve this **before** running the emitter.

1. Add the directory to `additionalDirectories` in `tsp-location.saved.yaml`. List the directory, not individual files, unless the existing entries for that area list files.
2. Rerun the detector. The directory's operations and models now appear as ordinary signals.
3. Regenerate.

In an issue-assigned cloud session the staged input was built from the base branch's list before the session started, and the agent must not fetch the spec. Stop and report the missing directory: the list has to be updated on the base branch, and the issue reassigned, before the regeneration can run.

## Check

```powershell
node .github/skills/author-customizations/scripts/detect-customization-signals.mjs --spec-repo $specRepo --from $currentCommit --to $targetCommit --stdout |
  Select-String 'TypeSpec inputs'
```

No match means every imported directory is listed.

## Precedent

- Azure/azure-sdk-for-js commit `e873cf3604e` added three directories to `tsp-location.saved.yaml` so that #41050 could regenerate: connection authorizations and egress credential rules, first imported by Azure/azure-rest-api-specs#48383, and Model Router, first imported by Azure/azure-rest-api-specs#48737.
