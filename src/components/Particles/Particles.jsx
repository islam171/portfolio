import { useEffect, useRef } from 'react';
import s from './Particles.module.scss';
export default function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = ref.current, x = c.getContext('2d');
    let w, h, raf, mx = -999, my = -999;
    const size = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; };
    size();
    const N = Math.min(70, Math.floor(w / 18));
    const p = Array.from({ length: N }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4 }));
    const move = (e) => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const line = (a, b, d, max, k) => { x.globalAlpha = (1 - d / max) * k; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); };
    const tick = () => {
      const col = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
      x.clearRect(0, 0, w, h); x.fillStyle = col; x.strokeStyle = col;
      p.forEach((a, i) => {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        x.globalAlpha = 0.7; x.beginPath(); x.arc(a.x, a.y, 2, 0, 6.3); x.fill();
        for (let j = i + 1; j < N; j++) { const d = Math.hypot(a.x - p[j].x, a.y - p[j].y); if (d < 110) line(a, p[j], d, 110, 0.35); }
        const dm = Math.hypot(a.x - mx, a.y - my);
        if (dm < 170) { line(a, { x: mx, y: my }, dm, 170, 0.7); a.x += (mx - a.x) * 0.005; a.y += (my - a.y) * 0.005; }
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    addEventListener('resize', size); addEventListener('mousemove', move);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('mousemove', move); };
  }, []);
  return <canvas ref={ref} className={s.canvas} aria-hidden="true" />;
}
