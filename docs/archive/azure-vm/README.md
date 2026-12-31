# Archived deployment: single Azure VM

Niro ran on a single virtual machine for a project demonstration in 2026. The host has been retired. For a working environment, use the [local tour](../../demo/local-tour.md) or [developer setup](../../dev-setup.md).

## Request routing

Caddy accepted HTTPS requests on one origin. It passed `/api/*` to FastAPI on loopback port 8000, preserving the prefix, and sent the remaining traffic to Next.js on port 3000. This is why the frontend production build uses a relative `/api/v1` base. PostgreSQL ran in Docker, with uploaded files on local disk.

| Example | What it illustrates |
|---|---|
| [Caddy configuration](Caddyfile.example) | Same-origin routing with an example domain |
| [Backend](niro-backend.service) and [frontend](niro-frontend.service) systemd units | Process supervision and the historical `/opt/niro` directory layout |
| [Update script](deploy.sh.example) | Fast-forward updates, selective rebuilds, migrations, and health checks |

These are historical examples, not a production installation guide. The script would modify a checkout, database, and running services. Do not use these examples for real health records. Hosting, data protection, backup and restore procedures, and clinical review remain [open work](../../open-questions.md).
