import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import loginIllustration from "../assets/Landing_page/finder-login.svg";
import { AuthShell } from "../components/auth/AuthShell";
import { useAuth } from "../hooks/useAuth";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Login() {
  const { isAuthenticated, demoEnabled, login, demoLogin } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(true);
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
    if (!password) {
      setError("Enter your password");
      return;
    }
    setLoading(true);
    try {
      await login(trimmedEmail, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in could not be completed");
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = async () => {
    setError("");
    setNotice("");
    setLoading(true);
    try {
      await demoLogin();
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Demo login could not be completed");
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthClick = (provider) => {
    setError("");
    setNotice(`${provider} sign-in UI is ready. Backend OAuth will be connected next.`);
  };

  return (
    <AuthShell
      pageTitle="Login — Finder"
      heading="Welcome back"
      subtitle="Sign in to view your match scores, verified fact bank, and saved applications."
      submitLabel="Login"
      loadingLabel="Signing in..."
      email={email}
      onEmailChange={setEmail}
      password={password}
      onPasswordChange={setPassword}
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
      notice={notice}
      onOAuthClick={handleOAuthClick}
      extraMeta={
        <div className="auth-meta-row">
          <label className="auth-remember">
            <input
              type="checkbox"
              checked={keepSignedIn}
              onChange={(e) => setKeepSignedIn(e.target.checked)}
            />
            <span>Keep me signed in</span>
          </label>
          <button
            type="button"
            className="auth-text-btn"
            onClick={() => {
              setError("");
              setNotice("Password reset will be enabled when Supabase email recovery is wired.");
            }}
          >
            Forgot password
          </button>
        </div>
      }
      extraActions={
        demoEnabled && (
          <button
            type="button"
            className="btn btn-secondary auth-submit-btn"
            onClick={handleDemo}
            disabled={loading}
          >
            Try demo login
          </button>
        )
      }
      footerPrompt="Don't have an account?"
      footerLinkText="Sign up"
      footerLinkTo="/signup"
      showcaseHeading="Score jobs before you apply."
      showcaseSub="See your match breakdown and skill gaps clearly, then export an ATS friendly resume from your verified facts."
      illustrationSrc={loginIllustration}
      illustrationAlt="Interactive illustration showing sample match score, matched and missing skills, and application tracker"
    />
  );
}
