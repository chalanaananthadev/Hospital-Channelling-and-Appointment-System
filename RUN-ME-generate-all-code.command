#!/bin/bash
# Double-click in Finder (macOS) to build all_code.txt with full project source.
set -euo pipefail
cd "$(dirname "$0")"
echo "Generating all_code.txt in: $(pwd)"
node scripts/generate-all-code.mjs
LINES=$(wc -l <all_code.txt | tr -d " ")
echo "Done — $LINES lines written to all_code.txt"
read -r -p "Press Enter to close…"