import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="lv2-footer">
      <div className="lv2-container lv2-footer-inner">
        <span className="lv2-caption-2">
          Finder · Built for Indian freshers and early career job seekers
        </span>
        <nav className="lv2-footer-links" aria-label="Footer">
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign up</Link>
          <a
            href="https://github.com/mr-aniket-2004"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
