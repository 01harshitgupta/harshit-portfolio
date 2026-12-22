import { motion } from "framer-motion";
import { BookOpen, Trophy } from "lucide-react";
import { achievements, activities, researchPaper } from "../../data/resumeData";
import "./ResearchSection.css";

export default function ResearchSection() {
  return (
    <section id="research" className="hg-research">
      <div className="hg-wrap">
        <motion.div
          className="hg-sec-head"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="hg-kicker">02 / Research, Robotics &amp; Recognition</span>
            <h2 className="hg-sec-title">
              Beyond software: <span className="hg-serif-italic">real-time</span> hardware &amp; papers.
            </h2>
          </div>
          <p className="hg-sec-desc">
            Cyber-physical microgrid security research, competitive robotics at
            IIT Kanpur &amp; PEC, and hands-on go-kart fabrication.
          </p>
        </motion.div>

        {/* Conference Paper Spotlight */}
        <motion.article
          className="hg-paper-card"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <div className="hg-paper-tag">
              <BookOpen size={14} />
              <span>Conference Paper · {researchPaper.status}</span>
            </div>
            <h3 className="hg-paper-title">{researchPaper.title}</h3>
            <p className="hg-paper-summary">{researchPaper.summary}</p>
            <div className="hg-paper-tags">
              {researchPaper.tags.map((tag) => (
                <span key={tag} className="hg-paper-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="hg-paper-meta">
            <div>
              <div className="hg-paper-meta-lbl">Venue</div>
              <div className="hg-paper-meta-val">{researchPaper.venue}</div>
            </div>
            <div>
              <div className="hg-paper-meta-lbl">Simulation Stack</div>
              <div className="hg-paper-meta-val">{researchPaper.platform}</div>
            </div>
            <div>
              <div className="hg-paper-meta-lbl">Status</div>
              <div className="hg-paper-meta-val">{researchPaper.status}</div>
            </div>
          </div>
        </motion.article>

        {/* Positions of Responsibility */}
        <div className="hg-activities-grid">
          {activities.map((item, idx) => (
            <motion.div
              key={item.org}
              className="hg-act-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hg-act-top">
                <span>{item.tag}</span>
                <span>{item.period}</span>
              </div>
              <div className="hg-act-role">{item.role}</div>
              <div className="hg-act-org">{item.org}</div>
              <p className="hg-act-desc">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Achievements Ledger */}
        <div className="hg-kicker" style={{ marginBottom: "0.85rem" }}>
          <Trophy size={13} />
          <span>Achievements &amp; Competitions</span>
        </div>
        <div className="hg-ach-table">
          {achievements.map((ach, idx) => (
            <motion.div
              key={ach.title}
              className={`hg-ach-row ${ach.highlight ? "is-hi" : ""}`}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="hg-ach-rank">{ach.rank}</span>
              <div>
                <div className="hg-ach-title">{ach.title}</div>
                <div className="hg-ach-venue">{ach.venue}</div>
              </div>
              <span className="hg-ach-year">{ach.year}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
