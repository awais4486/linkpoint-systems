@echo off
cd /d "%~dp0"

if not exist "node_modules" (
  echo Dependencies are missing. Run "npm install" in this folder first.
  pause
  exit /b 1
)

start "" /b powershell -NoProfile -Command "Start-Sleep -Seconds 2; Start-Process 'http://127.0.0.1:5173/'"
npm run dev -- --host 127.0.0.1
