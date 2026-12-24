# Copyright (c) Microsoft Corporation.
# Licensed under the MIT License.
#Requires -Version 7.2

BeforeAll {
    $script:CiRoot = Split-Path -Parent $PSScriptRoot
    . (Join-Path $script:CiRoot 'JsSampleCiHelpers.ps1')

    function New-FakePackage {
        param([hashtable] $Samples)
        $root = Join-Path ([IO.Path]::GetTempPath()) ('js-sample-ci-' + [guid]::NewGuid().ToString('N'))
        foreach ($relative in $Samples.Keys) {
            $path = Join-Path $root $relative
            $null = New-Item -ItemType Directory -Force -Path (Split-Path -Parent $path)
            Set-Content -LiteralPath $path -Value $Samples[$relative] -Encoding utf8
        }
        Set-Content -LiteralPath (Join-Path $root 'package.json') -Value '{ "type": "module" }' -Encoding utf8
        return $root
    }

    function Get-SampleSource {
        param([string] $Body)
        return "export async function main(): Promise<void> {`n  $Body`n}`n`nmain().catch((err) => {`n  console.error('The sample encountered an error:', err);`n});`n"
    }
}

Describe 'JavaScript sample selection' {
    BeforeAll {
        $script:Package = New-FakePackage -Samples @{
            'samples-dev/responses/responseBasic.ts' = (Get-SampleSource 'console.log(1);')
            'samples-dev/responses/responseStream.ts' = (Get-SampleSource 'console.log(2);')
            'samples-dev/agents/agentBasic.ts' = (Get-SampleSource 'console.log(3);')
            'samples-dev/agents/tools/computerUseUtil.ts' = 'export function helper(): number { return 1; }'
        }
        $script:Candidates = Get-JsSampleCandidates -PackageRoot $script:Package
    }
    AfterAll { Remove-Item -LiteralPath $script:Package -Recurse -Force }

    It 'discovers only samples with a main entry point' {
        @($script:Candidates.id) | Should -Be @('agents/agentBasic', 'responses/responseBasic', 'responses/responseStream')
        @($script:Candidates.path) | Should -Contain 'samples-dev/responses/responseBasic.ts'
    }

    It 'matches whole sample paths case-insensitively with wildcards and OR' {
        $selected = Select-JsSamples -Candidates $script:Candidates -SelectionKind sample-path `
            -Selection 'SAMPLES-DEV\responses\response*.ts; ./samples-dev/agents/agentBasic.ts'
        @($selected.id | Sort-Object) | Should -Be @('agents/agentBasic', 'responses/responseBasic', 'responses/responseStream')
    }

    It 'does not treat a path pattern as a substring match' {
        { Select-JsSamples -Candidates $script:Candidates -SelectionKind sample-path -Selection 'responseBasic.ts' } |
            Should -Throw
    }

    It 'selects by sample ID and deduplicates overlapping patterns' {
        $selected = Select-JsSamples -Candidates $script:Candidates -SelectionKind test-id -Selection 'responses/*;responses/responseBasic'
        @($selected.id) | Should -Be @('responses/responseBasic', 'responses/responseStream')
    }

    It 'fails when any pattern matches nothing' {
        { Select-JsSamples -Candidates $script:Candidates -SelectionKind test-id -Selection 'responses/responseBasic;missing/*' } |
            Should -Throw '*missing/*'
    }

    It 'writes queue manifests and the worker matrix' {
        $output = Join-Path ([IO.Path]::GetTempPath()) ('js-sample-plan-' + [guid]::NewGuid().ToString('N'))
        try {
            $log = & (Join-Path $script:CiRoot 'New-SampleTestPlan.ps1') -SelectionKind test-id -Selection '*' `
                -QueueCount 4 -OutputDirectory $output -Pool pool -Image image -PackageRoot $script:Package 6>&1
            @((Get-ChildItem -LiteralPath $output -Directory).Name) | Should -Be @('q1', 'q2', 'q3')
            $matrix = Get-Content -LiteralPath (Join-Path $output 'queue-matrix.json') -Raw | ConvertFrom-Json -AsHashtable
            @($matrix.Keys | Sort-Object) | Should -Be @('q1', 'q2', 'q3')
            $matrix.q1.SamplePlanArtifact | Should -Match '^sample-plan-'
            ($log -join "`n") | Should -Match 'task.setvariable variable=WorkerMatrix;isOutput=true'
            $q1 = Get-Content -LiteralPath (Join-Path $output 'q1/selected-tests.json') -Raw | ConvertFrom-Json -AsHashtable
            { Assert-JsSampleAssignment -Assignment $q1 -QueueName q1 } | Should -Not -Throw
            $q1.selectedTests[0].path | Should -Be 'samples-dev/agents/agentBasic.ts'
        } finally {
            Remove-Item -LiteralPath $output -Recurse -Force -ErrorAction SilentlyContinue
        }
    }
}

Describe 'JavaScript sample queue planning' {
    It 'divides samples round-robin without repetition and caps active queues' {
        $samples = @(1..6 | ForEach-Object { @{ id = "s$_"; path = "samples-dev/s$_.ts" } })
        $plan = New-JsSampleQueuePlan -Samples $samples -QueueCount 4 -Pool p -Image i
        @($plan.queues.Keys | Sort-Object) | Should -Be @('q1', 'q2', 'q3', 'q4')
        @($plan.queues.q1.selectedTests.id) | Should -Be @('s1', 's5')
        @($plan.queues.q2.selectedTests.id) | Should -Be @('s2', 's6')
        @($plan.queues.q4.selectedTests.id) | Should -Be @('s4')
        $plan.matrix.q3.SampleQueueName | Should -Be 'q3'

        $single = New-JsSampleQueuePlan -Samples @($samples[0]) -QueueCount 4 -Pool p -Image i
        @($single.queues.Keys) | Should -Be @('q1')
    }

    It 'rejects assignments outside samples-dev or for another queue' {
        $assignment = @{ schemaVersion = 1; queueName = 'q1'; selectedTests = @(@{ id = 'a'; path = 'samples-dev/../src/a.ts' }) }
        { Assert-JsSampleAssignment -Assignment $assignment -QueueName q1 } | Should -Throw
        $assignment.selectedTests = @(@{ id = 'a'; path = 'samples-dev/a.ts' })
        { Assert-JsSampleAssignment -Assignment $assignment -QueueName q2 } | Should -Throw
        { Assert-JsSampleAssignment -Assignment $assignment -QueueName q1 } | Should -Not -Throw
    }
}

Describe 'JavaScript sample runner' {
    BeforeAll {
        $script:RunnerPackage = New-FakePackage -Samples @{
            'samples-dev/pass.ts' = (Get-SampleSource 'const value: number = 1; console.log(`ok ${value}`);')
            'samples-dev/caught.ts' = (Get-SampleSource 'throw new Error("boom");')
            'samples-dev/bare.ts' = "export async function main(): Promise<void> { throw new Error('bare'); }`nmain().catch(console.error);`n"
            'samples-dev/exit.ts' = "export async function main(): Promise<void> { process.exit(3); }`nmain();`n"
        }

        function Invoke-Runner {
            param([string[]] $Ids)
            $directory = Join-Path ([IO.Path]::GetTempPath()) ('js-sample-run-' + [guid]::NewGuid().ToString('N'))
            $null = New-Item -ItemType Directory -Path $directory
            $manifest = Join-Path $directory 'selected-tests.json'
            @{ schemaVersion = 1; queueName = 'q1'; selectedTests = @($Ids | ForEach-Object { @{ id = $_; path = "samples-dev/$_.ts" } }) } |
                ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $manifest -Encoding utf8
            $failure = $null
            try {
                $null = & (Join-Path $script:CiRoot 'Invoke-AssignedSamples.ps1') -ManifestPath $manifest -QueueName q1 `
                    -ResultsDirectory $directory -PackageRoot $script:RunnerPackage -TimeoutMinutes 2 6>&1
            } catch {
                $failure = $_.Exception.Message
            }
            $results = @(Get-Content -LiteralPath (Join-Path $directory 'results.json') -Raw | ConvertFrom-Json)
            [xml] $junit = Get-Content -LiteralPath (Join-Path $directory 'sample-results.xml') -Raw
            Remove-Item -LiteralPath $directory -Recurse -Force
            return @{ failure = $failure; results = $results; junit = $junit }
        }
    }
    AfterAll { Remove-Item -LiteralPath $script:RunnerPackage -Recurse -Force }

    It 'passes a TypeScript sample that completes' {
        $run = Invoke-Runner -Ids @('pass')
        $run.failure | Should -BeNullOrEmpty
        @($run.results)[0].outcome | Should -Be 'Passed'
    }

    It 'fails samples that catch and log errors or exit non-zero' {
        $run = Invoke-Runner -Ids @('pass', 'caught', 'bare', 'exit')
        $run.failure | Should -Not -BeNullOrEmpty
        @($run.results | Where-Object outcome -eq 'Passed').id | Should -Be @('pass')
        @($run.results | Where-Object outcome -ne 'Passed').Count | Should -Be 3
    }
}
