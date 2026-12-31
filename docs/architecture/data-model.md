# Data model

The [SQLAlchemy models](../../niro/backend/db/models.py) define the application tables. The [Alembic revisions](../../niro/backend/db/migrations/versions/) describe how to build them in PostgreSQL. Uploaded file contents live [outside the database](storage.md).

## How a report becomes a record

1. `documents` associates an original file with its patient, content type, size, hash, and storage key.
2. `analyses` stores structured results, a Bangla explanation, report type, and report date. A document can have more than one analysis.
3. `health_metrics` links numeric observations to a patient, document, and analysis. The [profile routes](../../niro/backend/api/routers/profile.py) group records by report type and observations by metric key. Trends prefer the report date to the upload date.
4. `conversations` links a thread to an analysis. `chat_messages` stores the turns within that thread.
5. The timeline combines documents, analyses, and doctor reviews in the profile route. It is not a separate SQL view.

## Other tables

| Responsibility | Tables |
|---|---|
| Accounts and sign-in | `users`, `otp_codes`, `pending_signups` |
| Role-specific profiles | `patient_profiles`, `doctor_profiles` |
| Asynchronous reviews and patient ratings | `verification_requests`, `verification_reviews`, `doctor_reviews` |
| Sharing and clinic visits | `consents`, `chamber_sessions` |
| Patient-visible access history and system events | `access_logs`, `audit_log` (see [audit logging](../ai-safety/audit-logging.md)) |
| In-app documentation | `docs_config`, `docs_sections`, `docs_team_members` |

## Migrations and fixtures

The [tour launcher](../../niro/scripts/demo.sh) migrates its own database and seeds a fictional record. For the development database, follow [developer setup](../dev-setup.md). From `niro/` with that environment active, inspect the migration chain without relying on a hard-coded head revision:

```bash
alembic history
alembic heads
alembic current
```

Run migration checks against a [disposable test database](../testing.md#postgresql-integration-tests). The [sample doctors](../../niro/backend/seeds/doctors.py) are fictional; the seed is not a BMDC registry check.
