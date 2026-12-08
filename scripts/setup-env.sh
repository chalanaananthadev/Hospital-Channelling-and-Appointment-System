#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
ROOT_ENV="$REPO_ROOT/.env"
FRONTEND_ENV="$REPO_ROOT/frontend/.env.local"

DB_PASSWORD="${DATABASE_PASSWORD:-}"
ADMIN_PW="${ADMIN_PASSWORD:-AdminPassword#2026}"
SEED_PW="${SEED_PASSWORD:-DemoPassword#2026}"
BACKEND_PORT_VAL="${BACKEND_PORT:-8080}"
SEED_DEMO_VAL="true"
FORCE=false

while [[ $# -gt 0 ]]; do
  case "$1" in
    --db-password) DB_PASSWORD="$2"; shift 2 ;;
    --admin-password) ADMIN_PW="$2"; shift 2 ;;
    --seed-password) SEED_PW="$2"; shift 2 ;;
    --port) BACKEND_PORT_VAL="$2"; shift 2 ;;
    --no-seed-demo) SEED_DEMO_VAL="false"; shift ;;
    --force) FORCE=true; shift ;;
    *) echo "Unknown option: $1" >&2; exit 1 ;;
  esac
done

gen_base64() {
  local bytes="$1"
  if command -v openssl >/dev/null 2>&1; then
    openssl rand -base64 "$bytes" | tr -d '\n'
  elif command -v python3 >/dev/null 2>&1; then
    python3 -c "import os, base64; print(base64.b64encode(os.urandom($bytes)).decode())"
  else
    echo "Error: neither openssl nor python3 is available to generate random keys." >&2
    exit 1
  fi
}

if [[ -f "$ROOT_ENV" && "$FORCE" == "false" ]]; then
  echo "[OK] Root .env already exists: $ROOT_ENV (pass --force to overwrite)"
else
  if [[ -z "$DB_PASSWORD" ]]; then
    read -r -p "Enter your local PostgreSQL password for user 'postgres' (leave blank to edit .env later): " DB_PASSWORD || true
    DB_PASSWORD="${DB_PASSWORD:-CHANGE_ME_DATABASE_PASSWORD}"
  fi

  AES_KEY="$(gen_base64 32)"
  HMAC_KEY="$(gen_base64 32)"
  JWT_KEY="$(gen_base64 48)"

  cat > "$ROOT_ENV" <<EOF
# Local development configuration (auto-loaded by Spring Boot and git-ignored)
DATABASE_URL=jdbc:postgresql://localhost:5432/medichannel?sslmode=disable
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=$DB_PASSWORD

AES_256_KEY=$AES_KEY
HMAC_SHA256_KEY=$HMAC_KEY

JWT_SECRET=$JWT_KEY
JWT_EXPIRATION_MS=28800000

ADMIN_EMAIL=admin@lankacare.lk
ADMIN_PASSWORD=$ADMIN_PW
ADMIN_FULL_NAME=System Administrator

SEED_DEMO=$SEED_DEMO_VAL
SEED_PASSWORD=$SEED_PW

FRONTEND_URL=http://localhost:3000
API_URL=http://localhost:$BACKEND_PORT_VAL
NEXT_PUBLIC_WS_URL=http://localhost:$BACKEND_PORT_VAL/ws
BACKEND_PORT=$BACKEND_PORT_VAL
COOKIE_SECURE=false

PUBLIC_CACHE_TTL_SECONDS=120
EOF

  echo "[CREATED] $ROOT_ENV (with fresh random AES, HMAC, and JWT secrets)"
  if [[ "$DB_PASSWORD" == "CHANGE_ME_DATABASE_PASSWORD" ]]; then
    echo "[ACTION NEEDED] Update DATABASE_PASSWORD in .env before starting the backend."
  fi
fi

if [[ -f "$FRONTEND_ENV" && "$FORCE" == "false" ]]; then
  echo "[OK] Frontend .env.local already exists: $FRONTEND_ENV"
else
  cat > "$FRONTEND_ENV" <<EOF
API_URL=http://localhost:$BACKEND_PORT_VAL
NEXT_PUBLIC_WS_URL=http://localhost:$BACKEND_PORT_VAL/ws
COOKIE_SECURE=false
NODE_ENV=development
EOF
  echo "[CREATED] $FRONTEND_ENV"
fi

echo ""
echo "Next steps:"
echo "  1. Ensure PostgreSQL is running and 'medichannel' is initialized (database/schema.sql + database/seed-data.sql)"
echo "  2. Start Backend : cd backend && mvn spring-boot:run"
echo "  3. Start Frontend: cd frontend && npm install && npm run dev"
echo "  4. Demo logins   : docs/instructions/demo-accounts-and-dummy-data.txt"
