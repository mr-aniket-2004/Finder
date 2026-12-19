"""Rule-based hybrid match scorer (Stages 1-2 + structured reasoning stub)."""

import re

from app.api.schemas import (
    CandidateProfileInput,
    MatchResult,
    NormalizedJob,
    ScoreBreakdown,
)
from app.services.matching.taxonomy import SkillTaxonomy, get_taxonomy


def _coverage_ratio(needed: list[str], owned: set[str]) -> float:
    """Compute percentage coverage in [0, 100]; full score when no items are specified."""
    if not needed:
        return 100.0
    hits = sum(1 for item in needed if item in owned)
    return round((hits / len(needed)) * 100.0, 2)


def _experience_fit_score(job_level: str, candidate_years: float) -> float:
    """Score experience compatibility on a 0-100 scale."""
    if job_level in ("fresher", "fresher / 0-1 yrs", "unspecified"):
        return 100.0
    match = re.search(r"(\d+)", job_level)
    if not match:
        return 80.0
    required_years = float(match.group(1))
    if candidate_years >= required_years:
        return 100.0
    gap = required_years - candidate_years
    return max(20.0, round(100.0 - gap * 25.0, 2))


def _location_fit_score(job_location: str, work_mode: str, preferred: list[str]) -> float:
    """Score location & work-mode alignment on a 0-100 scale."""
    if work_mode == "remote":
        return 100.0
    loc_lower = job_location.lower()
    if any(pref.lower() in loc_lower for pref in preferred):
        return 100.0
    return 65.0


def evaluate_match(
    job: NormalizedJob,
    candidate: CandidateProfileInput,
    taxonomy: SkillTaxonomy | None = None,
) -> MatchResult:
    """Evaluate a normalized job against verified candidate skills using deterministic rules."""
    active_taxonomy = taxonomy or get_taxonomy()
    owned_skills = set(active_taxonomy.normalize_list(candidate.verified_skills))

    required_score = _coverage_ratio(job.required_skills, owned_skills)
    preferred_score = _coverage_ratio(job.preferred_skills, owned_skills)
    experience_score = _experience_fit_score(job.experience_level, candidate.years_of_experience)
    location_score = _location_fit_score(
        job.location, job.work_mode, candidate.preferred_locations
    )

    final_score = round(
        0.55 * required_score
        + 0.15 * preferred_score
        + 0.20 * experience_score
        + 0.10 * location_score,
        2,
    )

    all_job_skills = job.required_skills + job.preferred_skills
    matched = [s for s in all_job_skills if s in owned_skills]
    missing = [s for s in all_job_skills if s not in owned_skills]

    reasoning: list[str] = []
    if matched:
        reasoning.append(f"Matched verified skills: {', '.join(matched)}.")
    if missing:
        reasoning.append(f"Missing skills to add to learning gap list: {', '.join(missing)}.")
    if not all_job_skills:
        reasoning.append("No taxonomy skills detected in the pasted description.")

    return MatchResult(
        normalized_job=job,
        score=final_score,
        breakdown=ScoreBreakdown(
            required_skills=required_score,
            preferred_skills=preferred_score,
            experience_level=experience_score,
            location_and_work_mode=location_score,
        ),
        matched_skills=matched,
        missing_skills=missing,
        reasoning=reasoning,
        model_version="rule-v1",
    )
