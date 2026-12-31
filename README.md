<h1 align="center">
  <img src="docs/assets/branding/banner.png" alt="Niro · নিরো — Your health, in your own hands. HbA1c over ten sample reports." width="100%">
</h1>

<p align="center">
  <strong>A Bangla-first personal health record prototype for Bangladesh.</strong><br>
  Read a report in Bangla, compare results across visits, and share a case with a doctor for a limited time.
</p>

<p align="center">
  <a href="#try-the-product">Run the demo without an API key</a> ·
  <a href="#product-tour">See screenshots</a> ·
  <a href="#engineering-highlights">Engineering</a> ·
  <a href="docs/README.md">Documentation</a>
</p>

<p align="center">
  <a href="https://github.com/kawsher-hridoy/niro/actions/workflows/ci.yml"><img src="https://github.com/kawsher-hridoy/niro/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
  <img src="https://img.shields.io/badge/Next.js-16.2.6-111827?logo=next.js" alt="Next.js 16.2.6">
  <img src="https://img.shields.io/badge/FastAPI-Python%203.12-05998b?logo=fastapi" alt="FastAPI and Python 3.12">
  <img src="https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql" alt="PostgreSQL 16">
</p>

<p align="center">
  <strong>🏆 1st Runner-Up · ICADHI 2026 Project Showcasing Competition</strong><br>
  <a href="https://events.vtools.ieee.org/m/562960">IEEE International Congress on AI &amp; Digital Health Innovations</a><br>
  <sub>15–16 June 2026 · Daffodil International University · Dhaka, Bangladesh</sub><br>
  Designed, built, and maintained by <strong><a href="https://github.com/kawsher-hridoy">Kawsher Hridoy</a></strong>
</p>

## About Niro

In the local demo, Rahima has ten fictional lab reports spanning 13 months. Her HbA1c falls from **9.8% to 6.1%** while her creatinine rises from **0.90 to 1.42 mg/dL**. Niro plots both measurements by report date and links them back to the original documents. Switch to the sample doctor account to review the case, then check the access log as Rahima.

> [!IMPORTANT]
> This prototype uses synthetic data for demonstrations. AI explanations can be wrong. Niro does not diagnose, prescribe, or replace clinical judgment. Keep real medical records out of the demo.

## Try the product

The local tour requires **Docker with Compose v2**, **Node.js 22+ with npm**, **[uv](https://docs.astral.sh/uv/)**, Bash, and curl. Allow a few minutes on the first run to install dependencies, PostgreSQL, and Python 3.12 if needed. No Azure account or API key is required.

```bash
git clone https://github.com/kawsher-hridoy/niro.git
cd niro
./niro.sh demo
```

1. Open [the sign-in page](http://localhost:3100/signin/otp). Select **রোগী** (patient) and enter the demo code `123456`.
2. Open the latest report and ask **এই রিপোর্টে HbA1c কত?** (“What is the HbA1c in this report?”). Compare the answer with the chart under [Trends](http://localhost:3100/trends).
3. In a separate browser profile, choose **ডাক্তার** (doctor) and use the same code. Open the sample case, then check [access history](http://localhost:3100/access-log) in the patient window.

Press `Ctrl+C` to stop. The tour preserves its own database between runs. It uses scripted answers and accepts only the [ten sample PNGs](test-reports/). See the [tour guide](docs/demo/local-tour.md) for accounts, ports, and consent expiry or [configure Azure](docs/dev-setup.md) for live inference.

## Product tour

**One report, two views.** Compare the [original synthetic report](test-reports/10_rahima_2026-04-02.png) with the Bangla explanation below. Each flagged result appears alongside its measurement, unit, and reference range.

[![Bangla explanation of Rahima’s April report, including the HbA1c result and reference range](docs/assets/screenshots/analysis.png)](docs/assets/screenshots/analysis.png)

[Follow the trend on mobile](docs/assets/screenshots/mobile.png) · [See the doctor's view](docs/assets/screenshots/doctor.png) · [Check the access log](docs/assets/screenshots/access.png)

<details>
<summary>All screens: from upload to doctor review</summary>

| Patient dashboard | Upload a report |
|:---|:---|
| [![Patient dashboard with recent reports](docs/assets/screenshots/home.png)](docs/assets/screenshots/home.png) | [![Upload form with a question field](docs/assets/screenshots/upload.png)](docs/assets/screenshots/upload.png) |
| **Ask about a result** | **Compare ten reports** |
| [![Conversation about the selected report](docs/assets/screenshots/chat.png)](docs/assets/screenshots/chat.png) | [![HbA1c by report date, with a reference band](docs/assets/screenshots/trend.png)](docs/assets/screenshots/trend.png) |
| **Review the case** | **Check who viewed it** |
| [![Doctor reviewing the sample case](docs/assets/screenshots/doctor.png)](docs/assets/screenshots/doctor.png) | [![Patient access log recording a case view](docs/assets/screenshots/access.png)](docs/assets/screenshots/access.png) |

</details>

## Engineering highlights

```mermaid
flowchart LR
  Web[Next.js · Bangla UI] --> API[FastAPI]
  API --> Files[Original files]
  API --> Provider{AI provider}
  Provider --> Azure[Azure OpenAI]
  Provider --> Demo[Local fixtures]
  Azure --> Policy[Output checks]
  Demo --> Policy
  Policy --> DB[(PostgreSQL)]
  API --> Guard[ConsentGuard]
  Guard --> DB
  API --> Audit[Audit events]
  Audit --> DB
```

| Design question | Implementation |
|---|---|
| How does a scan become a record? | The [Azure provider](niro/backend/ai/azure.py) accepts images and renders up to five PDF pages at 200 DPI for vision analysis. The [provider contract](niro/backend/ai/provider.py) also covers chat and case summaries. |
| How do different lab labels become one series? | [Analysis ingestion](niro/backend/api/routers/analyses.py) maps aliases to canonical metric keys. The [profile API](niro/backend/api/routers/profile.py) calculates changes from dated observations. |
| Who can see a case? | The backend [consent service](niro/backend/services/consent.py) checks grants for asynchronous reviews and QR-paired clinic visits. Tests cover expiry and revocation across demo restarts. |
| How are AI outputs checked? | A [Bangla and English policy linter](niro/backend/ai/policy.py) checks for prohibited advice. [Audit events](niro/backend/services/audit.py) record model metadata and hashes without copying reports into logs. |

### Explore the code

- [Frontend](niro/frontend/) · Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, and locally bundled Noto Sans Bengali.
- [Backend](niro/backend/) · Python 3.12, FastAPI, SQLAlchemy 2, Alembic, and PostgreSQL 16. Original documents use local file storage.
- [Tests](niro/backend/tests/) · Deterministic provider checks and PostgreSQL integration tests for the patient and doctor workflows. [Run the checks locally](docs/testing.md).
- [Architecture](docs/architecture/overview.md) · [Engineering decisions](docs/decisions.md) · [Product brief](docs/product.md) · [Documentation index](docs/README.md)

## Project status

Niro runs locally. See the [changelog](CHANGELOG.md) for milestones. SMS, payment, and doctor registration checks are [simulated](docs/mocks.md). Production use would require real integrations, a clinical and privacy review, managed storage, and a review of PyMuPDF licensing ([OQ-17](docs/open-questions.md)).

## License and contributions

The [proprietary license](LICENSE) permits local evaluation. See [contributing](CONTRIBUTING.md) for feedback and [security reporting](SECURITY.md) for private concerns.
