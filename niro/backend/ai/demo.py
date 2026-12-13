"""Local fixtures for the sample tour. No inference, credentials or network access."""

import json
from functools import lru_cache
from hashlib import sha256

from scripts.gen_test_reports import DATES, flag_of, fmt, rows_for

from backend.ai.policy import assert_compliant
from backend.ai.provider import (
    AIProvider,
    CaseSummary,
    ChatReply,
    ChatTurn,
    DocKind,
    DocumentAnalysis,
    DocumentReadError,
)
from backend.config import REPO_ROOT

REPORTS = tuple(
    REPO_ROOT / "test-reports" / f"{i:02}_rahima_{date}.png" for i, date in enumerate(DATES, 1)
)
QUESTION = "এই রিপোর্টে HbA1c কত?"
UNSUPPORTED = "ডেমোতে শুধু test-reports ফোল্ডারের মূল PNG ফাইল ল্যাব রিপোর্ট হিসেবে আপলোড করা যায়।"


@lru_cache(maxsize=1)
def _report_indices() -> dict[bytes, int]:
    return {sha256(path.read_bytes()).digest(): i for i, path in enumerate(REPORTS)}


def sample_index(data: bytes) -> int | None:
    return _report_indices().get(sha256(data).digest())


def _bn(value: object) -> str:
    return str(value).translate(str.maketrans("0123456789", "০১২৩৪৫৬৭৮৯"))


def _metadata(operation: str, payload: dict) -> dict:
    # Hash the template identifier, never the visitor's question.
    return {
        "model_name": "demo-fixture",
        "model_version": "v1",
        "prompt_sha256": sha256(f"demo-v1:{operation}".encode()).hexdigest(),
        "output_sha256": sha256(json.dumps(payload, sort_keys=True).encode()).hexdigest(),
    }


class DemoProvider(AIProvider):
    def analyze_document(
        self,
        image_or_pdf_bytes: bytes,
        mime: str,
        hint_kind: DocKind | None = None,
        history: list[DocumentAnalysis] | None = None,
        user_prompt: str | None = None,
    ) -> DocumentAnalysis:
        idx = sample_index(image_or_pdf_bytes)
        if idx is None or mime != "image/png" or hint_kind not in (None, "lab_report"):
            raise DocumentReadError(UNSUPPORTED)
        vitals, panel = rows_for(idx)
        values = [
            {
                "parameter": name,
                "value": fmt(value),
                "value_num": value,
                "unit": unit,
                "reference": ref,
                "abnormal": bool(flag_of(value, low, high)),
                "ref_low": low,
                "ref_high": high,
            }
            for name, value, unit, ref, low, high in vitals + panel
        ]
        readings = {row["parameter"]: _bn(row["value"]) for row in values}
        explanation = (
            f"এই নমুনায় খালি পেটে রক্তের শর্করা {readings['Fasting Blood Sugar (FBS)']} mmol/L "
            f"এবং HbA1c {readings['HbA1c']}%। "
            f"ক্রিয়েটিনিনের মান {readings['Serum Creatinine']} mg/dL। "
            "সময়ের সঙ্গে এই মানগুলো কীভাবে বদলেছে তা ট্রেন্ডে দেখা যায়।"
        )
        if user_prompt:
            explanation += " ডেমোতে আপলোডের সময় আলাদা প্রশ্নের উত্তর দেওয়া হয় না।"
        result: DocumentAnalysis = {
            "kind": "lab_report",
            "report_type": "lab_report_other",
            "report_date": DATES[idx],
            "structured": {"values": values},
            "explanation_bn": explanation,
            "red_flags": [
                {"label_bn": f"{v['parameter']} — রিপোর্টের রেফারেন্স সীমার বাইরে", "severity": "warn"}
                for v in values
                if v["abnormal"]
            ],
            "questions_bn": [
                "আগের রিপোর্টের তুলনায় কোন পরিবর্তনটি গুরুত্বপূর্ণ?",
                "কোন মানগুলো নিয়ে আরও আলোচনা প্রয়োজন?",
            ],
            "confidence": 1.0,
            "latency_ms": 0,
        }
        assert_compliant(result)
        result.update(_metadata("analysis", result))
        return result

    def prepare_case_summary(
        self, target_analysis: DocumentAnalysis, history: list[DocumentAnalysis]
    ) -> CaseSummary:
        flags = target_analysis.get("red_flags", [])
        summary: CaseSummary = {
            "patient_summary_bn": f"নমুনা কেস · তুলনার জন্য আগের {_bn(len(history))}টি রিপোর্ট রয়েছে। "
            f"বর্তমান রিপোর্টে {_bn(len(flags))}টি মান রেফারেন্স সীমার বাইরে।",
            "current_medications": [],
            "referenced_history": [],
            "ai_concerns": [
                {"claim_id": str(i), "claim_bn": flag["label_bn"], "severity": flag["severity"]}
                for i, flag in enumerate(flags)
            ],
            "questions_for_doctor": target_analysis.get("questions_bn", []),
        }
        assert_compliant(
            {**summary, "red_flags": flags, "questions_bn": summary["questions_for_doctor"]}
        )
        summary.update(_metadata("summary", summary))
        return summary

    def chat_about_analysis(
        self,
        analysis: DocumentAnalysis,
        user_message: str,
        turns: list[ChatTurn] | None = None,
        history: list[DocumentAnalysis] | None = None,
    ) -> ChatReply:
        rows = analysis.get("structured", {}).get("values", [])
        a1c = next((row["value"] for row in rows if row.get("parameter") == "HbA1c"), None)
        if user_message.strip().casefold() == QUESTION.casefold() and a1c is not None:
            text = (
                f"এই রিপোর্টে HbA1c {_bn(a1c)}%। এই পরীক্ষা গত দুই থেকে তিন মাসের গড় রক্তশর্করা সম্পর্কে ধারণা দেয়। "
                "ফলাফলটি আপনার জন্য কী বোঝায় তা চিকিৎসকের সঙ্গে আলোচনা করতে পারেন।"
            )
        else:
            text = f"এটি একটি নমুনা কথোপকথন। ডেমোতে এই প্রশ্নটি করা যায় — {QUESTION}"
        assert_compliant({"explanation_bn": text})
        reply: ChatReply = {"answer_bn": text, "confidence": 1.0, "latency_ms": 0}
        reply.update(_metadata("chat", reply))
        return reply
