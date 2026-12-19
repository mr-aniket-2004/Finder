"""Application configuration loaded from environment variables."""

from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Typed environment settings for the Finder backend."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_name: str = "Finder API"
    app_version: str = "0.1.0"
    app_env: str = "development"
    log_level: str = "INFO"
    frontend_origin: str = "http://localhost:5173"

    supabase_url: str = ""
    supabase_anon_key: str = ""
    supabase_service_role_key: str = ""
    supabase_pdf_bucket: str = "resumes-private"

    gemini_api_key: str = ""
    groq_api_key: str = ""
    primary_llm_provider: str = "gemini"
    fallback_llm_provider: str = "groq"
    embedding_model: str = ""

    pdf_engine: str = "typst"
    compile_timeout_seconds: int = 15

    base_dir: Path = Path(__file__).resolve().parents[2]


@lru_cache
def get_settings() -> Settings:
    """Return cached settings instance."""
    return Settings()
