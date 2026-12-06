import { useApp } from '../../context/AppContext';
import { semesters } from '../../data/profile';
import Reveal from '../Reveal/Reveal';
import s from './Subjects.module.scss';
export default function Subjects() {
  const { t } = useApp(); const c = t.subjects;
  return (
    <section id="subjects" className="section"><div className="container">
      <Reveal as="h2" className="title">{c.title}</Reveal>
      {semesters.map((sm) => (
        <Reveal key={sm.key} as="article" className={s.sem}>
          <h3>{c.sem[sm.key]}{sm.gpa && <span> {c.gpa}: {sm.gpa}</span>}</h3>
          <div className={s.wrap}>
            <table>
              <thead><tr>{c.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>{sm.rows.map(([code, name, score, g]) => (
                <tr key={code + name}><td>{code}</td><td>{name}</td><td>{score}</td><td><b className={s[g[0]]}>{g}</b></td></tr>))}</tbody>
            </table>
          </div>
        </Reveal>))}
    </div></section>
  );
}
