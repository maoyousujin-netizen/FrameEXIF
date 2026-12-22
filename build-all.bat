@echo off
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0build-all.ps1" %*
if errorlevel 1 (
  echo.
  echo [ERROR] Build failed. Check output above.
  pause
  exit /b 1
)
echo.
echo [DONE] All outputs are in .\dist\
pause
