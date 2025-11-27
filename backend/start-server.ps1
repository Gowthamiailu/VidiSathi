# PowerShell script to start the backend server

# Ensure we're in the backend directory
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

Write-Host "Starting Herhealth Backend Server..." -ForegroundColor Cyan
Write-Host "Working directory: $scriptPath" -ForegroundColor Gray
Write-Host ""

# Check if port 5000 is in use
$process = netstat -ano | findstr :5000 | Select-String "LISTENING"

if ($process) {
    $pid = ($process -split '\s+')[-1]
    Write-Host "⚠️  Port 5000 is already in use by process $pid" -ForegroundColor Yellow
    Write-Host "Stopping existing process..." -ForegroundColor Yellow
    taskkill /F /PID $pid
    Start-Sleep -Seconds 2
}

# Check if .env exists
if (-not (Test-Path ".env")) {
    Write-Host "⚠️  .env file not found. Creating default .env file..." -ForegroundColor Yellow
    @"
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/herhealth
JWT_SECRET=herhealth-secret-key-change-in-production-12345
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
"@ | Out-File -FilePath ".env" -Encoding utf8
    Write-Host "✅ Created .env file" -ForegroundColor Green
}

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "⚠️  node_modules not found. Installing dependencies..." -ForegroundColor Yellow
    npm install
}

Write-Host "Starting server..." -ForegroundColor Cyan
Write-Host "Server will be available at: http://localhost:5000" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

npm start

