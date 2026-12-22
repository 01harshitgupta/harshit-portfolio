import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import {
  flagshipProject,
  searchXPipeline,
  secondaryProjects,
  type ProjectCategory,
} from "../../data/resumeData";
import "./CaseStudies.css";

const FILTERS: ProjectCategory[] = ["All", "Systems", "Full Stack", "AI / ML"];

export default function CaseStudies() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [activeStageId, setActiveStageId] = useState(searchXPipeline[2].id);
  const [openId, setOpenId] = useState<string>("creatorstack");

  const activeStage =
    searchXPipeline.find((s) => s.id === activeStageId) ?? searchXPipeline[0];

  const showFlagship = filter === "All" || filter === "Systems";
  const visibleRows = secondaryProjects.filter(
    (proj) => filter === "All" || proj.category === filter
  );

  return (
    <section id="systems" className="hg-systems">
      <div className="hg-wrap">
        <div className="hg-sec-head">
          <div>
            <span className="hg-kicker">01 / Selected Systems &amp; Work</span>
            <h2 className="hg-sec-title">
              Engineered from <span className="hg-serif-italic">first principles.</span>
            </h2>
          </div>
          <p className="hg-sec-desc">
            Inspect the SearchX C++20 pipeline stage-by-stage, or expand any row
            below for architecture details, stack, and live links.
          </p>
        </div>

        <div className="hg-filter-bar" role="tablist" aria-label="Filter projects">
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                className={`hg-filter-btn ${active ? "is-active" : ""}`}
                onClick={() => setFilter(cat)}
              >
                {active && (
                  <motion.span
                    layoutId="hg-filter-pill"
                    className="hg-filter-pill-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="hg-filter-label">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Flagship SearchX Spread */}
        {showFlagship && (
          <motion.article
            className="hg-flagship"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="hg-flagship-top">
              <div>
                <div className="hg-flagship-meta">
                  <span className="hg-flagship-badge">Flagship Case Study · 01</span>
                  <span className="hg-flagship-ok">{flagshipProject.status}</span>
                </div>
                <h3 className="hg-flagship-title">{flagshipProject.title}</h3>
                <div className="hg-flagship-sub">{flagshipProject.subtitle}</div>
                <p className="hg-flagship-summary">{flagshipProject.summary}</p>
                <ul className="hg-flagship-bullets">
                  {flagshipProject.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>

                <div className="hg-flagship-actions">
                  {flagshipProject.github && (
                    <a
                      href={flagshipProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="hg-btn-primary"
                    >
                      <FiGithub size={14} />
                      <span>Source on GitHub</span>
                    </a>
                  )}
                  {flagshipProject.stack.slice(0, 5).map((t) => (
                    <span key={t} className="hg-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="hg-metric-grid" aria-label="SearchX benchmark metrics">
                {flagshipProject.metrics.map((m) => (
                  <div key={m.label} className="hg-metric-tile">
                    <div className="hg-metric-tile-val">{m.value}</div>
                    <div className="hg-metric-tile-lbl">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive 6-Stage Pipeline Diagram */}
            <div className="hg-pipeline">
              <div className="hg-pipeline-head">
                <span className="hg-kicker">Interactive Architecture Pipeline</span>
                <span className="hg-kicker hg-kicker-muted">
                  Click any stage to inspect specs
                </span>
              </div>

              <div className="hg-pipeline-nodes" role="tablist" aria-label="SearchX pipeline stages">
                {searchXPipeline.map((stage) => {
                  const isActive = stage.id === activeStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`hg-pipe-node ${isActive ? "is-active" : ""}`}
                      onClick={() => setActiveStageId(stage.id)}
                    >
                      <span className="hg-pipe-step">{stage.step}</span>
                      <span className="hg-pipe-name">{stage.name}</span>
                      <span className="hg-pipe-stat">{stage.stat}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  className="hg-pipe-inspector"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <div>
                    <div className="hg-pipe-tech">
                      Stage {activeStage.step} · {activeStage.tech}
                    </div>
                    <p className="hg-pipe-detail">{activeStage.detail}</p>
                  </div>
                  <span className="hg-flagship-badge">{activeStage.stat}</span>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.article>
        )}

        {/* Expandable Ledger Rows */}
        <div className="hg-ledger">
          {visibleRows.map((proj) => {
            const isOpen = openId === proj.id;
            return (
              <div
                key={proj.id}
                className={`hg-ledger-row ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="hg-ledger-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? "" : proj.id)}
                >
                  <span className="hg-ledger-num">{proj.index}</span>
                  <div className="hg-ledger-title-col">
                    <h3>{proj.title}</h3>
                    <div className="hg-ledger-sub">{proj.subtitle}</div>
                  </div>
                  <div className="hg-ledger-tags">
                    {proj.stack.slice(0, 3).map((t) => (
                      <span key={t} className="hg-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="hg-ledger-right">
                    <span>{proj.year}</span>
                    <ChevronDown size={18} className="hg-ledger-chev" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="hg-ledger-expand"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="hg-ledger-expand-inner">
                        <div>
                          <p className="hg-ledger-copy">{proj.summary}</p>
                          <ul className="hg-ledger-bullets">
                            {proj.bullets.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginBottom: "1.1rem" }}>
                            {proj.stack.map((t) => (
                              <span key={t} className="hg-tag">
                                {t}
                              </span>
                            ))}
                          </div>
                          <div className="hg-ledger-links">
                            {proj.github && (
                              <a
                                href={proj.github}
                                target="_blank"
                                rel="noreferrer"
                                className="hg-btn-outline"
                                style={{ padding: "0.55rem 0.95rem" }}
                              >
                                <FiGithub size={14} />
                                <span>GitHub</span>
                              </a>
                            )}
                            {proj.live && (
                              <a
                                href={proj.live}
                                target="_blank"
                                rel="noreferrer"
                                className="hg-btn-primary"
                                style={{ padding: "0.55rem 0.95rem" }}
                              >
                                <span>Live Demo</span>
                                <ArrowUpRight size={14} />
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="hg-ledger-preview">
                          {proj.image && (
                            <img src={proj.image} alt={`${proj.title} screenshot`} />
                          )}
                          <div className="hg-ledger-metrics">
                            {proj.metrics.map((m) => (
                              <div key={m.label}>
                                <div className="hg-mini-metric-val">{m.value}</div>
                                <div className="hg-mini-metric-lbl">{m.label}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
