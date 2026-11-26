# Render a share card HTML file to the two PNGs the site and LinkedIn use.
#   .\render.ps1                 -> renders ncm.html
#   .\render.ps1 -Card ncm -Out ..\..\..\public\share
# Uses headless Microsoft Edge (or Chrome if Edge is missing) with its own
# throwaway profile folder, so it never touches a browser you have open.
param(
  [string]$Card = 'ncm',
  [string]$Out = (Join-Path $PSScriptRoot '..\..\..\public\share')
)

$browser = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) { throw 'Neither Edge nor Chrome was found.' }

$src = (Resolve-Path (Join-Path $PSScriptRoot "$Card.html")).Path
$fileUrl = 'file:///' + ($src -replace '\\', '/')
New-Item -ItemType Directory -Force $Out | Out-Null
$Out = (Resolve-Path $Out).Path
$profileDir = Join-Path $env:TEMP "sharecard-render-$PID"

$jobs = @(
  @{ size = 'feed'; w = 1080; h = 1350; file = "$Card-linkedin.png" },
  @{ size = 'og';   w = 1200; h = 627;  file = "$Card-og.png" }
)

foreach ($j in $jobs) {
  $png = Join-Path $Out $j.file
  & $browser --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 `
    "--user-data-dir=$profileDir" "--window-size=$($j.w),$($j.h)" `
    --virtual-time-budget=8000 "--screenshot=$png" "$fileUrl`?size=$($j.size)" | Out-Null
  Write-Host "wrote $png"
}

Remove-Item -Recurse -Force $profileDir -ErrorAction SilentlyContinue
