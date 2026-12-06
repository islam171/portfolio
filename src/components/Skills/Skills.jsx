import { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { skills } from '../../data/profile';
import { icons } from '../../data/icons';
import useInView from '../../hooks/useInView';
import Reveal from '../Reveal/Reveal';
import s from './Skills.module.scss';
function Row({ name, level, i }) {
  const [ref, seen] = useInView();
  const [n, setN] = useState(0);
  const [Icon, color] = icons[name] || [];
  const cur = useRef(0);
  useEffect(() => {
    const from = cur.current, to = seen ? level : 0;
    let start, raf;
    const run = (ts) => { start ??= ts; const k = Math.min((ts - start) / 900, 1); cur.current = from + (to - from) * k; setN(Math.round(cur.current)); if (k < 1) raf = requestAnimationFrame(run); };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [seen, level]);
  return (
    <li ref={ref} className={`${s.row} ${seen ? s.seen : ''}`}>
      <span className={s.name}>{Icon && <Icon className={s.icon} style={{ color }} />}{name}</span><i className={s.dots} /><b>{n}%</b>
      <div className={s.track}><div className={s.fill} style={{ width: seen ? `${level}%` : 0, transitionDelay: `${(i % 5) * 80}ms` }} /></div>
    </li>
  );
}
export default function Skills() {
  const { t } = useApp();
  return (
    <section id="skills" className={`section ${s.skills}`}><div className="container">
      <Reveal as="h2" className="title">{t.skills.title}</Reveal>
      <div className={s.cols}>
        {['core', 'extra'].map((k) => (
          <Reveal key={k} as="article" from={k === 'core' ? 'left' : 'right'}>
            <h3 className={s.sub}>{t.skills[k]}</h3>
            <ul className={s.list}>{skills[k].map(([n, l], i) => <Row key={n} name={n} level={l} i={i} />)}</ul>
          </Reveal>))}
      </div>
    </div></section>
  );
}
