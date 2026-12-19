export const INITIAL_FACTS = [
  {
    id: "fact-1",
    category: "personal",
    title: "Candidate Summary",
    content: "B.E. Computer Engineering fresher focused on Python backend services.",
    evidence: "Portfolio & GitHub",
    verified: true,
  },
  {
    id: "fact-2",
    category: "education",
    title: "B.E. Computer Engineering",
    content: "Graduating 2026 · CGPA 8.4/10",
    evidence: "University Transcript",
    verified: true,
  },
  {
    id: "fact-3",
    category: "skill",
    title: "Python",
    content: "Python 3.10+, async I/O, OOP, pytest",
    evidence: "GitHub repositories",
    verified: true,
  },
  {
    id: "fact-4",
    category: "skill",
    title: "FastAPI",
    content: "Async REST APIs with Pydantic validation",
    evidence: "Finder Backend MVP",
    verified: true,
  },
  {
    id: "fact-5",
    category: "skill",
    title: "PostgreSQL",
    content: "Schema design, indexing, Supabase Row Level Security",
    evidence: "Project DB migrations",
    verified: true,
  },
  {
    id: "fact-6",
    category: "skill",
    title: "Git",
    content: "Feature branching, PR reviews, GitHub Actions CI",
    evidence: "Commit history",
    verified: true,
  },
  {
    id: "fact-7",
    category: "project",
    title: "Finder — Job Match & Safe Resume Studio",
    content: "Built hybrid deterministic + LLM scoring engine and sandboxed PDF resume compiler.",
    evidence: "github.com/aniket/finder",
    verified: true,
  },
];

export const INITIAL_JOBS = [
  {
    id: "job-101",
    title: "Junior Python Backend Developer",
    company: "Stark Inc.",
    location: "Bengaluru, India",
    workMode: "hybrid",
    score: 74,
    breakdown: {
      required_skills: 75,
      preferred_skills: 50,
      experience_level: 100,
      location_and_work_mode: 100,
    },
    matchedSkills: ["python", "django", "postgresql", "git"],
    missingSkills: ["flask", "mongodb", "mysql"],
    reasoning: [
      "Strong overlap on Python, Django, PostgreSQL, and Git.",
      "Missing Flask, MongoDB, and MySQL should be added to your learning gap list rather than inserted into the resume.",
    ],
    sourceUrl: "https://boards.greenhouse.io/example/101",
    analyzedAt: "2026-12-19",
  },
];

export const INITIAL_DIFFS = [
  {
    id: "diff-1",
    section: "Summary",
    original: "Computer engineering fresher interested in software development.",
    tailored: "Python backend fresher experienced with FastAPI, PostgreSQL, and REST API design.",
    sourceFactId: "fact-1",
    inFactBank: true,
    status: "pending",
  },
  {
    id: "diff-2",
    section: "Projects — Finder",
    original: "Built a job matching web application using React and Python.",
    tailored: "Engineered a deterministic skill-extraction and FastAPI + PostgreSQL matching pipeline.",
    sourceFactId: "fact-7",
    inFactBank: true,
    status: "pending",
  },
];

export const INITIAL_APPLICATIONS = [
  {
    id: "app-1",
    jobId: "job-101",
    company: "Stark Inc.",
    role: "Junior Python Backend Developer",
    score: 74,
    stage: "Saved",
    date: "2026-12-19",
    resumeVersion: "v1-stark",
    followUpDate: "2026-12-26",
    notes: "Review Flask basics before technical screen.",
  },
];
