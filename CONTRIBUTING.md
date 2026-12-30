# Contributing to Niro

The [license](LICENSE) permits local evaluation. For feedback, open a bug report or feature request using synthetic examples. Please agree on scope and obtain permission from the maintainer before making code changes. Report sensitive concerns [privately](SECURITY.md).

## Before opening a change

Start with the [local tour](docs/demo/local-tour.md), [architecture](docs/architecture/overview.md), and [simulated integrations](docs/mocks.md). Keep one concern per branch and add a focused test when behavior changes.

- **Language:** Keep Bangla as the default. Use [`toBangla()`](niro/frontend/src/lib/i18n.ts) for medical values.
- **Privacy:** Use synthetic data only. Never commit real medical records or credentials. Keep patient details out of logs, screenshots, and audit metadata.
- **Doctor access:** Use the backend [consent service](niro/backend/services/consent.py) before reading patient data and record access. A UI check is not sufficient.
- **AI:** Extract, explain, and flag concerns. Do not diagnose or prescribe. Preserve the [output policy](niro/backend/ai/policy.py) and [audit every AI call](docs/ai-safety/audit-logging.md).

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
