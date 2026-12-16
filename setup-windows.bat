@echo off
setlocal
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install Node.js 22 LTS from https://nodejs.org/ and run this file again.
  pause
  exit /b 1
)
echo Installing project dependencies...
npm install
if errorlevel 1 (
  echo Dependency installation failed. Check your internet connection and Node.js installation.
  pause
  exit /b 1
)
echo Starting the portfolio at http://localhost:3000 ...
npm run dev
