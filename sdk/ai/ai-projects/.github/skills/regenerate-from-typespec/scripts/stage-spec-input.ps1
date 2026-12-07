# Stage the TypeSpec input for an @azure/ai-projects regeneration that runs as a Copilot cloud agent task.
#
# Usage (with GH_TOKEN set; the repository's copilot-setup-steps workflow runs it before the agent starts):
#   ./sdk/ai/ai-projects/.github/skills/regenerate-from-typespec/scripts/stage-spec-input.ps1
#   ./sdk/ai/ai-projects/.github/skills/regenerate-from-typespec/scripts/stage-spec-input.ps1 -Commit <40-char-sha>
#
# Behavior:
#   The Copilot cloud agent must not clone or fetch other repositories, so it can neither run the clone in
#   `tsp-client sync` nor read upstream commit history. This script does both before the session starts,
#   while ordinary network access is still available.
#
#   Without -Commit, it finds the pull request for the current branch and reads the `TypeSpec commit` value
#   from the issues that pull request closes (the regeneration issue form) or, when they have none, from
#   the pull request description. Any other session is not a regeneration: the script exits 0 without
#   writing anything.
#
#   For a regeneration, it writes <repository root>/../ai-projects-regen-input/:
#     input.json                       repo, commit, baseCommit, directory, and additionalDirectories
#     typespec-commit-descriptions.md  upstream commit subjects and bodies for baseCommit..commit
#     spec/                            the TypeSpec directories at `commit`, in a new git repository
#                                      with no history or remote, for `tsp-client sync --local-spec-repo`
#   The TypeSpec directories are the ones tsp-location lists, plus any additionalDirectories that the
#   tspconfig.yaml at `commit` declares, because the spec can import a directory that the SDK pin does not
#   list yet. input.json lists all of them, and generate-client.ps1 adds the new ones to tsp-location.yaml.
#   baseCommit is the commit that the pull request's base branch pins (or -BaseCommit). If staging fails,
#   the script writes error.txt with the reason and exits 1, so the agent reports it instead of cloning.

[CmdletBinding()]
param(
  [string]$Commit,
  [string]$BaseCommit,
  [string]$Repository = $env:GITHUB_REPOSITORY,
  [string]$Branch,
  [string]$RepositoryRoot,
  [string]$OutputDirectory,
  [string]$SpecRepositoryUrl,
  [int]$Attempts = 3,
  [int]$RetryDelaySeconds = 10
)

$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'spec-directories.ps1')

$packagePath = 'sdk/ai/ai-projects'
$commitPatterns = @(
  # Regeneration issue form: "### TypeSpec commit" followed by the value on its own line.
  '(?m)^###[ \t]*TypeSpec commit[ \t]*\r?\n(?:[ \t]*\r?\n)*[ \t]*([0-9a-f]{40})[ \t]*\r?$',
  # README and start-cloud-regen.ps1 forms: "TypeSpec commit: <sha>" or "- TypeSpec commit SHA: `<sha>`".
  '(?m)^[ \t]*(?:-[ \t]*)?TypeSpec commit(?: SHA)?:[ \t]*`?([0-9a-f]{40})`?[ \t]*\r?$'
)

function Invoke-Git {
  $output = & git @args
  if ($LASTEXITCODE -ne 0) {
    throw "git $($args -join ' ') failed with exit code $LASTEXITCODE"
  }
  $output
}

function Get-TypeSpecCommits([string]$Text) {
  if (-not $Text) { return @() }
  $found = foreach ($pattern in $commitPatterns) {
    foreach ($match in [regex]::Matches($Text, $pattern)) { $match.Groups[1].Value }
  }
  @($found | Sort-Object -Unique)
}

function Find-RegenerationCommit {
  for ($attempt = 1; ; $attempt++) {
    $json = & gh pr view $Branch --repo $Repository --json 'number,body,baseRefName,createdAt,closingIssuesReferences' 2>$null
    if ($LASTEXITCODE -ne 0 -or -not $json) { return $null }
    $pr = ($json -join "`n") | ConvertFrom-Json
    $issues = @($pr.closingIssuesReferences | Where-Object { $_.url -like "https://github.com/$Repository/issues/*" })
    $issueText = foreach ($issue in $issues) {
      $body = & gh issue view $issue.number --repo $Repository --json body --jq .body
      if ($LASTEXITCODE -eq 0) { $body -join "`n" }
    }
    $commits = @(Get-TypeSpecCommits $(if ($issues.Count) { $issueText -join "`n" } else { $pr.body }))
    # The issue link can trail a new pull request by a few seconds when the session starts.
    $fresh = ([datetime]::UtcNow - ([datetime]$pr.createdAt).ToUniversalTime()).TotalMinutes -lt 5
    if ($commits.Count -or $issues.Count -or -not $fresh -or $attempt -ge $Attempts) {
      return [pscustomobject]@{ PullRequest = $pr; Issues = @($issues | ForEach-Object number); Commits = $commits }
    }
    Start-Sleep -Seconds $RetryDelaySeconds
  }
}

if (-not $RepositoryRoot) { $RepositoryRoot = (Invoke-Git -C $PSScriptRoot rev-parse --show-toplevel).Trim() }
if (-not $OutputDirectory) { $OutputDirectory = Join-Path (Split-Path $RepositoryRoot -Parent) 'ai-projects-regen-input' }

$pullRequest = $null
$issueNumbers = @()
if (-not $Commit) {
  if (-not $Branch) { $Branch = (& git -C $RepositoryRoot branch --show-current) -join '' }
  if (-not $Repository -or -not $Branch) {
    Write-Host 'No repository or branch to inspect; not an ai-projects regeneration.'
    exit 0
  }
  $found = Find-RegenerationCommit
  if (-not $found) {
    Write-Host "No pull request for branch '$Branch'; not an ai-projects regeneration."
    exit 0
  }
  if (-not $found.Commits.Count) {
    Write-Host "Pull request #$($found.PullRequest.number) names no TypeSpec commit; not an ai-projects regeneration."
    exit 0
  }
  $pullRequest = $found.PullRequest
  $issueNumbers = $found.Issues
}

$staging = "$OutputDirectory.partial"
try {
  if ($pullRequest -and $found.Commits.Count -gt 1) {
    throw "Pull request #$($pullRequest.number) and its issues name more than one TypeSpec commit: $($found.Commits -join ', ')."
  }
  if (-not $Commit) { $Commit = $found.Commits[0] }
  if ($Commit -cnotmatch '^[0-9a-f]{40}$') { throw "TypeSpec commit '$Commit' is not a 40-character lowercase SHA." }

  $packageRoot = Join-Path $RepositoryRoot $packagePath
  $locationFile = @('tsp-location.saved.yaml', 'tsp-location.yaml') |
    ForEach-Object { Join-Path $packageRoot $_ } | Where-Object { Test-Path $_ } | Select-Object -First 1
  if (-not $locationFile) { throw "No tsp-location.saved.yaml or tsp-location.yaml in $packageRoot." }
  $location = Read-TspLocation (Get-Content $locationFile -Raw)
  if ($location.repo -cne 'Azure/azure-rest-api-specs') { throw "Unexpected TypeSpec repository '$($location.repo)'." }
  Assert-SpecPath (@($location.directory) + $location.additionalDirectories) $locationFile

  if (-not $BaseCommit) {
    $BaseCommit = $location.commit
    if ($pullRequest.baseRefName) {
      $encoded = & gh api "repos/$Repository/contents/$packagePath/tsp-location.saved.yaml?ref=$($pullRequest.baseRefName)" --jq .content 2>$null
      if ($LASTEXITCODE -eq 0 -and $encoded) {
        $base64 = ($encoded -join '') -replace '\s', ''
        $baseContent = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($base64))
        $BaseCommit = (Read-TspLocation $baseContent).commit
      }
    }
  }
  if ($BaseCommit -cnotmatch '^[0-9a-f]{40}$') { throw "Base TypeSpec commit '$BaseCommit' is not a 40-character lowercase SHA." }

  if (Test-Path $staging) { Remove-Item -LiteralPath $staging -Recurse -Force }
  New-Item -ItemType Directory -Force $staging | Out-Null
  $specRoot = Join-Path $staging 'spec'
  if (-not $SpecRepositoryUrl) { $SpecRepositoryUrl = "https://github.com/$($location.repo).git" }

  # The same treeless sparse checkout that `tsp-client sync` performs.
  Invoke-Git clone --quiet --no-checkout --filter=tree:0 $SpecRepositoryUrl $specRoot
  foreach ($sha in @($Commit, $BaseCommit) | Sort-Object -Unique) {
    & git -C $specRoot cat-file -e "$sha^{commit}" 2>$null
    if ($LASTEXITCODE -ne 0) { Invoke-Git -C $specRoot fetch --quiet --no-tags --filter=tree:0 origin $sha }
  }
  # The SDK pipelines' `tsp-client init` copies the directories in the target tspconfig.yaml, so stage those
  # too. A directory that the SDK pin does not list yet would otherwise fail with import-not-found.
  $additionalDirectories = @($location.additionalDirectories)
  $targetConfig = & git -C $specRoot show "${Commit}:$($location.directory)/tspconfig.yaml" 2>$null
  if ($LASTEXITCODE -eq 0) {
    $declared = @(Get-TspConfigAdditionalDirectories ($targetConfig -join "`n"))
    Assert-SpecPath $declared "the tspconfig.yaml at $Commit"
    $additionalDirectories += @($declared | Where-Object { $additionalDirectories -cnotcontains $_ } | Select-Object -Unique)
  }
  $paths = @($location.directory) + $additionalDirectories
  Invoke-Git -C $specRoot sparse-checkout init
  foreach ($path in $paths) { Invoke-Git -C $specRoot sparse-checkout add $path }
  Invoke-Git -C $specRoot checkout --quiet --detach $Commit
  foreach ($path in $paths) {
    if (-not (Test-Path -LiteralPath (Join-Path $specRoot $path))) {
      throw "'$path' does not exist in $($location.repo) at $Commit."
    }
  }
  $descriptions = Invoke-Git -C $specRoot log --reverse '--format=commit %H%nsubject: %s%n%n%b%n---' "$BaseCommit..$Commit"

  # Leave only the sources: the agent gets no upstream history or remote to fetch from.
  Remove-Item -LiteralPath (Join-Path $specRoot '.git') -Recurse -Force
  Invoke-Git init --quiet $specRoot

  Set-Content -Path (Join-Path $staging 'typespec-commit-descriptions.md') -Value ($descriptions -join "`n")
  [ordered]@{
    repo = $location.repo
    commit = $Commit
    baseCommit = $BaseCommit
    directory = $location.directory
    additionalDirectories = @($additionalDirectories)
    pullRequest = $pullRequest.number
    issues = @($issueNumbers)
  } | ConvertTo-Json | Set-Content -Path (Join-Path $staging 'input.json')

  if (Test-Path $OutputDirectory) { Remove-Item -LiteralPath $OutputDirectory -Recurse -Force }
  Move-Item -LiteralPath $staging -Destination $OutputDirectory
  Write-Host "Staged $($location.repo)@$Commit (base $BaseCommit) in $OutputDirectory"
} catch {
  if (Test-Path $staging) { Remove-Item -LiteralPath $staging -Recurse -Force -ErrorAction SilentlyContinue }
  New-Item -ItemType Directory -Force $OutputDirectory | Out-Null
  Set-Content -Path (Join-Path $OutputDirectory 'error.txt') -Value "$_"
  Write-Error "Could not stage the TypeSpec input: $_" -ErrorAction Continue
  exit 1
}
