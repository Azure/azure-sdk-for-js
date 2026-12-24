# Copyright (c) Microsoft Corporation.
# Licensed under the MIT License.
#Requires -Version 7.2

<#
.SYNOPSIS
Provisions this worker's full shared Foundry sample resource bundle and publishes its bindings.
.DESCRIPTION
Plans, resolves the existing shared identities, and deploys a fresh run-owned resource group
through the shared provisioner. The deployment state's non-secret environment bindings are
published as pipeline variables for the sample step. Cleanup is a separate always-run step.
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory)] [string] $OutputDirectory,
    [Parameter(Mandatory)] [string] $IdentityResourceGroup,
    [Parameter(Mandatory)] [ValidateSet('q1', 'q2', 'q3', 'q4')] [string] $QueueName,
    [Parameter(Mandatory)] [string] $ModelName,
    [Parameter(Mandatory)] [string] $ModelVersion,
    [Parameter(Mandatory)] [ValidateSet('GlobalStandard', 'Standard')] [string] $ModelSku,
    [Parameter(Mandatory)] [ValidateRange(1, 1000)] [int] $ModelCapacity,
    [string] $PlanPath,
    [switch] $ConfirmProvisioning
)

$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'shared/SampleCiHelpers.ps1')
if (-not $ConfirmProvisioning) { throw 'Supply -ConfirmProvisioning to create the billable full sample resource bundle.' }
if (Test-Path -LiteralPath $OutputDirectory) { throw 'Provisioning output already exists; refusing to adopt an earlier attempt.' }

if ($PlanPath) {
    if (-not (Test-Path -LiteralPath $PlanPath -PathType Leaf)) { throw "Admitted deployment plan not found: $PlanPath" }
    $planPath = $PlanPath
    $plan = Get-Content -LiteralPath $planPath -Raw | ConvertFrom-Json -AsHashtable
    Assert-SampleRunPlan -Plan $plan -QueueName $QueueName
    if ($plan.identityResolution -cne 'Resolved') { throw 'Only an admitted, resolved identity plan may provision resources.' }
} else {
    & (Join-Path $PSScriptRoot 'shared/New-ResourceDeploymentPlan.ps1') -OutputDirectory $OutputDirectory `
        -IdentityResourceGroup $IdentityResourceGroup -QueueName $QueueName `
        -ModelName $ModelName -ModelVersion $ModelVersion -ModelSku $ModelSku -ModelCapacity $ModelCapacity
    $planPath = Join-Path $OutputDirectory 'deployment-plan.json'
    $plan = Get-Content -LiteralPath $planPath -Raw | ConvertFrom-Json -AsHashtable
    $null = Set-SampleSubscriptionContext -Plan $plan
    $plan = Resolve-SampleIdentitySelection -Plan $plan
    $plan | ConvertTo-Json -Depth 20 | Set-Content -LiteralPath $planPath -Encoding utf8
}
$statePath = Join-Path $OutputDirectory 'deployment-state.json'

& (Join-Path $PSScriptRoot 'shared/Invoke-ResourceProvisioning.ps1') `
    -PlanPath $planPath -StatePath $statePath -QueueName $QueueName -ConfirmProvisioning
$state = Get-Content -LiteralPath $statePath -Raw | ConvertFrom-Json -AsHashtable
if ($state.status -cne 'Ready') { throw 'The resource bundle is not ready; no test bindings were published.' }
if ($state.environment.ContainsKey('AI_SEARCH_PROJECT_CONNECTION_ID') -and
    -not $state.environment.ContainsKey('AI_SEARCH_CONNECTION_ID')) {
    $state.environment['AI_SEARCH_CONNECTION_ID'] = $state.environment['AI_SEARCH_PROJECT_CONNECTION_ID']
}
Assert-SampleEnvironment -Environment $state.environment -Names @(Get-SampleEnvironmentNames)

foreach ($name in $state.environment.Keys) {
    $value = $state.environment[$name].Replace('%', '%AZP25').Replace("`r", '%0D').Replace("`n", '%0A')
    Write-Host "##vso[task.setvariable variable=$name]$value"
}
Write-Host 'The full resource bundle and JavaScript sample bindings are ready.'
