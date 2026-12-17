import re

SKILLS = {
    "python": ["python"],
    "django": ["django"],
    "drf": ["django rest", "drf"],
    "fastapi": ["fastapi", "fast api"],
    "postgresql": ["postgresql", "postgres"],
    "sql": ["sql"],
    "nosql": ["nosql"],
    "rest api": ["rest api", "rest apis", "restful"],
    "json": ["json"],
    "xml": ["xml"],
    "oop": ["oop", "oops"],
    "caching": ["caching"],
    "celery": ["celery"],
    "rabbitmq": ["rabbitmq", "rabitmq"],  # this JD misspells it
    "git": ["git"],
    "bitbucket": ["bitbucket"],
    "jenkins": ["jenkins"],
    "maven": ["maven"],
}
MY_SKILLS = {"python", "django", "drf", "fastapi", "postgresql",
             "sql", "rest api", "json", "git"}

def extract(text):
    return {name for name, aliases in SKILLS.items()
            if any(re.search(rf"\b{re.escape(a)}\b", text, re.I) for a in aliases)}

jd = open("jd.txt", encoding="utf-8").read()
need = extract(jd)
score = round(100 * len(need & MY_SKILLS) / len(need)) if need else 0
print("Score:", score, "| Have:", need & MY_SKILLS, "| Missing:", need - MY_SKILLS)