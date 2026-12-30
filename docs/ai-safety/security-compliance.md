# Consent and privacy boundaries

**Niro is a local prototype for synthetic records.** These notes describe the implementation and its limits. They do not establish legal compliance, clinical readiness, or suitability for real patient data.

## Reviewing the prototype

| Area | Current behavior |
|---|---|
| Sign-in | The [authentication routes](../../niro/backend/api/routers/auth.py) support password and OTP flows. The tour uses fictional accounts and a development code. It does not send SMS. |
| Doctor identity | The [seed profiles](../../niro/backend/seeds/doctors.py) are fictional. Development verification does not query the BMDC registry. |
| Access | Doctor-side reads require active patient consent. Use the [consent service](../../niro/backend/services/consent.py) in the backend, not a client-side visibility check. The [tour tests](../../niro/backend/tests/test_flow.py) cover expiry and revocation across reseeding. |
| Audit | Doctor views and AI operations have separate [audit events](audit-logging.md). Patients can review access history. Keep patient content out of logs. |
| Files | Originals use [local storage](../architecture/storage.md). The prototype does not implement application-level encryption at rest. Downloading a file or printing a result is not a full account export. |
| External processing | The [tour](../demo/local-tour.md) uses deterministic fixtures. Live analysis sends content to the configured Azure provider. Use synthetic documents in both modes. |

## Before any hosted pilot

- Obtain clinical, privacy, and legal review for the intended deployment, including provider data handling and patient rights.
- Validate doctor credential checks, authentication, consent boundaries, and audit retention for the complete workflow.
- Define and test encryption, backup and restore, account-wide export and deletion, and incident response procedures.
- Replace simulated integrations and resolve the [open deployment and licensing questions](../open-questions.md).

See [demo boundaries](../mocks.md) and the [security policy](../../SECURITY.md). Report concerns privately without including real patient data or secrets.
