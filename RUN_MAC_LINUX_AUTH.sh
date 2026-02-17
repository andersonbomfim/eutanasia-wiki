#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
if [ ! -f .env ]; then
  cp .env.example .env
  echo "Criado .env a partir de .env.example. Edite JWT_SECRET e (opcional) SMTP/Google."
fi
npm install
npm run dev:all
