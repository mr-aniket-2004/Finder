import { Link } from "react-router-dom";
import { LegalLayout } from "../components/landing/LegalLayout";

const SECTIONS = [
  { id: "sec-1", label: "1. Prototype Service" },
  { id: "sec-2", label: "2. Accepting These Terms" },
  { id: "sec-3", label: "3. Eligibility and Account" },
  { id: "sec-4", label: "4. Your Responsibility" },
  { id: "sec-5", label: "5. AI Results" },
  { id: "sec-6", label: "6. Acceptable Use" },
  { id: "sec-7", label: "7. Your Content and Our IP" },
  { id: "sec-8", label: "8. Third-Party Services & Jobs" },
  { id: "sec-9", label: "9. Suspension and Closing" },
  { id: "sec-10", label: "10. Disclaimer and Liability" },
  { id: "sec-11", label: "11. Changes" },
  { id: "sec-12", label: "12. Law and Contact" },
];

export function Terms() {
  return (
    <LegalLayout
      pageTitle="Finder Terms of Use"
      heading="Finder Terms of Use"
      lastUpdated="22 December 2026"
      sections={SECTIONS}
    >
      <section id="sec-1" className="lv2-legal-section">
        <h2>1. Prototype Service</h2>
        <p>
          Finder is a student-built prototype run by <strong>Aniket Anil Chandiwade</strong>, based
          in Pune, India. It is currently offered free of charge to help you compare job
          descriptions with your profile and prepare tailored resumes from the facts you provide.
          Features may change, fail, or be removed at any time. If paid features or commercial tiers
          are introduced in the future, you will be given advance notice.
        </p>
      </section>

      <section id="sec-2" className="lv2-legal-section">
        <h2>2. Accepting These Terms</h2>
        <p>
          By ticking the agreement box and creating an account, you accept these Terms of Use and
          our{" "}
          <Link to="/privacy" className="lv2-legal-link">
            Privacy Policy
          </Link>
          . If you do not agree, please do not use Finder.
        </p>
      </section>

      <section id="sec-3" className="lv2-legal-section">
        <h2>3. Eligibility and Account</h2>
        <p>
          You must be <strong>18 years or older</strong> to use Finder. You agree to provide
          accurate account details, keep your password private, and notify us immediately if you
          suspect unauthorized access to your account.
        </p>
      </section>

      <section id="sec-4" className="lv2-legal-section">
        <h2>4. Your Responsibility</h2>
        <ul className="lv2-legal-list">
          <li>
            Enter only true and accurate information about your education, skills, work history, and
            projects.
          </li>
          <li>Review every AI-generated resume change before approving or using it.</li>
          <li>Submit your own job applications—Finder does not apply to jobs on your behalf.</li>
          <li>
            When pasting job URLs for Finder to scrape and analyze, ensure you are permitted to
            access and share those links.
          </li>
        </ul>
      </section>

      <section id="sec-5" className="lv2-legal-section">
        <h2>5. AI Results</h2>
        <p>
          Match scores, missing skills, and resume suggestions are automated estimates generated
          using AI and can be wrong. Finder does not guarantee interviews, job offers, or acceptance
          by any applicant tracking system (ATS).
        </p>
      </section>

      <section id="sec-6" className="lv2-legal-section">
        <h2>6. Acceptable Use</h2>
        <p>
          You agree <strong>not</strong> to:
        </p>
        <ul className="lv2-legal-list">
          <li>
            Add false qualifications, misleading information, or another person&apos;s data without
            their permission.
          </li>
          <li>Break any applicable law, upload harmful files, or attack the service.</li>
          <li>Scrape, copy, reverse-engineer, or overload Finder.</li>
          <li>Try to access another user&apos;s account, profile, or records.</li>
        </ul>
      </section>

      <section id="sec-7" className="lv2-legal-section">
        <h2>7. Your Content and Our Intellectual Property</h2>
        <ul className="lv2-legal-list">
          <li>
            <strong>Your Content:</strong> You keep ownership of your profile, uploaded information,
            and generated resumes. You grant us a limited license to store and process them solely
            to run Finder, as described in our{" "}
            <Link to="/privacy" className="lv2-legal-link">
              Privacy Policy
            </Link>
            .
          </li>
          <li>
            <strong>Our Intellectual Property:</strong> Finder&apos;s source code, design,
            interface, branding, and scoring logic remain the property of Aniket Anil Chandiwade.
            You may not copy, resell, or redistribute the app itself.
          </li>
        </ul>
      </section>

      <section id="sec-8" className="lv2-legal-section">
        <h2>8. Third-Party Services and Job Listings</h2>
        <p>
          Finder relies on third-party providers—including <strong>Supabase</strong>{" "}
          (auth/database), <strong>Google Gemini</strong> and <strong>Groq</strong> (AI
          processing), <strong>Vercel</strong> (frontend hosting), <strong>Render</strong> (backend
          hosting), and <strong>Google Analytics</strong>—to operate the service.
        </p>
        <p>
          We do not control, endorse, or verify job listings or external websites scraped from
          submitted URLs. All job descriptions remain the property of their respective employers or
          websites. Always verify that a job is genuine, and{" "}
          <strong>never pay anyone for a job</strong> because it appeared in Finder.
        </p>
      </section>

      <section id="sec-9" className="lv2-legal-section">
        <h2>9. Suspension and Closing</h2>
        <p>
          You may stop using Finder and request account deletion at any time by emailing{" "}
          <a href="mailto:aniketchandiwade2004@gmail.com" className="lv2-legal-link">
            <strong>aniketchandiwade2004@gmail.com</strong>
          </a>
          . We will delete your data from our live database <strong>within 7 days</strong>, as
          outlined in our{" "}
          <Link to="/privacy" className="lv2-legal-link">
            Privacy Policy
          </Link>
          .
        </p>
        <p>
          We may suspend or terminate accounts that violate these terms. Because Finder is a
          prototype, the service may be shut down at any time—please keep local copies of your
          resumes.
        </p>
      </section>

      <section id="sec-10" className="lv2-legal-section">
        <h2>10. Disclaimer and Liability</h2>
        <p>
          Finder is provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without warranties
          or guarantees of any kind. To the extent permitted by law, we are not liable for lost job
          opportunities, lost data, or indirect or consequential losses arising from your use of
          Finder. Nothing in these terms removes rights or liability that the law does not allow us
          to exclude.
        </p>
      </section>

      <section id="sec-11" className="lv2-legal-section">
        <h2>11. Changes</h2>
        <p>
          We may update these terms from time to time. When we do, we will update the &ldquo;Last
          updated&rdquo; date at the top and notify you of any significant changes.
        </p>
      </section>

      <section id="sec-12" className="lv2-legal-section">
        <h2>12. Law and Contact</h2>
        <p>
          Indian law applies to these terms. Subject to your legal rights, courts in{" "}
          <strong>Pune, Maharashtra, India</strong> have jurisdiction.
        </p>
        <p>
          For questions, feedback, or complaints, contact:{" "}
          <a href="mailto:aniketchandiwade2004@gmail.com" className="lv2-legal-link">
            <strong>aniketchandiwade2004@gmail.com</strong>
          </a>
          <br />
          <em>
            (We will respond to inquiries in <strong>less than 15 days</strong>.)
          </em>
        </p>
      </section>
    </LegalLayout>
  );
}
