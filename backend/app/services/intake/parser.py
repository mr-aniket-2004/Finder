"""Job description normalization, hashing, and deterministic field extraction."""

import hashlib
import re

from app.api.schemas import JobIntakeRequest, NormalizedJob
from app.services.matching.taxonomy import SkillTaxonomy, get_taxonomy

_PREFERRED_MARKER = re.compile(
    r"(?:nice to have|good to have|preferred|bonus|plus)\s*:?",
    re.IGNORECASE,
)
_EXPERIENCE_PATTERN = re.compile(r"(\d+)\s*(?:\+|-\s*\d+)?\s*(?:years?|yrs?)", re.IGNORECASE)


def compute_content_hash(company: str, title: str, description: str) -> str:
    """Compute a deterministic SHA-256 hash for job deduplication and caching."""
    normalized = "|".join(
        part.strip().lower() for part in (company, title, " ".join(description.split()))
    )
    return hashlib.sha256(normalized.encode("utf-8")).hexdigest()


def infer_experience_level(description: str) -> str:
    """Infer coarse experience level from job description text."""
    match = _EXPERIENCE_PATTERN.search(description)
    if not match:
        if re.search(r"\b(fresher|intern|entry[\s-]level|junior)\b", description, re.IGNORECASE):
            return "fresher"
        return "unspecified"
    years = int(match.group(1))
    if years <= 1:
        return "fresher / 0-1 yrs"
    if years <= 3:
        return f"early-career ({years}+ yrs)"
    return f"experienced ({years}+ yrs)"


def parse_job_intake(
    payload: JobIntakeRequest,
    taxonomy: SkillTaxonomy | None = None,
) -> NormalizedJob:
    """Normalize a pasted job description into the canonical job schema."""
    active_taxonomy = taxonomy or get_taxonomy()
    cleaned_description = " ".join(payload.raw_description.split())

    split_match = _PREFERRED_MARKER.search(payload.raw_description)
    if split_match:
        required_text = payload.raw_description[: split_match.start()]
        preferred_text = payload.raw_description[split_match.start() :]
        required_skills = active_taxonomy.extract_from_text(required_text)
        preferred_skills = [
            skill
            for skill in active_taxonomy.extract_from_text(preferred_text)
            if skill not in required_skills
        ]
    else:
        required_skills = active_taxonomy.extract_from_text(payload.raw_description)
        preferred_skills = []

    title = payload.title.strip() or "Python Backend Developer"
    company = payload.company.strip() or "Unspecified Company"
    location = payload.location.strip() or "India"

    return NormalizedJob(
        title=title,
        company=company,
        location=location,
        work_mode=payload.work_mode,
        experience_level=infer_experience_level(payload.raw_description),
        required_skills=required_skills,
        preferred_skills=preferred_skills,
        full_description=cleaned_description,
        source_url=payload.source_url,
        content_hash=compute_content_hash(company, title, cleaned_description),
    )
