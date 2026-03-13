import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';

interface Props {
  onComplete: () => void;
}

export default function OpeningZoomAnimation({ onComplete }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // ── Renderer ──────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    // ── Scene / Camera ────────────────────────────────────────────────────
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000008);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.01, 3000);
    camera.position.z = 1200;  // start: deep space

    // ── Stars ─────────────────────────────────────────────────────────────
    const starCount = 4000;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 400 + Math.random() * 1400;
      starPositions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 1.2, sizeAttenuation: true, transparent: true, opacity: 0.85 });
    scene.add(new THREE.Points(starGeo, starMat));

    // ── Earth ─────────────────────────────────────────────────────────────
    const earthRadius = 80;
    const earthGeo = new THREE.SphereGeometry(earthRadius, 96, 96);

    // Procedural Earth texture via canvas
    const texSize = 1024;
    const tex2d = document.createElement('canvas');
    tex2d.width = texSize;
    tex2d.height = texSize / 2;
    const ctx = tex2d.getContext('2d')!;

    // Ocean base
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, texSize / 2);
    oceanGrad.addColorStop(0, '#0a1a3f');
    oceanGrad.addColorStop(0.5, '#0d2d5e');
    oceanGrad.addColorStop(1, '#0a1a3f');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, texSize, texSize / 2);

    // Land masses (noise blobs)
    const landColors = ['#2d5a1b', '#3a7a24', '#1a4010', '#4a8a32', '#255215'];
    const continents = [
      { x: 0.22, y: 0.35, rx: 0.08, ry: 0.18 },   // Americas
      { x: 0.18, y: 0.55, rx: 0.06, ry: 0.12 },   // S. America
      { x: 0.50, y: 0.38, rx: 0.10, ry: 0.14 },   // Europe/Africa
      { x: 0.56, y: 0.60, rx: 0.07, ry: 0.14 },   // Africa
      { x: 0.70, y: 0.38, rx: 0.14, ry: 0.12 },   // Asia
      { x: 0.80, y: 0.65, rx: 0.07, ry: 0.09 },   // Australia
    ];
    const H = texSize / 2;
    continents.forEach((c, i) => {
      const grad = ctx.createRadialGradient(c.x * texSize, c.y * H, 0, c.x * texSize, c.y * H, c.rx * texSize);
      grad.addColorStop(0, landColors[i % landColors.length]);
      grad.addColorStop(0.7, landColors[(i + 2) % landColors.length]);
      grad.addColorStop(1, 'transparent');
      ctx.save();
      ctx.scale(1, c.ry / c.rx);
      ctx.beginPath();
      ctx.ellipse(c.x * texSize, (c.y * H) / (c.ry / c.rx), c.rx * texSize, c.rx * texSize, 0, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    });

    // Ice caps
    const iceCap = (yFrac: number, h: number) => {
      const iceGrad = ctx.createLinearGradient(0, yFrac * H, 0, (yFrac + h) * H);
      iceGrad.addColorStop(0, 'rgba(200,230,255,0.9)');
      iceGrad.addColorStop(1, 'rgba(180,220,255,0)');
      ctx.fillStyle = iceGrad;
      ctx.fillRect(0, yFrac * H, texSize, h * H);
    };
    iceCap(0, 0.08);
    iceCap(0.92, 0.08);

    const earthTex = new THREE.CanvasTexture(tex2d);

    // Bump map (slightly different noise for terrain feel)
    const earthMat = new THREE.MeshPhongMaterial({
      map: earthTex,
      specular: new THREE.Color(0x222244),
      shininess: 20,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    scene.add(earthMesh);

    // ── Atmosphere glow ───────────────────────────────────────────────────
    const atmosGeo = new THREE.SphereGeometry(earthRadius * 1.06, 64, 64);
    const atmosMat = new THREE.MeshPhongMaterial({
      color: 0x3399ff,
      transparent: true,
      opacity: 0.12,
      side: THREE.FrontSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    scene.add(new THREE.Mesh(atmosGeo, atmosMat));

    // Outer glow ring
    const glowGeo = new THREE.SphereGeometry(earthRadius * 1.15, 64, 64);
    const glowMat = new THREE.MeshPhongMaterial({
      color: 0x1166cc,
      transparent: true,
      opacity: 0.06,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    scene.add(new THREE.Mesh(glowGeo, glowMat));

    // ── City lights overlay ───────────────────────────────────────────────
    const lightCount = 600;
    const lightPositions = new Float32Array(lightCount * 3);
    for (let i = 0; i < lightCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() * 0.7 + 0.15) * Math.PI; // avoid poles
      const r = earthRadius * 1.002;
      lightPositions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      lightPositions[i * 3 + 1] = r * Math.cos(phi);
      lightPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const lightGeo = new THREE.BufferGeometry();
    lightGeo.setAttribute('position', new THREE.BufferAttribute(lightPositions, 3));
    const lightMat = new THREE.PointsMaterial({
      color: 0xffe066,
      size: 0.6,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    scene.add(new THREE.Points(lightGeo, lightMat));

    // ── Lighting ──────────────────────────────────────────────────────────
    const sunLight = new THREE.DirectionalLight(0xffffff, 2.0);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);
    scene.add(new THREE.AmbientLight(0x111133, 0.8));

    // ── Animation loop ────────────────────────────────────────────────────
    const ANIM_DURATION = 3000;   // ms total zoom
    const FADE_START    = 2600;   // ms when overlay begins fading
    const startTime = performance.now();
    let raf: number;
    let completed = false;

    function easeInExpo(t: number) {
      return t === 0 ? 0 : Math.pow(2, 10 * t - 10);
    }

    function tick() {
      const elapsed = performance.now() - startTime;
      const t = Math.min(elapsed / ANIM_DURATION, 1);
      const eased = easeInExpo(t);

      // Camera zoom: 1200 → 140 (just above surface)
      camera.position.z = 1200 - eased * (1200 - 140);
      // Very subtle Earth rotation
      earthMesh.rotation.y = elapsed * 0.00008;

      // Stars fade out as we get close
      starMat.opacity = Math.max(0, 0.85 - eased * 1.1);

      renderer.render(scene, camera);

      if (elapsed >= FADE_START && !completed) {
        completed = true;
        setFading(true);
      }

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    }

    raf = requestAnimationFrame(tick);

    // Handle resize
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      earthMat.dispose();
      earthTex.dispose();
      atmosMat.dispose();
      glowMat.dispose();
      starMat.dispose();
      lightMat.dispose();
    };
  }, []);

  return (
    <motion.div
      key="zoom-overlay"
      initial={{ opacity: 1 }}
      animate={fading ? { opacity: 0, scale: 1.04 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
      onAnimationComplete={() => { if (fading) onComplete(); }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        pointerEvents: 'all',
        background: '#000008',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ display: 'block', width: '100%', height: '100%' }}
      />

      {/* Subtle scanline vignette for cinematic feel */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.65) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Location text */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: fading ? 0 : 0.7, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        style={{
          position: 'absolute',
          bottom: 36,
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'monospace',
          fontSize: '11px',
          letterSpacing: '4px',
          color: '#7abaff',
          textTransform: 'uppercase',
          pointerEvents: 'none',
        }}
      >
        ◉ &nbsp; Locating · · ·
      </motion.div>
    </motion.div>
  );
}
