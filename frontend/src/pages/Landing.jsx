import { Navigate } from "react-router-dom";
import { Benefits } from "../components/landing/Benefits";
import { CTABand } from "../components/landing/CTABand";
import { DiffSpotlight } from "../components/landing/DiffSpotlight";
import { FAQ } from "../components/landing/FAQ";
import { Footer } from "../components/landing/Footer";
import { Hero } from "../components/landing/Hero";
import { HowItWorks } from "../components/landing/HowItWorks";
import { Navbar } from "../components/landing/Navbar";
import { ProblemSolution } from "../components/landing/ProblemSolution";
import { RiskReversal } from "../components/landing/RiskReversal";
import { SocialProof } from "../components/landing/SocialProof";
import { TaglineReveal } from "../components/landing/TaglineReveal";
import "../components/landing/fonts";
import "../components/landing/landing.css";
import { useAuth } from "../hooks/useAuth";

export function Landing() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="lv2-page">
      <a href="#main-content" className="lv2-skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TaglineReveal />
        <ProblemSolution />
        <Benefits />
        <HowItWorks />
        <DiffSpotlight />
        <SocialProof />
        <FAQ />
        <RiskReversal />
        <CTABand />
      </main>
      <Footer />
    </div>
  );
}
