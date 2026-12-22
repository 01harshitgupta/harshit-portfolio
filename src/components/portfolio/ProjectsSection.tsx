import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects, type PortfolioProject } from "../../data/portfolioData";
import "./ProjectsSection.css";

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({ project }: { project: PortfolioProject }) {
  const [tab, setTab] = useState<"overview" | "architecture">("overview");

  return (
    <article
      id={`project-${project.id}`}
      className={`pf-project-card ${project.span === "full" ? "span-full" : ""}`}
    >
      <div className="pf-project-banner" style={{ background: project.themeBg }}>
        {project.image && (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="pf-banner-img"
            loading="lazy"
          />
        )}
        <div className="pf-banner-overlay" />
        <span className="pf-banner-label">{project.badgeText}</span>
        <span className="pf-status-badge">
          <span className={`pf-dot pf-dot-${project.dotColor}`} />
          <span>{project.status}</span>
        </span>
        <div className="pf-banner-wordmark-wrap">
          <div className="pf-banner-wordmark">{project.wordmark}</div>
          <div className="pf-banner-sub">{project.wordmarkSub}</div>
        </div>
      </div>

      <div className="pf-project-body">
        <div className="pf-project-head">
          <div>
            <h3 className="pf-project-title">{project.title}</h3>
            <p className="pf-project-subtitle">{project.subtitle}</p>
          </div>
          {(project.link || project.github) && (
            <div className="pf-project-links">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="pf-project-link"
                >
                  <FiGithub />
                  <span>Code</span>
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="pf-project-link"
                >
                  <span>Visit live</span>
                  <FiArrowUpRight />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="pf-tabs" role="tablist" aria-label={`${project.title} details`}>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "overview"}
            className={`pf-tab-btn ${tab === "overview" ? "is-active" : ""}`}
            onClick={() => setTab("overview")}
          >
            Overview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "architecture"}
            className={`pf-tab-btn ${tab === "architecture" ? "is-active" : ""}`}
            onClick={() => setTab("architecture")}
          >
            Architecture
          </button>
        </div>

        {tab === "overview" ? (
          <p className="pf-project-copy">{project.overview}</p>
        ) : (
          <div className="pf-arch-panel">
            <div className="pf-metric-box">
              <div className="pf-metric-label">{project.keyMetric.label}</div>
              <div className="pf-metric-value">{project.keyMetric.value}</div>
              <div className="pf-metric-detail">{project.keyMetric.detail}</div>
            </div>
            <ul className="pf-highlight-list">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="pf-highlight-item">
                  <span className="pf-highlight-num">0{idx + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="pf-stack-row">
          {project.stack.map((tech) => (
            <span key={tech} className="pf-stack-pill">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const introRef = useRef<HTMLDivElement | null>(null);
  const tideRef = useRef<HTMLDivElement | null>(null);
  const fanRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const introEl = introRef.current;
    if (!introEl) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: introEl,
          start: "top top",
          end: "+=115%",
          scrub: 0.85,
          pin: true,
        },
      });

      if (tideRef.current) {
        tl.fromTo(
          tideRef.current,
          { yPercent: 35, opacity: 0.2 },
          { yPercent: -10, opacity: 0.95, ease: "none" },
          0
        );
      }

      const offsets = [-2, -1, 0, 1, 2];
      fanRefs.current.forEach((card, i) => {
        if (!card) return;
        const spread = offsets[i] ?? 0;
        tl.fromTo(
          card,
          {
            x: 0,
            y: 40 + Math.abs(spread) * 14,
            rotate: spread * 2,
            scale: 0.88,
            opacity: 0.55,
          },
          {
            x: spread * 155,
            y: Math.abs(spread) * 28 - 10,
            rotate: spread * 8,
            scale: 1 - Math.abs(spread) * 0.05,
            opacity: 1,
            ease: "none",
          },
          0
        );
      });
    }, introRef);

    return () => ctx.revert();
  }, []);

  const fanProjects = projects.slice(0, 5);

  return (
    <section id="work-section" className="pf-work-section">
      {/* Pinned fan-out reveal stage */}
      <div ref={introRef} className="pf-work-intro">
        <div ref={tideRef} className="pf-work-tide" aria-hidden="true" />
        <div className="pf-work-intro-copy">
          <span className="pf-eyebrow pf-eyebrow-accent">01 / PROJECTS</span>
          <h2>Projects that shipped, engineered end to end.</h2>
        </div>

        <div className="pf-work-fan" aria-hidden="true">
          {fanProjects.map((proj, idx) => (
            <div
              key={proj.id}
              ref={(el) => {
                fanRefs.current[idx] = el;
              }}
              className="pf-fan-card"
              style={{
                background: proj.themeBg,
                zIndex: 5 - Math.abs(idx - 2),
              }}
            >
              <span className="pf-fan-card-tag">{proj.status}</span>
              <span className="pf-fan-card-name">{proj.wordmark}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Asymmetric bento project grid */}
      <div id="work" className="pf-work-grid-wrap">
        <div className="pf-container">
          <div className="pf-work-grid-header">
            <div>
              <span className="pf-eyebrow pf-eyebrow-accent">Selected Work</span>
              <h2 className="pf-section-heading" style={{ marginTop: "0.45rem" }}>
                Systems, products &amp; live builds.
              </h2>
            </div>
            <p className="pf-section-sub">
              Toggle between <strong style={{ color: "#fff" }}>Overview</strong> and{" "}
              <strong style={{ color: "#fff" }}>Architecture</strong> on any card to inspect
              how it&apos;s wired under the hood.
            </p>
          </div>

          <div className="pf-work-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
