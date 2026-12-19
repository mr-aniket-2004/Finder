"""Curated skills taxonomy loader and deterministic skill extractor."""

import json
import re
from functools import lru_cache
from pathlib import Path

from app.core.config import get_settings


class SkillTaxonomy:
    """Extracts canonical skills from raw text using word-boundary alias matching."""

    def __init__(self, entries: dict[str, dict]) -> None:
        self.entries = entries
        self._alias_to_canonical: dict[str, str] = {}
        self._patterns: list[tuple[str, re.Pattern[str]]] = []

        for canonical, meta in entries.items():
            aliases = meta.get("aliases", [])
            for alias in {canonical.lower(), *(a.lower() for a in aliases)}:
                self._alias_to_canonical[alias] = canonical
                escaped = re.escape(alias)
                pattern = re.compile(rf"(?<!\w){escaped}(?!\w)", re.IGNORECASE)
                self._patterns.append((canonical, pattern))

    def normalize_list(self, skills: list[str]) -> list[str]:
        """Map user-provided skill strings to canonical taxonomy keys where known."""
        normalized: list[str] = []
        seen: set[str] = set()
        for raw in skills:
            key = raw.strip().lower()
            canonical = self._alias_to_canonical.get(key, key)
            if canonical and canonical not in seen:
                seen.add(canonical)
                normalized.append(canonical)
        return normalized

    def extract_from_text(self, text: str) -> list[str]:
        """Return sorted canonical skill identifiers detected in text."""
        found: set[str] = set()
        for canonical, pattern in self._patterns:
            if pattern.search(text):
                found.add(canonical)
        return sorted(found)


@lru_cache
def get_taxonomy(taxonomy_path: Path | None = None) -> SkillTaxonomy:
    """Load and cache the curated skills taxonomy JSON."""
    path = taxonomy_path or (get_settings().base_dir / "data" / "skills_taxonomy.json")
    data = json.loads(path.read_text(encoding="utf-8"))
    return SkillTaxonomy(data)
