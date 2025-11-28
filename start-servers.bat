@echo off
echo ================================================
echo  Starting Extracurricular Activities Platform
echo ================================================
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd /d "%~dp0backend" && npm start"
timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d "%~dp0extracurricular-frontend" && npm start"

echo.
echo ================================================
echo  Servers Starting...
echo ================================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Both servers are starting in separate windows.
echo Check those windows for any errors.
echo.
echo Press any key to close this window (servers will keep running)
pause >nul
