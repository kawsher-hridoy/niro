"""Run fixture tests without a service. Only integration tests need PostgreSQL."""

import os
import secrets

os.environ.update(
    APP_ENV="test", AI_PROVIDER="demo", APP_SECRET=secrets.token_hex(32), AZURE_OPENAI_KEY=""
)
