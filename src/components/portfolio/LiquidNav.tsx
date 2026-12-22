import { useEffect, useState } from "react";
import { profile } from "../../data/portfolioData";
import "./LiquidNav.css";

const NAV_ITEMS = [
  { label: "Work", href: "#work", id: "work" },
  { label: "Approach", href: "#method", id: "method" },
  { label: "Skills", href: "#stack", id: "stack" },
  { label: "Journey", href: "#log", id: "log" },
];

export default function LiquidNav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* SVG liquid-glass displacement filter */}
      <svg className="pf-lg-svg-defs" aria-hidden="true">
        <defs>
          <filter id="lg-glass-refract" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018 0.024"
              numOctaves="2"
              seed="4"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="2.2" result="softNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="softNoise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Top electric-blue scroll progress bar */}
      <div
        className="pf-scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <header className={`pf-nav-shell ${scrolled ? "is-scrolled" : ""}`}>
        <nav className="pf-nav" aria-label="Primary">
          <a
            href="#top"
            className="pf-nav-brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              setMenuOpen(false);
            }}
          >
            {scrolled ? profile.monogram : profile.domainLabel}
          </a>

          <div className="pf-nav-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`pf-nav-link ${activeId === item.id ? "is-active" : ""}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="pf-pill-btn pf-nav-cta pf-nav-cta-desktop"
            onClick={(e) => handleNavClick(e, "#contact")}
          >
            <span className="pf-dot pf-dot-violet" />
            <span>Let&apos;s talk</span>
            <span className="pf-arrow" aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            className="pf-nav-mobile-toggle"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="pf-dot pf-dot-blue" />
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </nav>
      </header>

      <div className={`pf-mobile-drawer ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        {NAV_ITEMS.map((item) => (
          <a key={item.id} href={item.href} onClick={(e) => handleNavClick(e, item.href)}>
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          className="pf-pill-btn"
          style={{ justifyContent: "center", marginTop: "0.35rem" }}
          onClick={(e) => handleNavClick(e, "#contact")}
        >
          <span className="pf-dot pf-dot-violet" />
          <span>Let&apos;s talk →</span>
        </a>
      </div>
    </>
  );
}
