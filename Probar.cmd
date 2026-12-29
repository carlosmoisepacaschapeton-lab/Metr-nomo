@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (
  echo Se necesita Python 3 con el iniciador py para Windows.
  pause
  exit /b 1
)
echo Abre http://127.0.0.1:8080/ en Chrome. Pulsa Ctrl+C para terminar.
py -3 -m http.server 8080 --bind 127.0.0.1
if errorlevel 1 pause
