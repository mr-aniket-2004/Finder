import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { Footer } from "../components/landing/Footer";
import { Navbar } from "../components/landing/Navbar";
import "../components/landing/fonts";
import "../components/landing/landing.css";

export function NotFound() {
  return (
    <div className="lv2-page">
      <Navbar />
      <main id="main-content" className="lv2-section lv2-section-base">
        <div className="lv2-container lv2-cta-box">
          <p className="lv2-caption-2" style={{ marginBottom: "12px" }}>
            404
          </p>
          <h1 className="lv2-section-heading">That page could not be found.</h1>
          <p className="lv2-body-3">
            The link you followed may be outdated or removed. Return to the main page to score a
            job or build your fact bank.
          </p>
          <div className="lv2-cta-actions">
            <Link to="/" className="lv2-btn lv2-btn-md lv2-btn-primary">
              <span>Return to Finder</span>
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
