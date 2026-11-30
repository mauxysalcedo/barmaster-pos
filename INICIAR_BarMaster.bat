@echo off
setlocal
cd /d "%~dp0"
where npm >nul 2>nul
if errorlevel 1 (
  echo Primero instala Node.js LTS desde https://nodejs.org/ y vuelve a abrir este archivo.
  pause
  exit /b 1
)
if not exist "node_modules\vite\bin\vite.js" (
  echo Preparando BarMaster por primera vez. Se necesita conexion a internet para instalar dependencias.
  call npm install
  if errorlevel 1 (
    echo No se pudieron instalar las dependencias. Revisa tu conexion a internet.
    pause
    exit /b 1
  )
)
call npm run dev -- --host 127.0.0.1 --open
pause
