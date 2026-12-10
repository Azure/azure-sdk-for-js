# Copyright (c) Microsoft Corporation.
# Licensed under the MIT License.

[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)]
  [string] $SearchFolder,

  [Parameter(Mandatory = $true)]
  [ValidateSet('node', 'browser')]
  [string] $TestType
)

$ErrorActionPreference = 'Stop'

$resultsFileName = if ($TestType -eq 'browser') { 'test-results.browser.xml' } else { 'test-results.xml' }
$resultsFiles = Get-ChildItem -LiteralPath $SearchFolder -Filter $resultsFileName -File -Recurse

foreach ($resultsFile in $resultsFiles) {
  $relativePath = [System.IO.Path]::GetRelativePath($SearchFolder, $resultsFile.FullName).Replace('\', '/')
  $results = [System.Xml.XmlDocument]::new()
  try {
    $results.Load($resultsFile.FullName)
  } catch [System.Xml.XmlException] {
    Write-Warning "Unable to parse test results '${relativePath}': $($_.Exception.Message)"
    continue
  }

  foreach ($testCase in $results.SelectNodes('//testcase[failure or error]')) {
    $details = foreach ($failure in $testCase.SelectNodes('failure | error')) {
      $failureMessage = $failure.GetAttribute('message').Trim()
      $failureText = $failure.InnerText.Trim()
      $normalizedMessage = $failureMessage -replace '\s+', ' '
      $normalizedText = $failureText -replace '\s+', ' '

      if ($failureMessage -and (-not $failureText -or -not $normalizedText.Contains($normalizedMessage))) {
        $failureMessage
      }
      if ($failureText) {
        $failureText
      }
    }

    $className = $testCase.GetAttribute('classname')
    $testName = $testCase.GetAttribute('name')
    # Shared vitest configs already prefix test names with the repo-relative test file path.
    $message = if ($testName.StartsWith("$className > ")) { $testName } else { "${relativePath}: $className > $testName" }
    if ($details) {
      $message += "`n$($details -join "`n")"
    }

    # Keep test output inside one logging command, even when it contains newlines or percent escapes.
    $escapedMessage = $message.Replace('%', '%AZP25').Replace("`r", '%0D').Replace("`n", '%0A')
    Write-Host "##vso[task.logissue type=error]$escapedMessage"
  }
}
