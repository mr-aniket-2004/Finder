import { Navigate } from "react-router-dom";
import { CTABand } from "../components/landing/CTABand";
import { DiffSpotlight } from "../components/landing/DiffSpotlight";
import { FeatureCard } from "../components/landing/FeatureCard";
import { Footer } from "../components/landing/Footer";
import { Hero } from "../components/landing/Hero";
import { HowItWorks } from "../components/landing/HowItWorks";
import { Navbar } from "../components/landing/Navbar";
import { useAuth } from "../hooks/useAuth";

const FEATURES = [
  {
    tag: "Hybrid Scoring",
    title: "Transparent 0-100 match score",
    description:
      "Combines deterministic Python-backend skill extraction, rule-based coverage, and clear reasoning instead of a black-box number.",
  },
  {
    tag: "Fact Bank",
    title: "Zero hallucinated resume claims",
    description:
      "Tailoring can only select, reorder, and rephrase your verified facts. Missing skills go into your learning gap list.",
  },
  {
    tag: "Pipeline Tracker",
    title: "Track every application & PDF",
    description:
      "Link each job posting, match report, and compiled ATS-friendly resume version from Saved through Offer.",
  },
];

export function Landing() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="landing-page">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <section id="features" className="landing-section">
          <div className="landing-container">
            <h2 className="landing-section-heading">Built for honest, measurable job matching</h2>
            <div className="landing-three-grid">
              {FEATURES.map((feature) => (
                <FeatureCard key={feature.title} {...feature} />
              ))}
            </div>
          </div>
        </section>
        <DiffSpotlight />
        <CTABand />
      </main>
      <Footer />
    </div>
  );
}
