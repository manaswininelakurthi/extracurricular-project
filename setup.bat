@echo off
echo ================================================
echo  Extracurricular Activities Platform Setup
echo ================================================
echo.

echo Step 1: Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Backend installation failed!
    pause
    exit /b 1
)
echo Backend dependencies installed successfully!
echo.

echo Step 2: Installing Frontend Dependencies...
cd ..\extracurricular-frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend installation failed!
    pause
    exit /b 1
)
echo Frontend dependencies installed successfully!
echo.

echo ================================================
echo  Setup Complete!
echo ================================================
echo.
echo Next Steps:
echo 1. Setup MySQL database using backend/database/schema.sql
echo 2. Update backend/.env with your MySQL password
echo 3. Run start-servers.bat to start the application
echo.
pause
