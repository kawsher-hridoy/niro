"""Build one fictional patient history through the real application handlers."""

import uuid
from datetime import UTC, datetime

from sqlalchemy import select
from sqlalchemy.orm import Session

from backend.ai.demo import QUESTION, REPORTS
from backend.api.routers import analyses, chat, doctor, verifications
from backend.config import get_settings
from backend.db.models import (
    Analysis,
    Conversation,
    Document,
    PatientProfile,
    User,
    VerificationRequest,
)
from backend.db.session import SessionLocal
from backend.seeds import doctors
from backend.services import audit, storage

PATIENT = "+88017000DEMO01"
DOCTOR = "+88017000DOCTR1"


def seed(db: Session) -> None:
    settings = get_settings()
    if settings.ai_provider != "demo" or db.get_bind().engine.url.database not in {
        "niro_demo",
        "niro_test",
    }:
        raise RuntimeError("Demo seed requires a dedicated demo or test database")
    patient = db.scalar(select(User).filter_by(phone=PATIENT))
    if not patient:
        patient = User(
            role="patient",
            phone=PATIENT,
            full_name="রহিমা বেগম",
            language="bn",
            phone_verified_at=datetime.now(UTC),
        )
        db.add(patient)
        db.flush()
        db.add(PatientProfile(user_id=patient.id))
        db.commit()

    for path in REPORTS:
        doc = db.scalar(select(Document).filter_by(patient_id=patient.id, original_name=path.name))
        if doc is None:
            data = path.read_bytes()
            doc_id = uuid.uuid4()
            storage_key, digest = storage.write_blob(
                patient_id=patient.id, document_id=doc_id, data=data, mime="image/png"
            )
            doc = Document(
                id=doc_id,
                patient_id=patient.id,
                kind="lab_report",
                original_name=path.name,
                storage_key=storage_key,
                mime_type="image/png",
                sha256=digest,
                size_bytes=len(data),
                source="patient_upload",
            )
            db.add(doc)
            db.flush()
            audit.record(
                db,
                "document.upload",
                actor_id=patient.id,
                actor_role="patient",
                patient_id=patient.id,
                document_id=doc.id,
                detail={"demo": True},
            )
        analysis_id = db.scalar(select(Analysis.id).filter_by(document_id=doc.id))
        if not analysis_id:
            result = analyses.analyze(analyses.AnalyzeIn(document_id=doc.id), db, patient)
            analysis_id = uuid.UUID(result.id)

    if not db.scalar(select(Conversation.id).filter_by(analysis_id=analysis_id)):
        chat.post_message(analysis_id, chat.MessageIn(content_bn=QUESTION), db, patient)

    clinician = db.scalar(select(User).filter_by(phone=DOCTOR))
    if clinician is None:
        raise RuntimeError("Seed the demo doctors first")
    # Never renew an expired or revoked grant on restart.
    request = db.scalar(
        select(VerificationRequest).filter_by(patient_id=patient.id, doctor_id=clinician.id)
    )
    if request is None:
        case = verifications.create(
            verifications.CreateIn(doctor_id=clinician.id, document_id=doc.id), db, patient
        )
        request_id = uuid.UUID(case.id)
        verifications.pay(request_id, verifications.PayIn(), db, patient)
        doctor.get_case(request_id, db, clinician)


def run() -> None:
    with SessionLocal() as db:
        if get_settings().ai_provider != "demo" or db.get_bind().engine.url.database != "niro_demo":
            raise RuntimeError("Run ./niro.sh demo to initialize the sample tour")
        doctors.run()
        seed(db)


if __name__ == "__main__":
    run()
