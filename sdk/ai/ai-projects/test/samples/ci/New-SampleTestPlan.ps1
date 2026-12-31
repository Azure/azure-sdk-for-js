# Copyright (c) Microsoft Corporation.
# Licensed under the MIT License.
#Requires -Version 7.2

<#
.SYNOPSIS
Selects runnable samples-dev samples and assigns them round-robin to up to four worker queues.
.DESCRIPTION
Offline only: no Azure sign-in, package build, or sample execution. Writes one
<queue>/selected-tests.json per active queue plus queue-matrix.json, and publishes the
worker matrix as the WorkerMatrix output variable when running in Azure Pipelines.
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory)] [ValidateSet('sample-path', 'test-id')] [string] $SelectionKind,
    [Parameter(Mandatory)] [ValidateNotNullOrEmpty()] [string] $Selection,
    [ValidateRange(1, 4)] [int] $QueueCount = 4,
    [Parameter(Mandatory)] [string] $OutputDirectory,
    [Parameter(Mandatory)] [string] $Pool,
    [Parameter(Mandatory)] [string] $Image,
    [string] $PackageRoot = (Join-Path $PSScriptRoot '../../..')
)

$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'JsSampleCiHelpers.ps1')
if (Test-Path -LiteralPath $OutputDirectory) { throw 'Sample plan output already exists; refusing to reuse discovery.' }

$candidates = Get-JsSampleCandidates -PackageRoot $PackageRoot
$selected = Select-JsSamples -Candidates $candidates -SelectionKind $SelectionKind -Selection $Selection
$plan = New-JsSampleQueuePlan -Samples $selected -QueueCount $QueueCount -Pool $Pool -Image $Image

$null = New-Item -ItemType Directory -Path $OutputDirectory
$attempt = if ($env:SYSTEM_JOBATTEMPT) { $env:SYSTEM_JOBATTEMPT } else { '1' }
foreach ($queueName in $plan.queues.Keys) {
    $plan.matrix[$queueName].SamplePlanArtifact = "sample-plan-$attempt"
    $directory = Join-Path $OutputDirectory $queueName
    $null = New-Item -ItemType Directory -Path $directory
    $plan.queues[$queueName] | ConvertTo-Json -Depth 10 |
        Set-Content -LiteralPath (Join-Path $directory 'selected-tests.json') -Encoding utf8
    Write-Host "${queueName}:"
    foreach ($test in $plan.queues[$queueName].selectedTests) { Write-Host "  $($test.id) ($($test.path))" }
}
$matrixJson = $plan.matrix | ConvertTo-Json -Depth 5 -Compress
$matrixJson | Set-Content -LiteralPath (Join-Path $OutputDirectory 'queue-matrix.json') -Encoding utf8
Write-Host "##vso[task.setvariable variable=WorkerMatrix;isOutput=true]$matrixJson"
