@echo off
REM Change to the script's directory (project root)
cd /d "%~dp0"

echo ========================================
echo   Herhealth Application Launcher
echo ========================================
echo.

echo [1/2] Starting Backend Server...
start "Herhealth Backend" cmd /k "cd /d %~dp0backend && npm start"
timeout /t 3 /nobreak >nul

echo [2/2] Starting Frontend App...
start "Herhealth Frontend" cmd /k "cd /d %~dp0app && npm run dev"
timeout /t 2 /nobreak >nul

echo.
echo ========================================
echo   Both servers are starting!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo The application will open automatically.
echo Close these windows to stop the servers.
echo.
pause

