#!/usr/bin/env bash
# STOCK DISPONIBLE 👟 — listado con gdown, descarga con curl (ver pull-sneakers-drive.py).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
if ! python3 -c "import gdown" 2>/dev/null; then
  python3 -m pip install -q gdown
fi
exec python3 "$ROOT/scripts/pull-sneakers-drive.py"