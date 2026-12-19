"""FastAPI v1 router for Finder."""

from fastapi import APIRouter

from app.api.schemas import (
    HealthResponse,
    JobIntakeRequest,
    MatchEvaluateRequest,
    MatchResult,
    NormalizedJob,
    TaxonomyEntry,
)
from app.core.config import get_settings
from app.services.intake.parser import parse_job_intake
from app.services.matching.scorer import evaluate_match
from app.services.matching.taxonomy import get_taxonomy

router = APIRouter(prefix="/api/v1", tags=["finder"])


@router.get("/health", response_model=HealthResponse)
async def health_check() -> HealthResponse:
    """Return service health and active configuration metadata."""
    settings = get_settings()
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        version=settings.app_version,
        pdf_engine=settings.pdf_engine,
    )


@router.get("/taxonomy", response_model=list[TaxonomyEntry])
async def list_taxonomy() -> list[TaxonomyEntry]:
    """Return the curated Python-backend skills taxonomy."""
    taxonomy = get_taxonomy()
    return [
        TaxonomyEntry(
            canonical=canonical,
            category=meta.get("category", "other"),
            aliases=meta.get("aliases", []),
        )
        for canonical, meta in sorted(taxonomy.entries.items())
    ]


@router.post("/jobs/parse", response_model=NormalizedJob)
async def parse_job(payload: JobIntakeRequest) -> NormalizedJob:
    """Normalize a pasted job description and extract required/preferred skills."""
    return parse_job_intake(payload)


@router.post("/matches/evaluate", response_model=MatchResult)
async def evaluate_job_match(payload: MatchEvaluateRequest) -> MatchResult:
    """Parse a job description and compute its deterministic hybrid match score."""
    normalized = parse_job_intake(payload.job)
    return evaluate_match(normalized, payload.candidate)
