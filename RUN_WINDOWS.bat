@echo off
setlocal
cd /d "%~dp0"

echo =========================================
echo  EUTANASIA WIKI - START (Windows)
echo =========================================
echo.

echo [1/2] Instalando dependencias...
npm install
if errorlevel 1 goto :error

echo.
echo [2/2] Iniciando servidor...
npm run dev
goto :eof

:error
echo.
echo ERRO: falhou em instalar dependencias.
echo Dica: confira se o Node.js LTS esta instalado e reinicie o terminal.
pause
