# Quick script to navigate to backend from anywhere
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendPath = Join-Path $projectRoot "backend"

if (Test-Path $backendPath) {
    Set-Location $backendPath
    Write-Host "✅ Navigated to backend directory" -ForegroundColor Green
    Write-Host "Location: $backendPath" -ForegroundColor Gray
    Write-Host ""
    Write-Host "To start the server, run: npm start" -ForegroundColor Yellow
} else {
    Write-Host "❌ Backend directory not found at: $backendPath" -ForegroundColor Red
}

