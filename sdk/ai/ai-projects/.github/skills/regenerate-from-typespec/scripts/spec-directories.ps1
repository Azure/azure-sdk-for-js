# Helpers for the TypeSpec directories that tsp-location.yaml and tspconfig.yaml list.
# Dot-source this file. stage-spec-input.ps1 and generate-client.ps1 share it.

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

# Returns the additionalDirectories that a tspconfig.yaml declares for tsp-client, under
# options."@azure-tools/typespec-client-generator-cli". `tsp-client init` copies that list into
# tsp-location.yaml, but `tsp-client update` and `tsp-client sync` only read tsp-location.yaml.
function Get-TspConfigAdditionalDirectories([string]$Content) {
  $directories = @()
  $optionIndent = -1
  $listIndent = -1
  foreach ($line in $Content -split '\r?\n') {
    if ($line -match '^\s*(#.*)?$') { continue }
    $indent = $line.Length - $line.TrimStart().Length
    if ($optionIndent -lt 0) {
      if ($line -match '^\s*["'']?@azure-tools/typespec-client-generator-cli["'']?\s*:\s*(#.*)?$') {
        $optionIndent = $indent
      }
      continue
    }
    if ($indent -le $optionIndent) { break }
    if ($listIndent -lt 0) {
      if ($line -match '^\s*additionalDirectories\s*:\s*(?<rest>[^#]*?)\s*(#.*)?$') {
        if ($Matches.rest -match '^\[(?<items>.*)\]$') {
          return @($Matches.items -split ',' | ForEach-Object { $_.Trim().Trim('"', "'") } | Where-Object { $_ })
        }
        $listIndent = $indent
      }
      continue
    }
    if ($indent -ge $listIndent -and $line -match '^\s*-\s*(?<dir>\S+?)\s*(#.*)?$') {
      $directories += $Matches.dir.Trim('"', "'")
      continue
    }
    break
  }
  $directories
}

# Rejects anything other than a relative path under specification/, because these values can come
# from the spec repository at a commit that an issue names.
function Assert-SpecPath([string[]]$Paths, [string]$Source) {
  foreach ($path in $Paths) {
    if ($path -cnotmatch '^specification/[A-Za-z0-9._/-]+$' -or $path -match '(^|/)\.\.?(/|$)') {
      throw "Unexpected TypeSpec directory '$path' in $Source."
    }
  }
}

# Appends the directories that tsp-location.yaml does not list yet to its additionalDirectories, after
# the existing entries, and returns the ones it added.
function Add-TspLocationAdditionalDirectories([string]$Path, [string[]]$Directories) {
  $fullPath = (Resolve-Path -LiteralPath $Path).Path
  $content = [IO.File]::ReadAllText($fullPath)
  $listed = @((Read-TspLocation $content).additionalDirectories)
  $added = @($Directories | Where-Object { $_ -and $listed -cnotcontains $_ } | Select-Object -Unique)
  if (-not $added.Count) { return @() }

  $newline = if ($content.Contains("`r`n")) { "`r`n" } else { "`n" }
  $lines = [Collections.Generic.List[string]]::new([string[]]($content.TrimEnd("`r", "`n") -split '\r?\n'))
  $keyIndex = $lines.FindIndex([Predicate[string]] { param($line) $line -match '^additionalDirectories:' })
  if ($keyIndex -lt 0) {
    $lines.Add('additionalDirectories:')
    $keyIndex = $lines.Count - 1
  } elseif ($lines[$keyIndex] -match '^additionalDirectories:\s*\[\s*\]\s*$') {
    $lines[$keyIndex] = 'additionalDirectories:'
  }
  $insertAt = $keyIndex + 1
  $itemIndent = '  '
  while ($insertAt -lt $lines.Count -and $lines[$insertAt] -match '^(\s+)-\s') {
    $itemIndent = $Matches[1]
    $insertAt++
  }
  foreach ($directory in $added) {
    $lines.Insert($insertAt, "$itemIndent- $directory")
    $insertAt++
  }
  $trailing = if ($content.EndsWith("`n")) { $newline } else { '' }
  [IO.File]::WriteAllText($fullPath, ($lines -join $newline) + $trailing, [Text.UTF8Encoding]::new($false))
  $added
}
