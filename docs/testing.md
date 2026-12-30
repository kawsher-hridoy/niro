# Testing Niro

[GitHub Actions](../.github/workflows/ci.yml) runs on pull requests and pushes to `main`. The tests use synthetic documents and require no Azure credentials. Run each section from the repository root.

## Python checks

```bash
cd niro
uv sync --project backend --locked --python 3.12 --extra dev
backend/.venv/bin/ruff check backend scripts/check_docs.py
backend/.venv/bin/python -m pytest -q backend/tests
```

[Provider tests](../niro/backend/tests/test_demo.py) cover provider configuration, fixture recognition, policy violations, PDF limits, metric normalization, and date-based trends.

Ruff now runs across the backend and the documentation checker. The [configuration](../niro/backend/pyproject.toml) recognizes FastAPI's `Depends` and `File` declarations, permits the explicit `timezone.utc` spelling, and preserves generated imports and type notation in historical Alembic revisions.

## PostgreSQL integration tests

[Workflow tests](../niro/backend/tests/test_flow.py) skip unless the database is named `niro_test`. They verify migration-backed application behavior, OTP sign-in, uploads, audit hashes, trend history, consent expiry and revocation, and private-by-default documentation seeding. Each test rolls back its own transaction.

After installing the Python dependencies above, run the following in Bash to create a disposable PostgreSQL 16 instance on port 55433. The subshell removes its container when it exits.

```bash
(
  set -eu
  cd niro
  export APP_ENV=test AI_PROVIDER=demo
  export APP_SECRET="$(backend/.venv/bin/python -c 'import secrets; print(secrets.token_hex(32))')"
  export DATABASE_URL=postgresql+psycopg://niro:niro@127.0.0.1:55433/niro_test
  db=$(docker run --rm -d -p 127.0.0.1:55433:5432 -e POSTGRES_USER=niro \
    -e POSTGRES_PASSWORD=niro -e POSTGRES_DB=niro_test postgres:16)
  trap 'docker stop "$db" >/dev/null' EXIT
  for i in {1..30}; do
    docker exec "$db" pg_isready -h 127.0.0.1 -U niro -d niro_test && break
    sleep 1
  done
  backend/.venv/bin/alembic upgrade head
  backend/.venv/bin/python -m pytest -q backend/tests
)
```

## Web app and docs

```bash
python3 niro/scripts/check_docs.py
cd niro/frontend
npm ci
npm run typecheck
npm run lint
npm run build
```

Run the documentation check in a Git checkout. It checks relative file links and images in tracked Markdown files, including the engineering guides. Stage new pages and assets before checking so the script can distinguish published files from local ones. It does not verify external URLs or heading fragments.

For browser behavior, follow the [manual walkthrough](dev-setup.md#7-smoke-test). Live Azure outputs require separate evaluation.
