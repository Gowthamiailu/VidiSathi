# Script to check your current location and show what to do

$currentPath = Get-Location | Select-Object -ExpandProperty Path
Write-Host "📍 Current Location: $currentPath" -ForegroundColor Cyan
Write-Host ""

# Check if we're in project root
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$isInRoot = $currentPath -eq $projectRoot

# Check if we're in app folder
$appPath = Join-Path $projectRoot "app"
$isInApp = $currentPath -eq $appPath

# Check if we're in backend folder
$backendPath = Join-Path $projectRoot "backend"
$isInBackend = $currentPath -eq $backendPath

Write-Host "📂 Project Structure:" -ForegroundColor Yellow
Write-Host "   Root:   $projectRoot" -ForegroundColor Gray
Write-Host "   App:    $appPath" -ForegroundColor Gray
Write-Host "   Backend: $backendPath" -ForegroundColor Gray
Write-Host ""

if ($isInRoot) {
    Write-Host "✅ You're in the PROJECT ROOT" -ForegroundColor Green
    Write-Host ""
    Write-Host "To start backend:" -ForegroundColor Yellow
    Write-Host "   cd backend" -ForegroundColor White
    Write-Host "   npm start" -ForegroundColor White
    Write-Host ""
    Write-Host "To start frontend:" -ForegroundColor Yellow
    Write-Host "   cd app" -ForegroundColor White
    Write-Host "   npm run dev" -ForegroundColor White
    Write-Host ""
    Write-Host "Or use launcher:" -ForegroundColor Yellow
    Write-Host "   .\RUN.bat" -ForegroundColor White
}
elseif ($isInApp) {
    Write-Host "✅ You're in the APP (Frontend) folder" -ForegroundColor Green
    Write-Host ""
    Write-Host "To start the frontend server:" -ForegroundColor Yellow
    Write-Host "   npm run dev" -ForegroundColor White
    Write-Host ""
    Write-Host "To go to backend:" -ForegroundColor Yellow
    Write-Host "   cd ..\backend" -ForegroundColor White
    Write-Host ""
    Write-Host "To go to project root:" -ForegroundColor Yellow
    Write-Host "   cd .." -ForegroundColor White
}
elseif ($isInBackend) {
    Write-Host "✅ You're in the BACKEND folder" -ForegroundColor Green
    Write-Host ""
    Write-Host "To start the backend server:" -ForegroundColor Yellow
    Write-Host "   npm start" -ForegroundColor White
    Write-Host ""
    Write-Host "To go to frontend:" -ForegroundColor Yellow
    Write-Host "   cd ..\app" -ForegroundColor White
    Write-Host ""
    Write-Host "To go to project root:" -ForegroundColor Yellow
    Write-Host "   cd .." -ForegroundColor White
}
else {
    Write-Host "⚠️  You're not in the project folders" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To go to project root:" -ForegroundColor Yellow
    Write-Host "   cd `"$projectRoot`"" -ForegroundColor White
}

