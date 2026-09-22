import { useEffect, useRef } from 'react';

export default function ScrollParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let scrollY = 0;
    // Every particle and line position is derived purely from scrollY, so a
    // frame drawn at the same scroll offset is pixel-identical to the last
    // one. Tracking what we last drew lets the loop idle instead of repainting
    // the full-viewport canvas 60 times a second while the visitor reads.
    let drawnAt = null;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const resize = () => {
      // Back the canvas at device resolution so the particles are not upscaled
      // from CSS pixels, then work in CSS pixels for the drawing itself.
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawnAt = null;
    };

    // Generate particles
    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * 10000,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.3 + 0.05,
    }));

    // Generate flowing lines
    const lines = Array.from({ length: 12 }, (_, i) => ({
      startX: Math.random() * window.innerWidth,
      startY: i * 800 + Math.random() * 400,
      length: Math.random() * 300 + 200,
      opacity: Math.random() * 0.08 + 0.02,
      angle: Math.random() * 0.3 - 0.15,
    }));

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const paint = () => {
      const vh = window.innerHeight;
      ctx.clearRect(0, 0, window.innerWidth, vh);

      // Draw particles — positions are in viewport space
      particles.forEach((p) => {
        // Scroll creates parallax: particle world-Y minus scrollY gives viewport-Y
        const worldY = p.y + scrollY * 0.15;
        const viewY = ((worldY % 5000) + 5000) % 5000 - scrollY * 0.85;
        // Wrap into viewport range with some margin
        const wrappedY = ((viewY % (vh + 200)) + (vh + 200)) % (vh + 200) - 100;

        const x = p.x + Math.sin(scrollY * 0.001 + p.y) * 20;
        ctx.beginPath();
        ctx.arc(x, wrappedY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.fill();
      });

      // Draw flowing lines
      lines.forEach((line) => {
        const worldY = line.startY + scrollY * 0.08;
        const viewY = ((worldY % 5000) + 5000) % 5000 - scrollY * 0.92;
        const wrappedY = ((viewY % (vh + 600)) + (vh + 600)) % (vh + 600) - 300;

        ctx.beginPath();
        ctx.moveTo(line.startX, wrappedY);
        ctx.lineTo(
          line.startX + Math.cos(line.angle) * line.length,
          wrappedY + Math.sin(line.angle) * line.length
        );
        ctx.strokeStyle = `rgba(255, 255, 255, ${line.opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      drawnAt = scrollY;
    };

    const frame = () => {
      if (scrollY !== drawnAt) paint();
      animationId = requestAnimationFrame(frame);
    };

    // Reduced motion keeps the texture but drops the parallax: one static
    // frame, no scroll listener, no animation loop.
    const start = () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('scroll', onScroll);
      resize();
      if (reduceMotion.matches) {
        scrollY = 0;
        paint();
        return;
      }
      scrollY = window.scrollY;
      window.addEventListener('scroll', onScroll, { passive: true });
      frame();
    };

    start();
    window.addEventListener('resize', resize);
    reduceMotion.addEventListener('change', start);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      reduceMotion.removeEventListener('change', start);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{ opacity: 0.6 }}
    />
  );
}
