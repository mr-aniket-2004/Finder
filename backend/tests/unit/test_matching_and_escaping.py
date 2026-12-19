"""Unit tests for deterministic skill extraction, rule scoring, and compiler escaping."""

from fastapi.testclient import TestClient

from app.api.schemas import CandidateProfileInput, JobIntakeRequest
from app.main import app
from app.services.compiler.escaper import escape_for_engine
from app.services.intake.parser import parse_job_intake
from app.services.matching.scorer import evaluate_match
from app.services.matching.taxonomy import get_taxonomy


def test_taxonomy_aliases_and_word_boundaries() -> None:
    taxonomy = get_taxonomy()
    extracted = taxonomy.extract_from_text(
        "Looking for Python 3, FastAPI, Postgres, DRF, and RabitMQ. Avoid NoSQL-only tools."
    )
    assert "python" in extracted
    assert "fastapi" in extracted
    assert "postgresql" in extracted
    assert "drf" in extracted
    assert "rabbitmq" in extracted
    assert "nosql" in extracted


def test_job_intake_splits_required_and_preferred_skills() -> None:
    req = JobIntakeRequest(
        title="Junior Python Developer",
        company="Acme Labs",
        location="Bengaluru",
        work_mode="hybrid",
        raw_description=(
            "Required: Python, FastAPI, PostgreSQL, 0-1 years experience. "
            "Nice to have: Docker, Redis."
        ),
    )
    normalized = parse_job_intake(req)
    assert normalized.required_skills == ["fastapi", "postgresql", "python"]
    assert normalized.preferred_skills == ["docker", "redis"]
    assert normalized.experience_level == "fresher / 0-1 yrs"
    assert len(normalized.content_hash) == 64


def test_rule_scorer_computes_breakdown_and_gaps() -> None:
    req = JobIntakeRequest(
        title="Backend Intern",
        company="Startup",
        location="Remote",
        work_mode="remote",
        raw_description="Must know Python, FastAPI, PostgreSQL. Nice to have: Docker.",
    )
    normalized = parse_job_intake(req)
    candidate = CandidateProfileInput(
        verified_skills=["Python", "Postgres"],
        years_of_experience=0.0,
        preferred_locations=["India", "Remote"],
    )
    result = evaluate_match(normalized, candidate)
    assert result.matched_skills == ["postgresql", "python"]
    assert result.missing_skills == ["fastapi", "docker"]
    assert 0.0 <= result.score <= 100.0
    assert result.breakdown.location_and_work_mode == 100.0


def test_compiler_escaper_protects_latex_and_typst() -> None:
    raw = "Built APIs for 100% uptime & #1 speed $cost"
    escaped_latex = escape_for_engine(raw, engine="tectonic")
    escaped_typst = escape_for_engine(raw, engine="typst")
    assert r"\%" in escaped_latex and r"\&" in escaped_latex and r"\#" in escaped_latex
    assert r"\#" in escaped_typst and r"\$" in escaped_typst


def test_health_and_evaluate_endpoints() -> None:
    client = TestClient(app)
    health = client.get("/api/v1/health")
    assert health.status_code == 200
    assert health.json()["status"] == "ok"

    resp = client.post(
        "/api/v1/matches/evaluate",
        json={
            "job": {
                "title": "Python Backend Engineer",
                "company": "FinTech Co",
                "location": "Pune, India",
                "work_mode": "hybrid",
                "raw_description": "Seeking Python, FastAPI, PostgreSQL engineer. Good to have: Redis.",
            },
            "candidate": {
                "verified_skills": ["Python", "FastAPI", "Postgres"],
                "years_of_experience": 0.5,
                "preferred_locations": ["India"],
            },
        },
    )
    assert resp.status_code == 200
    body = resp.json()
    assert body["score"] > 80.0
    assert body["missing_skills"] == ["redis"]
