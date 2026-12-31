# Project history

Selected milestones for Niro. The [local tour](docs/demo/local-tour.md) uses fictional accounts and synthetic reports.

## Unreleased

- Put the report walkthrough, screenshots, and demo instructions first in the repository.
- Clarified the difference between local fixtures, live inference, and simulated services in the Bangla interface and documentation.
- Consolidated the [engineering guides](docs/README.md) and archived the [retired VM configuration](docs/archive/azure-vm/README.md).
- Required explicit Azure resource settings for live inference. Extended Python linting across the backend and added checks for provider configuration and documentation seeding.

## 13 December 2026 · Reproducible local demo

- Added `./niro.sh demo` with an isolated PostgreSQL database, a scripted report conversation, and a time-limited doctor case.
- Published the patient and doctor screenshots and added automated backend, frontend, and documentation checks.

## July 2026 · Longitudinal sample record

- Added ten generated lab reports with different measurement trends across 13 months.
- Retired the hosted demonstration. Development and evaluation now run locally.

## June 2026 · ICADHI recognition

- Niro received **1st Runner-Up** in the Project Showcasing Competition at [ICADHI 2026](https://events.vtools.ieee.org/m/562960), Daffodil International University, Dhaka, Bangladesh.

## May 2026 · Patient and doctor workflows

- Introduced document uploads, Bangla explanations, report chat, original-file downloads, and dated lab trends.
- Added doctor review requests, time-limited sharing, patient-visible access history, and QR sessions for clinic visits.
