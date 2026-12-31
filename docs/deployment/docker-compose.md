# PostgreSQL with Docker Compose

The [development Compose file](../../docker-compose.yml) runs PostgreSQL 16 on `127.0.0.1:5432`. The web app and API run on the host. The current application does not require pgvector.

For the key-free demo use `./niro.sh demo` instead. It uses [a separate Compose file](../../niro/scripts/compose.demo.yml), a checkout-specific project, a named volume, and port `55432`. The commands below are for development only.

## Development database

Follow [developer setup](../dev-setup.md) to configure the local database and run migrations. From the repository root:

```bash
docker compose up -d postgres
docker compose ps postgres
docker compose exec postgres psql -U niro -d niro
docker compose stop postgres
```

Development data persists in the `.data/pg/` bind mount. Stopping the service or removing its container does not remove this directory. Document files are stored [separately](../architecture/storage.md).

Use a [disposable database](../testing.md#postgresql-integration-tests) for integration tests rather than resetting your development or demo database.
