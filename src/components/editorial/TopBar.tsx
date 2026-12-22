import { useEffect, useState } from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { candidate } from "../../data/resumeData";
import "./TopBar.css";

interface TopBarProps {
  theme: "paper" | "carbon";
  onToggleTheme: () => void;
}

const LINKS = [
  { idx: "01", label: "Systems", href: "#systems" },
  { idx: "02", label: "Research", href: "#research" },
  { idx: "03", label: "Skills", href: "#skills" },
  { idx: "04", label: "Resume", href: "#education" },
];

function formatIST(): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date()) + " IST · CHD";
  } catch {
    return "CHD · IN";
  }
}

export default function TopBar({ theme, onToggleTheme }: TopBarProps) {
  const [clock, setClock] = useState(formatIST);

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatIST()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="hg-topbar">
      <div className="hg-wrap hg-topbar-inner">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <a href="#top" className="hg-brand">
            <span className="hg-brand-mark">HG</span>
            <span>{candidate.shortName}</span>
          </a>
          <span className="hg-clock" aria-label="Local time in Chandigarh">
            {clock}
          </span>
        </div>

        <nav className="hg-nav" aria-label="Primary navigation">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              <span className="hg-nav-idx">{link.idx}</span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="hg-top-actions">
          <button
            type="button"
            className="hg-theme-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "paper" ? "dark carbon" : "light paper"} theme`}
          >
            {theme === "paper" ? <Moon size={13} /> : <Sun size={13} />}
            <span>{theme === "paper" ? "Carbon" : "Paper"}</span>
          </button>

          <a
            href={candidate.resumePdf}
            target="_blank"
            rel="noreferrer"
            className="hg-resume-pill"
          >
            <span>Resume</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </header>
  );
}
