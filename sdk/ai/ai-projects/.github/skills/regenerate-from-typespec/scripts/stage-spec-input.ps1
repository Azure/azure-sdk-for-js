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
#     typespec.diff                    the .tsp changes for baseCommit..commit under those directories,
#                                      for the author-customizations skill (omitted if it cannot be made)
#     spec/                            the tsp-location directories at `commit`, in a new git repository
#                                      with no history or remote, for `tsp-client sync --local-spec-repo`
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

function Read-TspLocation([string]$Content) {
  $location = @{ additionalDirectories = @() }
  $inList = $false
  foreach ($line in $Content -split '\r?\n') {
    if ($line -match '^(directory|commit|repo):\s*(\S+)\s*$') {
      $location[$Matches[1]] = $Matches[2].Trim('"', "'")
      $inList = $false
    } elseif ($line -match '^additionalDirectories:\s*$') {
      $inList = $true
    } elseif ($inList -and $line -match '^\s+-\s*(\S+)\s*$') {
      $location.additionalDirectories += $Matches[1].Trim('"', "'")
    } elseif ($line -match '^\S') {
      $inList = $false
    }
  }
  $location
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
  $paths = @($location.directory) + $location.additionalDirectories
  foreach ($path in $paths) {
    if ($path -cnotmatch '^specification/[A-Za-z0-9._/-]+$' -or $path -match '(^|/)\.\.?(/|$)') {
      throw "Unexpected TypeSpec directory '$path' in $locationFile."
    }
  }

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
  Invoke-Git -C $specRoot sparse-checkout init
  foreach ($path in $paths) { Invoke-Git -C $specRoot sparse-checkout add $path }
  Invoke-Git -C $specRoot checkout --quiet --detach $Commit
  foreach ($path in $paths) {
    if (-not (Test-Path -LiteralPath (Join-Path $specRoot $path))) {
      throw "'$path' does not exist in $($location.repo) at $Commit."
    }
  }
  $descriptions = Invoke-Git -C $specRoot log --reverse '--format=commit %H%nsubject: %s%n%n%b%n---' "$BaseCommit..$Commit"

  # The agent cannot compare commits once the history is gone, so stage the TypeSpec changes now.
  # Git writes the file itself so the text is not re-encoded. The diff is advisory: the
  # regeneration does not need it, so a failure here must not fail staging.
  $diffFile = Join-Path $staging 'typespec.diff'
  $diffPaths = @($paths | ForEach-Object { if ($_ -like '*.tsp') { $_ } else { ":(glob)$_/**/*.tsp" } })
  & git -C $specRoot diff --no-color --no-ext-diff --no-renames "--output=$diffFile" $BaseCommit $Commit -- @diffPaths
  if ($LASTEXITCODE -ne 0) {
    Write-Warning "Could not stage the TypeSpec diff for $BaseCommit..$Commit (git diff exited with $LASTEXITCODE)."
    Remove-Item -LiteralPath $diffFile -Force -ErrorAction SilentlyContinue
  }

  # Leave only the sources: the agent gets no upstream history or remote to fetch from.
  Remove-Item -LiteralPath (Join-Path $specRoot '.git') -Recurse -Force
  Invoke-Git init --quiet $specRoot

  Set-Content -Path (Join-Path $staging 'typespec-commit-descriptions.md') -Value ($descriptions -join "`n")
  [ordered]@{
    repo = $location.repo
    commit = $Commit
    baseCommit = $BaseCommit
    directory = $location.directory
    additionalDirectories = @($location.additionalDirectories)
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
