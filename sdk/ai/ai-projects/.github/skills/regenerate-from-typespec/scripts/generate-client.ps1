# Run the ai-projects emitter and customization merge using public npm registry URLs.
#
# Usage (from sdk/ai/ai-projects/, after update-tsp-commit.ps1 created tsp-location.yaml):
#   ./.github/skills/regenerate-from-typespec/scripts/generate-client.ps1
#   ./.github/skills/regenerate-from-typespec/scripts/generate-client.ps1 -SpecInput <dir>   # Copilot cloud agent
#
# Behavior:
#   Equivalent to `npm run generate:client` (`tsp-client update -d` followed by the strict customization
#   steps), split into `tsp-client sync` and `tsp-client generate` so that the temporary copy of
#   eng/emitter-package-lock.json can be normalized in between. The committed lockfile may pin
#   tarballs to Azure Artifacts upstream feeds (for example
#   https://ms-feed-25.pkgs.visualstudio.com/.../_packaging/npm-public/npm/registry/), which are
#   unreachable from the Copilot cloud agent firewall. Those URLs are rewritten to
#   https://registry.npmjs.org/ in TempTypeSpecFiles/package-lock.json only. Integrity hashes are
#   unchanged, so npm still verifies every tarball. The repository lockfile is never modified.
#
#   Customization is a three-way merge of the emitted output with the committed customizations. It runs
#   only locally: the package deliberately defines no `customize` script, so the SDK generation and
#   validation pipelines, which run `npm run --if-present customize`, skip it. When the strict merge
#   rejects a change, that is recoverable rather than a reason to stop: unless
#   -Strict is passed, the script reruns customization in recovery mode, which keeps the customized
#   code for every change it cannot merge and writes temp/customization-worklist.md. The apply-post-
#   emitter-edits skill dispositions each worklist entry. Recovery never runs over uncommitted src/
#   changes, because it rewrites src/ from the committed baseline. If recovery itself fails, src/ is
#   restored to the committed state so the unresolved output of the generic merge is not left behind.
#
#   -SpecInput takes the directory that stage-spec-input.ps1 writes. The Copilot cloud agent must not
#   clone other repositories, so there `tsp-client sync` copies the staged TypeSpec sources
#   (--local-spec-repo) instead of cloning Azure/azure-rest-api-specs. The script first checks that
#   the staged commit and directory match tsp-location.yaml.
#
#   `tsp-client sync` copies only the additionalDirectories that tsp-location.yaml lists, while the SDK
#   pipelines' `tsp-client init` reads them from the target tspconfig.yaml. After syncing, the script adds
#   any directory that the target tspconfig.yaml declares and tsp-location.yaml does not list, then syncs
#   again, so the target spec's imports resolve and tsp-location.saved.yaml keeps the new directories.

[CmdletBinding()]
param(
  [string]$PublicRegistry = 'https://registry.npmjs.org/',
  [string]$SpecInput,
  [switch]$Strict
)

$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'spec-directories.ps1')

if (-not (Test-Path 'tsp-location.yaml')) {
  throw 'Expected tsp-location.yaml in the current directory. Run update-tsp-commit.ps1 first, from sdk/ai/ai-projects/.'
}
$pinnedLocation = Read-TspLocation (Get-Content 'tsp-location.yaml' -Raw)
$specDirectory = $pinnedLocation.directory

# Recorded before any step can touch the tree: recovery rewrites src/, so it needs a clean start.
$sourceWasClean = [string]::IsNullOrWhiteSpace((git status --porcelain -- src | Out-String))

$tspClientPrefix = (Resolve-Path (Join-Path (Get-Location) '../../../eng/common/tsp-client')).Path
if (-not (Test-Path (Join-Path $tspClientPrefix 'node_modules/@azure-tools/typespec-client-generator-cli/package.json'))) {
  throw 'The pinned tsp-client is not installed. From the repository root run `npm --prefix eng/common/tsp-client ci`.'
}

function Invoke-Checked {
  param([string]$Description, [scriptblock]$Command)
  & $Command
  if ($LASTEXITCODE -ne 0) {
    throw "$Description failed with exit code $LASTEXITCODE"
  }
}

$localSpecProject = $null
if ($SpecInput) {
  $stagingError = Join-Path $SpecInput 'error.txt'
  if (Test-Path $stagingError) {
    throw "Staging the TypeSpec input failed before this session: $((Get-Content $stagingError -Raw).Trim())"
  }
  $stagedInputPath = Join-Path $SpecInput 'input.json'
  if (-not (Test-Path $stagedInputPath)) {
    throw "No staged TypeSpec input at $stagedInputPath. The repository's Copilot setup steps stage it with stage-spec-input.ps1; do not clone the spec repository instead."
  }
  $staged = Get-Content $stagedInputPath -Raw | ConvertFrom-Json
  $pinnedCommit = $pinnedLocation.commit
  if ($staged.commit -cne $pinnedCommit -or $staged.directory -cne $specDirectory) {
    throw "The staged TypeSpec input is $($staged.directory) at $($staged.commit), but tsp-location.yaml pins $specDirectory at $pinnedCommit."
  }
  $localSpecProject = Join-Path (Join-Path $SpecInput 'spec') $specDirectory
  if (-not (Test-Path (Join-Path $localSpecProject 'tspconfig.yaml'))) {
    throw "The staged TypeSpec input has no tspconfig.yaml in $localSpecProject."
  }
}

function Sync-TypeSpec {
  if ($localSpecProject) {
    Invoke-Checked 'tsp-client sync' { npm --prefix $tspClientPrefix exec -- tsp-client sync -d --local-spec-repo $localSpecProject }
  } else {
    Invoke-Checked 'tsp-client sync' { npm --prefix $tspClientPrefix exec -- tsp-client sync -d }
  }
}

Sync-TypeSpec

# The target spec can import a directory that tsp-location.yaml does not list yet. Add the directories
# that the synced tspconfig.yaml declares, then sync again so the emitter can resolve those imports.
if ($specDirectory) {
  $syncedConfig = Join-Path (Join-Path 'TempTypeSpecFiles' (Split-Path $specDirectory -Leaf)) 'tspconfig.yaml'
  if (Test-Path -LiteralPath $syncedConfig) {
    $declared = @(Get-TspConfigAdditionalDirectories (Get-Content -LiteralPath $syncedConfig -Raw))
    Assert-SpecPath $declared 'the target tspconfig.yaml'
    $listed = @((Read-TspLocation (Get-Content 'tsp-location.yaml' -Raw)).additionalDirectories)
    $missing = @($declared | Where-Object { $listed -cnotcontains $_ } | Select-Object -Unique)
    if ($missing.Count) {
      if ($localSpecProject) {
        $unstaged = @($missing | Where-Object { -not (Test-Path -LiteralPath (Join-Path (Join-Path $SpecInput 'spec') $_)) })
        if ($unstaged.Count) {
          throw "The staged TypeSpec input lacks $($unstaged -join ', '), which the target tspconfig.yaml declares. Restage the commit with a stage-spec-input.ps1 that stages the directories the target tspconfig.yaml declares."
        }
      }
      Add-TspLocationAdditionalDirectories -Path 'tsp-location.yaml' -Directories $missing | Out-Null
      Write-Host "Added to tsp-location.yaml the additionalDirectories that the target tspconfig.yaml declares: $($missing -join ', ')"
      Sync-TypeSpec
    }
  }
}

$lockPath = Join-Path 'TempTypeSpecFiles' 'package-lock.json'
if (Test-Path $lockPath) {
  $registry = $PublicRegistry.TrimEnd('/') + '/'
  $feedPattern = 'https://[^"/\s]+/(?:[^"\s]*/)?_packaging/[^"/\s]+/npm/registry/'
  $content = Get-Content $lockPath -Raw
  $rewriteCount = [regex]::Matches($content, $feedPattern).Count
  if ($rewriteCount -gt 0) {
    Set-Content -Path $lockPath -Value ([regex]::Replace($content, $feedPattern, $registry)) -NoNewline
  }
  Write-Host "Rewrote $rewriteCount Azure Artifacts tarball URL(s) in $lockPath to $registry"

  $registryHost = ([uri]$registry).Host
  $otherHosts = (Get-Content $lockPath -Raw | ConvertFrom-Json -AsHashtable).packages.Values |
    Where-Object { $_.resolved } |
    ForEach-Object { ([uri]$_.resolved).Host } |
    Where-Object { $_ -ne $registryHost } |
    Sort-Object -Unique
  if ($otherHosts) {
    throw "Emitter lockfile still resolves tarballs from non-public host(s): $($otherHosts -join ', '). Add a rewrite for them or allowlist them for the cloud agent."
  }
} else {
  Write-Host "No $lockPath found; tsp-client will run npm install without a lockfile."
}

Invoke-Checked 'tsp-client generate' { npm --prefix $tspClientPrefix exec -- tsp-client generate -d }

# A worklist left by an earlier run describes a different emission.
Remove-Item -Path 'temp/customization-worklist.md' -Force -ErrorAction SilentlyContinue

# The strict customization steps, in the same order as `npm run generate:client`. `--no` keeps npx from
# installing the unrelated public `dev-tool` package when the workspace tool is not installed.
$strictCustomization = [ordered]@{
  'dev-tool customization apply' = { npx --no dev-tool customization apply -s ./generated -t ./src }
  'customize.mjs'                = { node scripts/customize.mjs }
  'npm run format'               = { npm run format }
  'customize.mjs --check'        = { node scripts/customize.mjs --check }
}
$customizeFailure = $null
$previousRecover = $env:CUSTOMIZE_RECOVER
try {
  $env:CUSTOMIZE_RECOVER = '0'
  foreach ($step in $strictCustomization.GetEnumerator()) {
    & $step.Value
    if ($LASTEXITCODE -ne 0) {
      $customizeFailure = "$($step.Key) failed with exit code $LASTEXITCODE"
      break
    }
  }
} finally {
  $env:CUSTOMIZE_RECOVER = $previousRecover
}
if (-not $customizeFailure) { return }

if ($Strict) {
  throw "Strict customization stopped: $customizeFailure"
}
if (-not $sourceWasClean) {
  throw "Strict customization stopped ($customizeFailure), and src/ had uncommitted changes before this run. Recovery would overwrite them, so it was not attempted. Commit or restore src/ (git restore -- src; git clean -fd -- src), then rerun this script."
}

Write-Warning "Strict customization rejected the emitted changes ($customizeFailure). Continuing in recovery mode instead of stopping."
node scripts/customize.mjs --recover
if ($LASTEXITCODE -ne 0) {
  $recoverExitCode = $LASTEXITCODE
  # The generic merge that ran first left unresolved output in src/ (conflict markers,
  # duplicated declarations). src/ was clean before this run, so restoring it cannot lose
  # work, and a session that stops here must not publish that output.
  git restore -- src
  git clean -fd -- src | Out-Null
  throw "customize --recover failed with exit code $recoverExitCode. src/ was restored to the committed state so the unresolved merge output is not left behind; generated/ still holds the new emission."
}
Invoke-Checked 'npm run format' { npm run format }
Invoke-Checked 'customize --recover --check' { node scripts/customize.mjs --recover --check }
Write-Host ''
Write-Host 'RECOVERY MODE: the customized code was kept for each change the resolver could not merge.'
Write-Host 'This is expected and not a reason to stop. Next, read temp/customization-worklist.md and follow'
Write-Host '"Step 0a" in the apply-post-emitter-edits skill. Verify later with "node scripts/customize.mjs --recover --check";'
Write-Host 'never rerun customization over your edits to src/.'
