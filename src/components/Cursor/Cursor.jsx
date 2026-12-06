import { useEffect, useRef } from 'react';
import s from './Cursor.module.scss';
export default function Cursor() {
  const el = useRef(null), trail = useRef(null);
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let tx = innerWidth / 2, ty = innerHeight / 3, x = tx, y = ty, raf, last = 0;
    const move = (e) => {
      tx = e.clientX; ty = e.clientY;
      const now = performance.now();
      if (now - last < 70) return;
      last = now;
      const d = document.createElement('i');
      d.style.left = `${tx}px`; d.style.top = `${ty}px`;
      d.style.setProperty('--dx', `${(Math.random() - 0.5) * 30}px`);
      d.style.setProperty('--s', `${6 + Math.random() * 7}px`);
      d.onanimationend = () => d.remove();
      trail.current.appendChild(d);
    };
    const loop = () => { x += (tx - x) * 0.1; y += (ty - y) * 0.1; el.current.style.transform = `translate(${x}px,${y}px)`; raf = requestAnimationFrame(loop); };
    loop(); addEventListener('mousemove', move);
    return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', move); };
  }, []);
  return (<>
    <div ref={el} className={s.glow} aria-hidden="true" />
    <div ref={trail} className={s.trail} aria-hidden="true" />
  </>);
}
