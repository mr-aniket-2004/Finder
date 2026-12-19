import { createContext, createElement, useContext, useState } from "react";
import { evaluateJobMatch } from "../services/api";
import {
  INITIAL_APPLICATIONS,
  INITIAL_DIFFS,
  INITIAL_FACTS,
  INITIAL_JOBS,
} from "../services/mock/mockData";

const JobContext = createContext(null);

function computeLocalFallbackMatch(jobInput, verifiedSkills) {
  const lowerDesc = jobInput.raw_description.toLowerCase();
  const catalog = [
    "python",
    "fastapi",
    "django",
    "flask",
    "postgresql",
    "mysql",
    "mongodb",
    "redis",
    "docker",
    "git",
    "pytest",
  ];
  const detected = catalog.filter((s) => lowerDesc.includes(s));
  const owned = new Set(verifiedSkills.map((s) => s.toLowerCase()));
  const matched = detected.filter((s) => owned.has(s));
  const missing = detected.filter((s) => !owned.has(s));
  const score = detected.length ? Math.round((matched.length / detected.length) * 100) : 70;

  return {
    normalized_job: {
      title: jobInput.title || "Python Backend Developer",
      company: jobInput.company || "Target Company",
      location: jobInput.location || "India",
      work_mode: jobInput.work_mode || "hybrid",
      experience_level: "fresher / 0-1 yrs",
    },
    score,
    breakdown: {
      required_skills: score,
      preferred_skills: 60,
      experience_level: 100,
      location_and_work_mode: 100,
    },
    matched_skills: matched,
    missing_skills: missing,
    reasoning: [
      "Evaluated using frontend fallback scorer (start FastAPI on :8000 for live backend scoring).",
    ],
    model_version: "local-mock",
  };
}

export function JobProvider({ children }) {
  const [facts, setFacts] = useState(INITIAL_FACTS);
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [diffs, setDiffs] = useState(INITIAL_DIFFS);
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [toast, setToast] = useState(null);

  const notify = (message, tone = "info") => {
    setToast({ id: Date.now(), message, tone });
    setTimeout(() => setToast(null), 3500);
  };

  const addFact = (fact) => {
    setFacts((prev) => [{ ...fact, id: `fact-${Date.now()}` }, ...prev]);
    notify("Added verified fact item.", "success");
  };

  const updateFact = (id, updates) => {
    setFacts((prev) => prev.map((item) => (item.id === id ? { ...item, ...updates } : item)));
    notify("Updated fact item.", "success");
  };

  const deleteFact = (id) => {
    setFacts((prev) => prev.filter((item) => item.id !== id));
    notify("Removed fact item.", "neutral");
  };

  const analyzeJob = async (jobInput) => {
    const verifiedSkills = facts
      .filter((f) => f.verified && f.category === "skill")
      .map((f) => f.title);

    let result;
    try {
      result = await evaluateJobMatch(jobInput, {
        verified_skills: verifiedSkills,
        years_of_experience: 0.5,
        preferred_locations: ["India", "Remote"],
      });
    } catch {
      result = computeLocalFallbackMatch(jobInput, verifiedSkills);
    }

    const newJob = {
      id: `job-${Date.now()}`,
      title: result.normalized_job.title,
      company: result.normalized_job.company,
      location: result.normalized_job.location,
      workMode: result.normalized_job.work_mode,
      score: result.score,
      breakdown: result.breakdown,
      matchedSkills: result.matched_skills,
      missingSkills: result.missing_skills,
      reasoning: result.reasoning,
      sourceUrl: jobInput.source_url || "",
      analyzedAt: new Date().toISOString().slice(0, 10),
    };
    setJobs((prev) => [newJob, ...prev]);
    return newJob;
  };

  const setDiffStatus = (diffId, status) => {
    setDiffs((prev) => prev.map((d) => (d.id === diffId ? { ...d, status } : d)));
  };

  const saveApplication = (job, stage = "Saved") => {
    setApplications((prev) => {
      const exists = prev.find((a) => a.jobId === job.id);
      if (exists) {
        return prev.map((a) => (a.jobId === job.id ? { ...a, stage } : a));
      }
      return [
        {
          id: `app-${Date.now()}`,
          jobId: job.id,
          company: job.company,
          role: job.title,
          score: job.score,
          stage,
          date: new Date().toISOString().slice(0, 10),
          resumeVersion: `v1-${job.company.toLowerCase().replace(/\s+/g, "-")}`,
          followUpDate: "",
          notes: "",
        },
        ...prev,
      ];
    });
    notify(`Application marked as ${stage}.`, "success");
  };

  const updateApplication = (appId, updates) => {
    setApplications((prev) => prev.map((a) => (a.id === appId ? { ...a, ...updates } : a)));
  };

  return createElement(
    JobContext.Provider,
    {
      value: {
        facts,
        jobs,
        diffs,
        applications,
        toast,
        addFact,
        updateFact,
        deleteFact,
        analyzeJob,
        setDiffStatus,
        saveApplication,
        updateApplication,
        notify,
      },
    },
    children,
  );
}

export function useJob() {
  const ctx = useContext(JobContext);
  if (!ctx) {
    throw new Error("useJob must be used inside JobProvider");
  }
  return ctx;
}
