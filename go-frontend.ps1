# Quick script to navigate to frontend from anywhere
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$frontendPath = Join-Path $projectRoot "app"

if (Test-Path $frontendPath) {
    Set-Location $frontendPath
    Write-Host "✅ Navigated to frontend directory" -ForegroundColor Green
    Write-Host "Location: $frontendPath" -ForegroundColor Gray
    Write-Host ""
    Write-Host "To start the dev server, run: npm run dev" -ForegroundColor Yellow
} else {
    Write-Host "❌ Frontend directory not found at: $frontendPath" -ForegroundColor Red
}

