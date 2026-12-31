# Architecture — Overview

Niro is a three-tier web application with patient and doctor workflows sharing one FastAPI service.

```mermaid
flowchart TB
  Browser[Next.js 16 + React 19] --> API[FastAPI /api/v1]
  API --> DB[(PostgreSQL 16)]
  API --> Blob[Local file storage]
  API --> AI[AIProvider]
  AI --> Azure[Azure OpenAI]
  AI --> Fixtures[Synthetic fixtures]
  API --> Safety[Policy lint + audit]
  API --> Consent[ConsentGuard]
  Consent --> Doctor[Doctor case + chamber flows]
```

## Runtime boundaries

- Frontend route groups separate patient and verified-doctor shells while keeping public URLs stable.
- FastAPI owns authentication, file validation, database writes, AI orchestration, consent checks, and audit events.
- PostgreSQL stores user, document, analysis, metric, review, consent, chamber, and audit data.
- Original files use a storage service boundary. Development writes local blobs. Production storage remains an explicit deployment task.
- `AIProvider` isolates Azure inference from the deterministic `DemoProvider` used by the local tour and tests.

## Data flow

1. A patient uploads a supported image or PDF.
2. The backend validates the type and size, stores the original, and writes a document audit event.
3. The selected provider returns structured data and Bangla explanation.
4. The policy linter checks output before the analysis and normalized metric rows are committed.
5. Patient pages use the stored analysis, conversation, and metric APIs.
6. The backend checks active consent before serving a doctor case and records the view in the patient's access history.

## Follow a request

| Workflow | Implementation | Guide |
|---|---|---|
| Upload and retrieve a report | [Document routes](../../niro/backend/api/routers/documents.py) | [File storage](storage.md) |
| Explain a report and answer questions | [Analysis](../../niro/backend/api/routers/analyses.py) and [chat](../../niro/backend/api/routers/chat.py) | [Provider contract](../ai-safety/contract.md) |
| Compare values over time | [Profile routes](../../niro/backend/api/routers/profile.py) | [Data model and migrations](data-model.md) |
| Review a case and trace access | [Doctor routes](../../niro/backend/api/routers/doctor.py) and [consent service](../../niro/backend/services/consent.py) | [Audit events](../ai-safety/audit-logging.md) |

See the [API guide](api-surface.md) for the running schema and [demo boundaries](../mocks.md) for the parts that are simulated.
