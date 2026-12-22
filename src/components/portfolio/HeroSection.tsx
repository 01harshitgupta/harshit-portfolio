import { useEffect, useRef } from "react";
import * as THREE from "three";
import { profile, stripItems } from "../../data/portfolioData";
import "./HeroSection.css";

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.z = 8;

      const count = 110;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 18;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        size: 0.045,
        color: 0x6f95ff,
        transparent: true,
        opacity: 0.5,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      const mouse = { x: 0, y: 0 };
      const onPointerMove = (e: PointerEvent) => {
        mouse.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
        mouse.y = (e.clientY / window.innerHeight - 0.5) * 0.4;
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      const resize = () => {
        if (!renderer) return;
        const w = canvas.clientWidth || window.innerWidth;
        const h = canvas.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      window.addEventListener("resize", resize);

      const clock = new THREE.Clock();
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        points.rotation.y = t * 0.025 + mouse.x * 0.25;
        points.rotation.x = Math.sin(t * 0.15) * 0.04 - mouse.y * 0.18;
        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointerMove);
        geometry.dispose();
        material.dispose();
        renderer?.dispose();
      };
    } catch {
      // Fallback cleanly when WebGL is unavailable
      return;
    }
  }, []);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const repeatedStrip = [...stripItems, ...stripItems];

  return (
    <section id="top" className="pf-hero">
      <canvas ref={canvasRef} className="pf-hero-canvas" aria-hidden="true" />
      <div className="pf-hero-rings" aria-hidden="true" />

      <div className="pf-hero-center">
        <span className="pf-eyebrow pf-hero-eyebrow">{profile.eyebrow}</span>
        <h1 className="pf-hero-title">{profile.name}</h1>
        <p className="pf-hero-tagline">{profile.tagline}</p>

        <div className="pf-hero-ctas">
          <button
            type="button"
            className="pf-pill-btn"
            onClick={() => scrollTo("#work")}
          >
            <span className="pf-dot pf-dot-blue" />
            <span>See the work</span>
            <span className="pf-arrow" aria-hidden="true">→</span>
          </button>

          <button
            type="button"
            className="pf-pill-btn"
            onClick={() => scrollTo("#contact")}
          >
            <span className="pf-dot pf-dot-violet" />
            <span>Let&apos;s talk</span>
            <span className="pf-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div className="pf-hero-strip-wrap" aria-label="Featured projects preview">
        <div className="pf-hero-strip">
          {repeatedStrip.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              className="pf-strip-card"
              onClick={() => scrollTo(`#project-${item.id}`)}
            >
              <div className="pf-strip-art" data-id={item.id}>
                <span className="pf-strip-art-word">{item.tag}</span>
              </div>
              <div className="pf-strip-meta">
                <div className="pf-strip-row">
                  <span className="pf-strip-title">{item.title}</span>
                  <span className="pf-strip-status">{item.status}</span>
                </div>
                <div className="pf-strip-sub">{item.sub}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
