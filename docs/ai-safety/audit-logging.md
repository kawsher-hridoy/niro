# Audit logging

The [database models](../../niro/backend/db/models.py) distinguish the access history a patient can see from the system audit trail. Neither is a substitute for [operational logs](../observability.md).

| Table | Purpose | Implementation |
|---|---|---|
| `access_logs` | A patient's history of doctor views, including the screen and time | The [profile API](../../niro/backend/api/routers/profile.py) returns the most recent 100 entries for `/me/access-log`. |
| `audit_log` | Application events, including AI operations, consent changes, and document activity | The [audit writer](../../niro/backend/services/audit.py) adds rows to the caller's database session. |

The [consent service](../../niro/backend/services/consent.py) writes both an access row and a `doctor.view.*` audit event when `record_access()` is called.

## Event examples

| Workflow | Events | Source |
|---|---|---|
| Accounts | `auth.signup.started`, `auth.signup.verified`, `auth.login`, `auth.account.locked`, `auth.password.reset.confirmed` | [Authentication](../../niro/backend/api/routers/auth.py) |
| Documents | `document.upload`, `document.view`, `document.download`, `document.delete` | [Documents](../../niro/backend/api/routers/documents.py) |
| Analysis | `ai.analyze.document`, `ai.analyze.history_aware`, `ai.policy_violation`, `ai.document_unreadable` | [Analyses](../../niro/backend/api/routers/analyses.py) |
| Report chat | `ai.chat.message`, `ai.chat.policy_violation` | [Chat](../../niro/backend/api/routers/chat.py) |
| Consent | `consent.granted`, `consent.revoked`, `consent.check_denied` | [Consent routes](../../niro/backend/api/routers/consent.py) and [guard](../../niro/backend/services/consent.py) |
| Reviews | `payment.mock_paid`, `ai.case_summary`, `doctor.view.case_summary`, `doctor.review.submitted` | [Requests](../../niro/backend/api/routers/verifications.py) and [doctor cases](../../niro/backend/api/routers/doctor.py) |
| Clinic visits | `chamber.session.opened`, `chamber.session.bound`, `doctor.view.timeline`, `doctor.prescription.written`, `chamber.session.closed` | [Chamber](../../niro/backend/api/routers/chamber.py) |

## Adding an event

1. Choose a stable event name and call `audit.record()` in the operation's transaction. The writer can flush rows; the caller owns the commit.
2. Include relevant IDs and only the necessary metadata. For AI calls include the model, version, prompt and output hashes, and confidence when available. Never include patient text, raw documents, credentials, or tokens in audit details.
3. Add a test for the event and its fields. The [tour tests](../../niro/backend/tests/test_flow.py) check the expected AI events and hashes using synthetic data.

`AUDIT_RETENTION_DAYS` is a [setting](../env-vars.md), not a running archival job. Database-level immutability and retention guarantees require separate validation before deployment.
