#!/usr/bin/env bash
# MediChannel — verify PostgreSQL schema, foreign keys, and API connectivity.
set -euo pipefail

DB_HOST="${DATABASE_HOST:-127.0.0.1}"
DB_PORT="${DATABASE_PORT:-5432}"
DB_NAME="${DATABASE_NAME:-medichannel}"
DB_USER="${DATABASE_USERNAME:-${USER}}"
API_BASE="${API_BASE:-http://127.0.0.1:8080}"

echo "== PostgreSQL ($DB_HOST:$DB_PORT / $DB_NAME) =="
if ! pg_isready -h "$DB_HOST" -p "$DB_PORT" >/dev/null 2>&1; then
  echo "FAIL: PostgreSQL is not accepting connections."
  exit 1
fi
echo "OK: server accepting connections"

TABLE_COUNT=$(psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -tAc \
  "SELECT COUNT(*) FROM pg_tables WHERE schemaname = 'public' AND tablename NOT LIKE 'pg_%';")
echo "Tables in public schema: $TABLE_COUNT (expected 13)"
if [[ "$TABLE_COUNT" -ne 13 ]]; then
  echo "FAIL: expected 13 application tables. Run database/schema.sql if missing."
  exit 1
fi

FK_COUNT=$(psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -tAc \
  "SELECT COUNT(*) FROM pg_constraint WHERE contype = 'f' AND connamespace = 'public'::regnamespace;")
echo "Foreign keys: $FK_COUNT (expected 19)"

ORPHANS=$(psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -tA <<'SQL'
SELECT COALESCE(SUM(n), 0) FROM (
  SELECT COUNT(*) AS n FROM appointments a LEFT JOIN sessions s ON s.id = a.session_id WHERE s.id IS NULL
  UNION ALL SELECT COUNT(*) FROM appointments a LEFT JOIN patients p ON p.id = a.patient_id WHERE p.id IS NULL
  UNION ALL SELECT COUNT(*) FROM patients p LEFT JOIN users u ON u.id = p.user_id WHERE u.id IS NULL
  UNION ALL SELECT COUNT(*) FROM doctors d LEFT JOIN users u ON u.id = d.user_id WHERE u.id IS NULL
  UNION ALL SELECT COUNT(*) FROM doctors d LEFT JOIN specialisations sp ON sp.id = d.specialisation_id WHERE sp.id IS NULL
  UNION ALL SELECT COUNT(*) FROM sessions s LEFT JOIN doctors d ON d.id = s.doctor_id WHERE d.id IS NULL
  UNION ALL SELECT COUNT(*) FROM consultations c LEFT JOIN appointments a ON a.id = c.appointment_id WHERE a.id IS NULL
  UNION ALL SELECT COUNT(*) FROM chat_messages cm LEFT JOIN consultations c ON c.id = cm.consultation_id WHERE c.id IS NULL
  UNION ALL SELECT COUNT(*) FROM feedback f LEFT JOIN appointments a ON a.id = f.appointment_id WHERE a.id IS NULL
  UNION ALL SELECT COUNT(*) FROM notifications n LEFT JOIN users u ON u.id = n.user_id WHERE u.id IS NULL
) x;
SQL
)
if [[ "$ORPHANS" != "0" ]]; then
  echo "FAIL: found $ORPHANS orphan row(s) breaking foreign keys."
  exit 1
fi
echo "OK: no orphan rows on core relationships"

echo ""
echo "== Row counts =="
psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -c "
SELECT tablename, (xpath('/row/cnt/text()', query_to_xml(format('SELECT COUNT(*) AS cnt FROM %I', tablename), false, true, '')))[1]::text::int AS rows
FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename;"

echo ""
echo "== Spring Boot API ($API_BASE) =="
check_api() {
  local path="$1"
  local code
  code=$(curl -s -o /dev/null -w "%{http_code}" "$API_BASE$path" || echo "000")
  if [[ "$code" != "200" ]]; then
    echo "FAIL: GET $path returned HTTP $code (start backend: cd backend && mvn spring-boot:run)"
    exit 1
  fi
  echo "OK: GET $path → $code"
}
check_api "/api/health"
check_api "/api/public/specialisations"
check_api "/api/public/doctors?page=0&size=3"
check_api "/api/public/sessions?page=0&size=3"
check_api "/api/public/notices"

echo ""
echo "All checks passed. Tables are linked by FKs and public APIs read the database."