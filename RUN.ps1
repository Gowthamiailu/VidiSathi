# Herhealth Application Launcher (PowerShell)

# Change to script's directory (project root)
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Herhealth Application Launcher" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Project root: $scriptPath" -ForegroundColor Gray
Write-Host ""

# Check if backend dependencies are installed
if (-not (Test-Path "backend\node_modules")) {
    Write-Host "[!] Backend dependencies not found. Installing..." -ForegroundColor Yellow
    Push-Location backend
    npm install
    Pop-Location
}

# Check if frontend dependencies are installed
if (-not (Test-Path "app\node_modules")) {
    Write-Host "[!] Frontend dependencies not found. Installing..." -ForegroundColor Yellow
    Push-Location app
    npm install
    Pop-Location
}

Write-Host "[1/2] Starting Backend Server..." -ForegroundColor Green
$backendPath = Join-Path $scriptPath "backend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath'; npm start"

Start-Sleep -Seconds 3

Write-Host "[2/2] Starting Frontend App..." -ForegroundColor Green
$frontendPath = Join-Path $scriptPath "app"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendPath'; npm run dev"

Start-Sleep -Seconds 3

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Both servers are starting!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Backend:  http://localhost:5000" -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Yellow
Write-Host ""
Write-Host "The application will be available shortly." -ForegroundColor Green
Write-Host "Close the server windows to stop them." -ForegroundColor Gray
Write-Host ""
Write-Host "Press any key to open the application in your browser..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

Start-Process "http://localhost:5173"

