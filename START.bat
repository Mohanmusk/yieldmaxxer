@echo off
cd /d "%~dp0"
echo Starting Yieldmaxxer...
echo.
echo Keep this window OPEN while using the site.
echo.
start http://localhost:3000
"C:\Program Files\nodejs\npm.cmd" run dev
pause
