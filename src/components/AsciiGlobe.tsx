'use client';

import { useEffect, useRef } from 'react';
import landMask from '@/lib/earth-land.json';
import { surfaceLocation } from '@/lib/globe';

const LATITUDE = 20;
const START_LONGITUDE = -105;
const DEGREES_PER_SECOND = 8;
const RAMP = ':;=+*#%@';

/** A slowly spinning ASCII Earth. Reduced motion renders one still frame. */
export function AsciiGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current, ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = media.matches, visible = true, dirty = true;
    let longitude = START_LONGITUDE, width = 600, height = 470, frame = 0, last = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width; height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr; canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirty = true;
    };
    const render = () => {
      const radius = Math.min(width * .44, height * .46), cx = width / 2, cy = height / 2;
      const cell = width < 450 ? 4.5 : 6.2, line = cell * 1.55;
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${cell * 1.65}px 'Courier New',monospace`;
      ctx.textAlign = 'center';
      for (let row = -Math.ceil(radius / line); row <= Math.ceil(radius / line); row++) {
        for (let col = -Math.ceil(radius / cell); col <= Math.ceil(radius / cell); col++) {
          const x = col * cell / radius, y = -row * line / radius;
          if (x * x + y * y > 1) continue;
          const point = surfaceLocation(x, y, LATITUDE, longitude);
          const gx = Math.min(359, Math.max(0, Math.floor(point.longitude + 180)));
          const gy = Math.min(179, Math.max(0, Math.floor(90 - point.latitude)));
          if (landMask[gy][gx] === '1') {
            const shade = Math.max(0, Math.min(1, .3 + point.depth * .65 - x * .18));
            const tone = Math.round(90 + shade * 135);
            ctx.fillStyle = `rgb(${tone},${tone},${tone})`;
            ctx.fillText(RAMP[Math.floor(shade * (RAMP.length - 1))], cx + col * cell, cy + row * line);
          } else {
            const grid = Math.abs(point.latitude % 30) < 1.3 || Math.abs(point.longitude % 30) < 1.3;
            if (grid || (row + col) % 3 === 0) {
              ctx.fillStyle = grid ? '#414141' : '#222222';
              ctx.fillText(grid ? '+' : '.', cx + col * cell, cy + row * line);
            }
          }
        }
      }
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius + 5, radius + 5, 0, 0, Math.PI * 2);
      ctx.strokeStyle = '#1c1c1c'; ctx.lineWidth = 1; ctx.stroke();
      dirty = false;
    };
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (document.hidden || !visible) { last = 0; return; }
      if (now - last < 1000 / 24) return;
      const dt = last ? Math.min((now - last) / 1000, .08) : 0;
      last = now;
      if (reduced) { if (dirty) render(); return; }
      longitude = ((longitude + dt * DEGREES_PER_SECOND + 540) % 360) - 180;
      render();
    };

    const observer = new ResizeObserver(resize); observer.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; last = 0; });
    intersection.observe(canvas);
    const preference = () => { reduced = media.matches; dirty = true; };
    media.addEventListener('change', preference);
    resize();
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect(); intersection.disconnect();
      media.removeEventListener('change', preference);
    };
  }, []);

  return <canvas ref={canvasRef} className="globe-canvas" role="img" aria-label="A slowly rotating Earth drawn in ASCII characters." />;
}
