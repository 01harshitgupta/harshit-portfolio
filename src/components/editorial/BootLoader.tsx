import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./BootLoader.css";

interface BootLoaderProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  { at: 10, tag: "OK", text: "SRHX v4 index · mmap mapped (3.95 ms)" },
  { at: 38, tag: "OK", text: "127.0.0.1 TCP daemon · online (0.68 ms)" },
  { at: 68, tag: "OK", text: "OPAL-RT research & portfolio state synced" },
  { at: 92, tag: "GO", text: "Launching Harshit Gupta interface" },
];

export default function BootLoader({ onComplete }: BootLoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const durationMs = 1550;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // Smooth cubic ease-out so it ramps swiftly then lands crisply at 100
      const eased = 1 - Math.pow(1 - t, 2.4);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(onComplete, 200);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const padded = String(progress).padStart(2, "0");

  return (
    <motion.div
      className="hg-loader"
      role="status"
      aria-label="Loading portfolio"
      initial={{ y: 0 }}
      exit={{
        y: "-100%",
        transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
      }}
    >
      <div className="hg-loader-top">
        <span className="hg-loader-brand">
          <motion.span
            className="hg-loader-dot"
            animate={{ opacity: [1, 0.35, 1], scale: [1, 0.85, 1] }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
          />
          <span>BOOT // HARSHIT_GUPTA.SYS</span>
        </span>
        <button type="button" className="hg-loader-skip" onClick={onComplete}>
          Skip →
        </button>
      </div>

      <div className="hg-loader-center">
        <div className="hg-loader-emblem">
          <div className="hg-loader-rings" aria-hidden="true">
            <motion.div
              className="hg-loader-ring-outer"
              animate={{ rotate: 360 }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="hg-loader-ring-inner"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              HG
            </motion.div>
          </div>

          <motion.div
            className="hg-loader-name"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Harshit <span className="hg-serif-italic">Gupta</span>
          </motion.div>
        </div>

        <div className="hg-loader-logs">
          {BOOT_LOGS.map(
            (line) =>
              progress >= line.at && (
                <motion.div
                  key={line.text}
                  className="hg-loader-log-line"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="hg-loader-log-ok">[{line.tag}]</span>
                  <span>{line.text}</span>
                </motion.div>
              )
          )}
        </div>
      </div>

      <div className="hg-loader-bottom">
        <div className="hg-loader-counter-row">
          <span className="hg-loader-status">
            {progress < 100
              ? "Initializing subsystems…"
              : "Ready — launching view"}
          </span>
          <div className="hg-loader-pct">
            {padded}
            <span>%</span>
          </div>
        </div>
        <div className="hg-loader-track">
          <motion.div
            className="hg-loader-fill"
            style={{ scaleX: progress / 100 }}
          />
        </div>
      </div>
    </motion.div>
  );
}
