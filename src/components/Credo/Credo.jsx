import { useApp } from '../../context/AppContext';
import useInView from '../../hooks/useInView';
import s from './Credo.module.scss';
const petals = Array.from({ length: 7 }, (_, i) => ({ left: (i * 37 + 8) % 96, delay: (i * 1.3) % 6, dur: 6 + ((i * 3) % 5), size: 6 + ((i * 5) % 6) }));
export default function Credo() {
  const { t } = useApp();
  const c = t.credo;
  const [ref, seen] = useInView({ threshold: 0.6 });
  return (
    <section id="credo" ref={ref} className={`${s.credo} ${seen ? s.on : ''}`} aria-label={c.title}>
      <div className={s.petals} aria-hidden="true">
        {petals.map((p, i) => <i key={i} style={{ left: `${p.left}%`, width: p.size, height: p.size, animationDelay: `-${p.delay}s`, animationDuration: `${p.dur}s` }} />)}
      </div>
      <figure className={`container ${s.fig}`} title={c.tr || undefined}>
        <span className={s.star} aria-hidden="true" />
        <span className={s.label}>{c.title}</span>
        <blockquote lang="kk">{c.lines.join(' ')}</blockquote>
        <figcaption>— {c.by}</figcaption>
      </figure>
    </section>
  );
}
