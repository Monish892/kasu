@echo off
REM G Pay Simulator - Launcher Script
REM This script starts the G Pay Simulator using a local web server

title G Pay Simulator

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

REM Navigate to the project directory
cd /d "%~dp0"

REM Check if dist folder exists
if not exist "dist" (
    echo Error: dist folder not found. Please run 'npm run build' first
    pause
    exit /b 1
)

REM Install http-server if not already installed
echo Checking dependencies...
npm list http-server >nul 2>&1
if %errorlevel% neq 0 (
    echo Installing http-server...
    npm install http-server --save-dev
)

REM Start the web server and open in browser
echo Starting G Pay Simulator...
echo Opening http://localhost:8000 in your browser...

REM Open in default browser
start http://localhost:8000

REM Start the simple http server
npx http-server dist -p 8000 -o

pause
