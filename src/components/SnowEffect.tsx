import React, { useEffect, useRef } from 'react';
import { useSite } from '../context/SiteContext';

const SnowCanvas: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const flakes = Array.from({ length: width < 640 ? 50 : 120 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.6,
      speed: 25 + Math.random() * 45,
      phase: Math.random() * Math.PI * 2,
    }));

    let frame = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);
      // Light blue with a soft edge, so flakes show on white and dark sections
      ctx.fillStyle = 'rgba(191, 219, 254, 0.9)';
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.55)';
      for (const f of flakes) {
        f.y += f.speed * dt;
        f.x += Math.sin(now / 1000 + f.phase) * 18 * dt;
        if (f.y > height + f.r) {
          f.y = -f.r;
          f.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
};

export const SnowEffect: React.FC = () => {
  const { config } = useSite();
  return config.theme.christmasSnow ? <SnowCanvas /> : null;
};
