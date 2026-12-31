import secrets
from datetime import date

import pymupdf
import pytest
from pydantic import ValidationError

from backend.ai.azure import _data_uris_for
from backend.ai.demo import QUESTION, REPORTS, DemoProvider
from backend.ai.policy import AIPolicyViolation, assert_compliant
from backend.ai.provider import DocumentReadError, get_provider
from backend.api.routers.analyses import _normalize_metric_key
from backend.api.routers.profile import _compute_insight
from backend.config import Settings
from backend.db.models import HealthMetric


@pytest.mark.parametrize("environment", ["prod", "production", "staging"])
def test_demo_is_local_only(environment):
    with pytest.raises(ValidationError, match="restricted"):
        Settings(app_env=environment, ai_provider="demo", _env_file=None)


def test_credentials_required_for_azure_only():
    with pytest.raises(ValidationError, match="AZURE_OPENAI_KEY"):
        Settings(ai_provider="azure", azure_openai_key="", _env_file=None)
    assert isinstance(get_provider(), DemoProvider)


def test_azure_uses_explicit_resource_and_deployment():
    values = {
        "ai_provider": "azure",
        "azure_openai_key": secrets.token_hex(16),
        "azure_openai_endpoint": "",
        "azure_openai_deployment": "",
    }
    with pytest.raises(ValidationError, match="AZURE_OPENAI_ENDPOINT"):
        Settings(_env_file=None, **values)
    values["azure_openai_endpoint"] = "https://example.invalid/openai/v1/"
    with pytest.raises(ValidationError, match="AZURE_OPENAI_DEPLOYMENT"):
        Settings(_env_file=None, **values)
    values["azure_openai_deployment"] = "sample-vision"
    settings = Settings(_env_file=None, **values)
    assert settings.azure_openai_endpoint == "https://example.invalid/openai/v1"
    assert settings.azure_openai_deployment == "sample-vision"


@pytest.mark.parametrize(
    "field, text",
    [("explanation_bn", "ডোজ বাড়ান"), ("patient_summary_bn", "You should take medication")],
)
def test_policy(field, text):
    with pytest.raises(AIPolicyViolation):
        assert_compliant({field: text})


def test_demo_rejects_unknown_content():
    with pytest.raises(DocumentReadError):
        get_provider().analyze_document(b"not a sample", "image/png")


def test_fixture_outputs_are_stable_and_grounded():
    provider = get_provider()
    for path in REPORTS:
        result = provider.analyze_document(path.read_bytes(), "image/png")
        assert result["report_date"] in path.name
        assert result["model_name"] == "demo-fixture"
        assert result == provider.analyze_document(path.read_bytes(), "image/png")
    assert "৬.১%" in provider.chat_about_analysis(result, QUESTION)["answer_bn"]
    assert QUESTION in provider.chat_about_analysis(result, "Other question")["answer_bn"]


def test_pdf_pages_are_rasterized_and_limited():
    with pymupdf.open() as pdf:
        for _ in range(6):
            pdf.new_page(width=72, height=72)
        uris = _data_uris_for(pdf.tobytes(), "application/pdf")
    assert len(uris) == 5
    assert all(uri.startswith("data:image/png;base64,") for uri in uris)


@pytest.mark.parametrize(
    "label, key",
    [
        ("Fasting Blood Sugar (FBS)", "blood_glucose_fasting"),
        ("এইচবিএ১সি", "hba1c"),
        ("Unknown", None),
    ],
)
def test_normalization(label, key):
    assert _normalize_metric_key(None, label) == key


def test_trend_uses_report_dates():
    rows = [
        HealthMetric(measured_at=date(2026, 1, 1), value_num=10),
        HealthMetric(measured_at=date(2026, 1, 31), value_num=8),
    ]
    assert _compute_insight("hba1c", "এইচবিএ১সি", "%", rows[:1]) is None
    result = _compute_insight("hba1c", "এইচবিএ১সি", "%", rows)
    assert result.direction == "improving"
    assert result.delta_pct == -20
    assert result.slope_per_30d == -2
