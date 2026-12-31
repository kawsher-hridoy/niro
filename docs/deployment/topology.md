# Running Niro

**Niro currently runs locally.** The previous Azure VM has been retired. Use the [local tour](../demo/local-tour.md) for an evaluation or [developer setup](../dev-setup.md) for live inference with synthetic data.

## Local environments

Both modes run Next.js and FastAPI on the host. Docker Compose runs PostgreSQL 16. The tour and development environments use separate databases, file storage, and ports.

| | Synthetic tour | Development |
|---|---|---|
| Start | `./niro.sh demo` | `./niro.sh setup` then `./niro.sh start` |
| Frontend | [Sign in](http://localhost:3100/signin/otp) on port 3100 | [Home](http://localhost:3000) on port 3000 |
| FastAPI | [API docs](http://127.0.0.1:8100/docs) on port 8100 | [API docs](http://localhost:8000/docs) on port 8000 |
| Database | `niro_demo`, port 55432, [tour Compose file](../../niro/scripts/compose.demo.yml) | `niro`, port 5432, [development Compose file](../../docker-compose.yml) |
| Analysis | Local fixtures | Configured Azure deployment |
| Stop | `Ctrl+C` in the launcher terminal | `./niro.sh stop --with-db` |

Stop the tour before switching modes in the same checkout. See [document storage](../architecture/storage.md) for the file locations.

## Historical deployment

The retired deployment used Caddy to route `/api/*` to FastAPI and other requests to Next.js on a single VM. Both web processes ran under systemd. The relative API base `/api/v1` in the production frontend build reflects that same-origin arrangement.

The [deployment archive](../archive/azure-vm/README.md) explains the former topology. Its configuration examples are not needed for the local tour.

Hosting, backup policies, and managed storage remain [open questions](../open-questions.md). The [prototype boundaries](../mocks.md) apply even when the application uses a live model.
