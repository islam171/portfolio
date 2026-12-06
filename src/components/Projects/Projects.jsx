import { useApp } from '../../context/AppContext';
import { projects } from '../../data/profile';
import { icons } from '../../data/icons';
import Reveal from '../Reveal/Reveal';
import s from './Projects.module.scss';
export default function Projects() {
  const { t } = useApp();
  const move = (e) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(800px) rotateY(${(x - 0.5) * 12}deg) rotateX(${(0.5 - y) * 12}deg) translateY(-4px)`;
    el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`);
  };
  return (
    <section id="projects" className="section"><div className="container">
      <Reveal as="h2" className="title">{t.projects.title}</Reveal>
      <div className={s.grid}>
        {projects.map((p, i) => (
          <Reveal key={p.key} delay={i * 150} from={i % 2 ? 'right' : 'left'} as="article">
            <div className={s.card} onMouseMove={move} onMouseLeave={(e) => (e.currentTarget.style.transform = '')}>
              <h3>{t.projects[p.key][0]}</h3>
              <p>{t.projects[p.key][1]}</p>
              <ul>{p.tags.map((x) => { const [I, c] = icons[x] || []; return <li key={x}>{I && <I style={{ color: c }} />}{x}</li>; })}</ul>
            </div>
          </Reveal>))}
      </div>
    </div></section>
  );
}
