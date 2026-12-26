import { useEffect, useRef } from 'react';

export function SplitHeroCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId;
    let t = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * ratio;
      canvas.height = canvas.offsetHeight * ratio;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);

      const gLeft = ctx.createLinearGradient(0, 0, w * 0.5, h);
      gLeft.addColorStop(0, '#070c1b');
      gLeft.addColorStop(1, '#05060a');
      ctx.fillStyle = gLeft;
      ctx.fillRect(0, 0, w * 0.5, h);

      const gRight = ctx.createLinearGradient(w * 0.5, 0, w, h);
      gRight.addColorStop(0, '#05060a');
      gRight.addColorStop(1, '#051511');
      ctx.fillStyle = gRight;
      ctx.fillRect(w * 0.5, 0, w * 0.5, h);

      ctx.strokeStyle = 'rgba(245, 196, 81, 0.75)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      let x = w * 0.25;
      let y = 0;
      ctx.moveTo(x, y);
      while (y < h) {
        y += h / 12;
        x += Math.sin(t * 2 + y * 0.02) * 26;
        ctx.lineTo(x, y);
      }
      ctx.stroke();

      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = `rgba(24, 224, 155, ${0.35 + i * 0.15})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let px = w * 0.5; px <= w; px += 24) {
          const py = h * 0.5 + Math.sin(px * 0.012 + t + i) * (50 + i * 28);
          if (px === w * 0.5) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      if (!reduced) {
        t += 0.02;
        frameId = requestAnimationFrame(draw);
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full opacity-80" aria-hidden="true" />;
}