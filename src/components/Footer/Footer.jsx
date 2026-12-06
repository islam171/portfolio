import { useApp } from '../../context/AppContext';
import s from './Footer.module.scss';
export default function Footer() {
  const { t } = useApp();
  return <footer className={s.footer}><div className="container">© {new Date().getFullYear()} Kabden Islam. {t.footer}</div></footer>;
}
