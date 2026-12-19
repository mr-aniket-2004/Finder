"""Pydantic request and response schemas for Finder v2 API."""

from typing import Literal

from pydantic import BaseModel, Field

WorkMode = Literal["remote", "hybrid", "onsite", "unspecified"]
ApplicationStage = Literal[
    "saved",
    "resume_generated",
    "applied",
    "screening",
    "interview_rounds",
    "offer",
    "rejected",
    "withdrawn",
]


class HealthResponse(BaseModel):
    """Health check response."""

    status: str
    service: str
    version: str
    pdf_engine: str


class JobIntakeRequest(BaseModel):
    """Payload for parsing a pasted job description or URL."""

    title: str = Field(default="", max_length=200)
    company: str = Field(default="", max_length=200)
    location: str = Field(default="", max_length=120)
    work_mode: WorkMode = "unspecified"
    source_url: str | None = Field(default=None, max_length=1000)
    raw_description: str = Field(min_length=20, max_length=30000)


class NormalizedJob(BaseModel):
    """Normalized job representation aligned with the `jobs` table."""

    title: str
    company: str
    location: str
    work_mode: WorkMode
    experience_level: str
    required_skills: list[str]
    preferred_skills: list[str]
    full_description: str
    source_url: str | None = None
    content_hash: str


class CandidateProfileInput(BaseModel):
    """Candidate skills and experience summary for matching."""

    verified_skills: list[str] = Field(default_factory=list)
    years_of_experience: float = Field(default=0.0, ge=0.0, le=50.0)
    preferred_locations: list[str] = Field(default_factory=lambda: ["India", "Remote"])


class MatchEvaluateRequest(BaseModel):
    """Request to score a job description against verified candidate skills."""

    job: JobIntakeRequest
    candidate: CandidateProfileInput


class ScoreBreakdown(BaseModel):
    """Per-category scoring breakdown (0-100 scale per component)."""

    required_skills: float
    preferred_skills: float
    experience_level: float
    location_and_work_mode: float


class MatchResult(BaseModel):
    """Hybrid match evaluation result."""

    normalized_job: NormalizedJob
    score: float = Field(ge=0.0, le=100.0)
    breakdown: ScoreBreakdown
    matched_skills: list[str]
    missing_skills: list[str]
    reasoning: list[str]
    model_version: str


class TaxonomyEntry(BaseModel):
    """Canonical skill entry in the taxonomy."""

    canonical: str
    category: str
    aliases: list[str]
