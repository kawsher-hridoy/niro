# Niro: a personal health record in Bangla

Niro explores a question for patients in Bangladesh: **How have my results changed since the last visit, and what should I show my doctor?** The prototype keeps each explanation and trend connected to the original report.

## A sample patient journey

Rahima is a fictional patient with [ten generated lab reports](../test-reports/) from March 2025 to April 2026. The reports use the same measurements across visits so that a reviewer can check the numbers by hand.

| Step | What to check in the [local tour](demo/local-tour.md) |
|---|---|
| Read the latest report | Compare the Bangla explanation with the [April 2026 original](../test-reports/10_rahima_2026-04-02.png). Ask `এই রিপোর্টে HbA1c কত?` in the report chat. |
| Compare dates | HbA1c changes from 9.8% to 6.1%, while creatinine changes from 0.90 to 1.42 mg/dL. The charts use report dates and link back to the sources. These are synthetic observations, not a diagnosis. |
| Review a case | Open the assigned request as the fictional doctor in a separate browser profile. The sample grant lasts 24 hours. |
| Check access | Return to Rahima's browser and open her access history. Restarting the tour does not restore expired or revoked consent. |

The app also supports a QR workflow for an in-person visit. A doctor opens a session, the patient confirms sharing, and closing the session ends that grant.

## What the prototype demonstrates

- **Patients** can organize reports by type, compare measurements, ask about a report, and see when a doctor viewed a case.
- **Reviewers** can use both patient and doctor accounts without sending any patient information to an external service. The local tour uses scripted answers, not a live model.
- **Developers** can configure Azure OpenAI separately to evaluate image and PDF analysis on synthetic documents. This can incur charges. It does not enable real SMS, payments, professional credential checks, or clinical care.

## Limits and future work

Niro does not diagnose, prescribe, or replace clinical judgment. The prototype stores originals locally. It makes no guarantee of clinical accuracy, regulatory compliance, encrypted storage, or account-wide export and erasure. Do not use real medical records.

A hosted pilot would need reviewed clinician credentials, provider and data-retention agreements, secure storage and recovery procedures, clinical evaluation, and an accessible Bangla experience across devices. Pricing, response times, and the commercial model have not been validated.

[Product screenshots](../README.md#product-tour) · [Development boundaries](mocks.md) · [Architecture](architecture/overview.md) · [Open questions](open-questions.md)
