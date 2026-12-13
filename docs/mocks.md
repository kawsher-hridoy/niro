# Demo and development boundaries

Niro is a local prototype. Use fictional accounts and synthetic reports. Connecting a live model changes AI responses only. The integrations below still require production work.

| Area | Current behavior | What a deployment would need |
|---|---|---|
| Document analysis | `./niro.sh demo` recognizes the bundled PNGs by hash and uses matching fixture values. Azure mode sends images or rendered PDF pages to a configured model. | Clinical evaluation, privacy review, provider governance, and error monitoring. |
| Chat and case summaries | The tour answers one predefined HbA1c question and produces summaries from fixture values. Live chat uses stored analysis and conversation context. | Evaluation of grounding and medical safety across languages. |
| OTP and notifications | Local sign-in uses `123456`. No SMS or push notification is delivered. | SMS integration, delivery monitoring, and production authentication controls. |
| Payment | A simulated bKash payment marks the review request paid. No money moves. | Payment provider integration, reconciliation, and refunds. |
| Doctor credentials | Six fictional doctors are seeded. Development applications auto-verify. In `prod`, applications stay pending. No BMDC registry query runs. | Credential verification and account review. |
| Doctor review | The tour seeds a pending request, an initial case view, and a 24-hour consent grant. The reviewer can operate both accounts. | Licensed clinicians, review operations, and response commitments. |
| File storage | Original files are stored on local disk. There is no application-level encryption at rest. | Managed storage, encryption, retention, and recovery procedures. |

See the [local tour](demo/local-tour.md), [open questions](open-questions.md), and [security guidance](../SECURITY.md).
