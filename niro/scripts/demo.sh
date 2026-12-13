#!/usr/bin/env bash
# Run in the foreground so Ctrl+C stops just this tour, leaving its data intact.
set -euo pipefail
root=$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)
cd "$root"
for tool in docker uv node npm curl; do
  command -v "$tool" >/dev/null || { echo "Install $tool first (see docs/dev-setup.md)." >&2; exit 1; }
done
docker compose version >/dev/null
node -e 'if (+process.versions.node.split(".")[0] < 22) { console.error("Install Node 22 or newer"); process.exit(1) }'
state="$root/.niro-demo"
mkdir -p "$state"
export UV_PROJECT_ENVIRONMENT="$state/venv"
uv sync --project niro/backend --locked --python 3.12 --extra dev
export PATH="$state/venv/bin:$PATH"
python - <<'PY'
import socket
for port in (3100, 8100):
    with socket.socket() as sock:
        if sock.connect_ex(('127.0.0.1', port)) == 0:
            raise SystemExit(f'Port {port} is busy. Stop the previous tour or free the port.')
PY
if [[ ! -s "$state/db-password" ]]; then
  (umask 077; python -c 'import secrets; print(secrets.token_hex(24))' > "$state/db-password")
fi
export DEMO_DB_PASSWORD APP_SECRET
DEMO_DB_PASSWORD=$(cat "$state/db-password")
APP_SECRET=$(python -c 'import secrets; print(secrets.token_hex(32))')
export DATABASE_URL="postgresql+psycopg://niro:$DEMO_DB_PASSWORD@127.0.0.1:55432/niro_demo"
export APP_ENV=dev AI_PROVIDER=demo STORAGE_BACKEND=local STORAGE_LOCAL_PATH="$state/blobs"
export NEXT_PUBLIC_API_BASE=http://127.0.0.1:8100/api/v1 NEXT_PUBLIC_NIRO_DEMO=1
# A different checkout must never reuse this checkout's credentials or volume.
project="niro-tour-$(python -c 'import hashlib, os; print(hashlib.sha256(os.getcwdb()).hexdigest()[:10])')"
printf 'Demo Docker project: %s\n' "$project"
compose=(docker compose --env-file /dev/null -p "$project" -f niro/scripts/compose.demo.yml)
cleanup() {
  trap - EXIT INT TERM
  if [[ -n ${web_pid:-} ]]; then kill "$web_pid" 2>/dev/null || true; fi
  if [[ -n ${api_pid:-} ]]; then kill "$api_pid" 2>/dev/null || true; fi
  "${compose[@]}" stop >/dev/null
}
trap cleanup EXIT
trap 'exit 0' INT TERM
"${compose[@]}" up -d --wait
(
  cd niro
  alembic upgrade head
  python -m backend.seeds.demo
)
(
  cd niro/frontend
  if [[ ! -x node_modules/.bin/next ]] || ! cmp -s package-lock.json node_modules/.niro-lock; then
    npm ci --no-fund --no-audit
    cp package-lock.json node_modules/.niro-lock
  fi
)
(cd niro && exec uvicorn backend.main:app --host 127.0.0.1 --port 8100 --no-access-log) &
api_pid=$!
(cd niro/frontend && exec node node_modules/next/dist/bin/next dev -H 127.0.0.1 -p 3100) &
web_pid=$!
for url in http://127.0.0.1:8100/api/v1/health http://127.0.0.1:3100/signin/otp; do
  curl --retry 20 --retry-delay 1 --retry-connrefused --max-time 90 -fs "$url" >/dev/null || {
    echo "Could not start the Niro demo at $url" >&2; exit 1;
  }
done
cat <<'HELP'

Niro • Local sample tour • Use synthetic data only
Open http://localhost:3100/signin/otp
Patient  +88017000DEMO01    Doctor  +88017000DOCTR1    Demo OTP  123456
Use separate browser profiles for patient and doctor. Ctrl+C stops the tour.
HELP
while kill -0 "$api_pid" && kill -0 "$web_pid"; do sleep 2; done
exit 1
