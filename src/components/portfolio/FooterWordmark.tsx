import { profile } from "../../data/portfolioData";
import "./FooterWordmark.css";

export default function FooterWordmark() {
  return (
    <footer className="pf-footer">
      <div className="pf-footer-meta">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>{profile.location} · Full Stack &amp; Systems</span>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Back to top ↑
        </a>
      </div>

      <svg
        className="pf-footer-wordmark-svg"
        viewBox="0 0 1400 220"
        role="img"
        aria-label={profile.name}
      >
        <text
          x="50%"
          y="185"
          textAnchor="middle"
          className="pf-footer-wordmark-text"
          fontSize="196"
          textLength="1360"
          lengthAdjust="spacingAndGlyphs"
        >
          HARSHIT GUPTA
        </text>
      </svg>
    </footer>
  );
}
