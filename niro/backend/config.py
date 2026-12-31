"""Niro backend configuration. Loaded from .env via pydantic-settings.

All env vars are documented in docs/env-vars.md. Never read os.environ directly
elsewhere in the codebase — go through this Settings object instead.
"""

from functools import lru_cache
from pathlib import Path

from pydantic import Field, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

REPO_ROOT = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=str(REPO_ROOT / ".env"),
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
        hide_input_in_errors=True,
    )

    # App
    app_env: str = "dev"
    app_secret: str = Field(min_length=32)

    # AI provider
    ai_provider: str = "azure"
    azure_openai_endpoint: str = ""
    azure_openai_deployment: str = ""
    azure_openai_key: str = Field(default="", repr=False)

    # DB
    database_url: str = "postgresql+psycopg://niro:niro@localhost:5432/niro"

    # Storage
    storage_backend: str = "local"
    storage_local_path: str = str(REPO_ROOT / ".data" / "blobs")

    # Audit
    audit_retention_days: int = 365

    @model_validator(mode="after")
    def validate_provider(self) -> "Settings":
        self.ai_provider = self.ai_provider.strip().lower()
        if self.ai_provider == "demo":
            if self.app_env not in {"dev", "test"}:
                raise ValueError("The demo provider is restricted to dev and test")
        elif self.ai_provider == "azure":
            self.azure_openai_key = self.azure_openai_key.strip()
            self.azure_openai_endpoint = self.azure_openai_endpoint.strip().rstrip("/")
            self.azure_openai_deployment = self.azure_openai_deployment.strip()
            if len(self.azure_openai_key) < 10 or self.azure_openai_key == "replace-me":
                raise ValueError("Set AZURE_OPENAI_KEY for live analysis")
            if not self.azure_openai_endpoint or "your-resource" in self.azure_openai_endpoint:
                raise ValueError("Set AZURE_OPENAI_ENDPOINT for live analysis")
            if self.azure_openai_deployment in ("", "your-vision-deployment"):
                raise ValueError("Set AZURE_OPENAI_DEPLOYMENT for live analysis")
        else:
            raise ValueError("AI_PROVIDER must be azure or demo")
        return self


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()
