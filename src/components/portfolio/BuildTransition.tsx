import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./BuildTransition.css";

gsap.registerPlugin(ScrollTrigger);

export default function BuildTransition() {
  const stageRef = useRef<HTMLElement | null>(null);
  const leftRef = useRef<HTMLSpanElement | null>(null);
  const rightRef = useRef<HTMLSpanElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "+=110%",
          scrub: 0.75,
          pin: true,
        },
      });

      if (leftRef.current) {
        tl.fromTo(
          leftRef.current,
          { xPercent: -48, opacity: 0.35 },
          { xPercent: 0, opacity: 1, ease: "none" },
          0
        );
      }
      if (rightRef.current) {
        tl.fromTo(
          rightRef.current,
          { xPercent: 48, opacity: 0.35 },
          { xPercent: 0, opacity: 1, ease: "none" },
          0
        );
      }
      if (ringRef.current) {
        tl.fromTo(
          ringRef.current,
          { scale: 0.65, opacity: 0.35 },
          { scale: 1.08, opacity: 1, ease: "none" },
          0
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={stageRef} className="pf-build-stage" aria-label="Let's build">
      <div ref={ringRef} className="pf-build-ring" aria-hidden="true" />
      <div className="pf-build-words">
        <span ref={leftRef} className="pf-build-word pf-build-left">
          Let&apos;s
        </span>
        <span ref={rightRef} className="pf-build-word pf-build-right">
          build
        </span>
      </div>
      <span className="pf-build-caption">( keep scrolling )</span>
    </section>
  );
}
