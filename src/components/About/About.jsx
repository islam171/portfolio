import { useApp } from '../../context/AppContext';
import Reveal from '../Reveal/Reveal';
import s from './About.module.scss';
export default function About() {
  const { t } = useApp(); const a = t.about;
  return (
    <section id="about" className="section"><div className="container">
      <Reveal as="h2" className="title">{a.title}</Reveal>
      <div className={s.grid}>
        <Reveal as="dl" from="left" className={s.facts}>
          {a.facts.map((f, i) => <div key={f}><dt>{f}</dt><dd>{a.values[i]}</dd></div>)}
        </Reveal>
        <Reveal delay={150} from="right" as="article" className={s.hl}>
          <h3>{a.hl}</h3>
          <ul>{a.items.map((x) => <li key={x}>{x}</li>)}</ul>
        </Reveal>
      </div>
    </div></section>
  );
}
