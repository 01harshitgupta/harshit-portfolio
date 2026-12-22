import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { journeyEntries, roadmapBuckets } from "../../data/portfolioData";
import "./JourneySection.css";

gsap.registerPlugin(ScrollTrigger);

export default function JourneySection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const progress = progressRef.current;
    if (!timeline || !progress) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timeline,
            start: "top 65%",
            end: "bottom 55%",
            scrub: true,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="log" className="pf-journey">
      <div className="pf-container">
        <div className="pf-journey-header">
          <div>
            <span className="pf-eyebrow pf-eyebrow-accent">04 / JOURNEY</span>
            <h2 className="pf-section-heading">Life, as release notes.</h2>
            <p className="pf-section-sub" style={{ marginTop: "0.55rem" }}>
              Every shipped build, architecture jump, and lesson along the way.
            </p>
          </div>
          <span className="pf-journey-hint">→ SCROLL TO TRACE TIMELINE</span>
        </div>

        <div ref={timelineRef} className="pf-timeline">
          <div className="pf-timeline-rail" aria-hidden="true">
            <div ref={progressRef} className="pf-timeline-progress" />
          </div>

          {journeyEntries.map((entry) => (
            <article key={entry.version} className="pf-entry">
              <span className="pf-entry-node" aria-hidden="true" />
              <div className="pf-entry-meta">
                <span className="pf-entry-ver">{entry.version}</span>
                <span>·</span>
                <span>{entry.year}</span>
                <span className={`pf-cat-badge pf-cat-${entry.category}`}>
                  {entry.category}
                </span>
              </div>
              <h3 className="pf-entry-title">{entry.title}</h3>
              <p className="pf-entry-desc">{entry.description}</p>
            </article>
          ))}
        </div>

        <div className="pf-roadmap">
          {roadmapBuckets.map((bucket) => (
            <div key={bucket.tag} className="pf-roadmap-card">
              <div>
                <div className="pf-roadmap-head">
                  <span className={`pf-dot pf-dot-${bucket.accent}`} />
                  <span>{bucket.tag}</span>
                </div>
                <div className="pf-roadmap-sub">{bucket.subtitle}</div>
              </div>
              <ul className="pf-roadmap-list">
                {bucket.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
