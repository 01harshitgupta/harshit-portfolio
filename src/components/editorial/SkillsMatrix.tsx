import { motion } from "framer-motion";
import { skillGroups } from "../../data/resumeData";
import "./SkillsMatrix.css";

export default function SkillsMatrix() {
  return (
    <section id="skills" className="hg-skills">
      <div className="hg-wrap">
        <motion.div
          className="hg-sec-head"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="hg-kicker">03 / Technical Matrix</span>
            <h2 className="hg-sec-title">
              Languages, systems &amp; <span className="hg-serif-italic">core CS.</span>
            </h2>
          </div>
          <p className="hg-sec-desc">
            Every skill listed directly from production builds, C++20 benchmarks,
            coursework, and hardware simulation work.
          </p>
        </motion.div>

        <div className="hg-matrix-grid">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              className="hg-matrix-cell"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hg-matrix-head">
                <h3 className="hg-matrix-title">{group.label}</h3>
                <span className="hg-matrix-ref">→ {group.relatedProject}</span>
              </div>
              <div className="hg-matrix-pills">
                {group.items.map((item) => (
                  <span key={item} className="hg-skill-chip">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
