import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="landing-footer">
      <div className="landing-container landing-footer-inner">
        <span>Finder · Built for Indian fresher & early-career Python backend candidates</span>
        <div className="btn-row">
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign up</Link>
        </div>
      </div>
    </footer>
  );
}
