# Contributing to Niro

Thank you for taking the time to review or improve Niro.

## Before opening a change

1. Read [`AGENTS.md`](AGENTS.md), [`PROJECT.md`](PROJECT.md), and the relevant design or safety note.
2. Keep one concern per branch and pull request.
3. Use synthetic data only. Never commit real medical documents, credentials, phone numbers, or patient details.
4. Keep Bangla as the application default and preserve the AI safety boundary.
5. Add or update a focused test when behavior changes.

## Local checks

Run these commands from the repository root. [Testing](docs/testing.md) explains how to include the PostgreSQL integration tests. Use `./niro.sh demo` for a manual walkthrough.

```bash
python3 niro/scripts/check_docs.py
(cd niro && uv sync --project backend --locked --python 3.12 --extra dev && backend/.venv/bin/python -m pytest -q backend/tests)
(cd niro/frontend && npm ci && npm run typecheck && npm run lint && npm run build)
```

## Pull requests

Describe the user-visible behavior, implementation boundary, test commands, and any privacy or safety implications. Keep screenshots synthetic and explain any mock or fixture behavior.

Commits use an imperative, scope-prefixed form such as `frontend: improve trend card` or `backend: add fixture provider`.
