@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0platform"
if not exist ".runtime\db.env" exit /b 0
node.exe local.cjs --stop
if errorlevel 1 pause
