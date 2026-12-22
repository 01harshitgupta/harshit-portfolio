import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Mail,
  Terminal,
} from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import {
  candidate,
  searchXBenchmarks,
  tickerHighlights,
} from "../../data/resumeData";
import "./EditorialHero.css";

export default function EditorialHero() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = searchXBenchmarks[selectedIdx];
  const speedup = (active.uncachedMs / active.daemonMs).toFixed(1);

  return (
    <section id="top" className="hg-hero">
      <div className="hg-wrap hg-hero-grid">
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hg-status-line">
            <span className="hg-status-pulse" aria-hidden="true" />
            <span>PEC Chandigarh · B.Tech EE &apos;28</span>
          </div>

          <h1 className="hg-hero-title">
            Harshit Gupta builds{" "}
            <span className="hg-serif-italic">low-latency</span> systems &amp;
            full-stack products.
          </h1>

          <p className="hg-hero-lead">
            Electrical Engineering undergrad bridging <strong>C++20 systems</strong>,{" "}
            <strong>React/Next.js interfaces</strong>, and{" "}
            <strong>real-time cyber-physical simulation</strong>. From a
            from-scratch search engine running at <strong>0.68 ms</strong> to
            OPAL-RT microgrid cybersecurity research.
          </p>

          <div className="hg-hero-actions">
            <a href="#systems" className="hg-btn-primary">
              <span>Inspect SearchX &amp; Work</span>
              <ArrowDownRight size={15} />
            </a>
            <a
              href={candidate.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="hg-btn-outline"
            >
              <Download size={14} />
              <span>Resume PDF</span>
            </a>
          </div>

          <div className="hg-hero-links">
            <a href={candidate.github} target="_blank" rel="noreferrer">
              <FiGithub size={14} />
              <span>github.com/{candidate.githubHandle}</span>
            </a>
            <a href={candidate.linkedin} target="_blank" rel="noreferrer">
              <FiLinkedin size={14} />
              <span>LinkedIn</span>
            </a>
            <a href={`mailto:${candidate.email}`}>
              <Mail size={14} />
              <span>{candidate.email}</span>
            </a>
          </div>
        </motion.div>

        {/* Signature interactive element unique to Harshit: SearchX v4 Query Benchmark */}
        <motion.aside
          className="hg-bench-card"
          aria-label="SearchX v4 interactive latency benchmark"
          initial={{ opacity: 1, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hg-bench-head">
            <span className="hg-bench-title">
              <Terminal size={13} />
              <span>SRHX v4 · Query Telemetry</span>
            </span>
            <span className="hg-bench-badge">8/8 ctest</span>
          </div>

          <div className="hg-bench-body">
            <div>
              <div className="hg-bench-label">Select eval query</div>
              <div className="hg-query-chips" role="tablist" aria-label="Sample search queries">
                {searchXBenchmarks.map((item, idx) => (
                  <button
                    key={item.query}
                    type="button"
                    role="tab"
                    aria-selected={selectedIdx === idx}
                    className={`hg-query-chip ${selectedIdx === idx ? "is-active" : ""}`}
                    onClick={() => setSelectedIdx(idx)}
                  >
                    {item.query}
                  </button>
                ))}
              </div>
            </div>

            <div className="hg-bars">
              <div className="hg-bar-row">
                <div className="hg-bar-meta">
                  <span>Cold Uncached Lookup</span>
                  <span className="hg-bar-val">{active.uncachedMs.toFixed(1)} ms</span>
                </div>
                <div className="hg-bar-track">
                  <motion.div
                    className="hg-bar-fill is-slow"
                    initial={false}
                    animate={{ width: `${Math.min(100, (active.uncachedMs / 56) * 100)}%` }}
                    transition={{ type: "spring", stiffness: 180, damping: 24 }}
                  />
                </div>
              </div>

              <div className="hg-bar-row">
                <div className="hg-bar-meta">
                  <span>127.0.0.1 TCP Daemon</span>
                  <span className="hg-bar-val" style={{ color: "var(--accent)" }}>
                    {active.daemonMs.toFixed(2)} ms ({speedup}× faster)
                  </span>
                </div>
                <div className="hg-bar-track">
                  <motion.div
                    className="hg-bar-fill is-daemon"
                    initial={false}
                    animate={{ width: `${Math.max(4, (active.daemonMs / 56) * 100 * 6)}%` }}
                    transition={{ type: "spring", stiffness: 200, damping: 24 }}
                  />
                </div>
              </div>

              <div className="hg-bar-row">
                <div className="hg-bar-meta">
                  <span>Redis (Memurai) Cache Hit</span>
                  <span className="hg-bar-val" style={{ color: "var(--signal-green)" }}>
                    {active.redisMs.toFixed(2)} ms
                  </span>
                </div>
                <div className="hg-bar-track">
                  <motion.div
                    className="hg-bar-fill is-redis"
                    initial={false}
                    animate={{ width: `${Math.max(2.5, (active.redisMs / 56) * 100 * 6)}%` }}
                    transition={{ type: "spring", stiffness: 220, damping: 24 }}
                  />
                </div>
              </div>
            </div>

            <div className="hg-bench-stats">
              <div className="hg-stat-box">
                <div className="hg-stat-num is-accent">{speedup}×</div>
                <div className="hg-stat-lbl">Speedup</div>
              </div>
              <div className="hg-stat-box">
                <div className="hg-stat-num">{active.ndcg}</div>
                <div className="hg-stat-lbl">NDCG@10</div>
              </div>
              <div className="hg-stat-box">
                <div className="hg-stat-num">−54%</div>
                <div className="hg-stat-lbl">Index Size</div>
              </div>
            </div>
          </div>

          <div className="hg-bench-foot">
            <span className="hg-bench-hit">top: {active.topHit}</span>
            <span>{active.docsMatched} docs</span>
          </div>
        </motion.aside>
      </div>

      {/* Signal ticker bar */}
      <div className="hg-ticker" aria-hidden="true">
        <div className="hg-ticker-track">
          {[...tickerHighlights, ...tickerHighlights].map((item, idx) => (
            <span key={idx} className="hg-ticker-item">
              <span className="hg-ticker-accent">◆</span>
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
