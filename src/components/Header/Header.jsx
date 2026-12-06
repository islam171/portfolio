import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import s from './Header.module.scss';
const ids = ['about', 'skills', 'projects', 'education', 'subjects', 'plans'];
export default function Header() {
  const { t, lang, setLang, theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const [p, setP] = useState(0);
  const [active, setActive] = useState('');
  useEffect(() => {
    const f = () => { const h = document.documentElement; setP(h.scrollTop / (h.scrollHeight - h.clientHeight || 1)); };
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    [...ids, 'top'].forEach((i) => { const el = document.getElementById(i); el && io.observe(el); });
    return () => io.disconnect();
  }, []);
  const links = ids.map((i) => (
    <a key={i} href={`#${i}`} className={active === i ? s.active : ''} aria-current={active === i ? 'true' : undefined} onClick={() => setOpen(false)}>{t.nav[i]}</a>));
  return (<>
    <header className={s.header}>
      <div className={s.bar} style={{ transform: `scaleX(${p})` }} />
      <div className={`container ${s.inner}`}>
        <a href="#top" className={s.logo}>Kabden Islam</a>
        <nav className={s.nav} aria-label="Main">{links}</nav>
        <div className={s.tools}>
          {['en', 'ru', 'kk'].map((l) => (
            <button key={l} className={`${s.btn} ${lang === l ? s.on : ''}`} onClick={() => setLang(l)} aria-pressed={lang === l}>{l.toUpperCase()}</button>))}
          <button className={s.btn} onClick={toggleTheme} aria-label={t.ui.theme}>{theme === 'dark' ? '☀' : '☾'}</button>
          <button className={`${s.btn} ${s.burger}`} onClick={() => setOpen(true)} aria-label={t.ui.menu}>☰</button>
        </div>
      </div>
    </header>
    <div className={`${s.overlay} ${open ? s.open : ''}`} onClick={() => setOpen(false)} />
    <aside className={`${s.side} ${open ? s.open : ''}`} aria-hidden={!open}>
      <button className={s.btn} onClick={() => setOpen(false)} aria-label={t.ui.close}>✕</button>
      <nav aria-label="Mobile">{links}</nav>
    </aside>
  </>);
}
