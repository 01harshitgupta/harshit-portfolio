import { useState } from "react";
import { approachItems } from "../../data/portfolioData";
import "./ApproachSection.css";

export default function ApproachSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="method" className="pf-approach">
      <div className="pf-container">
        <div className="pf-approach-header">
          <span className="pf-eyebrow pf-eyebrow-accent">02 / APPROACH</span>
          <h2 className="pf-section-heading">The principles I build on.</h2>
        </div>

        <div className="pf-method-list" onPointerMove={handlePointerMove}>
          {approachItems.map((item, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={item.number}
                type="button"
                className={`pf-method-row ${isActive ? "is-active" : ""}`}
                aria-expanded={isActive}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="pf-method-num">{item.number}</span>
                <div className="pf-method-content">
                  <span className="pf-method-title">{item.title}</span>
                  <div className="pf-method-expand">
                    <div className="pf-method-expand-inner">
                      <p className="pf-method-summary">{item.summary}</p>
                      <span className="pf-method-proof">{item.proof}</span>
                    </div>
                  </div>
                </div>
                <span className="pf-method-plus" aria-hidden="true">+</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
