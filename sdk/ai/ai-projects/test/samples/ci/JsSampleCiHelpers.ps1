# Copyright (c) Microsoft Corporation.
# Licensed under the MIT License.
#Requires -Version 7.2

function Get-JsSampleCandidates {
    param([Parameter(Mandatory)] [string] $PackageRoot)

    $samplesRoot = Join-Path $PackageRoot 'samples-dev'
    if (-not (Test-Path -LiteralPath $samplesRoot -PathType Container)) { throw "Samples directory not found: $samplesRoot" }
    $root = (Resolve-Path -LiteralPath $PackageRoot).Path
    $candidates = foreach ($file in Get-ChildItem -LiteralPath $samplesRoot -Recurse -File -Filter '*.ts') {
        if ($file.FullName -match '[\\/]node_modules[\\/]') { continue }
        # Helper modules have no runnable entry point.
        if ((Get-Content -LiteralPath $file.FullName -Raw) -notmatch '(?m)^\s*export\s+async\s+function\s+main\s*\(') { continue }
        $relative = [IO.Path]::GetRelativePath($root, $file.FullName).Replace('\', '/')
        @{ id = $relative.Substring('samples-dev/'.Length) -replace '\.ts$', ''; path = $relative }
    }
    return @($candidates | Sort-Object { $_.id } -CaseSensitive)
}

function ConvertTo-JsSamplePattern {
    param([Parameter(Mandatory)] [string] $Pattern)

    $normalized = $Pattern.Trim().Replace('\', '/') -replace '^\./', ''
    if ([string]::IsNullOrWhiteSpace($normalized)) { throw 'Sample selection patterns cannot be empty.' }
    $escaped = [regex]::Escape($normalized).Replace('\*', '.*').Replace('\?', '.')
    return [regex]::new("^$escaped$", [Text.RegularExpressions.RegexOptions]::IgnoreCase)
}

function Select-JsSamples {
    param(
        [Parameter(Mandatory)] [AllowEmptyCollection()] [hashtable[]] $Candidates,
        [Parameter(Mandatory)] [ValidateSet('sample-path', 'test-id')] [string] $SelectionKind,
        [Parameter(Mandatory)] [string] $Selection
    )

    $patterns = @($Selection -split '[;\r\n]+' | ForEach-Object { $_.Trim() } | Where-Object { $_ })
    if ($patterns.Count -eq 0) { throw 'Sample selection cannot be empty.' }
    $selected = [ordered]@{}
    foreach ($pattern in $patterns) {
        $regex = ConvertTo-JsSamplePattern -Pattern $pattern
        $matched = @($Candidates | Where-Object {
            $key = if ($SelectionKind -eq 'test-id') { $_.id } else { $_.path }
            $regex.IsMatch($key)
        })
        if ($matched.Count -eq 0) { throw "Sample selection pattern matched no runnable samples: $pattern" }
        foreach ($sample in $matched) { $selected[$sample.id] = $sample }
    }
    return @($selected.Values)
}

function New-JsSampleQueuePlan {
    param(
        [Parameter(Mandatory)] [hashtable[]] $Samples,
        [ValidateRange(1, 4)] [int] $QueueCount = 4,
        [Parameter(Mandatory)] [string] $Pool,
        [Parameter(Mandatory)] [string] $Image
    )

    if ($Samples.Count -eq 0) { throw 'No runnable samples matched the selection.' }
    $byId = [Collections.Generic.Dictionary[string, object]]::new([StringComparer]::Ordinal)
    foreach ($sample in $Samples) {
        if ([string]::IsNullOrWhiteSpace($sample.id) -or [string]::IsNullOrWhiteSpace($sample.path) -or
            $byId.ContainsKey($sample.id)) {
            throw 'Sample planning requires nonempty unique sample IDs and paths.'
        }
        $byId.Add($sample.id, $sample)
    }
    [string[]] $ids = @($byId.Keys)
    [Array]::Sort($ids, [StringComparer]::Ordinal)
    $active = [Math]::Min($QueueCount, $ids.Count)
    $queues = [ordered]@{}
    $matrix = [ordered]@{}
    for ($index = 0; $index -lt $active; $index++) {
        $queueName = "q$($index + 1)"
        $selected = @(for ($offset = $index; $offset -lt $ids.Count; $offset += $active) { $byId[$ids[$offset]] })
        $queues[$queueName] = @{ schemaVersion = 1; queueName = $queueName; selectedTests = $selected }
        $matrix[$queueName] = @{ SampleQueueName = $queueName; Pool = $Pool; OSVmImage = $Image }
    }
    return @{ queues = $queues; matrix = $matrix }
}

function Assert-JsSampleAssignment {
    param([Parameter(Mandatory)] [System.Collections.IDictionary] $Assignment, [Parameter(Mandatory)] [string] $QueueName)

    if ($QueueName -cnotmatch '^q[1-4]$' -or $Assignment.schemaVersion -ne 1 -or $Assignment.queueName -cne $QueueName) {
        throw 'Invalid JavaScript sample assignment schema or queue.'
    }
    if ($Assignment.selectedTests -isnot [array] -or $Assignment.selectedTests.Count -eq 0) {
        throw 'A JavaScript sample assignment must contain at least one selected sample.'
    }
    $ids = [Collections.Generic.HashSet[string]]::new([StringComparer]::Ordinal)
    foreach ($test in $Assignment.selectedTests) {
        if ($test -isnot [System.Collections.IDictionary] -or [string]::IsNullOrWhiteSpace($test.id) -or
            $test.path -isnot [string] -or $test.path -cnotmatch '^samples-dev/[A-Za-z0-9_./-]+\.ts$' -or
            @($test.path.Split('/') | Where-Object { $_ -in @('.', '..') }).Count -gt 0 -or -not $ids.Add($test.id)) {
            throw 'A JavaScript sample assignment must contain unique sample IDs and samples-dev TypeScript paths.'
        }
    }
}
