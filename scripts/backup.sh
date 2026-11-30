#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p backups
chmod 700 backups
node --input-type=module <<'JS'
import 'dotenv/config';
import { spawnSync } from 'node:child_process';
import { chmodSync } from 'node:fs';
const file=`backups/hotel-${new Date().toISOString().replaceAll(':','-')}.dump`;
const url=new URL(process.env.DATABASE_URL);
const result=spawnSync('pg_dump',['--format=custom','--file',file,'--dbname',url.pathname.slice(1)],{stdio:'inherit',env:{...process.env,PGHOST:url.hostname,PGPORT:url.port||'5432',PGUSER:decodeURIComponent(url.username),PGPASSWORD:decodeURIComponent(url.password)}});
if(result.status!==0)process.exit(result.status??1);
chmodSync(file,0o600);console.log(file);
JS
