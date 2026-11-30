#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p .local
if [ ! -f .env ]; then
  node --input-type=module <<'JS'
import { randomBytes } from 'node:crypto';
import { writeFileSync } from 'node:fs';
const secret = randomBytes(24).toString('hex');
writeFileSync('.local/pgpass', secret, { mode: 0o600 });
writeFileSync('.env', `DATABASE_URL=postgresql://hoangyen:${secret}@127.0.0.1:55432/hoangyen\nDATA_KEY=${randomBytes(32).toString('hex')}\nAPP_ORIGIN=http://127.0.0.1:3000\nCOOKIE_SECURE=false\nDEMO_PASSWORD=Demo-HoangYen-2026!\n`, { mode: 0o600 });
JS
fi
PG_BIN="$(pg_config --bindir)"
if [ ! -f .local/pgdata/PG_VERSION ]; then
  "$PG_BIN/initdb" -D "$PWD/.local/pgdata" -U hoangyen --pwfile="$PWD/.local/pgpass" --auth-host=scram-sha-256 --auth-local=trust >/dev/null
fi
if ! "$PG_BIN/pg_ctl" -D "$PWD/.local/pgdata" status >/dev/null; then
  "$PG_BIN/pg_ctl" -D "$PWD/.local/pgdata" -l "$PWD/.local/postgres.log" -o '-p 55432 -h 127.0.0.1 -k /tmp' start
fi
if ! "$PG_BIN/psql" -h /tmp -p 55432 -U hoangyen -d postgres -Atqc "SELECT 1 FROM pg_database WHERE datname='hoangyen'" | rg -q 1; then
  "$PG_BIN/createdb" -h /tmp -p 55432 -U hoangyen hoangyen
fi
npm run db:generate
npm run db:migrate
npm run db:seed
