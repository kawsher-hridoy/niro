# Operational logs and health checks

The [FastAPI entry point](../niro/backend/main.py) configures `structlog` to emit JSON with timestamps and severity. It records the environment and selected provider at startup and emits a shutdown event when the application stops.

## Check the local tour

With [the tour](demo/local-tour.md) running, use a second terminal:

```bash
curl -fsS http://127.0.0.1:8100/api/v1/health
```

The route runs a database query before returning the service name, version, time, and `ok` flag. It does not check Azure, evaluate an AI result, or confirm that a file can be read. For the developer stack, use port `8000` instead of `8100`.

## Logging rules

- Log identifiers, hashes, and necessary operational metadata only. Never log request bodies, document contents, medical values, patient details, OTPs, tokens, or credentials.
- Keep patient-visible access history and [system audit events](ai-safety/audit-logging.md) in their database tables, separate from process logs.
- Do not rely on automatic redaction. Use synthetic data when reproducing issues and follow the [private reporting guidance](../SECURITY.md).

Centralized error reporting, metrics collection, and automated cost reporting are not part of the local setup.
