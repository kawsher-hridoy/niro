# Open Questions

Things not yet decided. Each has a default answer the codebase falls
back on. Resolved questions move to [`decisions.md`](decisions.md).

---

## ✅ Recently resolved (closed)

- **OQ-1 — Azure key rotation** → **Resolved.** User rotated, an early paste had a stray trailing `s` causing 401s; fixed. Now passing 6/6 probe. Diagnostic in `build-log.md` Day 2.
- **OQ-2 — bKash mock vs sandbox** → **D-002 / mocks.md M-2.** Mocked for Phase 1; real sandbox attempt in F3.
- **OQ-5 — GitHub repo public/private** → **Resolved.** The [repository](https://github.com/kawsher-hridoy/niro) is public.
- **OQ-7 — shadcn/ui vs hand-rolled** → **Resolved.** Hand-rolled Tailwind so far (Phase A–D); shadcn/ui added in Phase F polish if time permits.
- **OQ-8 — PWA install prompt for Phase 1** → **Resolved no** (deferred to Phase F).
- **OQ-9 — Doctor onboarding** → **mocks.md M-3.** Development uses six fictional profiles and simulated verification.
- **OQ-13 — Azure 401 mid-build** → **Resolved.** Was the trailing-`s` typo; key works.

---

## Still open

## OQ-4 — Where should the application be hosted?

The previous deployment has been retired. Choose a domain, hosting provider, backup policy, and storage architecture before a hosted pilot.

## OQ-6 — Should Niro support Bangla text-to-speech?

Evaluate pronunciation of measurements, privacy, and accessibility with users before adding voice playback to the analysis screen.

## OQ-12 — How should the Niro name be protected?

Review trademark and domain availability before a commercial launch.

## OQ-14 — How will doctor credentials be verified?

The prototype uses fictional doctors. Evaluate the BMDC registry, a manual review process, and how to handle expired credentials before allowing real doctor reviews.

## OQ-15 — Which AI deployment should serve a hosted pilot?

Use a project-controlled subscription and review provider terms, data retention, and model quality before processing any patient data.

## OQ-16 — Which SMS provider should handle OTP delivery?

Evaluate delivery reliability, cost, and provider controls. The development flow uses a fixed code and sends no SMS.

## OQ-17 — Swap PyMuPDF → pypdfium2 before commercial launch (AGPL)

- **Default:** Replace `pymupdf` with `pypdfium2` in `niro/backend/ai/azure.py` `_data_uris_for` helper. The API surface for rasterizing PDF bytes at a given DPI is a near drop-in (`pypdfium2.PdfDocument(data) → page.render(scale=dpi/72)`). Effort ~30 min including re-running probe TEST 7.
- **Why** · PyMuPDF is available under AGPL-3.0 or a commercial license. Review licensing before distribution or hosting. See D-013.
- **Trigger:** Any non-demo deployment with real patients OR any plan to take revenue. Whichever comes first.
- **Affects:** `niro/backend/pyproject.toml`, `niro/backend/ai/azure.py`, `niro/probe.py`. D-013 status flips to "Locked (replaced)".
- **Who decides:** kawsher-hridoy.
- **When needed:** before first paying patient / before public launch.

---

## How to resolve a question

1. Answer it.
2. Move the entry to `decisions.md` with a new `D-NNN` id.
3. Cross-reference from any affected doc.
4. Append a note to `build-log.md` for that day.
5. Delete the entry from this file (or move to "Recently resolved" with brief context).
