import { useApp } from '../../context/AppContext';
import Reveal from '../Reveal/Reveal';
import s from './Education.module.scss';
export default function Education() {
  const { t } = useApp();
  return (
    <section id="education" className={`section ${s.edu}`}><div className="container">
      <Reveal as="h2" className="title">{t.education.title}</Reveal>
      <ol className={s.line}>
        {t.education.items.map((e, i) => (
          <Reveal key={e.p} as="li" from="left" delay={i * 150} className={s.item}>
            <time>{e.y}</time><h3>{e.p}</h3><p>{e.d}</p>
          </Reveal>))}
      </ol>
    </div></section>
  );
}
