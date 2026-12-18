#!/usr/bin/env bash
# Copie la mémoire Claude Mem (~/.claude-mem/claude-mem.db) dans le dépôt, puis commit + push.
set -euo pipefail
R="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$R/memoire"
sqlite3 "$HOME/.claude-mem/claude-mem.db" ".backup '$R/memoire/claude-mem.db'" 2>/dev/null \
  || python3 -c "import sqlite3,sys;s=sqlite3.connect(sys.argv[1]);d=sqlite3.connect(sys.argv[2]);s.backup(d)" "$HOME/.claude-mem/claude-mem.db" "$R/memoire/claude-mem.db"
cd "$R" && git add -A memoire MEMOIRE.md REGLES_PRODUCTION.md && git commit -qm "Mémoire : sauvegarde $(date +%F_%H%M)" || true
git push -q origin HEAD
