# Niro API

FastAPI serves the patient, doctor, and clinic workflows under `/api/v1`. Start the synthetic environment from the repository root with `./niro.sh demo`, then explore the [interactive API](http://127.0.0.1:8100/docs).

| Module | Responsibility |
|---|---|
| [api/routers](api/routers/) | Authentication, document analysis, chat, longitudinal records, reviews, and consent |
| [ai](ai/) | Provider interface, Azure implementation, local fixtures, and output checks |
| [services](services/) | Consent enforcement, audit events, session tokens, and local files |
| [db](db/) | SQLAlchemy models, synchronous sessions, and migrations |
| [tests](tests/) | Provider and database-backed workflow tests |

Run Alembic and Python modules from the parent `niro/` directory, which contains `alembic.ini`. See [environment variables](../../docs/env-vars.md) and [test commands](../../docs/testing.md).
