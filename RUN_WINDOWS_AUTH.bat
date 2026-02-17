@echo off
setlocal
cd /d %~dp0
if not exist .env (
  copy .env.example .env >nul
  echo Criado .env a partir de .env.example. Edite JWT_SECRET e (opcional) SMTP/Google.
)
npm install
npm run dev:all
