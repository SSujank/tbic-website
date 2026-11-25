@echo off
REM Double-click this file to start the TBIC website on Windows.
cd /d "%~dp0"
where npm >nul 2>nul || (echo Node.js is not installed. Get it from https://nodejs.org & start https://nodejs.org & pause & exit /b 1)
if not exist node_modules (echo Installing the project, first run only... & call npm install)
echo Starting... your browser will open at http://localhost:5173
call npm run dev
