import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { FiFileText, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../../data/portfolioData";
import "./ContactSection.css";

const BUBBLE_LINES = [
  "Let's meet over a coffee!",
  "Got a hard problem to build?",
  "Ping me — I reply fast.",
  "still here? say hi!",
];

export default function ContactSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [bubble, setBubble] = useState(BUBBLE_LINES[0]);
  const [copied, setCopied] = useState(false);
  const pulseRef = useRef(0);

  useEffect(() => {
    let idx = 0;
    const timer = window.setInterval(() => {
      idx = (idx + 1) % BUBBLE_LINES.length;
      setBubble(BUBBLE_LINES[idx]);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 2, 0.1, 100);
      camera.position.set(0, 0.15, 5.2);

      // Lighting rig
      scene.add(new THREE.AmbientLight(0xbcd0ff, 0.65));
      const keyLight = new THREE.DirectionalLight(0x6f95ff, 2.2);
      keyLight.position.set(3, 4, 4);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x6d4aff, 1.5);
      rimLight.position.set(-4, 2, -2);
      scene.add(rimLight);

      // Spherical cute robot mascot
      const bot = new THREE.Group();
      bot.position.y = -0.25;
      scene.add(bot);

      const shellMat = new THREE.MeshStandardMaterial({
        color: 0x161f38,
        roughness: 0.28,
        metalness: 0.68,
      });
      const bodyGeo = new THREE.SphereGeometry(0.95, 48, 48);
      const body = new THREE.Mesh(bodyGeo, shellMat);
      bot.add(body);

      // Glossy visor faceplate
      const visorGeo = new THREE.SphereGeometry(0.76, 36, 28, 0, Math.PI * 2, 0.55, 1.35);
      const visorMat = new THREE.MeshStandardMaterial({
        color: 0x050811,
        roughness: 0.12,
        metalness: 0.9,
      });
      const visor = new THREE.Mesh(visorGeo, visorMat);
      visor.rotation.x = Math.PI * 0.5;
      visor.position.z = 0.26;
      bot.add(visor);

      // Glowing electric-blue eyes
      const eyeMat = new THREE.MeshBasicMaterial({ color: 0x67b8ff });
      const eyeGeo = new THREE.SphereGeometry(0.115, 20, 20);
      const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
      leftEye.position.set(-0.27, 0.08, 0.9);
      const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
      rightEye.position.set(0.27, 0.08, 0.9);
      bot.add(leftEye, rightEye);

      // Side ear pods
      const earGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.18, 24);
      const earMat = new THREE.MeshStandardMaterial({
        color: 0x4d7cff,
        roughness: 0.3,
        metalness: 0.6,
        emissive: 0x1d3b99,
        emissiveIntensity: 0.6,
      });
      const leftEar = new THREE.Mesh(earGeo, earMat);
      leftEar.rotation.z = Math.PI / 2;
      leftEar.position.set(-0.98, 0.05, 0);
      const rightEar = new THREE.Mesh(earGeo, earMat);
      rightEar.rotation.z = Math.PI / 2;
      rightEar.position.set(0.98, 0.05, 0);
      bot.add(leftEar, rightEar);

      // Antennae with glowing tips
      const stemGeo = new THREE.CylinderGeometry(0.025, 0.03, 0.42, 12);
      const stemMat = new THREE.MeshStandardMaterial({ color: 0x9cb4ff, metalness: 0.7 });
      const tipGeo = new THREE.SphereGeometry(0.065, 16, 16);
      const tipMat = new THREE.MeshBasicMaterial({ color: 0x6d9eff });

      const antLeft = new THREE.Group();
      antLeft.position.set(-0.34, 0.88, -0.05);
      antLeft.rotation.z = 0.28;
      const stemL = new THREE.Mesh(stemGeo, stemMat);
      stemL.position.y = 0.18;
      const tipL = new THREE.Mesh(tipGeo, tipMat);
      tipL.position.y = 0.4;
      antLeft.add(stemL, tipL);

      const antRight = new THREE.Group();
      antRight.position.set(0.34, 0.88, -0.05);
      antRight.rotation.z = -0.28;
      const stemR = new THREE.Mesh(stemGeo, stemMat);
      stemR.position.y = 0.18;
      const tipR = new THREE.Mesh(tipGeo, tipMat);
      tipR.position.y = 0.4;
      antRight.add(stemR, tipR);
      bot.add(antLeft, antRight);

      // Soft ground halo ring
      const haloGeo = new THREE.RingGeometry(0.75, 1.02, 48);
      const haloMat = new THREE.MeshBasicMaterial({
        color: 0x4d7cff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.22,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.rotation.x = -Math.PI / 2;
      halo.position.y = -1.35;
      scene.add(halo);

      const targetRot = { x: 0, y: 0 };
      const onPointerMove = (e: PointerEvent) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        targetRot.y = THREE.MathUtils.clamp(nx * 0.52, -0.52, 0.52);
        targetRot.x = THREE.MathUtils.clamp(ny * 0.26, -0.25, 0.25);
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      const resize = () => {
        if (!renderer) return;
        const w = canvas.clientWidth || 560;
        const h = canvas.clientHeight || 270;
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

        bot.rotation.y += (targetRot.y - bot.rotation.y) * 0.08;
        bot.rotation.x += (targetRot.x - bot.rotation.x) * 0.08;

        const bounce = pulseRef.current > 0 ? Math.sin(pulseRef.current * Math.PI) * 0.28 : 0;
        if (pulseRef.current > 0) pulseRef.current = Math.max(0, pulseRef.current - 0.045);

        bot.position.y = -0.24 + Math.sin(t * 2.1) * 0.08 + bounce;
        antLeft.rotation.z = 0.28 + Math.sin(t * 3.1) * 0.06;
        antRight.rotation.z = -0.28 - Math.sin(t * 3.1) * 0.06;

        // Occasional natural blink
        const blinkPhase = t % 4.2;
        const eyeScaleY = blinkPhase > 4.02 ? 0.14 : 1;
        leftEye.scale.y = eyeScaleY;
        rightEye.scale.y = eyeScaleY;

        halo.scale.setScalar(1 + Math.sin(t * 2.1) * 0.06);

        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointerMove);
        bodyGeo.dispose();
        shellMat.dispose();
        visorGeo.dispose();
        visorMat.dispose();
        eyeGeo.dispose();
        eyeMat.dispose();
        earGeo.dispose();
        earMat.dispose();
        stemGeo.dispose();
        stemMat.dispose();
        tipGeo.dispose();
        tipMat.dispose();
        haloGeo.dispose();
        haloMat.dispose();
        renderer?.dispose();
      };
    } catch {
      return;
    }
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setBubble("Email copied! Talk soon.");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleMascotClick = () => {
    pulseRef.current = 1;
    setBubble("Boop! Let's ship something awesome.");
  };

  return (
    <section id="contact" className="pf-contact">
      <div className="pf-container pf-contact-inner">
        <span className="pf-eyebrow pf-eyebrow-accent">05 / SAY HELLO</span>
        <h2 className="pf-contact-heading">
          The interesting version of this site is the{" "}
          <span className="pf-contact-accent">next</span> one.
        </h2>
        <p className="pf-contact-sub">The channel&apos;s open. I reply to humans, fast.</p>

        <div className="pf-dock-card" role="group" aria-label="Contact links">
          <a
            href={`mailto:${profile.email}`}
            className="pf-dock-btn"
            aria-label="Email Harshit Gupta"
            title="Email"
          >
            <FiMail />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="pf-dock-btn"
            aria-label="GitHub"
            title="GitHub"
          >
            <FiGithub />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="pf-dock-btn"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <FiLinkedin />
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="pf-dock-btn"
            aria-label="Resume PDF"
            title="Resume"
          >
            <FiFileText />
          </a>
        </div>

        <button type="button" className="pf-dock-email-copy" onClick={handleCopyEmail}>
          {copied ? "✓ COPIED TO CLIPBOARD" : profile.email.toUpperCase()}
        </button>

        <div className="pf-mascot-wrap">
          <div className="pf-speech-bubble">{bubble}</div>
          <canvas
            ref={canvasRef}
            className="pf-mascot-canvas"
            onClick={handleMascotClick}
            aria-label="Interactive 3D robot mascot"
          />
        </div>
      </div>
    </section>
  );
}
