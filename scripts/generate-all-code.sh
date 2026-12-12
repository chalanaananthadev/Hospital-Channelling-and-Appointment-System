#!/usr/bin/env bash
# Build all_code.txt — concatenated project source for submission / review.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/all_code.txt"

{
  echo "MediChannel — full source bundle (auto-generated)"
  echo "Generated: $(date -u +"%Y-%m-%dT%H:%M:%SZ")"
  echo "Repository: $ROOT"
  echo ""
  echo "Excluded: node_modules, .next, target, .git, dist, build, package-lock.json,"
  echo "          .env (secrets), all_code.txt, docs/Github reports (large archives)"
  echo "================================================================================"
  echo ""
} >"$OUT"

cd "$ROOT"

# Prefer git file list (works when find is blocked on macOS Downloads privacy)
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  git ls-files -z | while IFS= read -r -d '' rel; do
    [[ "$rel" == *node_modules* ]] && continue
    [[ "$rel" == *".next/"* ]] && continue
    [[ "$rel" == *"/target/"* ]] && continue
    [[ "$rel" == docs/Github\ reports/* ]] && continue
    [[ "$rel" == "all_code.txt" ]] && continue
    [[ "$rel" == ".env" ]] && continue
    [[ "$rel" == "package-lock.json" ]] && continue
    case "$rel" in
      *.java|*.ts|*.tsx|*.css|*.sql|*.cjs|*.mjs|*.yml|*.yaml|*.properties|*.xml|*.sh|*.md|*.txt|*.json|*.html|*.example) ;;
      *) continue ;;
    esac
    [[ -f "$rel" ]] || continue
    {
      echo ""
      echo "################################################################################"
      echo "# FILE: $rel"
      echo "################################################################################"
      echo ""
      cat "$rel"
      echo ""
    } >>"$OUT"
  done
  BYTES=$(wc -c <"$OUT" | tr -d " ")
  LINES=$(wc -l <"$OUT" | tr -d " ")
  echo "Wrote $OUT via git ($LINES lines, $BYTES bytes)"
  exit 0
fi

find . -type f \( \
  -name "*.java" -o -name "*.ts" -o -name "*.tsx" -o -name "*.css" -o -name "*.sql" \
  -o -name "*.cjs" -o -name "*.mjs" -o -name "*.yml" -o -name "*.yaml" \
  -o -name "*.properties" -o -name "*.xml" -o -name "*.sh" -o -name "*.md" \
  -o -name "*.txt" -o -name "*.json" -o -name "*.html" -o -name "*.example" \
  \) \
  ! -path "*/node_modules/*" \
  ! -path "*/.next/*" \
  ! -path "*/target/*" \
  ! -path "*/.git/*" \
  ! -path "*/dist/*" \
  ! -path "*/build/*" \
  ! -path "*/docs/Github reports/*" \
  ! -name "package-lock.json" \
  ! -name "all_code.txt" \
  ! -name ".env" \
  | LC_ALL=C sort | while read -r file; do
  rel="${file#./}"
  {
    echo ""
    echo "################################################################################"
    echo "# FILE: $rel"
    echo "################################################################################"
    echo ""
    cat "$file"
    echo ""
  } >>"$OUT"
done

BYTES=$(wc -c <"$OUT" | tr -d " ")
LINES=$(wc -l <"$OUT" | tr -d " ")
echo "Wrote $OUT ($LINES lines, $BYTES bytes)"