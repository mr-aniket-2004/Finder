import { EnvelopeSimple, Eye, EyeSlash, LockSimple } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.2 14.7 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12S6.6 21.8 12 21.8c6.9 0 9.5-4.8 9.5-7.3 0-.5-.1-.9-.1-1.3H12z"
      />
      <path
        fill="#34A853"
        d="M3.3 7.5l3.2 2.3C7.4 7.8 9.5 6.4 12 6.4c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.2 14.7 2.2 12 2.2c-3.8 0-7.1 2.2-8.7 5.3z"
      />
      <path
        fill="#FBBC05"
        d="M12 21.8c2.6 0 4.9-.9 6.5-2.4l-3-2.5c-.8.6-1.9 1-3.5 1-2.6 0-4.9-1.8-5.7-4.2l-3.2 2.5c1.6 3.3 5 5.6 8.9 5.6z"
      />
      <path
        fill="#4285F4"
        d="M21.5 14.5c0-.5-.1-.9-.1-1.3H12v3.9h5.5c-.3 1.4-1.1 2.5-2.1 3.2l3 2.5c1.8-1.6 3.1-4.1 3.1-8.3z"
      />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.48 2 2 6.58 2 12.22c0 4.51 2.87 8.33 6.84 9.68.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.24 10.24 0 0 0 22 12.22C22 6.58 17.52 2 12 2z"
      />
    </svg>
  );
}

export function AuthShell({
  pageTitle,
  heading,
  subtitle,
  submitLabel,
  loadingLabel,
  email,
  onEmailChange,
  password,
  onPasswordChange,
  passwordLabel = "Password",
  onSubmit,
  loading,
  error,
  notice,
  onOAuthClick,
  extraMeta,
  extraActions,
  footerPrompt,
  footerLinkText,
  footerLinkTo,
  reversed = false,
  showcaseHeading,
  showcaseSub,
  illustrationSrc,
  illustrationAlt,
}) {
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = pageTitle;
    return () => {
      document.title = previousTitle;
    };
  }, [pageTitle]);

  return (
    <div className="auth-page">
      <main className={reversed ? "auth-split-card is-reversed" : "auth-split-card"}>
        <section className="auth-form-pane">
          <div className="auth-brand-row">
            <Link to="/" className="auth-brand-link" aria-label="Back to Finder home">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="auth-brand-icon"
              >
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.4" />
                <circle cx="12" cy="12" r="3.2" fill="currentColor" />
              </svg>
              <span>Finder</span>
            </Link>
            <Link to="/" className="auth-back-link">
              Back to home
            </Link>
          </div>

          <div className="auth-heading-block">
            <h1>{heading}</h1>
            <p className="muted">{subtitle}</p>
          </div>

          <form className="form-stack" onSubmit={onSubmit} noValidate>
            <label className="field">
              <span>Email</span>
              <div className="auth-input-wrap">
                <span className="auth-input-icon" aria-hidden="true">
                  <EnvelopeSimple size={18} weight="regular" />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => onEmailChange(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>
            </label>

            <label className="field">
              <span>{passwordLabel}</span>
              <div className="auth-input-wrap">
                <span className="auth-input-icon" aria-hidden="true">
                  <LockSimple size={18} weight="regular" />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => onPasswordChange(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete={reversed ? "new-password" : "current-password"}
                  required
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? (
                    <EyeSlash size={18} weight="regular" />
                  ) : (
                    <Eye size={18} weight="regular" />
                  )}
                </button>
              </div>
            </label>

            {extraMeta}
            {error && (
              <p className="error-text" role="alert">
                {error}
              </p>
            )}
            {notice && (
              <p className="info-banner" role="status">
                {notice}
              </p>
            )}

            <button type="submit" className="btn btn-primary auth-submit-btn" disabled={loading}>
              {loading ? loadingLabel : submitLabel}
            </button>

            {extraActions}
          </form>

          <div className="auth-divider">or continue with</div>

          <div className="auth-oauth-grid">
            <button
              type="button"
              className="auth-oauth-btn"
              onClick={() => onOAuthClick("Google")}
            >
              <GoogleMark />
              <span>Google</span>
            </button>
            <button
              type="button"
              className="auth-oauth-btn"
              onClick={() => onOAuthClick("GitHub")}
            >
              <GitHubMark />
              <span>GitHub</span>
            </button>
          </div>

          <p className="auth-footer">
            {footerPrompt} <Link to={footerLinkTo}>{footerLinkText}</Link>
          </p>
        </section>

        <aside className="auth-visual-pane" aria-label="Finder illustration">
          <div className="auth-visual-copy">
            <h2>{showcaseHeading}</h2>
            <p>{showcaseSub}</p>
          </div>

          <div className="auth-illustration-wrap">
            <object
              data={illustrationSrc}
              type="image/svg+xml"
              aria-label={illustrationAlt}
              className="auth-illustration-img"
            >
              <img src={illustrationSrc} alt={illustrationAlt} className="auth-illustration-img" />
            </object>
          </div>
        </aside>
      </main>
    </div>
  );
}
