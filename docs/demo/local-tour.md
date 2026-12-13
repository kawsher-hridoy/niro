# Local sample tour

`./niro.sh demo` starts an isolated Niro environment backed by PostgreSQL and deterministic fixtures.

## Why it exists

The normal product uses Azure OpenAI and needs a user-provided key. The sample tour lets a reviewer inspect the full product flow without paid inference or a remote service. It is intended for portfolio review, CI smoke tests, and local product walkthroughs.

The tour uses the real upload, analysis, chat, trend, consent, doctor-case, and audit routes. The demo provider reads fixed values for the supplied reports. SMS, payment, and credential verification are [simulated](../mocks.md). The fixtures contain one fictional patient and ten generated lab-report PNGs.

## Accounts

| Role | Phone | OTP |
|---|---|---|
| Patient | `+88017000DEMO01` | `123456` |
| Verified doctor | `+88017000DOCTR1` | `123456` |

Use separate browser profiles to view both roles at once. On the latest patient report, ask `এই রিপোর্টে HbA1c কত?` to see the stored ৬.১% value. Other questions return a hint about the supported sample question.

The first launch creates a review with 24 hours of consent. Restarting preserves expiry and revocation. Request another review from the patient account to grant fresh access.

## Fixture boundaries

- Only the generated PNGs under `test-reports/` are accepted in demo mode.
- The provider returns deterministic Bangla answers and marks itself `demo-fixture`.
- Live Azure requests are never made by this command.
- Demo mode is rejected when `APP_ENV` is `prod`, `production`, or `staging`.
- Demo database state is stored in a named Docker volume and can be stopped without deleting it.

## Ports and cleanup

| Service | Port |
|---|---:|
| Frontend | 3100 |
| FastAPI | 8100 |
| PostgreSQL | 55432 |

Press `Ctrl+C` to stop the web processes and database container. Each checkout has its own Docker project, printed on startup. Keep `.niro-demo/` with the checkout because it holds the database password and local blobs. To reset the tour after stopping it, remove only that project and its volume in Docker Desktop, then restart the tour. Sign in again after each restart because the session signing key changes.
