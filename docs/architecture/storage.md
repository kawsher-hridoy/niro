# Document storage

[PostgreSQL](data-model.md) stores the document metadata. The [storage service](../../niro/backend/services/storage.py) writes the original bytes to local disk, not to the database or a cloud bucket.

| Environment | Database | Original documents |
|---|---|---|
| Local tour | `niro_demo` in a dedicated Docker volume | `.niro-demo/blobs/` |
| Development | `niro` in the `./.data/pg/` bind mount | `STORAGE_LOCAL_PATH`, default `.data/blobs/` at the repository root |
| Integration tests | Disposable `niro_test` database | Temporary directory per test |

## File lifecycle

1. The [document routes](../../niro/backend/api/routers/documents.py) check upload type and size. The tour also checks the file against the bundled synthetic reports.
2. `write_blob()` stores the original at `<patient_id>/<document_id>.<ext>` under the storage root. It returns the relative key and SHA-256 digest. The hash identifies content; it does not encrypt it.
3. `GET /documents/{document_id}` returns metadata. `GET /documents/{document_id}/download` returns the file through the authenticated API. The doctor workflow requires consent and records access. The [web client](../../niro/frontend/src/lib/api.ts) downloads the response as a blob rather than using a public file URL.
4. Deleting an individual document attempts to remove its local file and deletes its database record. This is not a verified retention or account-wide erasure process.

The prototype does not provide application-level encryption at rest, managed object storage, or automatic backups. Use only synthetic records. See [configuration](../env-vars.md), [demo lifecycle](../demo/local-tour.md#ports-and-cleanup), and [deployment requirements](../mocks.md).
