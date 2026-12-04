import React, { useEffect, useRef } from 'react';

export default function ThreeBackground({ isLightMode }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // 3D Ambient Particles
    const PARTICLE_COUNT = 85;
    const particles = [];
    const colors = isLightMode
      ? ['rgba(180, 140, 50, 0.48)', 'rgba(212, 175, 55, 0.42)', 'rgba(160, 115, 30, 0.35)']
      : ['rgba(255, 230, 140, 0.65)', 'rgba(212, 175, 55, 0.55)', 'rgba(240, 200, 90, 0.4)'];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: (Math.random() - 0.5) * width * 1.5,
        y: (Math.random() - 0.5) * height * 1.5,
        z: Math.random() * 800 + 200,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4 - 0.2,
        size: Math.random() * 2.2 + 0.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        sparkleSpeed: Math.random() * 0.04 + 0.01,
        sparklePhase: Math.random() * Math.PI * 2,
      });
    }

    // Interactive Touch / Click Sparkles & Golden Ripples
    const bursts = [];
    const ripples = [];

    const spawnTouchSparks = (clientX, clientY, count = 8, withRipple = false) => {
      for (let i = 0; i < count; i++) {
        if (bursts.length > 140) bursts.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2.6 + 0.7;
        bursts.push({
          x: clientX,
          y: clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          size: Math.random() * 2.8 + 1.4,
          alpha: 1,
          decay: Math.random() * 0.02 + 0.018,
          isGold: Math.random() > 0.25,
        });
      }
      if (withRipple) {
        if (ripples.length > 12) ripples.shift();
        ripples.push({
          x: clientX,
          y: clientY,
          radius: 6,
          maxRadius: 68,
          alpha: 0.65,
        });
      }
    };

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollOffset = window.scrollY * 0.05;
    let lastTrailTime = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX - width / 2) * 0.08;
      targetMouseY = (e.clientY - height / 2) * 0.08;
      const now = performance.now();
      if (now - lastTrailTime > 38) {
        lastTrailTime = now;
        spawnTouchSparks(e.clientX, e.clientY, 2, false);
      }
    };

    const handlePointerDown = (e) => {
      targetMouseX = (e.clientX - width / 2) * 0.08;
      targetMouseY = (e.clientY - height / 2) * 0.08;
      spawnTouchSparks(e.clientX, e.clientY, 12, true);
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        const t = e.touches[0];
        targetMouseX = (t.clientX - width / 2) * 0.1;
        targetMouseY = (t.clientY - height / 2) * 0.1;
        const now = performance.now();
        if (now - lastTrailTime > 35) {
          lastTrailTime = now;
          spawnTouchSparks(t.clientX, t.clientY, 3, false);
        }
      }
    };

    const handleScroll = () => {
      scrollOffset = window.scrollY * 0.04;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    let angle = 0;

    const render = () => {
      angle += 0.003;
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2 + mouseX;
      const cy = height / 2 + mouseY - (scrollOffset % 60);
      const fov = 400;

      // Subtle rotating golden sacred geometry rings in deep background
      ctx.save();
      ctx.translate(cx, height / 2 + mouseY);
      ctx.rotate(angle + scrollOffset * 0.008);
      ctx.strokeStyle = isLightMode ? 'rgba(185, 138, 32, 0.08)' : 'rgba(212, 175, 55, 0.09)';
      ctx.lineWidth = 1.2;

      ctx.beginPath();
      ctx.arc(0, 0, Math.min(width * 0.42, 320), 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, Math.min(width * 0.28, 220), 0, Math.PI * 2);
      ctx.setLineDash([8, 12]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Render 3D ambient particles
      particles.sort((a, b) => b.z - a.z);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.sparklePhase += p.sparkleSpeed;

        if (p.y < -height) p.y = height;
        if (p.x < -width) p.x = width;
        if (p.x > width) p.x = -width;

        const scale = fov / (fov + p.z);
        const projX = cx + p.x * scale;
        const projY = cy + p.y * scale;
        const projSize = Math.max(0.6, p.size * scale * (1 + 0.3 * Math.sin(p.sparklePhase)));

        if (projX >= 0 && projX <= width && projY >= 0 && projY <= height) {
          ctx.beginPath();
          ctx.arc(projX, projY, projSize, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();

          if (projSize > 1.8) {
            ctx.beginPath();
            ctx.arc(projX, projY, projSize * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = isLightMode ? 'rgba(212, 175, 55, 0.08)' : 'rgba(212, 175, 55, 0.12)';
            ctx.fill();
          }
        }
      }

      // Render interactive touch ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.4;
        r.alpha -= 0.022;
        if (r.alpha <= 0 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isLightMode
          ? `rgba(175, 125, 20, ${r.alpha})`
          : `rgba(246, 232, 177, ${r.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Render interactive touch stardust bursts
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.04; // Gentle gravity
        b.alpha -= b.decay;
        if (b.alpha <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
        ctx.fillStyle = b.isGold
          ? `rgba(212, 175, 55, ${b.alpha})`
          : `rgba(255, 244, 194, ${b.alpha})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLightMode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-700"
      aria-hidden="true"
    />
  );
}
