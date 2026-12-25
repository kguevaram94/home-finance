#!/bin/sh
set -e
cd /app
if [ -f ./node_modules/.bin/prisma ]; then
  ./node_modules/.bin/prisma migrate deploy
elif command -v npx >/dev/null 2>&1; then
  npx prisma migrate deploy
fi
exec node server.js