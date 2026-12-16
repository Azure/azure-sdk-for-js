# Copyright (c) Microsoft Corporation.
# Licensed under the MIT License.
#Requires -Version 7.2

<#
.SYNOPSIS
Runs this worker's assigned samples-dev samples and verifies each passed exactly once.
.DESCRIPTION
Each sample runs in its own Node.js process from the package root. TypeScript entry points
and their local imports are compiled to a temporary JavaScript tree before execution.
Samples catch their own errors, so a sample fails when it exits non-zero, times out, or
reports an Error through console.error. Interactive samples are rejected before execution.
Writes per-sample logs,
results.json, and a JUnit report to ResultsDirectory.
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory)] [string] $ManifestPath,
    [Parameter(Mandatory)] [ValidateSet('q1', 'q2', 'q3', 'q4')] [string] $QueueName,
    [Parameter(Mandatory)] [string] $ResultsDirectory,
    [string] $PackageRoot = (Join-Path $PSScriptRoot '../../..'),
    [ValidateRange(1, 120)] [int] $TimeoutMinutes = 20
)

$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'JsSampleCiHelpers.ps1')
$manifest = Get-Content -LiteralPath $ManifestPath -Raw | ConvertFrom-Json -AsHashtable
Assert-JsSampleAssignment -Assignment $manifest -QueueName $QueueName
$root = (Resolve-Path -LiteralPath $PackageRoot).Path
$null = New-Item -ItemType Directory -Force -Path $ResultsDirectory
$logDirectory = Join-Path $ResultsDirectory 'logs'
$compiledDirectory = Join-Path $ResultsDirectory 'compiled'
$null = New-Item -ItemType Directory -Force -Path $compiledDirectory
$null = New-Item -ItemType Directory -Force -Path $logDirectory

$hook = @'
const reportError = console.error.bind(console);
console.error = (...args) => {
  if (args.some((arg) => arg instanceof Error) ||
      (typeof args[0] === "string" && /encountered an error|error occurred/i.test(args[0]))) {
    process.exitCode = 1;
  }
  reportError(...args);
};
'@
$hookUrl = 'data:text/javascript,' + [uri]::EscapeDataString($hook)

$results = [Collections.Generic.List[object]]::new()
foreach ($test in $manifest.selectedTests) {
    $samplePath = Join-Path $root $test.path
    if (-not (Test-Path -LiteralPath $samplePath -PathType Leaf)) { throw "Assigned sample does not exist: $($test.path)" }
    $sampleSource = Get-Content -LiteralPath $samplePath -Raw
    if ($sampleSource -match '(?m)(?:node:)?readline|\.question\s*\(') {
        throw "Unsupported interactive JavaScript sample: $($test.path). Add deterministic input support or exclude this sample from live CI."
    }
    $logName = ($test.id -replace '[^A-Za-z0-9_.-]', '_')
    $stdoutPath = Join-Path $logDirectory "$logName.stdout.log"
    $stderrPath = Join-Path $logDirectory "$logName.stderr.log"
    Write-Host "##[group]Sample $($test.id)"
    $timer = [Diagnostics.Stopwatch]::StartNew()
    $requiresCompilation = $sampleSource -match '(?m)^\s*import\s+.*from\s+.+[.][.]/.+\.js|^\s*import\s+.*from\s+.+[.]/.+\.js'
    $entryName = $test.path -replace '\.ts$', '.js'
    $entryPath = $test.path
    if ($requiresCompilation) {
        $compiledEntry = Join-Path $compiledDirectory $entryName
        $compiledEntryDirectory = Split-Path -Parent $compiledEntry
        $null = New-Item -ItemType Directory -Force -Path $compiledEntryDirectory
        Push-Location $root
        try {
            & pnpm exec tsc --target ES2022 --module NodeNext --moduleResolution NodeNext --skipLibCheck `
                --rootDir $root --outDir $compiledDirectory --allowSyntheticDefaultImports --esModuleInterop `
                $samplePath
            if ($LASTEXITCODE -ne 0) { throw "TypeScript compilation failed for $($test.path)." }
        } finally {
            Pop-Location
        }
        $entryPath = [IO.Path]::GetRelativePath($root, $compiledEntry).Replace('\', '/')
    }
    $process = Start-Process -FilePath 'node' -ArgumentList @('--import', "`"$hookUrl`"", $entryPath) `
        -WorkingDirectory $root -NoNewWindow -PassThru `
        -RedirectStandardOutput $stdoutPath -RedirectStandardError $stderrPath
    $null = $process.Handle
    $timedOut = -not $process.WaitForExit($TimeoutMinutes * 60 * 1000)
    if ($timedOut) {
        $process.Kill($true)
        $process.WaitForExit()
    }
    $timer.Stop()
    foreach ($path in @($stdoutPath, $stderrPath)) {
        if (Test-Path -LiteralPath $path) { Get-Content -LiteralPath $path | Write-Host }
    }
    $outcome = if ($timedOut) { 'TimedOut' } elseif ($process.ExitCode -ne 0) { 'Failed' } else { 'Passed' }
    $message = switch ($outcome) {
        'TimedOut' { "Sample did not finish within $TimeoutMinutes minutes." }
        'Failed' { "Sample exited with code $($process.ExitCode) or reported an error." }
        default { '' }
    }
    Write-Host '##[endgroup]'
    if ($outcome -ne 'Passed') { Write-Host "##vso[task.logissue type=error]$($test.id): $message" }
    Write-Host "$outcome $($test.id) in $([Math]::Round($timer.Elapsed.TotalSeconds, 1))s"
    $results.Add([ordered]@{
        id = $test.id; path = $test.path; outcome = $outcome; message = $message
        durationSeconds = [Math]::Round($timer.Elapsed.TotalSeconds, 3)
    })
}

$results | ConvertTo-Json -Depth 5 -AsArray | Set-Content -LiteralPath (Join-Path $ResultsDirectory 'results.json') -Encoding utf8
$failures = @($results | Where-Object { $_.outcome -ne 'Passed' })
$settings = [Xml.XmlWriterSettings]::new()
$settings.Indent = $true
$writer = [Xml.XmlWriter]::Create((Join-Path $ResultsDirectory 'sample-results.xml'), $settings)
try {
    $writer.WriteStartElement('testsuites')
    $writer.WriteStartElement('testsuite')
    $writer.WriteAttributeString('name', "ai-projects samples $QueueName")
    $writer.WriteAttributeString('tests', [string] $results.Count)
    $writer.WriteAttributeString('failures', [string] $failures.Count)
    foreach ($result in $results) {
        $writer.WriteStartElement('testcase')
        $writer.WriteAttributeString('classname', 'samples-dev')
        $writer.WriteAttributeString('name', $result.id)
        $writer.WriteAttributeString('time', [string] $result.durationSeconds)
        if ($result.outcome -ne 'Passed') {
            $writer.WriteStartElement('failure')
            $writer.WriteAttributeString('message', $result.message)
            $writer.WriteEndElement()
        }
        $writer.WriteEndElement()
    }
    $writer.WriteEndElement()
    $writer.WriteEndElement()
} finally {
    $writer.Dispose()
}

$ids = [Collections.Generic.HashSet[string]]::new([StringComparer]::Ordinal)
foreach ($result in $results) { $null = $ids.Add($result.id) }
if ($ids.Count -ne $manifest.selectedTests.Count) { throw 'Assigned samples did not each run exactly once.' }
if ($failures.Count -gt 0) {
    throw "$($failures.Count) of $($results.Count) assigned samples failed: $(@($failures | ForEach-Object { $_.id }) -join ', ')"
}
Write-Host "Verified all $($results.Count) assigned samples passed exactly once."
