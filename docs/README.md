# Niro documentation

Start with [`../README.md`](../README.md) for the product tour and the key-free local demo.

## Build and run

- [`dev-setup.md`](dev-setup.md) — prerequisites, live setup, demo accounts, and smoke test
- [`env-vars.md`](env-vars.md) — environment variables and provider configuration
- [`demo/local-tour.md`](demo/local-tour.md) — how the deterministic synthetic tour works
- [`testing.md`](testing.md) — test strategy and current checks

## Architecture

The overview describes the current runtime. The design dossier and earlier phase notes also include proposed features. For the running tour, use the [OpenAPI schema](http://localhost:8100/docs), [database models](../niro/backend/db/models.py), and [provider contract](../niro/backend/ai/provider.py) as the source of truth.

- [`architecture/overview.md`](architecture/overview.md) — runtime boundaries and data flow
- [`architecture/api-surface.md`](architecture/api-surface.md) — endpoint inventory and examples
- [`architecture/data-model.md`](architecture/data-model.md) — tables and migrations
- [`architecture/storage.md`](architecture/storage.md) — original-file storage boundary
- [`../DESIGN.md`](../DESIGN.md) — detailed system design dossier

## Safety and privacy

- [`ai-safety/contract.md`](ai-safety/contract.md) — provider interface and output constraints
- [`ai-safety/audit-logging.md`](ai-safety/audit-logging.md) — event taxonomy and PHI rules
- [`ai-safety/security-compliance.md`](ai-safety/security-compliance.md) — auth, consent, and deployment caveats
- [`mocks.md`](mocks.md) — development-only mocks and their boundaries
- [`open-questions.md`](open-questions.md) — unresolved product and production items

## Product and decisions

- [`../PROJECT.md`](../PROJECT.md) — product specification and roadmap
- [`decisions.md`](decisions.md) — locked engineering decisions
- [`glossary.md`](glossary.md) — terminology and Bangla labels
- [`demo/`](demo/) — demonstration scripts and risk notes
- [`deployment/`](deployment/) — deployment notes, retained as reference
