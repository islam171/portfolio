import { useApp } from '../../context/AppContext';
import Reveal from '../Reveal/Reveal';
import s from './Plans.module.scss';
export default function Plans() {
  const { t } = useApp();
  return (
    <section id="plans" className={`section ${s.plans}`}><div className="container">
      <Reveal as="h2" className="title">{t.plans.title}</Reveal>
      <Reveal as="p" from="zoom" delay={150} className={s.text}>{t.plans.text}</Reveal>
    </div></section>
  );
}
