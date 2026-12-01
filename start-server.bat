@echo off
setlocal
set "NODE_DIR=%LOCALAPPDATA%\node-portable"
if exist "%NODE_DIR%\node.exe" (
  set "PATH=%NODE_DIR%;%PATH%"
)
cd /d "%~dp0server"
if not exist "node_modules" (
  echo Installing dependencies...
  call npm install
)
echo Starting Astrinique backend on http://127.0.0.1:3000 ...
node server.js
pause
