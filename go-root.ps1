# Quick script to navigate to project root from anywhere
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectRoot

Write-Host "✅ Navigated to project root" -ForegroundColor Green
Write-Host "Location: $projectRoot" -ForegroundColor Gray
Write-Host ""
Write-Host "Available folders:" -ForegroundColor Cyan
Get-ChildItem -Directory | ForEach-Object {
    Write-Host "  📁 $($_.Name)" -ForegroundColor Yellow
}

