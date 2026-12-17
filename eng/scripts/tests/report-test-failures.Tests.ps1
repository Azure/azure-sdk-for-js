# Copyright (c) Microsoft Corporation.
# Licensed under the MIT License.

BeforeAll {
  $scriptPath = Join-Path $PSScriptRoot '..\report-test-failures.ps1'
}

Describe 'Report test failures' {
  BeforeEach {
    $searchFolder = Join-Path $TestDrive ([guid]::NewGuid().ToString())
    $resultsDirectory = Join-Path $searchFolder 'keyvault\arm-keyvault'
    New-Item -ItemType Directory -Path $resultsDirectory -Force | Out-Null
  }

  It 'reports failed tests with package, test name, and error details from nested suites' {
    @'
<testsuites>
  <testsuite name="keyvault">
    <testsuite name="operations">
      <testcase classname="Keyvault test" name="operations list test">
        <failure message="Unable to find a record"><![CDATA[request api-version=2026-10-01-preview
record api-version=2026-05-15]]></failure>
      </testcase>
      <testcase classname="Keyvault test" name="passing test" />
      <testcase classname="Keyvault test" name="skipped test"><skipped /></testcase>
    </testsuite>
  </testsuite>
</testsuites>
'@ | Set-Content (Join-Path $resultsDirectory 'test-results.xml')

    $messages = @(& $scriptPath -SearchFolder $searchFolder -TestType node 6>&1)

    $messages.Count | Should -Be 1
    "$($messages[0])" | Should -Be (
      '##vso[task.logissue type=error]keyvault/arm-keyvault/test-results.xml: Keyvault test > operations list test' +
      '%0AUnable to find a record%0Arequest api-version=2026-10-01-preview%0Arecord api-version=2026-05-15'
    )
  }

  It 'selects browser results and supports error elements with only a message' {
    '<testsuite><testcase name="node"><failure message="Do not report" /></testcase></testsuite>' |
      Set-Content (Join-Path $resultsDirectory 'test-results.xml')
    '<testsuite><testcase classname="Browser" name="setup"><error message="Browser disconnected" /></testcase></testsuite>' |
      Set-Content (Join-Path $resultsDirectory 'test-results.browser.xml')

    $messages = @(& $scriptPath -SearchFolder $searchFolder -TestType browser 6>&1)

    $messages.Count | Should -Be 1
    "$($messages[0])" | Should -Be (
      '##vso[task.logissue type=error]keyvault/arm-keyvault/test-results.browser.xml: Browser > setup%0ABrowser disconnected'
    )
  }

  It 'escapes logging command data without allowing additional commands' {
    @'
<testsuite>
  <testcase classname="Suite" name="100%0A">
    <failure><![CDATA[Failed 100%
##vso[task.complete result=Succeeded;]]]></failure>
  </testcase>
</testsuite>
'@ | Set-Content (Join-Path $resultsDirectory 'test-results.xml')

    $messages = @(& $scriptPath -SearchFolder $searchFolder -TestType node 6>&1)

    $messages.Count | Should -Be 1
    "$($messages[0])" | Should -Be (
      '##vso[task.logissue type=error]keyvault/arm-keyvault/test-results.xml: Suite > 100%AZP250A' +
      '%0AFailed 100%AZP25%0A##vso[task.complete result=Succeeded;]'
    )
  }

  It 'trims failure details and avoids repeating messages already in stack traces' {
    @'
<testsuite>
  <testcase classname="Suite" name="padded message">
    <failure message="  repeated failure  "><![CDATA[
        repeated failure
      ]]></failure>
  </testcase>
  <testcase classname="Suite" name="multiline message">
    <failure message="Reporting probe: 100% Expected detailed GitHub check error"><![CDATA[
AssertionError: Reporting probe: 100%
Expected detailed GitHub check error
    at test/keyvault.spec.ts:1
      ]]></failure>
  </testcase>
</testsuite>
'@ | Set-Content (Join-Path $resultsDirectory 'test-results.xml')

    $messages = @(& $scriptPath -SearchFolder $searchFolder -TestType node 6>&1)

    $messages.Count | Should -Be 2
    "$($messages[0])" | Should -Be (
      '##vso[task.logissue type=error]keyvault/arm-keyvault/test-results.xml: Suite > padded message' +
      '%0Arepeated failure'
    )
    "$($messages[1])" | Should -Be (
      '##vso[task.logissue type=error]keyvault/arm-keyvault/test-results.xml: Suite > multiline message' +
      '%0AAssertionError: Reporting probe: 100%AZP25%0AExpected detailed GitHub check error' +
      '%0A    at test/keyvault.spec.ts:1'
    )
  }

  It 'produces no issues when results are missing or all tests pass' {
    @(& $scriptPath -SearchFolder $searchFolder -TestType browser 6>&1).Count | Should -Be 0
    '<testsuite><testcase name="passing" /><testcase name="skipped"><skipped /></testcase></testsuite>' |
      Set-Content (Join-Path $resultsDirectory 'test-results.xml')

    @(& $scriptPath -SearchFolder $searchFolder -TestType node 6>&1).Count | Should -Be 0
  }

  It 'warns about malformed or empty results and reports failures from valid files' {
    $emptyDirectory = Join-Path $searchFolder 'a-empty'
    $invalidDirectory = Join-Path $searchFolder 'b-invalid'
    New-Item -ItemType Directory -Path $emptyDirectory, $invalidDirectory -Force | Out-Null
    New-Item -ItemType File -Path (Join-Path $emptyDirectory 'test-results.xml') | Out-Null
    '<testsuite>' | Set-Content (Join-Path $invalidDirectory 'test-results.xml')
    '<testsuite><testcase classname="Suite" name="valid"><failure message="Still reported" /></testcase></testsuite>' |
      Set-Content (Join-Path $resultsDirectory 'test-results.xml')

    $output = @(& $scriptPath -SearchFolder $searchFolder -TestType node 3>&1 6>&1)
    $warnings = @($output | Where-Object { $_ -is [System.Management.Automation.WarningRecord] })
    $messages = @($output | Where-Object { $_ -is [System.Management.Automation.InformationRecord] })

    $warnings.Count | Should -Be 2
    ($warnings -join "`n") | Should -Match 'a-empty/test-results\.xml'
    ($warnings -join "`n") | Should -Match 'b-invalid/test-results\.xml'
    $messages.Count | Should -Be 1
    "$($messages[0])" | Should -Be (
      '##vso[task.logissue type=error]keyvault/arm-keyvault/test-results.xml: Suite > valid%0AStill reported'
    )
  }
}
