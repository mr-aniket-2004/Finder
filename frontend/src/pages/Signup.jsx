import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import signupIllustration from "../assets/Landing_page/finder-signup.svg";
import { AuthShell } from "../components/auth/AuthShell";
import { useAuth } from "../hooks/useAuth";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Signup() {
  const { isAuthenticated, signup } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      setError("Enter a valid email address");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      await signup(trimmedEmail, password);
      navigate("/onboarding");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Account could not be created");
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthClick = (provider) => {
    setError("");
    setNotice(`${provider} sign-up UI is ready. Backend OAuth will be connected next.`);
  };

  return (
    <AuthShell
      reversed
      pageTitle="Sign up — Finder"
      heading="Create your account"
      subtitle="Start your verified fact bank and generate ATS friendly resumes without invented claims."
      submitLabel="Create account"
      loadingLabel="Creating account..."
      email={email}
      onEmailChange={setEmail}
      password={password}
      onPasswordChange={setPassword}
      passwordLabel="Password (min 6 characters)"
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
      notice={notice}
      onOAuthClick={handleOAuthClick}
      footerPrompt="Already have an account?"
      footerLinkText="Login"
      footerLinkTo="/login"
      showcaseHeading="Keep every resume line true."
      showcaseSub="Store your verified skills and projects once, and review every tailored change as a side by side diff."
      illustrationSrc={signupIllustration}
      illustrationAlt="Interactive illustration showing the three steps: build profile, paste a job, and approve changes"
    />
  );
}
