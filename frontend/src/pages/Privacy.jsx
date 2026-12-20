import { Link } from "react-router-dom";
import { Footer } from "../components/landing/Footer";
import { Navbar } from "../components/landing/Navbar";
import "../components/landing/fonts";
import "../components/landing/landing.css";

export function Privacy() {
  return (
    <div className="lv2-page">
      <Navbar />
      <main id="main-content" className="lv2-section lv2-section-base">
        <div className="lv2-container">
          <div className="lv2-legal-box">
          <h1 className="lv2-section-heading">Privacy policy</h1>
          <p className="lv2-body-3" style={{ marginBottom: "16px" }}>
            Your profile, verified fact bank, match reports and tailored resumes are stored in your
            account and isolated by row level security so other users cannot read them.
          </p>
          <p className="lv2-body-3" style={{ marginBottom: "24px" }}>
            Resume text and personal details are never printed to application logs. Compiled PDFs
            are stored in a private bucket accessible only to your signed in session.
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
