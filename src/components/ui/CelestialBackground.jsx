import React, { useEffect, useRef } from 'react';

/**
 * Layer 1: Subtle Global Celestial Atmosphere
 * Deep midnight navy undertones with faint ambient blue/violet radial lighting
 * and sparse, slow-drifting celestial dust particles.
 * Respects prefers-reduced-motion, pauses on hidden tabs, and falls back to static CSS gradients.
 */
export function CelestialBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = null;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];

    const createParticles = (w, h) => {
      const isCompact = w < 768;
      const count = isCompact ? 38 : 76;
      const palette = [
        '226, 232, 240', // soft slate-white
        '147, 197, 253', // cool faint blue
        '196, 181, 253', // occasional subtle violet
      ];

      const list = [];
      for (let i = 0; i < count; i++) {
        const toneIdx = i % 7 === 0 ? 2 : i % 3 === 0 ? 1 : 0;
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          radius: 0.55 + Math.random() * 1.15,
          baseAlpha: 0.08 + Math.random() * 0.24,
          twinkleSpeed: 0.004 + Math.random() * 0.009,
          twinklePhase: Math.random() * Math.PI * 2,
          shouldShimmer: i % 3 === 0,
          vx: (Math.random() - 0.35) * 0.06,
          vy: 0.04 + Math.random() * 0.09,
          rgb: palette[toneIdx],
        });
      }
      return list;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const renderFrame = (tick) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.y > height + 4) {
            p.y = -4;
            p.x = Math.random() * width;
          }
          if (p.x > width + 4) p.x = -4;
          if (p.x < -4) p.x = width + 4;
        }

        const shimmer =
          p.shouldShimmer && !prefersReduced
            ? 0.65 + 0.35 * Math.sin(tick * p.twinkleSpeed + p.twinklePhase)
            : 1;
        const alpha = p.baseAlpha * shimmer;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.rgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    let tick = 0;
    const loop = () => {
      if (document.hidden || prefersReduced) {
        animationFrameId = null;
        return;
      }
      tick += 1;
      renderFrame(tick);
      animationFrameId = requestAnimationFrame(loop);
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && !prefersReduced && !animationFrameId) {
        animationFrameId = requestAnimationFrame(loop);
      }
    };

    resize();
    renderFrame(0);
    if (!prefersReduced) {
      animationFrameId = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #02040a 0%, #040814 48%, #02040b 100%)',
      }}
    >
      {/* Subtle Ambient Midnight Illumination (Faint Blue & Violet Radial Bloom) */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(ellipse 70% 50% at 22% 14%, rgba(56, 139, 253, 0.055), transparent 70%)',
            'radial-gradient(ellipse 65% 55% at 78% 36%, rgba(139, 92, 246, 0.045), transparent 72%)',
            'radial-gradient(ellipse 60% 50% at 35% 82%, rgba(37, 99, 235, 0.04), transparent 70%)',
          ].join(', '),
        }}
      />

      {/* Sparse Slow-Drifting Celestial Dust Canvas */}
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
