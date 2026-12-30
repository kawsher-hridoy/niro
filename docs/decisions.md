# Engineering decisions

These records explain the choices behind the [running system](architecture/overview.md). The identifiers are stable so that code comments and earlier discussions remain useful. Proposed work belongs in [open questions](open-questions.md).

## D-020 · Separate public documentation from working notes

**31 December 2026.** The public [changelog](../CHANGELOG.md) summarizes product milestones. Keep operational logs, internal planning, and personal contact details out of the published tree. The [retired deployment](archive/azure-vm/README.md) is a historical reference. The [optional documentation seed](../niro/backend/seeds/docs_content.py) adds product guidance to an empty installation without populating a team directory or changing publication settings.

## D-019 · Document what runs today

**31 December 2026.** The [architecture overview](architecture/overview.md) replaces the planning dossier as the entry point to the implementation. Use the generated [API schema](architecture/api-surface.md), [models](../niro/backend/db/models.py), and [provider interface](../niro/backend/ai/provider.py) for exact contracts. This avoids maintaining duplicate endpoint lists and supersedes D-002.

## D-018 · Isolate the synthetic tour

**13 December 2026.** `./niro.sh demo` runs against a dedicated PostgreSQL database and local files. The [demo provider](../niro/backend/ai/demo.py) recognizes the bundled PNGs by hash, returns fixed values, and answers one scripted question. It is restricted to development and testing. This enables reproducible [workflow tests](../niro/backend/tests/test_flow.py) without external inference, but cannot measure clinical accuracy.

## D-017 · Control the visibility of in-app documentation

**30 May 2026.** The web application's `/docs` page is separate from FastAPI's interactive API reference. Administrators control publication, scheduling, sections, and team profiles. New installations start private. The [API](../niro/backend/api/routers/docs.py) checks visibility before serving the published content. Do not change a site's publication settings through a seed or migration.

## D-016 · Track numeric observations by report date

**30 May 2026.** The [analysis route](../niro/backend/api/routers/analyses.py) maps recognized lab labels to canonical metric keys. The [profile route](../niro/backend/api/routers/profile.py) calculates trends using the report date when available. New analyses populate `health_metrics`; historical records are not silently reanalyzed. Matching a label does not establish that measurements in different units are comparable.

## D-015 · Preserve original reports

**30 May 2026.** `report_type` and `report_date` belong to the analysis, while the original document remains a separate record. This lets a patient inspect the source when an extraction is uncertain. [Downloads](../niro/backend/api/routers/documents.py) use the authenticated API; doctor access requires consent and must be recorded.

## D-014 · Ground chat in the selected report

**29 May 2026.** Keep one conversation per analysis. The [chat route](../niro/backend/api/routers/chat.py) uses the stored analysis rather than resending the source image with each message. This avoids repeated image processing, but the conversation cannot independently verify a misread image. Keep the original available for comparison.

## D-013 · Render PDF pages for vision analysis

**27 May 2026 · Provisional.** The [Azure adapter](../niro/backend/ai/azure.py) renders up to five pages at 200 DPI with PyMuPDF. This caps input size and avoids sending PDF bytes as an image. A decoding failure returns HTTP 422. Review licensing and alternatives before distribution or hosting ([OQ-17](open-questions.md)).

## D-012 · Hash account passwords with Argon2id

**23 May 2026.** Use `argon2-cffi` for passwords through the [authentication service](../niro/backend/services/auth.py). Keep the separate short-lived development OTP mechanism in D-009 out of password storage.

## D-011 · Keep the interface Bangla-first and light

**23 May 2026.** The [web app](frontend/overview.md) uses local Noto Sans Bengali and a light theme defined in [global CSS](../niro/frontend/src/app/globals.css). Show medical disclaimers with AI results rather than in a global banner. A separate demo label identifies synthetic data and scripted responses.

## D-010 · Print reports in the browser

**23 May 2026.** Print styles remove navigation from a report. The browser's print dialog can save a PDF without installing a server-side renderer. A printed result is not a full export of the patient's account.

## D-009 · Keep the development OTP flow separate

**23 May 2026.** The [authentication routes](../niro/backend/api/routers/auth.py) store salted code hashes and use a fixed development code. No SMS is delivered. A hosted system needs its own verified delivery and authentication process.

## D-008 · Use synchronous SQLAlchemy sessions

**23 May 2026.** Use synchronous sessions and ordinary `def` handlers for database work. This fits the blocking provider client and keeps transaction boundaries explicit. See [session management](../niro/backend/db/session.py).

## D-007 · Run plain PostgreSQL 16

**23 May 2026.** The current schema needs no vector extension. Run PostgreSQL via [Docker Compose](deployment/docker-compose.md) and the application processes on the host. Reconsider vector storage only if a defined retrieval feature requires it.

## Foundation · 23 May 2026

| ID | Decision | Current status |
|---|---|---|
| D-006 | Document the engineering plan before building the first workflows. | Completed. See the [documentation index](README.md). |
| D-005 | Name the project Niro, from *Nirog* (নীরোগ). | Retained. |
| D-004 | Use Azure OpenAI for live vision and Bangla generation. | A developer supplies the endpoint and deployment. D-018 added a local alternative. |
| D-003 | Use FastAPI, Next.js, and PostgreSQL in one application. | Next.js 16 and PostgreSQL 16 are in use. See D-007 for the database choice. |
| D-002 | Maintain a single planning brief and separate operational notes. | Replaced by D-019. |

## Recording a decision

Use the next `D-NNN` identifier, date, rationale, alternatives, and links to the affected code. For a change that would be costly to reverse, also use the [architecture decision template](adr/0001-template.md).
