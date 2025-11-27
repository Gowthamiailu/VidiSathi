# PowerShell script to stop the backend server on port 5000

Write-Host "Stopping server on port 5000..." -ForegroundColor Yellow

$process = netstat -ano | findstr :5000 | Select-String "LISTENING"

if ($process) {
    $pid = ($process -split '\s+')[-1]
    Write-Host "Found process on port 5000: PID $pid" -ForegroundColor Cyan
    
    try {
        taskkill /F /PID $pid
        Write-Host "✅ Server stopped successfully!" -ForegroundColor Green
    } catch {
        Write-Host "❌ Error stopping server: $_" -ForegroundColor Red
    }
} else {
    Write-Host "ℹ️  No process found on port 5000" -ForegroundColor Cyan
}

