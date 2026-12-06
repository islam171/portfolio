import { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { skills } from '../../data/profile';
import { icons } from '../../data/icons';
import Particles from '../Particles/Particles';
import photo from '../../assets/kabden.jpg';
import s from './Hero.module.scss';
const NAME = 'Kabden Islam';
const sparks = [[6, 8, 16, 0], [90, 16, 11, 0.7], [95, 70, 18, 1.4], [2, 78, 10, 2], [48, -7, 12, 1]];
export default function Hero() {
  const { t } = useApp();
  const roles = t.hero.roles;
  const [i, setI] = useState(0), [n, setN] = useState(0), [del, setDel] = useState(false);
  const card = useRef(null), root = useRef(null);
  const [burst, setBurst] = useState(0);
  useEffect(() => {
    const w = roles[i % roles.length];
    const id = setTimeout(() => {
      if (!del && n < w.length) setN(n + 1);
      else if (!del) setDel(true);
      else if (n > 0) setN(n - 1);
      else { setDel(false); setI(i + 1); }
    }, del ? 30 : n === w.length ? 1400 : 65);
    return () => clearTimeout(id);
  }, [n, del, i, roles]);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf;
    const f = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => root.current?.style.setProperty('--sy', Math.min(scrollY, innerHeight))); };
    addEventListener('scroll', f, { passive: true });
    return () => { removeEventListener('scroll', f); cancelAnimationFrame(raf); };
  }, []);
  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    card.current.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
  };
  const names = skills.core.map(([k]) => k);
  let idx = 0;
  const fade = (k) => ({ className: s.fade, style: { '--k': k } });
  return (
    <section id="top" ref={root} className={s.hero}>
      <Particles />
      <svg className={s.court} viewBox="0 0 800 500" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <rect x="20" y="20" width="760" height="460" pathLength="1" />
        <line x1="400" y1="20" x2="400" y2="480" pathLength="1" />
        <circle cx="400" cy="250" r="70" pathLength="1" />
        <rect x="20" y="170" width="170" height="160" pathLength="1" />
        <rect x="610" y="170" width="170" height="160" pathLength="1" />
        <path d="M20 70H110A190 190 0 0 1 110 430H20" pathLength="1" />
        <path d="M780 70H690A190 190 0 0 0 690 430H780" pathLength="1" />
      </svg>
      <div className={`container ${s.grid}`}>
        <div>
          <p {...fade(0)} className={`${s.hi} ${s.fade}`}>{t.hero.hi}</p>
          <h1 className={s.name} aria-label={NAME}>
            {NAME.split(' ').map((w) => (
              <span key={w} className={s.word} aria-hidden="true">
                {w.split('').map((ch) => <span key={idx} style={{ '--i': idx++ }}>{ch}</span>)}
              </span>))}
          </h1>
          <p {...fade(3)} className={`${s.role} ${s.fade}`}>{roles[i % roles.length].slice(0, n)}<span className={s.caret} /></p>
          <p {...fade(4)} className={`${s.lead} ${s.fade}`}>{t.hero.lead}</p>
          <a href="#projects" {...fade(5)} className={`${s.cta} ${s.fade}`}>{t.hero.cta}</a>
        </div>
        <div className={s.photoWrap} onClick={() => setBurst((b) => b + 1)} onMouseMove={tilt} onMouseLeave={() => (card.current.style.transform = '')}>
          <div ref={card} className={s.card}>
            <div className={s.glow} />
            <div className={s.ring} />
            <img src={photo} alt="Kabden Islam" width="640" height="640" className={s.photo} />
            {sparks.map(([l, tp, z, d], k) => <i key={k} className={s.spark} aria-hidden="true" style={{ left: `${l}%`, top: `${tp}%`, width: z, height: z, '--d': `${d}s` }} />)}
            <div className={s.orbit} aria-hidden="true"><span className={s.ball} /></div>
            {burst > 0 && (<><span key={`r${burst}`} className={s.rays} aria-hidden="true" /><span key={`s${burst}`} className={s.shock} aria-hidden="true" /><b key={`d${burst}`} className={s.don} aria-hidden="true">✦</b></>)}
          </div>
        </div>
      </div>
      <div className={s.marquee} aria-hidden="true">
        <div className={s.track}>{[...names, ...names].map((k, j) => { const [I, c] = icons[k] || []; return <span key={j}>{I && <I style={{ color: c }} />}{k}</span>; })}</div>
      </div>
    </section>
  );
}
