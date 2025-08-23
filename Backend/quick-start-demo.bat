@echo off
echo ========================================
echo    Blog Application Demo Quick Start
echo ========================================
echo.

echo Starting MongoDB service...
net start MongoDB
if %errorlevel% neq 0 (
    echo MongoDB service not found or already running.
    echo Please ensure MongoDB is installed and running.
    echo.
)

echo.
echo Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Failed to install dependencies.
    pause
    exit /b 1
)

echo.
echo Setting up database with sample content...
call npm run setup-db
if %errorlevel% neq 0 (
    echo Failed to setup database.
    pause
    exit /b 1
)

echo.
echo Starting backend server...
start "Backend Server" cmd /k "npm start"

echo.
echo Waiting 5 seconds for backend to start...
timeout /t 5 /nobreak >nul

echo.
echo Starting frontend application...
cd ../Frontend
start "Frontend App" cmd /k "npm start"

echo.
echo ========================================
echo    Demo is starting up!
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Demo Users:
echo - Admin: admin@blogapp.com / admin123
echo - Tech: tech@example.com / password123
echo - Lifestyle: lifestyle@example.com / password123
echo - Food: food@example.com / password123
echo - Travel: travel@example.com / password123
echo.
echo Press any key to close this window...
pause >nul
