#!/usr/bin/env bash
# Release pack smoke: pnpm pack → clean install → aetheris version/doctor/init dry-run
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "==> build + test"
pnpm build
pnpm test

echo "==> pack"
rm -rf "$ROOT/.pack-smoke"
mkdir -p "$ROOT/.pack-smoke"
TARBALL="$(pnpm pack --pack-destination "$ROOT/.pack-smoke" | tail -n 1)"
echo "tarball: $TARBALL"

echo "==> install into clean dir"
INSTALL_DIR="$ROOT/.pack-smoke/install"
mkdir -p "$INSTALL_DIR"
cd "$INSTALL_DIR"
npm init -y >/dev/null 2>&1
npm install "$TARBALL" --no-fund --no-audit

BIN="$INSTALL_DIR/node_modules/.bin/aetheris"
if [[ ! -x "$BIN" && ! -f "$BIN" ]]; then
  # Windows npm may use .cmd
  if [[ -f "${BIN}.cmd" ]]; then
    BIN="${BIN}.cmd"
  else
    echo "ERROR: aetheris bin not found after install" >&2
    exit 1
  fi
fi

echo "==> --version"
"$BIN" --version

echo "==> doctor"
"$BIN" doctor

echo "==> init --dry-run"
"$BIN" init pack-smoke-app --yes --dry-run

echo "==> PACK SMOKE PASS"
cd "$ROOT"
