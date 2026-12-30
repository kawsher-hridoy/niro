"""Exercise the sample tour against a migrated, isolated PostgreSQL database."""

from datetime import UTC, datetime, timedelta

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from backend.ai.demo import REPORTS
from backend.config import get_settings
from backend.db.models import (
    Analysis,
    AuditLog,
    Consent,
    DocsConfig,
    DocsSection,
    DocsTeamMember,
    Document,
    VerificationRequest,
)
from backend.db.session import engine, get_db
from backend.main import app
from backend.seeds import demo, doctors
from backend.seeds.docs_content import SECTIONS, seed_docs_content
from backend.services import consent

pytestmark = pytest.mark.skipif(
    engine.url.database != "niro_test", reason="requires niro_test database"
)


@pytest.fixture
def tour(tmp_path, monkeypatch):
    # Route commits release savepoints. The outer rollback keeps this test repeatable.
    monkeypatch.setattr(get_settings(), "storage_local_path", str(tmp_path))
    with engine.connect() as connection:
        tx = connection.begin()
        with Session(
            bind=connection, join_transaction_mode="create_savepoint", expire_on_commit=False
        ) as db:

            def session():
                yield db

            app.dependency_overrides[get_db] = session
            try:
                # The seed helper opens and closes its own session.
                monkeypatch.setattr(
                    doctors,
                    "SessionLocal",
                    lambda: Session(bind=connection, join_transaction_mode="create_savepoint"),
                )
                doctors.run()
                demo.seed(db)
                with TestClient(app) as client:
                    yield db, client
            finally:
                app.dependency_overrides.clear()
        tx.rollback()


def test_sample_tour(tour):
    db, client = tour
    demo.seed(db)
    assert client.get("/api/v1/health").json()["ok"]
    assert db.scalar(select(func.count()).select_from(Analysis)) == 10
    assert db.scalar(select(func.count()).select_from(VerificationRequest)) == 1
    events = db.scalars(select(AuditLog).where(AuditLog.model_name == "demo-fixture")).all()
    assert len(events) == 12
    assert {e.event for e in events} == {
        "ai.analyze.document",
        "ai.analyze.history_aware",
        "ai.chat.message",
        "ai.case_summary",
    }
    assert all(len(e.output_sha256) == 64 and len(e.prompt_sha256) == 64 for e in events)
    assert client.post("/api/v1/auth/login/otp/request", json={"phone": demo.PATIENT}).is_success
    login = client.post(
        "/api/v1/auth/login/otp/verify", json={"phone": demo.PATIENT, "code": "123456"}
    )
    client.headers.update({"Authorization": f"Bearer {login.json()['access']}"})
    history = client.get("/api/v1/me/metrics/hba1c").json()
    assert len(history["points"]) == 10
    assert history["insight"]["last_value"] == 6.1
    assert client.get("/api/v1/me/access-log").json()[0]["screen"] == "case_summary"

    def upload(data):
        return client.post(
            "/api/v1/documents",
            data={"kind": "lab_report"},
            files={"file": ("example.png", data, "image/png")},
        )

    assert upload(b"unknown").status_code == 422
    assert db.scalar(select(func.count()).select_from(Document)) == 10
    uploaded = upload(REPORTS[0].read_bytes())
    assert uploaded.status_code == 201
    assert (
        client.post("/api/v1/analyses", json={"document_id": uploaded.json()["id"]}).json()[
            "report_date"
        ]
        == "2025-03-04"
    )


@pytest.mark.parametrize("reason", ["revoked", "expired"])
def test_access_ends_and_restart_does_not_renew(tour, reason):
    db, _ = tour
    grant = db.scalars(select(Consent)).one()
    ids = {"patient_id": grant.patient_id, "doctor_id": grant.doctor_id, "context": "async_review"}
    assert consent.require(db, **ids).id == grant.id
    if reason == "expired":
        grant.expires_at = datetime.now(UTC) - timedelta(minutes=1)
    else:
        grant.revoked_at = datetime.now(UTC)
    db.commit()
    demo.seed(db)
    with pytest.raises(consent.PermissionDenied):
        consent.require(db, **ids)


def test_optional_guide_preserves_admin_content_and_publication_settings(tour):
    db, client = tour
    config = db.get(DocsConfig, 1)
    before = (config.is_public, config.start_datetime, config.end_datetime)
    assert not config.is_public
    assert seed_docs_content(db) == len(SECTIONS)
    first = db.scalar(select(DocsSection).order_by(DocsSection.order))
    first.title = "স্থানীয় পরিচিতি"
    db.flush()
    assert seed_docs_content(db) == 0
    db.refresh(config)
    assert (config.is_public, config.start_datetime, config.end_datetime) == before
    assert db.scalar(select(func.count()).select_from(DocsTeamMember)) == 0
    assert client.get("/api/v1/docs/sections").status_code == 403

    # This isolated test transaction is rolled back after the request checks.
    config.is_public = True
    config.start_datetime = config.end_datetime = None
    db.flush()
    sections = client.get("/api/v1/docs/sections").json()
    assert len(sections) == len(SECTIONS)
    assert sections[0]["title"] == "স্থানীয় পরিচিতি"
    assert client.get("/api/v1/docs/team").json() == []
    stack = client.get("/api/v1/docs/tech-stack").json()
    technologies = {item["name"] for group in stack for item in group["items"]}
    assert {"DemoProvider", "PostgreSQL", "স্থানীয় ডিস্ক"} <= technologies
    assert "Azure VM" not in technologies
    features = client.get("/api/v1/docs/features").json()
    assert any(feature["status"] == "beta" and feature["count"] == 1 for feature in features)
