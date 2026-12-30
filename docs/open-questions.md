# Open questions

These are decisions to make before expanding beyond the [local prototype](product.md). The identifiers match the [engineering decision log](decisions.md).

| ID | Question | Next step |
|---|---|---|
| OQ-4 | Where would a pilot run? | Choose a hosting region, managed storage, encryption, retention, and backup policies. Test recovery of both the database and original files. |
| OQ-6 | Should Niro read Bangla reports aloud? | Test pronunciation of measurements and units with users. Consider privacy in shared spaces and accessibility on mobile devices. |
| OQ-12 | How should the name be protected? | Review trademark and domain availability before a public service launches. |
| OQ-14 | Who can verify a doctor's credentials? | Evaluate a registry or a documented manual review process, including renewal and revocation. Current profiles are fictional. |
| OQ-15 | Which live provider configuration is suitable? | Establish a clinical evaluation process, review data handling and retention, and document how to report an incorrect explanation. |
| OQ-16 | How should sign-in codes be delivered? | Assess delivery reliability, privacy, and authentication controls. The development code sends no message. |
| OQ-17 | How should PDF rendering be licensed? | Review PyMuPDF's AGPL and commercial licensing options before distribution or hosting. Evaluate `pypdfium2` as an alternative against the existing page-limit and rendering tests. |

See [simulated integrations](mocks.md) for payment and SMS behavior, and [consent and privacy](ai-safety/security-compliance.md) for the requirements of a hosted pilot.
