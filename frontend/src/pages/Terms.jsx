import { Link } from "react-router-dom";
import { Footer } from "../components/landing/Footer";
import { Navbar } from "../components/landing/Navbar";
import "../components/landing/fonts";
import "../components/landing/landing.css";

export function Terms() {
  return (
    <div className="lv2-page">
      <Navbar />
      <main id="main-content" className="lv2-section lv2-section-base">
        <div className="lv2-container">
          <div className="lv2-legal-box">
          <h1 className="lv2-section-heading">Terms of use</h1>
          <p className="lv2-body-3" style={{ marginBottom: "16px" }}>
            Finder is currently a prototype offered free of charge for evaluating job descriptions
            and preparing resumes from verified facts you provide.
          </p>
          <p className="lv2-body-3" style={{ marginBottom: "24px" }}>
            You remain responsible for reviewing every resume diff before approval and submitting
            your own applications. Finder does not auto apply on your behalf.
          </p>
          <Link to="/" className="lv2-btn lv2-btn-md lv2-btn-outline">
            Back to home
          </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
