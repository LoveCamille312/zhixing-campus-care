@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0platform"
where node.exe >nul 2>&1
if errorlevel 1 (
  echo Node.js 24 is required. Please install it and retry.
  pause
  exit /b 1
)
if not exist "node_modules\mysql2\package.json" (
  echo Installing Node.js dependencies...
  call npm.cmd ci --ignore-scripts --no-audit --no-fund
  if errorlevel 1 (
    echo Dependency installation failed. See README.md
    pause
    exit /b 1
  )
)
node.exe local.cjs %*
if errorlevel 1 pause
