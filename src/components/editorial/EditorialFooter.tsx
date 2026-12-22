import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { candidate } from "../../data/resumeData";
import "./EditorialFooter.css";

export default function EditorialFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(candidate.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${candidate.email}`;
    }
  };

  return (
    <footer className="hg-footer">
      <div className="hg-wrap">
        <motion.div
          className="hg-footer-top"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="hg-kicker" style={{ color: "#ff7952", marginBottom: "0.75rem" }}>
              Open to internships, research &amp; build collaborations
            </span>
            <h2 className="hg-footer-cta-title">
              Got a hard problem?{" "}
              <span className="hg-serif-italic">Let&apos;s engineer it.</span>
            </h2>
            <button type="button" className="hg-footer-copy-email" onClick={handleCopy}>
              <span>{candidate.email}</span>
              {copied ? <Check size={15} /> : <Copy size={15} />}
            </button>
          </div>

          <div className="hg-footer-links">
            <a
              href={candidate.github}
              target="_blank"
              rel="noreferrer"
              className="hg-footer-link-row"
            >
              <span>GitHub</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={candidate.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hg-footer-link-row"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={`tel:${candidate.phone.replace(/\s+/g, "")}`}
              className="hg-footer-link-row"
            >
              <span>{candidate.phone}</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={candidate.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="hg-footer-link-row"
            >
              <span>Resume PDF</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>

        <div className="hg-footer-bottom">
          <span>© {new Date().getFullYear()} Harshit Gupta</span>
          <span>{candidate.coords} · {candidate.location}</span>
          <a href="#top" style={{ color: "rgba(244, 240, 232, 0.85)" }}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
