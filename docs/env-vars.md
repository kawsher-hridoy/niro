# Configuration reference

[Backend settings](../niro/backend/config.py) load the root `.env` through `pydantic-settings`. Environment variables take precedence. Copy [.env.example](../.env.example) only for live development. The [tour launcher](../niro/scripts/demo.sh) configures its own environment.

| Setting | Purpose |
|---|---|
| `APP_ENV` | Local development uses `dev`. The demo provider accepts only `dev` and `test`. |
| `APP_SECRET` | Private signing key, at least 32 characters. Use `openssl rand -hex 32` and keep it out of Git. Rotating it invalidates existing sessions. |
| `AI_PROVIDER` | `azure` selects live inference. `demo` selects deterministic synthetic data. |
| `AZURE_OPENAI_ENDPOINT` | Required for live inference. Your Azure resource URL including `/openai/v1`. |
| `AZURE_OPENAI_DEPLOYMENT` | Required for live inference. Name of your vision-capable deployment. |
| `AZURE_OPENAI_KEY` | Private credential for Azure requests. The local tour needs no key. |
| `DATABASE_URL` | SQLAlchemy URL using `postgresql+psycopg`. Use separate databases for development, demo (`niro_demo`), and integration tests (`niro_test`). |
| `POSTGRES_PASSWORD` | Docker Compose password for the development database. Match the connection URL when creating a new database. |
| `STORAGE_BACKEND` | Only local file storage is implemented. |
| `STORAGE_LOCAL_PATH` | Defaults to `.data/blobs` in the repository. The tour uses `.niro-demo/blobs`. |
| `AUDIT_RETENTION_DAYS` | Configuration value, default `365`. Automatic archival is outside the current scope. |
| `NEXT_PUBLIC_API_BASE` | Public browser API URL including `/api/v1`. The development default uses port 8000. |
| `NEXT_PUBLIC_NIRO_DEMO` | The tour sets `1` to display the synthetic data banner and account buttons. Backend restrictions are enforced independently. |

The API and the optional [Azure capability probe](../niro/probe.py) use the same settings. Neither chooses a developer's Azure resource or deployment by default. The probe makes paid requests and is not part of the demo or CI.

Never expose secrets through `NEXT_PUBLIC_` variables. Rotate any exposed credentials immediately and follow the [reporting guidance](../SECURITY.md).
