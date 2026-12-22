import { LegalLayout } from "../components/landing/LegalLayout";

const SECTIONS = [
  { id: "sec-1", label: "1. Who We Are" },
  { id: "sec-2", label: "2. What We Collect" },
  { id: "sec-3", label: "3. Why We Use Your Data" },
  { id: "sec-4", label: "4. AI Processing" },
  { id: "sec-5", label: "5. Who Processes Your Data" },
  { id: "sec-6", label: "6. Cookies and Browser Storage" },
  { id: "sec-7", label: "7. How Long We Keep Your Data" },
  { id: "sec-8", label: "8. Security" },
  { id: "sec-9", label: "9. Your Choices and Rights" },
  { id: "sec-10", label: "10. Age Limit" },
  { id: "sec-11", label: "11. Changes to This Policy" },
];

export function Privacy() {
  return (
    <LegalLayout
      pageTitle="Finder Privacy Policy"
      heading="Finder Privacy Policy"
      lastUpdated="22 December 2026"
      sections={SECTIONS}
    >
      <section id="sec-1" className="lv2-legal-section">
        <h2>1. Who We Are</h2>
        <p>
          Finder is a student-built prototype that compares your profile with a job description and
          helps you create a tailored resume. It is operated by{" "}
          <strong>Aniket Anil Chandiwade</strong>, based in Pune, India.
        </p>
        <p>
          For privacy questions, data requests, or complaints (including Grievance Officer inquiries
          under India&apos;s Digital Personal Data Protection Act), please contact:{" "}
          <strong>Email:</strong>{" "}
          <a href="mailto:aniketchandiwade2004@gmail.com" className="lv2-legal-link">
            aniketchandiwade2004@gmail.com
          </a>
        </p>
      </section>

      <section id="sec-2" className="lv2-legal-section">
        <h2>2. What We Collect</h2>
        <ul className="lv2-legal-list">
          <li>
            <strong>Account Data:</strong> Email address and sign-in details, handled securely by
            Supabase.
          </li>
          <li>
            <strong>Profile Data:</strong> Your name, contact details (mobile number, address, city),
            education, work history, projects, and skills.
          </li>
          <li>
            <strong>Job Data:</strong> Job descriptions you paste or{" "}
            <strong>job URLs you submit</strong>, from which Finder scrapes the job description
            text to analyze requirements.
          </li>
          <li>
            <strong>Results Data:</strong> Match scores, missing skills, tailored resumes, and
            application status tracking.
          </li>
          <li>
            <strong>Technical &amp; Analytics Data:</strong> IP address, browser type, error logs from
            our hosting providers, and usage analytics via <strong>Google Analytics</strong>.
          </li>
        </ul>
        <p className="lv2-legal-note">
          Please do not enter government ID numbers, bank details, health information, or other
          sensitive personal data.
        </p>
      </section>

      <section id="sec-3" className="lv2-legal-section">
        <h2>3. Why We Use Your Data</h2>
        <p>We use your data to:</p>
        <ul className="lv2-legal-list">
          <li>Sign you in and manage your account.</li>
          <li>Scrape submitted job URLs, score job matches, and generate tailored resumes.</li>
          <li>Track your job applications.</li>
          <li>Monitor usage trends, fix errors, and protect the service.</li>
        </ul>
        <p>
          We process your data based on your <strong>consent</strong>. We do <strong>not</strong>{" "}
          sell your data, show ads, or apply to jobs on your behalf.
        </p>
      </section>

      <section id="sec-4" className="lv2-legal-section">
        <h2>4. AI Processing</h2>
        <p>
          Finder sends <strong>only</strong> relevant profile fields (
          <strong>skills, education, work history/projects, and city name</strong>) along with the
          job description to <strong>Google Gemini</strong> and <strong>Groq</strong> to extract
          skills, calculate match scores, and suggest resume changes.
        </p>
        <ul className="lv2-legal-list">
          <li>
            <strong>Data Minimization:</strong> We do <strong>not</strong> send your mobile number
            or street address to the AI models.
          </li>
          <li>
            <strong>API Tier Notice:</strong> Because Finder is currently in its early/student
            prototype stage, it uses the <strong>free tiers</strong> of Google Gemini and Groq
            (moving to paid tiers only upon commercial development). On Google&apos;s free Gemini
            API tier, submitted content may be used to improve Google&apos;s products and may be
            reviewed by human reviewers.
          </li>
          <li>
            <strong>Accuracy Disclaimer:</strong> AI-generated scores and suggestions can be wrong.
            Always review every resume before submitting it to an employer.
          </li>
        </ul>
      </section>

      <section id="sec-5" className="lv2-legal-section">
        <h2>5. Who Processes Your Data</h2>
        <p>We rely on the following third-party service providers:</p>
        <ul className="lv2-legal-list">
          <li>
            <strong>Supabase:</strong> Sign-in authentication and database storage.
          </li>
          <li>
            <strong>Google Gemini &amp; Groq:</strong> AI processing for skill extraction and resume
            tailoring.
          </li>
          <li>
            <strong>Vercel:</strong> Frontend website hosting.
          </li>
          <li>
            <strong>Render:</strong> Backend server hosting.
          </li>
          <li>
            <strong>Google Analytics:</strong> Usage and traffic analytics.
          </li>
        </ul>
        <p>
          These providers may process data outside India. We may also disclose data when required by
          applicable law.
        </p>
      </section>

      <section id="sec-6" className="lv2-legal-section">
        <h2>6. Cookies and Browser Storage</h2>
        <p>
          Finder uses browser storage and cookies to keep you signed in and maintain your session.
          We also use <strong>Google Analytics</strong>, which uses cookies or similar technologies
          to collect aggregated usage information (such as page views and device/browser type). You
          can manage or block cookies through your browser settings.
        </p>
      </section>

      <section id="sec-7" className="lv2-legal-section">
        <h2>7. How Long We Keep Your Data</h2>
        <p>
          We keep your account data until you ask us to delete it or until the project closes.
        </p>
        <ul className="lv2-legal-list">
          <li>
            Upon receiving a deletion request, we will delete your data from our live database{" "}
            <strong>within 7 days</strong>, unless the law requires us to retain it.
          </li>
          <li>
            Third-party providers (such as Supabase, Render, Vercel, Google, and Groq) may retain
            backups or logs for their own stated retention periods.
          </li>
        </ul>
      </section>

      <section id="sec-8" className="lv2-legal-section">
        <h2>8. Security</h2>
        <p>
          We use HTTPS encryption in transit and database access rules (Row-Level Security) that
          restrict each user to their own records. While no system is completely immune to security
          risks, if a data breach affects your personal information, we will notify you and the
          relevant authorities as required by law.
        </p>
      </section>

      <section id="sec-9" className="lv2-legal-section">
        <h2>9. Your Choices and Rights</h2>
        <p>You have the right to:</p>
        <ul className="lv2-legal-list">
          <li>Access, see, or correct your personal data.</li>
          <li>Request deletion of your data.</li>
          <li>Withdraw your consent at any time.</li>
          <li>
            Nominate someone to exercise your rights in the event of your death or incapacity.
          </li>
        </ul>
        <p>
          To exercise these rights, email{" "}
          <a href="mailto:aniketchandiwade2004@gmail.com" className="lv2-legal-link">
            <strong>aniketchandiwade2004@gmail.com</strong>
          </a>
          . We will respond to your request in <strong>less than 15 days</strong>.
        </p>
        <p>
          If we do not resolve your complaint satisfactorily, you may approach the{" "}
          <strong>Data Protection Board of India</strong>, as provided by law.
        </p>
      </section>

      <section id="sec-10" className="lv2-legal-section">
        <h2>10. Age Limit</h2>
        <p>
          Finder is intended only for individuals aged <strong>18 or older</strong>.
        </p>
      </section>

      <section id="sec-11" className="lv2-legal-section">
        <h2>11. Changes to This Policy</h2>
        <p>
          We will post any updates on this page and revise the &ldquo;Last updated&rdquo; date at
          the top. If a change is significant, we will ask for your consent again where required.
        </p>
      </section>
    </LegalLayout>
  );
}
