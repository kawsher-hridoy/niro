# Security policy

Niro handles health information and should be treated as sensitive software.

## Reporting a vulnerability

Please do not open a public issue for an exploitable security problem. If GitHub offers private reporting in the Security tab, use that channel. Otherwise, open an issue requesting a private contact method and leave out all sensitive details.

Include the affected area, reproduction steps using synthetic data, impact, and a suggested mitigation when available. Do not send real patient information.

## Security boundaries

- Secrets are loaded through `pydantic-settings` and remain in `.env`.
- Doctor-side reads pass through backend consent checks.
- AI calls and access events are audit-logged.
- Audit detail must contain IDs and hashes, never PHI.
- The local demo provider is restricted to development and test environments.
- The application is a showcase build. Development mocks and open production questions are listed in [`docs/mocks.md`](docs/mocks.md) and [`docs/open-questions.md`](docs/open-questions.md).
