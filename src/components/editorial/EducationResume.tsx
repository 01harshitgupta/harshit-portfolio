import { motion } from "framer-motion";
import { Download, Mail, MapPin, Phone, Printer } from "lucide-react";
import { candidate, educationEntries } from "../../data/resumeData";
import "./EducationResume.css";

export default function EducationResume() {
  return (
    <section id="education" className="hg-edu">
      <div className="hg-wrap">
        <motion.div
          className="hg-sec-head"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="hg-kicker">04 / Education &amp; Credentials</span>
            <h2 className="hg-sec-title">
              Academic track &amp; <span className="hg-serif-italic">curriculum vitae.</span>
            </h2>
          </div>
          <p className="hg-sec-desc">
            Every section on this page reflects my latest resume — grab the PDF
            or print directly for a clean copy.
          </p>
        </motion.div>

        <div className="hg-edu-grid">
          <div className="hg-edu-list">
            {educationEntries.map((edu, idx) => (
              <motion.div
                key={edu.institution}
                className="hg-edu-item"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="hg-edu-period">{edu.period}</span>
                <div>
                  <h3 className="hg-edu-inst">{edu.institution}</h3>
                  <div className="hg-edu-deg">{edu.degree}</div>
                </div>
                {edu.score && <span className="hg-edu-score">{edu.score}</span>}
              </motion.div>
            ))}
          </div>

          <motion.aside
            className="hg-resume-card no-print"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <span className="hg-kicker">Direct Contact &amp; CV</span>
              <h3 style={{ marginTop: "0.4rem" }}>Harshit Gupta</h3>
              <p style={{ marginTop: "0.3rem", fontSize: "0.88rem", color: "var(--ink-secondary)" }}>
                B.Tech Electrical Engineering · PEC Chandigarh
              </p>
            </div>

            <div className="hg-resume-details">
              <div className="hg-resume-line">
                <Phone size={14} style={{ color: "var(--accent)" }} />
                <a href={`tel:${candidate.phone.replace(/\s+/g, "")}`}>
                  {candidate.phone}
                </a>
              </div>
              <div className="hg-resume-line">
                <Mail size={14} style={{ color: "var(--accent)" }} />
                <a href={`mailto:${candidate.email}`}>{candidate.email}</a>
              </div>
              <div className="hg-resume-line">
                <MapPin size={14} style={{ color: "var(--accent)" }} />
                <span>{candidate.location}</span>
              </div>
            </div>

            <div className="hg-resume-actions">
              <a
                href={candidate.resumePdf}
                target="_blank"
                rel="noreferrer"
                className="hg-btn-primary"
              >
                <Download size={14} />
                <span>Open Resume PDF</span>
              </a>
              <button
                type="button"
                className="hg-btn-outline"
                onClick={() => window.print()}
              >
                <Printer size={14} />
                <span>Print Portfolio Snapshot</span>
              </button>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
