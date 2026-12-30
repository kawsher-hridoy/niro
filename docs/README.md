# Niro documentation

The [product tour](../README.md#product-tour) shows a fictional patient record. The [local demo](demo/local-tour.md) runs the patient and doctor workflows with scripted answers and no Azure key. **Use synthetic data only.**

## Run and verify

| Task | Guide |
|---|---|
| Start the demo, switch roles, or renew consent | [Local tour](demo/local-tour.md) |
| Configure Azure for live inference on synthetic reports | [Developer setup](dev-setup.md) · [Environment variables](env-vars.md) |
| Check a change | [Automated tests](testing.md) · [Browser walkthrough](dev-setup.md#7-smoke-test) · [Contributing](../CONTRIBUTING.md) |

## Understand the implementation

- [Architecture overview](architecture/overview.md) — follow a report from upload to doctor review.
- [API guide](architecture/api-surface.md) · [Data model and migrations](architecture/data-model.md) · [File storage](architecture/storage.md)
- [Web app](frontend/overview.md) · [Pages and components](frontend/components.md) · [Bangla typography](frontend/bangla-typography.md)
- [AI contract](ai-safety/contract.md) · [Consent and privacy](ai-safety/security-compliance.md) · [Audit events](ai-safety/audit-logging.md) · [Operational logs](observability.md)

## Scope and decisions

The [product brief](product.md) follows a patient through a review. The [demo boundaries](mocks.md) separate working features from simulated integrations. The previous hosted deployment is [retired](deployment/topology.md).

[Engineering decisions](decisions.md) · [Open questions](open-questions.md) · [Project history](../CHANGELOG.md) · [Glossary](glossary.md) · [Report a security concern](../SECURITY.md)
