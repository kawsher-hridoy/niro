# HTTP API

[FastAPI](../../niro/backend/main.py) mounts the application routes under `/api/v1`. Use the generated OpenAPI schema for the exact request fields, response models, and status codes.

| Environment | Base URL | Interactive reference |
|---|---|---|
| [Synthetic tour](../demo/local-tour.md) | `http://127.0.0.1:8100/api/v1` | [Swagger UI](http://127.0.0.1:8100/docs) · [OpenAPI JSON](http://127.0.0.1:8100/openapi.json) |
| [Development with Azure](../dev-setup.md) | `http://localhost:8000/api/v1` | [Swagger UI](http://localhost:8000/docs) · [OpenAPI JSON](http://localhost:8000/openapi.json) |

## Explore the local tour

Start `./niro.sh demo` from the repository root. In a second terminal, check the database connection and list the API paths with `curl` and `jq`:

```bash
curl -fsS http://127.0.0.1:8100/api/v1/health | jq .ok
curl -fsS http://127.0.0.1:8100/openapi.json | jq -r '.paths | keys[]'
```

The tour accepts the bundled [lab reports](../../test-reports/) only. For the full patient and doctor flow, use the [browser walkthrough](../dev-setup.md#7-smoke-test) or read the [integration tests](../../niro/backend/tests/test_flow.py).

## Route map

| Prefix | What to look for |
|---|---|
| [`/auth`](../../niro/backend/api/routers/auth.py) | Sign-up, sign-in, doctor applications, password reset, and session lifecycle |
| [`/documents`](../../niro/backend/api/routers/documents.py) | Upload, metadata, original-file download, and deletion |
| [`/analyses`](../../niro/backend/api/routers/analyses.py) · [`/conversations`](../../niro/backend/api/routers/chat.py) | Structured results, latest analysis for a document, and report-specific chat |
| [`/me`](../../niro/backend/api/routers/profile.py) | Profile, dashboard, timeline, records, metrics, and access history |
| [`/consents`](../../niro/backend/api/routers/consent.py) · [`/verifications`](../../niro/backend/api/routers/verifications.py) | Grants, revocation, review requests, and simulated payments |
| [`/doctors`](../../niro/backend/api/routers/doctors.py) · [`/doctor`](../../niro/backend/api/routers/doctor.py) | Directory, ratings, verification status, inbox, case views, and reviews |
| [`/chamber`](../../niro/backend/api/routers/chamber.py) | QR pairing, profile sharing, prescriptions, and session closure |
| [`/docs`](../../niro/backend/api/routers/docs.py) | Product documentation and administrative controls. This is `/api/v1/docs`, distinct from FastAPI's `/docs`. |

## Optional: live development walkthrough

These examples use the **development server on port 8000**, not the key-free tour. Follow [developer setup](../dev-setup.md) first. Analysis and case summaries send synthetic content to Azure and may incur charges. Payments, SMS, and doctor verification remain [simulated](../mocks.md).

Run the commands in one Bash session from the repository root, using a freshly seeded development database. Use synthetic files only. Do not share session tokens, QR payloads, or command output.

### 1. Sign in as patient
```bash
curl -X POST http://localhost:8000/api/v1/auth/login/otp/request \
  -H "Content-Type: application/json" \
  -d '{"phone":"+88017000DEMO01"}'
# Returns dev_hint with "dev OTP is 123456"

ACCESS=$(curl -s -X POST http://localhost:8000/api/v1/auth/login/otp/verify \
  -H "Content-Type: application/json" \
  -d '{"phone":"+88017000DEMO01","code":"123456","full_name":"রহিমা বেগম"}' \
  | jq -r .access)
```

### 2. Upload prescription
```bash
DOC=$(curl -s -X POST http://localhost:8000/api/v1/documents \
  -H "Authorization: Bearer $ACCESS" \
  -F "file=@niro/sample_rx.png;type=image/png" \
  -F "kind=prescription" | jq -r .id)
```

### 3. Analyze with history context
```bash
curl -X POST http://localhost:8000/api/v1/analyses \
  -H "Authorization: Bearer $ACCESS" \
  -H "Content-Type: application/json" \
  -d "{\"document_id\":\"$DOC\",\"use_history\":true}" | jq
```

### 4. Browse doctors, request verification
```bash
DOCTOR_ID=$(curl -fsS "http://localhost:8000/api/v1/doctors?specialty=diabetes" \
  -H "Authorization: Bearer $ACCESS" | jq -er '.[0].id')
REQ=$(curl -s -X POST http://localhost:8000/api/v1/verifications \
  -H "Authorization: Bearer $ACCESS" \
  -H "Content-Type: application/json" \
  -d "{\"doctor_id\":\"$DOCTOR_ID\",\"document_id\":\"$DOC\",\"scope\":\"full_history\",\"expires_in_hours\":24}" \
  | jq -r .id)

curl -X POST "http://localhost:8000/api/v1/verifications/$REQ/pay" \
  -H "Authorization: Bearer $ACCESS" -H "Content-Type: application/json" -d '{}'
```

### 5. Doctor reviews
```bash
# Sign in as Dr. Mahmudul Hasan (seeded; phone "+88017000DOCTR1")
DOC_TOK=$(curl -s -X POST http://localhost:8000/api/v1/auth/login/otp/request \
  -H "Content-Type: application/json" -d '{"phone":"+88017000DOCTR1"}' >/dev/null \
  && curl -s -X POST http://localhost:8000/api/v1/auth/login/otp/verify \
  -H "Content-Type: application/json" \
  -d '{"phone":"+88017000DOCTR1","code":"123456"}' | jq -r .access)

curl -s http://localhost:8000/api/v1/doctor/inbox -H "Authorization: Bearer $DOC_TOK" | jq

# Open case (may trigger a live case-summary request)
curl -s "http://localhost:8000/api/v1/doctor/cases/$REQ" \
  -H "Authorization: Bearer $DOC_TOK" | jq

# Submit review
curl -X POST "http://localhost:8000/api/v1/doctor/cases/$REQ/review" \
  -H "Authorization: Bearer $DOC_TOK" \
  -H "Content-Type: application/json" \
  -d '{"disposition":"agree","ai_claims_eval":[],"doctor_notes_bn":"AI-এর বিশ্লেষণ সঠিক।"}'
```

### 6. Chamber QR flow
```bash
SESS=$(curl -s -X POST http://localhost:8000/api/v1/chamber/session \
  -H "Authorization: Bearer $DOC_TOK" \
  -H "Content-Type: application/json" \
  -d '{"chamber_address":"Popular Diagnostic, Dhanmondi"}')

SESSION_ID=$(echo "$SESS" | jq -r .id)
QR_TOKEN=$(echo "$SESS" | jq -r .qr_token)

curl -X POST "http://localhost:8000/api/v1/chamber/session/$QR_TOKEN/scan" \
  -H "Authorization: Bearer $ACCESS" \
  -H "Content-Type: application/json" \
  -d '{"scope":"full_history","expires_in_hours":2}'

curl -s "http://localhost:8000/api/v1/chamber/session/$SESSION_ID/profile" \
  -H "Authorization: Bearer $DOC_TOK" | jq

curl -X POST "http://localhost:8000/api/v1/chamber/session/$SESSION_ID/prescription" \
  -H "Authorization: Bearer $DOC_TOK" \
  -F "file=@niro/sample_rx.png;type=image/png" \
  -F "kind=prescription"

curl -X POST "http://localhost:8000/api/v1/chamber/session/$SESSION_ID/close" \
  -H "Authorization: Bearer $DOC_TOK"
```

### 7. Inspect audit log
```bash
docker compose exec -T postgres psql -U niro -d niro \
  -c "SELECT event, count(*) FROM audit_log GROUP BY event ORDER BY count(*) DESC;"
```

## PDF handling

The development [upload route](../../niro/backend/api/routers/documents.py) accepts PNG, JPEG, WebP, or PDF files up to 10 MiB. The [Azure provider](../../niro/backend/ai/azure.py) renders **only the first five PDF pages** at 200 DPI using PyMuPDF. Each rendered page becomes a PNG image input. Later pages are not analyzed.

A `DocumentReadError` during analysis produces HTTP 422 and an `ai.document_unreadable` audit event. See the [provider contract](../ai-safety/contract.md) and [licensing question OQ-17](../open-questions.md).
